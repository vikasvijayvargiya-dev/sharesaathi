#!/usr/bin/env python3
"""
Zero-dependency updater for ShareSaathi GitHub Pages deployment.
Fetches live NSE OHLCV data from Yahoo Finance and latest headlines from
Google News RSS, scores headline sentiment, and writes public/snapshot_seed.js.
"""
import json
import os
import re
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

IST = timezone(timedelta(hours=5, minutes=30))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFIG_PATH = os.path.join(ROOT, "data", "config.json")
SEED_PATH = os.path.join(ROOT, "public", "snapshot_seed.js")

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

POS_WORDS = [
    ("surge", 2), ("surges", 2), ("soar", 2), ("soars", 2), ("rally", 2), ("rallies", 2),
    ("jump", 2), ("jumps", 2), ("profit jumps", 3), ("profit rises", 2), ("profit grows", 2),
    ("net profit up", 2), ("beats estimate", 3), ("strong results", 3), ("buy rating", 3),
    ("upgrade", 2), ("upgraded", 2), ("outperform", 2), ("target raised", 3), ("bullish", 2),
    ("record high", 2), ("52-week high", 2), ("milestone", 2), ("growth", 1), ("improves", 2),
    ("improved", 2), ("npa falls", 3), ("npa improves", 3), ("dividend", 1), ("rate cut", 1),
    ("boost", 2), ("gains", 1), ("gain", 1), ("rise", 1), ("rises", 1), ("up ", 1),
    ("expand", 1), ("rebound", 2), ("recovery", 1), ("resilient", 1), ("strong", 1),
    ("optimism", 2), ("positive", 1), ("accumulate", 2), ("restores", 2), ("restored", 2),
]

NEG_WORDS = [
    ("fall", -1), ("falls", -1), ("drop", -1), ("drops", -1), ("plunge", -2), ("plunges", -2),
    ("slump", -2), ("slumps", -2), ("crash", -3), ("selloff", -2), ("sell-off", -2),
    ("tumble", -2), ("tumbles", -2), ("downgrade", -3), ("downgraded", -3),
    ("underperform", -2), ("sell rating", -3), ("bearish", -2), ("52-week low", -2),
    ("record low", -2), ("misses estimate", -3), ("weak results", -3), ("profit falls", -3),
    ("profit drops", -3), ("npa rises", -3), ("npa jump", -3), ("fraud", -4), ("penalty", -2),
    ("fine", -1), ("probe", -2), ("concern", -1), ("concerns", -1), ("worries", -1),
    ("risk", -1), ("pressure", -1), ("decline", -1), ("declines", -1), ("slips", -1),
    ("slip ", -1), ("loses", -1), ("loss", -2), ("outflow", -2), ("overhang", -2),
    ("stake sale", -2), ("block deal", -1), ("volatile", -1), ("war", -2), ("tariff", -2),
    ("inflation", -1), ("down ", -1), ("drag", -1), ("cautious", -1), ("muted", -1),
    ("shares fall", -2), ("margin falls", -2), ("dip ", -1), ("spoil", -1),
    ("selling pressure", -2), ("weak", -1), ("slowdown", -2), ("npa increase", -2),
    ("npas increase", -2), ("outage", -2), ("cyberattack", -2), ("cyber attack", -2),
    ("tanks", -2), ("on edge", -1),
]


def http_get(url: str, timeout: int = 15) -> bytes:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def fetch_yahoo_chart(symbol: str, rng: str = "1y") -> dict:
    try:
        enc = urllib.parse.quote(symbol, safe="")
        url = f"https://query1.finance.yahoo.com/v8/finance/chart/{enc}?range={rng}&interval=1d"
        data = json.loads(http_get(url).decode("utf-8"))
        res = data["chart"]["result"][0]
        meta = res["meta"]
        timestamps = res.get("timestamp") or []
        quote = res["indicators"]["quote"][0]
        closes = quote.get("close") or []
        opens = quote.get("open") or []
        highs = quote.get("high") or []
        lows = quote.get("low") or []
        vols = quote.get("volume") or []

        candles = []
        for i, ts in enumerate(timestamps):
            c = closes[i] if i < len(closes) else None
            if c is None:
                continue
            dt = datetime.fromtimestamp(int(ts), tz=IST)
            o = opens[i] if i < len(opens) and opens[i] is not None else c
            h = highs[i] if i < len(highs) and highs[i] is not None else c
            lo = lows[i] if i < len(lows) and lows[i] is not None else c
            v = vols[i] if i < len(vols) and vols[i] is not None else 0
            candles.append({
                "date": dt.strftime("%Y-%m-%d"),
                "o": round(float(o), 2),
                "h": round(float(h), 2),
                "l": round(float(lo), 2),
                "c": round(float(c), 2),
                "v": int(v),
            })

        price = round(float(meta["regularMarketPrice"]), 2)
        if len(candles) >= 2:
            prev_close = float(candles[-2]["c"])
        else:
            prev_close = float(meta.get("chartPreviousClose") or price)
        change = round(price - prev_close, 2)
        change_pct = round((change / prev_close) * 100, 2) if prev_close > 0 else 0.0
        mt = meta.get("regularMarketTime")
        market_time = (
            datetime.fromtimestamp(int(mt), tz=IST).strftime("%Y-%m-%d %H:%M IST")
            if mt else ""
        )
        return {
            "symbol": meta.get("symbol", symbol),
            "shortName": meta.get("shortName", symbol),
            "currency": meta.get("currency", "INR"),
            "exchange": meta.get("exchangeName", "NSE"),
            "price": price,
            "prevClose": round(prev_close, 2),
            "change": change,
            "changePct": change_pct,
            "dayHigh": round(float(meta.get("regularMarketDayHigh") or price), 2),
            "dayLow": round(float(meta.get("regularMarketDayLow") or price), 2),
            "fiftyTwoWeekHigh": round(float(meta.get("fiftyTwoWeekHigh") or price), 2),
            "fiftyTwoWeekLow": round(float(meta.get("fiftyTwoWeekLow") or price), 2),
            "regularMarketVolume": int(meta.get("regularMarketVolume") or 0),
            "marketTime": market_time,
            "candles": candles,
            "ok": True,
        }
    except Exception as exc:
        return {"symbol": symbol, "ok": False, "error": str(exc), "candles": []}


def score_sentiment(title: str) -> tuple[int, str]:
    t = f" {title.lower()} "
    s = 0
    for w, val in POS_WORDS:
        if w in t:
            s += val
    for w, val in NEG_WORDS:
        if w in t:
            s += val
    s = max(-3, min(3, s))
    if s >= 1:
        return s, "positive"
    if s <= -1:
        return s, "negative"
    return 0, "neutral"


def fetch_google_news(query: str, max_items: int = 12) -> dict:
    try:
        enc = urllib.parse.quote(query, safe="")
        url = f"https://news.google.com/rss/search?q={enc}&hl=en-IN&gl=IN&ceid=IN:en"
        xml_bytes = http_get(url)
        root = ET.fromstring(xml_bytes)
        items = []
        pos = neg = neu = sum_score = 0

        for node in root.findall("./channel/item"):
            if len(items) >= max_items:
                break
            raw_title = (node.findtext("title") or "").strip()
            src_el = node.find("source")
            src_name = (src_el.text or "").strip() if src_el is not None else ""
            clean_title = raw_title
            if src_name and raw_title.endswith(f" - {src_name}"):
                clean_title = raw_title[: -(len(src_name) + 3)].strip()
            if re.match(r"^News by .+ on TradingView", clean_title):
                continue
            if "Indian Bank" in query and "South Indian Bank" in clean_title:
                continue

            pub_raw = node.findtext("pubDate") or ""
            try:
                pub_str = parsedate_to_datetime(pub_raw).astimezone(IST).strftime("%d %b %Y, %H:%M")
            except Exception:
                pub_str = pub_raw

            sc, label = score_sentiment(clean_title)
            sum_score += sc
            if label == "positive":
                pos += 1
            elif label == "negative":
                neg += 1
            else:
                neu += 1

            items.append({
                "title": clean_title,
                "source": src_name,
                "pubDate": pub_str,
                "link": (node.findtext("link") or "").strip(),
                "sentiment": label,
                "sentimentScore": sc,
            })

        idx = 50
        if items:
            avg = sum_score / float(len(items))
            idx = int(round(max(8, min(92, 50 + avg * 14))))

        return {
            "ok": True,
            "query": query,
            "sentimentIndex": idx,
            "positive": pos,
            "negative": neg,
            "neutral": neu,
            "total": len(items),
            "articles": items,
        }
    except Exception as exc:
        return {
            "ok": False,
            "query": query,
            "sentimentIndex": 50,
            "positive": 0,
            "negative": 0,
            "neutral": 0,
            "total": 0,
            "articles": [],
            "error": str(exc),
        }


def main():
    with open(CONFIG_PATH, "r", encoding="utf-8") as f:
        cfg = json.load(f)

    index_symbols = [
        "^NSEI", "^BSESN", "^NSEBANK", "^CNXPSUBANK",
        "NIFTY_FIN_SERVICE.NS", "^CNXREALTY", "^INDIAVIX",
    ]
    indices = {sym: fetch_yahoo_chart(sym, "1y") for sym in index_symbols}
    stocks = {}
    news = {
        "MARKET": fetch_google_news(
            '(Nifty OR Sensex OR "Bank Nifty") (rallies OR falls OR drops OR RBI OR FII OR results) India',
            10,
        )
    }

    for st in cfg.get("stocks", []):
        sym = st["symbol"]
        stocks[sym] = fetch_yahoo_chart(sym, "1y")
        news[sym] = fetch_google_news(st["newsQuery"], 12)

    snap = {
        "generatedAt": datetime.now(IST).strftime("%d %b %Y, %H:%M:%S IST"),
        "source": "cloud",
        "config": cfg,
        "userState": None,
        "indices": indices,
        "stocks": stocks,
        "news": news,
    }

    payload = json.dumps(snap, ensure_ascii=False, separators=(",", ":"))
    os.makedirs(os.path.dirname(SEED_PATH), exist_ok=True)
    with open(SEED_PATH, "w", encoding="utf-8") as f:
        f.write(f"window.SHARESAATHI_SEED = {payload};")
    print(f"Updated {SEED_PATH} ({len(payload)} bytes) at {snap['generatedAt']}")


if __name__ == "__main__":
    main()

(() => {
  "use strict";

  const STORAGE_KEY = "sharesaathi_state_v1";

  const I18N = {
    hi: {
      brandTitle: "शेयर साथी (ShareSaathi)",
      brandSub: "इंडियन बैंक और बजाज हाउसिंग — दैनिक मल्टी-फैक्टर निवेश डैशबोर्ड",
      liveData: "लाइव NSE डेटा",
      cloudData: "ऑटो-अपडेटेड क्लाउड डेटा",
      seedData: "स्नैपशॉट डेटा (ऑफ़लाइन)",
      loading: "लोड हो रहा है...",
      refresh: "↻ लाइव रिफ्रेश",
      saveLog: "आज का लॉग सेव करें",
      verdictHeading: "आज की सिचुएशन और स्कोर (Daily Verdict)",
      updated: "अपडेटेड",
      scoreOutOf: "/100",
      verdictStrongBuy: "मजबूत खरीद ज़ोन",
      verdictAccumulate: "थोड़ा-थोड़ा खरीदें",
      verdictWait: "इंतज़ार करें (डिप का)",
      verdictAvoid: "अभी न खरीदें",
      fMarket: "मार्केट",
      fSent: "सेंटीमेंट",
      fFund: "फंडामेंटल",
      fTech: "टेक्निकल",
      fVal: "वैल्यूएशन",
      whyTitle: "आज का निष्कर्ष — क्यों खरीदें / क्यों रुकें?",
      bullishReasons: "सकारात्मक संकेत (Strengths Today)",
      cautionReasons: "सावधानी के बिंदु (Watchouts)",
      chartTitle: "प्राइस चार्ट, मूविंग एवरेज और सपोर्ट/रेजिस्टेंस",
      marketCardTitle: "1. शेयर मार्केट माहौल (Market Environment)",
      sentCardTitle: "2. न्यूज़ और सेंटीमेंट (News Sentiment)",
      fundCardTitle: "3. कंपनी प्रोफाइल और फंडामेंटल",
      techCardTitle: "4. टेक्निकल सिग्नल और सपोर्ट-रेजिस्टेंस",
      editResults: "तिमाही डेटा एडिट करें",
      stockNewsTab: "स्टॉक न्यूज़",
      marketNewsTab: "मार्केट न्यूज़",
      calcTitle: "कब और कितना खरीदें? (Average-Down और प्रॉफिट कैलकुलेटर)",
      qtyHeld: "मेरे पास शेयर (Qty)",
      avgBuyPrice: "मेरा औसत भाव (₹)",
      buyBudget: "आज का बजट (₹)",
      weightsTitle: "स्कोर वेटेज ट्यूनर (Strategy Weights)",
      presetSafe: "सुरक्षित",
      presetBalanced: "संतुलित",
      presetGrowth: "टेक्निकल/ग्रोथ",
      customLookupTitle: "कोई अन्य NSE शेयर चेक करें (Quick Check)",
      customLookupSub: "उदाहरण: SBIN, HDFCBANK, BAJFINANCE",
      checkBtn: "चेक करें",
      journalTitle: "दैनिक ट्रैकिंग लॉग (Daily Watch History)",
      clearLog: "लॉग साफ़ करें",
      noLog: "अभी कोई लॉग सेव नहीं है। रोज़ 'आज का लॉग सेव करें' दबाकर अपना डेटा ट्रैक करें।",
      disclaimer:
        "महत्वपूर्ण सूचना (Disclaimer): यह ऐप्लिकेशन केवल शैक्षिक विश्लेषण और निर्णय-सहायता (Decision Support) के लिए है। यह SEBI-पंजीकृत निवेश सलाह नहीं है। शेयर मार्केट में निवेश जोखिम के अधीन होता है और कोई भी प्रेडिक्शन 100% गारंटीड लाभ की पुष्टि नहीं करता। निवेश से पहले अपने वित्तीय सलाहकार से परामर्श करें और किस्तों (SIP/Staggered Buying) में निवेश करें।",
      modalTitle: "तिमाही फंडामेंटल अपडेट करें",
      modalSub: "नए तिमाही परिणाम आने पर यहाँ मान अपडेट करें ताकि स्कोर हमेशा सटीक रहे।",
      resetDef: "डिफ़ॉल्ट रिसेट",
      saveRecalc: "सेव और री-कैलकुलेट",
      savedToast: "डेटा सेव हो गया!",
      refreshedToast: "लाइव मार्केट डेटा अपडेट हो गया!",
      offlineToast: "लाइव सर्वर कनेक्ट नहीं हुआ — स्नैपशॉट डेटा दिखाया जा रहा है।",
      logSavedToast: "आज का सिग्नल लॉग सेव हो गया!"
    },
    en: {
      brandTitle: "ShareSaathi",
      brandSub: "Indian Bank & Bajaj Housing — Daily Multi-Factor Decision Dashboard",
      liveData: "Live NSE Data",
      cloudData: "Auto-Updated Cloud Data",
      seedData: "Snapshot Data (Offline)",
      loading: "Loading...",
      refresh: "↻ Live Refresh",
      saveLog: "Save Today's Log",
      verdictHeading: "Today's Situation & Score (Daily Verdict)",
      updated: "Updated",
      scoreOutOf: "/100",
      verdictStrongBuy: "Strong Buy Zone",
      verdictAccumulate: "Accumulate in Parts",
      verdictWait: "Wait for Dip",
      verdictAvoid: "Avoid Adding Now",
      fMarket: "Market",
      fSent: "Sentiment",
      fFund: "Fund.",
      fTech: "Tech.",
      fVal: "Value",
      whyTitle: "Today's Verdict — Why Buy / Why Wait?",
      bullishReasons: "Positive Drivers Today",
      cautionReasons: "Caution / Watchouts",
      chartTitle: "Price Chart, Moving Averages & Support/Resistance",
      marketCardTitle: "1. Share Market Environment",
      sentCardTitle: "2. News & Sentiment Analysis",
      fundCardTitle: "3. Company Profile & Fundamentals",
      techCardTitle: "4. Technical Timing & Support-Resistance",
      editResults: "Update Quarterly Data",
      stockNewsTab: "Stock News",
      marketNewsTab: "Market News",
      calcTitle: "Average-Down & Profit Calculator",
      qtyHeld: "Shares Held (Qty)",
      avgBuyPrice: "My Avg Buy Price (₹)",
      buyBudget: "Today's Buy Budget (₹)",
      weightsTitle: "Factor Weight Tuner (Strategy)",
      presetSafe: "Conservative",
      presetBalanced: "Balanced",
      presetGrowth: "Technical/Growth",
      customLookupTitle: "Quick Check Any NSE Stock",
      customLookupSub: "Example: SBIN, HDFCBANK, BAJFINANCE",
      checkBtn: "Check",
      journalTitle: "Daily Watch History",
      clearLog: "Clear Log",
      noLog: "No entries saved yet. Click 'Save Today's Log' daily to track score changes over time.",
      disclaimer:
        "Disclaimer: This application is strictly for educational analysis and decision support. It is not SEBI-registered investment advice. Equity investments carry market risk and no model can guarantee profit. Please consult a qualified financial advisor and consider staggered buying.",
      modalTitle: "Update Quarterly Fundamentals",
      modalSub: "Update values whenever new quarterly results are announced to keep scores accurate.",
      resetDef: "Reset Default",
      saveRecalc: "Save & Recalculate",
      savedToast: "Saved successfully!",
      refreshedToast: "Live market data refreshed!",
      offlineToast: "Live server unreachable — showing offline snapshot.",
      logSavedToast: "Today's snapshot saved to watch history!"
    }
  };

  let state = {
    snapshot: null,
    lang: "hi",
    selectedSymbol: "INDIANB.NS",
    chartDays: 90,
    newsScope: "stock",
    weights: { market: 20, sentiment: 20, fundamentals: 25, technicals: 25, valuation: 10 },
    portfolio: {},
    customFundamentals: {},
    journal: [],
    isServerConnected: false,
    chartPointsMeta: []
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || key;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const fmtNum = (n, d = 2) => (Number.isFinite(n) ? n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d }) : "--");
  const fmtRs = (n, d = 2) => (Number.isFinite(n) ? "₹" + fmtNum(n, d) : "--");
  const fmtInt = (n) => (Number.isFinite(n) ? Math.round(n).toLocaleString("en-IN") : "--");

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function loadLocalPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.lang) state.lang = parsed.lang;
        if (parsed.weights) state.weights = { ...state.weights, ...parsed.weights };
        if (parsed.portfolio) state.portfolio = parsed.portfolio;
        if (parsed.customFundamentals) state.customFundamentals = parsed.customFundamentals;
        if (Array.isArray(parsed.journal)) state.journal = parsed.journal;
      }
    } catch (_) {}
  }

  function mergeServerUserState(us) {
    if (!us || typeof us !== "object") return;
    if (us.lang) state.lang = us.lang;
    if (us.weights) state.weights = { ...state.weights, ...us.weights };
    if (us.portfolio && Object.keys(us.portfolio).length > 0) state.portfolio = us.portfolio;
    if (us.customFundamentals && Object.keys(us.customFundamentals).length > 0) {
      state.customFundamentals = us.customFundamentals;
    }
    if (Array.isArray(us.journal) && us.journal.length >= state.journal.length) {
      state.journal = us.journal;
    }
  }

  function persistState() {
    const payload = {
      lang: state.lang,
      weights: state.weights,
      portfolio: state.portfolio,
      customFundamentals: state.customFundamentals,
      journal: state.journal.slice(0, 120)
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
    if (state.isServerConnected) {
      fetch("/api/user-state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).catch(() => {});
    }
  }

  // -------- Technical Indicators --------
  function calcSMA(closes, period) {
    const out = new Array(closes.length).fill(null);
    let sum = 0;
    for (let i = 0; i < closes.length; i++) {
      sum += closes[i];
      if (i >= period) sum -= closes[i - period];
      if (i >= period - 1) out[i] = sum / period;
    }
    return out;
  }

  function calcEMA(closes, period) {
    const out = new Array(closes.length).fill(null);
    if (closes.length < period) return out;
    let sum = 0;
    for (let i = 0; i < period; i++) sum += closes[i];
    let prev = sum / period;
    out[period - 1] = prev;
    const k = 2 / (period + 1);
    for (let i = period; i < closes.length; i++) {
      prev = closes[i] * k + prev * (1 - k);
      out[i] = prev;
    }
    return out;
  }

  function calcRSI(closes, period = 14) {
    if (closes.length < period + 2) return 50;
    let gains = 0;
    let losses = 0;
    for (let i = 1; i <= period; i++) {
      const diff = closes[i] - closes[i - 1];
      if (diff >= 0) gains += diff;
      else losses -= diff;
    }
    let avgGain = gains / period;
    let avgLoss = losses / period;
    for (let i = period + 1; i < closes.length; i++) {
      const diff = closes[i] - closes[i - 1];
      avgGain = (avgGain * (period - 1) + (diff > 0 ? diff : 0)) / period;
      avgLoss = (avgLoss * (period - 1) + (diff < 0 ? -diff : 0)) / period;
    }
    if (avgLoss === 0) return 100;
    const rs = avgGain / avgLoss;
    return 100 - 100 / (1 + rs);
  }

  function calcReturnPct(candles, lookback) {
    if (!candles || candles.length < 2) return 0;
    const last = candles[candles.length - 1].c;
    const idx = Math.max(0, candles.length - 1 - lookback);
    const prev = candles[idx].c;
    return prev > 0 ? ((last - prev) / prev) * 100 : 0;
  }

  function analyzeSeries(series) {
    const candles = (series && series.candles) || [];
    const closes = candles.map((c) => c.c);
    const n = closes.length;
    const price = series && Number.isFinite(series.price) ? series.price : (closes[n - 1] || 0);

    const sma20Arr = calcSMA(closes, 20);
    const sma50Arr = calcSMA(closes, 50);
    const sma200Arr = calcSMA(closes, 200);
    const sma20 = sma20Arr[n - 1];
    const sma50 = sma50Arr[n - 1];
    const sma200 = sma200Arr[n - 1];
    const rsi = calcRSI(closes, 14);

    // MACD (12,26,9)
    const ema12 = calcEMA(closes, 12);
    const ema26 = calcEMA(closes, 26);
    const macdLine = [];
    for (let i = 0; i < n; i++) {
      if (ema12[i] !== null && ema26[i] !== null) macdLine.push(ema12[i] - ema26[i]);
    }
    const signalArr = calcEMA(macdLine, 9);
    const macdVal = macdLine.length ? macdLine[macdLine.length - 1] : 0;
    const signalVal = signalArr.length && signalArr[signalArr.length - 1] !== null ? signalArr[signalArr.length - 1] : 0;
    const macdHist = macdVal - signalVal;

    // Bollinger Bands (20,2)
    let bbPos = 50;
    let bbUpper = price;
    let bbLower = price;
    if (n >= 20 && sma20 !== null) {
      const slice = closes.slice(n - 20);
      const mean = sma20;
      const variance = slice.reduce((acc, v) => acc + (v - mean) ** 2, 0) / 20;
      const std = Math.sqrt(variance);
      bbUpper = mean + 2 * std;
      bbLower = mean - 2 * std;
      bbPos = bbUpper > bbLower ? clamp(((price - bbLower) / (bbUpper - bbLower)) * 100, 0, 100) : 50;
    }

    // Volume Ratio
    let volRatio = 1;
    if (n >= 21) {
      const avgVol = candles.slice(n - 21, n - 1).reduce((a, c) => a + (c.v || 0), 0) / 20;
      const curVol = (series && series.regularMarketVolume) || candles[n - 1].v || avgVol;
      volRatio = avgVol > 0 ? curVol / avgVol : 1;
    }

    // Pivot Support & Resistance (last 20 trading days)
    const win20 = candles.slice(Math.max(0, n - 20));
    const hi20 = win20.length ? Math.max(...win20.map((c) => c.h)) : price * 1.05;
    const lo20 = win20.length ? Math.min(...win20.map((c) => c.l)) : price * 0.95;
    const lastClose = n ? candles[n - 1].c : price;
    const pivot = (hi20 + lo20 + lastClose) / 3;
    const r1 = 2 * pivot - lo20;
    const s1 = 2 * pivot - hi20;
    const r2 = pivot + (hi20 - lo20);
    const s2 = pivot - (hi20 - lo20);

    const high52 = (series && series.fiftyTwoWeekHigh) || Math.max(...closes, price);
    const low52 = (series && series.fiftyTwoWeekLow) || Math.min(...closes, price);
    const pos52 = high52 > low52 ? clamp(((price - low52) / (high52 - low52)) * 100, 0, 100) : 50;
    const drawdown52 = high52 > 0 ? ((price - high52) / high52) * 100 : 0;

    return {
      price,
      candles,
      sma20Arr,
      sma50Arr,
      sma20,
      sma50,
      sma200,
      rsi,
      macdVal,
      signalVal,
      macdHist,
      bbUpper,
      bbLower,
      bbPos,
      volRatio,
      pivot,
      s1,
      s2,
      r1,
      r2,
      high52,
      low52,
      pos52,
      drawdown52,
      ret1w: calcReturnPct(candles, 5),
      ret1m: calcReturnPct(candles, 21),
      ret3m: calcReturnPct(candles, 63),
      ret6m: calcReturnPct(candles, 126)
    };
  }

  function getEffectiveFundamentals(stockCfg) {
    const base = stockCfg.fundamentals || {};
    const custom = state.customFundamentals[stockCfg.symbol];
    return custom ? { ...base, ...custom } : { ...base };
  }

  // -------- Multi-Factor Scoring Engine --------
  function computeMarketEnvironment() {
    const indices = (state.snapshot && state.snapshot.indices) || {};
    const nifty = analyzeSeries(indices["^NSEI"]);
    const vixSeries = indices["^INDIAVIX"];
    const vix = vixSeries && Number.isFinite(vixSeries.price) ? vixSeries.price : 14;

    let score = 50;
    if (nifty.sma20 && nifty.price > nifty.sma20) score += 10;
    else if (nifty.sma20) score -= 9;

    if (nifty.sma50 && nifty.price > nifty.sma50) score += 10;
    else if (nifty.sma50) score -= 8;

    if (nifty.sma200 && nifty.price > nifty.sma200) score += 8;
    else if (nifty.sma200) score -= 6;

    if (nifty.ret1m >= 2) score += 6;
    else if (nifty.ret1m <= -3) score -= 7;

    if (vix < 13) score += 10;
    else if (vix < 16) score += 5;
    else if (vix < 20) score -= 4;
    else score -= 14;

    const marketNews = (state.snapshot && state.snapshot.news && state.snapshot.news.MARKET) || { sentimentIndex: 50 };
    score += (marketNews.sentimentIndex - 50) * 0.25;

    score = clamp(Math.round(score), 10, 95);
    return { score, nifty, vix, marketNews };
  }

  function evaluateStock(stockCfg) {
    const sym = stockCfg.symbol;
    const stockSeries = (state.snapshot.stocks && state.snapshot.stocks[sym]) || {};
    const tech = analyzeSeries(stockSeries);
    const fund = getEffectiveFundamentals(stockCfg);
    const mkt = computeMarketEnvironment();
    const indices = state.snapshot.indices || {};

    const secSeries = indices[stockCfg.sectorIndex];
    const secTech = analyzeSeries(secSeries);
    const sec2Series = stockCfg.secondarySectorIndex ? indices[stockCfg.secondarySectorIndex] : null;
    const sec2Tech = sec2Series ? analyzeSeries(sec2Series) : null;

    const stockNews = (state.snapshot.news && state.snapshot.news[sym]) || {
      sentimentIndex: 50,
      positive: 0,
      negative: 0,
      neutral: 0,
      total: 0,
      articles: []
    };

    const bullish = [];
    const cautions = [];
    const isHi = state.lang === "hi";

    // 1. Market Environment Score (blends Nifty + VIX + Sector)
    let mScore = mkt.score;
    if (secTech.sma50) {
      if (secTech.price > secTech.sma50) {
        mScore += 7;
        bullish.push(isHi
          ? `${stockCfg.sectorIndexLabelHi} अपने 50-दिन के एवरेज से ऊपर है (+ट्रेंड)।`
          : `${stockCfg.sectorIndexLabelEn} is trading above its 50-DMA (supportive sector trend).`);
      } else {
        mScore -= 7;
        cautions.push(isHi
          ? `${stockCfg.sectorIndexLabelHi} अभी 50-दिन के एवरेज से नीचे है।`
          : `${stockCfg.sectorIndexLabelEn} is currently below its 50-DMA.`);
      }
    }
    if (mkt.vix < 14) {
      bullish.push(isHi
        ? `India VIX शांत है (${fmtNum(mkt.vix, 2)}) — मार्केट में घबराहट कम है।`
        : `India VIX is calm (${fmtNum(mkt.vix, 2)}), indicating low market fear.`);
    } else if (mkt.vix > 19) {
      cautions.push(isHi
        ? `India VIX ऊँचा है (${fmtNum(mkt.vix, 2)}) — बाज़ार में उतार-चढ़ाव ज्यादा है।`
        : `India VIX is elevated (${fmtNum(mkt.vix, 2)}), signaling higher volatility.`);
    }
    mScore = clamp(Math.round(mScore), 8, 96);

    // 2. Sentiment Score (blends Stock News 75% + Market News 25%)
    const sScore = clamp(Math.round(stockNews.sentimentIndex * 0.75 + mkt.marketNews.sentimentIndex * 0.25), 5, 95);
    if (sScore >= 60) {
      bullish.push(isHi
        ? `ताज़ा खबरों का सेंटीमेंट सकारात्मक है (${stockNews.positive} पॉजिटिव बनाम ${stockNews.negative} नेगेटिव)।`
        : `Recent news sentiment is constructive (${stockNews.positive} positive vs ${stockNews.negative} negative).`);
    } else if (sScore <= 42) {
      cautions.push(isHi
        ? `खबरों का सेंटीमेंट कमजोर/मिश्रित है (${stockNews.negative} नेगेटिव हेडलाइंस)।`
        : `News sentiment leans cautious (${stockNews.negative} negative headlines).`);
    }

    // 3. Company Fundamentals Score (live P/E & P/B + quality metrics)
    const livePe = fund.epsTtm > 0 ? tech.price / fund.epsTtm : 0;
    const livePb = fund.bookValue > 0 ? tech.price / fund.bookValue : 0;
    const estMcapCr = stockCfg.sharesOutstandingCr ? tech.price * stockCfg.sharesOutstandingCr : 0;

    let fScore = 50;
    if (fund.roe >= 15) fScore += 14;
    else if (fund.roe >= 12) fScore += 8;
    else if (fund.roe < 9) fScore -= 8;

    if (fund.gnpa <= 0.6) fScore += 14;
    else if (fund.gnpa <= 2.0) fScore += 10;
    else if (fund.gnpa <= 3.5) fScore += 4;
    else fScore -= 10;

    if (fund.nnpa <= 0.25) fScore += 7;
    else if (fund.nnpa >= 1.0) fScore -= 8;

    if (fund.profitGrowthYoY >= 15) fScore += 12;
    else if (fund.profitGrowthYoY >= 8) fScore += 7;
    else if (fund.profitGrowthYoY < 0) fScore -= 12;

    if (fund.dividendYield >= 1.5) fScore += 5;
    if (fund.promoterHold >= 50) fScore += 3;
    if (fund.promoterHold > 80) fScore -= 4; // SEBI MPS supply overhang note

    if (fund.profitGrowthYoY >= 12 && fund.gnpa <= 2.0) {
      bullish.push(isHi
        ? `कंपनी का मुनाफा +${fmtNum(fund.profitGrowthYoY, 1)}% YoY बढ़ा है और GNPA सिर्फ ${fmtNum(fund.gnpa, 2)}% है।`
        : `Solid fundamentals: Profit +${fmtNum(fund.profitGrowthYoY, 1)}% YoY with low GNPA (${fmtNum(fund.gnpa, 2)}%).`);
    }
    if (fund.promoterHold > 80) {
      cautions.push(isHi
        ? `प्रमोटर हिस्सेदारी ${fmtNum(fund.promoterHold, 1)}% है — भविष्य में हिस्सेदारी बिक्री (MPS नियम) से सप्लाई दबाव आ सकता है।`
        : `Promoter stake is ${fmtNum(fund.promoterHold, 1)}% — future stake dilution for SEBI MPS norms may add supply.`);
    }
    fScore = clamp(Math.round(fScore), 10, 96);

    // 4. Technical Timing Score
    let tScore = 50;
    if (tech.rsi >= 32 && tech.rsi <= 48) {
      tScore += 16; // Sweet-spot dip accumulation RSI
      bullish.push(isHi
        ? `RSI (${fmtNum(tech.rsi, 1)}) अच्छे खरीदारी ज़ोन में है — शेयर ओवरबॉट नहीं है।`
        : `RSI (${fmtNum(tech.rsi, 1)}) sits in a favorable accumulation zone (not overbought).`);
    } else if (tech.rsi < 32) {
      tScore += 18;
      bullish.push(isHi
        ? `RSI (${fmtNum(tech.rsi, 1)}) ओवरसोल्ड ज़ोन के पास है — बाउंस की संभावना रहती है (स्टॉगलर खरीद करें)।`
        : `RSI (${fmtNum(tech.rsi, 1)}) is near oversold territory — watch for reversal confirmation.`);
    } else if (tech.rsi > 68) {
      tScore -= 14;
      cautions.push(isHi
        ? `RSI (${fmtNum(tech.rsi, 1)}) ओवरबॉट है — एकसाथ बड़ी खरीद से बचें।`
        : `RSI (${fmtNum(tech.rsi, 1)}) is overbought — avoid chasing a spike.`);
    } else {
      tScore += 4;
    }

    if (tech.macdHist > 0) tScore += 8;
    else tScore -= 6;

    if (tech.sma20 && tech.price >= tech.sma20) tScore += 5;
    else if (tech.sma20 && tech.price < tech.sma20) tScore -= 3;

    if (tech.sma200 && tech.price >= tech.sma200) {
      tScore += 9;
      bullish.push(isHi
        ? `लंबी अवधि का ट्रेंड पॉजिटिव: भाव 200-DMA (${fmtRs(tech.sma200, 1)}) से ऊपर है।`
        : `Long-term trend intact: price holds above 200-DMA (${fmtRs(tech.sma200, 1)}).`);
    } else if (tech.sma200) {
      tScore -= 7;
      cautions.push(isHi
        ? `भाव 200-DMA (${fmtRs(tech.sma200, 1)}) से नीचे चल रहा है — कन्फर्मेशन के साथ किस्तों में खरीदें।`
        : `Price is below 200-DMA (${fmtRs(tech.sma200, 1)}) — prefer staggered entries.`);
    }

    if (tech.bbPos < 25) tScore += 10;
    else if (tech.bbPos > 85) tScore -= 8;

    tScore = clamp(Math.round(tScore), 10, 96);

    // 5. Valuation & 52W Position Score
    let vScore = 50;
    if (fund.sectorAvgPe > 0 && livePe > 0) {
      const peRatio = livePe / fund.sectorAvgPe;
      if (peRatio <= 0.85) {
        vScore += 22;
        bullish.push(isHi
          ? `आकर्षक वैल्यूएशन: लाइव P/E (${fmtNum(livePe, 1)}x) सेक्टर औसत (${fund.sectorAvgPe}x) से सस्ता है।`
          : `Attractive valuation: live P/E (${fmtNum(livePe, 1)}x) trades at a discount to sector avg (${fund.sectorAvgPe}x).`);
      } else if (peRatio <= 1.05) {
        vScore += 8;
      } else {
        vScore -= 12;
        cautions.push(isHi
          ? `वैल्यूएशन थोड़ा महंगा है: लाइव P/E (${fmtNum(livePe, 1)}x) सेक्टर औसत (${fund.sectorAvgPe}x) से ऊपर है।`
          : `Valuation is relatively rich: P/E (${fmtNum(livePe, 1)}x) is above sector avg (${fund.sectorAvgPe}x).`);
      }
    }
    if (tech.pos52 <= 30) {
      vScore += 16;
      bullish.push(isHi
        ? `शेयर 52-वीक हाई से ${fmtNum(Math.abs(tech.drawdown52), 1)}% नीचे मिल रहा है (लो ज़ोन के पास)।`
        : `Trading ${fmtNum(Math.abs(tech.drawdown52), 1)}% below its 52-week high (near lower range).`);
    } else if (tech.pos52 <= 55) {
      vScore += 8;
    } else if (tech.pos52 >= 88) {
      vScore -= 12;
      cautions.push(isHi
        ? `शेयर 52-वीक हाई के बिल्कुल पास है — मार्जिन ऑफ सेफ्टी कम है।`
        : `Price is very close to its 52-week high — lower margin of safety.`);
    }
    vScore = clamp(Math.round(vScore), 10, 96);

    // Weighted Composite
    const w = state.weights;
    const totalW = (w.market + w.sentiment + w.fundamentals + w.technicals + w.valuation) || 100;
    const finalScore = clamp(
      Math.round(
        (mScore * w.market +
          sScore * w.sentiment +
          fScore * w.fundamentals +
          tScore * w.technicals +
          vScore * w.valuation) / totalW
      ),
      1,
      99
    );

    let verdictClass = "wait";
    let verdictText = t("verdictWait");
    let verdictColor = "#f59e0b";
    let trancheSplit = [0, 50, 50];
    if (finalScore >= 72) {
      verdictClass = "strong-buy";
      verdictText = t("verdictStrongBuy");
      verdictColor = "#10b981";
      trancheSplit = [45, 35, 20];
    } else if (finalScore >= 58) {
      verdictClass = "accumulate";
      verdictText = t("verdictAccumulate");
      verdictColor = "#14b8a6";
      trancheSplit = [30, 40, 30];
    } else if (finalScore < 42) {
      verdictClass = "avoid";
      verdictText = t("verdictAvoid");
      verdictColor = "#f43f5e";
      trancheSplit = [0, 30, 70];
    }

    if (bullish.length === 0) {
      bullish.push(isHi ? "कंपनी की बुनियादी स्थिति स्थिर है, लेकिन बेहतर भाव का इंतज़ार करें।" : "Core franchise remains stable; wait for better risk-reward entry.");
    }
    if (cautions.length === 0) {
      cautions.push(isHi ? "एकसाथ पूरा पैसा न लगाएं — हमेशा 2–3 किस्तों में खरीदें।" : "Avoid lump-sum buying — always stagger entries across dips.");
    }

    return {
      cfg: stockCfg,
      series: stockSeries,
      tech,
      fund,
      livePe,
      livePb,
      estMcapCr,
      mkt,
      secSeries,
      secTech,
      sec2Series,
      sec2Tech,
      stockNews,
      scores: {
        market: mScore,
        sentiment: sScore,
        fundamentals: fScore,
        technicals: tScore,
        valuation: vScore,
        final: finalScore
      },
      verdictClass,
      verdictText,
      verdictColor,
      trancheSplit,
      bullish,
      cautions
    };
  }

  function scoreColor(val) {
    if (val >= 72) return "#10b981";
    if (val >= 58) return "#14b8a6";
    if (val >= 42) return "#f59e0b";
    return "#f43f5e";
  }

  // -------- Rendering --------
  function renderHeader() {
    document.getElementById("ui-brand-title").textContent = t("brandTitle");
    document.getElementById("ui-brand-sub").textContent = t("brandSub");
    document.getElementById("btn-refresh").textContent = t("refresh");
    document.getElementById("btn-save-log").textContent = t("saveLog");
    document.getElementById("ui-verdict-heading").textContent = t("verdictHeading");
    document.getElementById("ui-disclaimer").textContent = t("disclaimer");
    document.getElementById("ui-custom-lookup-title").textContent = t("customLookupTitle");
    document.getElementById("ui-custom-lookup-sub").textContent = t("customLookupSub");
    document.getElementById("custom-symbol-input").placeholder = state.lang === "hi" ? "SBIN या HDFCBANK" : "SBIN or HDFCBANK";
    document.getElementById("btn-check-custom").textContent = t("checkBtn");
    document.getElementById("ui-journal-title").textContent = t("journalTitle");
    document.getElementById("btn-clear-log").textContent = t("clearLog");
    document.getElementById("btn-lang").textContent = state.lang === "hi" ? "Switch to English" : "हिन्दी में देखें";

    const isLive = state.snapshot && state.snapshot.source === "live";
    const isCloud = state.snapshot && state.snapshot.source === "cloud";
    const dot = document.getElementById("data-status-dot");
    dot.className = "status-dot" + (isLive || isCloud ? "" : " seed");
    document.getElementById("data-status-text").textContent = isLive ? t("liveData") : isCloud ? t("cloudData") : t("seedData");
    document.getElementById("ui-last-updated").textContent = state.snapshot
      ? `${t("updated")}: ${state.snapshot.generatedAt}`
      : "";
  }

  function renderMarketStrip() {
    const indices = state.snapshot.indices || {};
    const defs = [
      { sym: "^NSEI", label: "NIFTY 50" },
      { sym: "^BSESN", label: "SENSEX" },
      { sym: "^NSEBANK", label: "NIFTY BANK" },
      { sym: "^CNXPSUBANK", label: state.lang === "hi" ? "PSU बैंक" : "PSU BANK" },
      { sym: "NIFTY_FIN_SERVICE.NS", label: state.lang === "hi" ? "फाइनेंस सर्विसेज" : "FIN SERVICE" },
      { sym: "^CNXREALTY", label: state.lang === "hi" ? "रियल्टी" : "REALTY" },
      { sym: "^INDIAVIX", label: "INDIA VIX", isVix: true }
    ];

    const strip = document.getElementById("market-strip");
    strip.innerHTML = defs.map((d) => {
      const s = indices[d.sym] || {};
      const chg = Number(s.changePct || 0);
      let cls = chg >= 0 ? "up" : "down";
      if (d.isVix) cls = chg <= 0 ? "up" : "down";
      const arrow = chg > 0 ? "▲" : chg < 0 ? "▼" : "•";
      return `
        <div class="index-card">
          <div class="idx-name">
            <span>${d.label}</span>
            <span class="${cls}">${arrow} ${Math.abs(chg).toFixed(2)}%</span>
          </div>
          <div class="idx-val">${fmtNum(s.price, d.isVix ? 2 : 1)}</div>
          <div class="idx-chg" style="color:var(--text-dim);">
            ${d.isVix
              ? (s.price < 14 ? (state.lang === "hi" ? "शांत बाज़ार" : "Low Fear") : s.price < 19 ? (state.lang === "hi" ? "सामान्य हलचल" : "Moderate") : (state.lang === "hi" ? "ज़्यादा जोखिम" : "High Fear"))
              : `H: ${fmtInt(s.dayHigh)} · L: ${fmtInt(s.dayLow)}`}
          </div>
        </div>
      `;
    }).join("");

    // Mood Banner
    const mkt = computeMarketEnvironment();
    const banner = document.getElementById("mood-banner");
    banner.className = "mood-banner" + (mkt.score >= 60 ? "" : mkt.score >= 44 ? " caution" : " risk");
    const isHi = state.lang === "hi";
    let moodTitle = "";
    let moodDesc = "";
    if (mkt.score >= 62) {
      moodTitle = isHi ? "🟢 आज शेयर मार्केट माहौल अनुकूल है (Supportive Market)" : "🟢 Broader Market Environment Is Supportive";
      moodDesc = isHi
        ? `Nifty 50 (${fmtNum(mkt.nifty.price, 1)}) मजबूत स्तर पर है और India VIX (${fmtNum(mkt.vix, 2)}) नियंत्रण में है। अच्छे फंडामेंटल वाले शेयरों में किस्तों में खरीदारी संभव है।`
        : `Nifty 50 (${fmtNum(mkt.nifty.price, 1)}) is holding up with controlled India VIX (${fmtNum(mkt.vix, 2)}). Staggered accumulation in strong stocks is favorable.`;
    } else if (mkt.score >= 44) {
      moodTitle = isHi ? "🟡 मार्केट माहौल मिला-जुला / सतर्क है (Cautious / Sideways)" : "🟡 Market Environment Is Mixed / Cautious";
      moodDesc = isHi
        ? `Nifty 50 का 1M बदलाव ${fmtNum(mkt.nifty.ret1m, 2)}% है और VIX ${fmtNum(mkt.vix, 2)} है। जल्दबाज़ी में एकमुश्त खरीदारी से बचें — सपोर्ट लेवल के पास थोड़ा-थोड़ा खरीदें।`
        : `Nifty 50 1M move is ${fmtNum(mkt.nifty.ret1m, 2)}% with VIX at ${fmtNum(mkt.vix, 2)}. Prefer buying in small tranches near support levels.`;
    } else {
      moodTitle = isHi ? "🔴 मार्केट में कमज़ोरी / दबाव है (Risk-Off Mood)" : "🔴 Market Is Under Pressure (Risk-Off)";
      moodDesc = isHi
        ? `Nifty ट्रेंड कमज़ोर है और उतार-चढ़ाव बढ़ा हुआ है (VIX ${fmtNum(mkt.vix, 2)})। बड़ी खरीदारी से पहले स्थिरता का इंतज़ार करें।`
        : `Nifty trend is weak and volatility is elevated (VIX ${fmtNum(mkt.vix, 2)}). Wait for stability before heavy buying.`;
    }
    document.getElementById("mood-title").textContent = moodTitle;
    document.getElementById("mood-desc").textContent = moodDesc;
    document.getElementById("mood-score-pill").textContent = `Market Score: ${mkt.score}/100`;
  }

  function renderHeroCards(evals) {
    const grid = document.getElementById("hero-grid");
    const r = 40;
    const circ = 2 * Math.PI * r;
    const isHi = state.lang === "hi";

    grid.innerHTML = evals.map((ev) => {
      const sym = ev.cfg.symbol;
      const isSelected = sym === state.selectedSymbol;
      const chg = Number(ev.series.changePct || 0);
      const chgVal = Number(ev.series.change || 0);
      const dashOffset = circ * (1 - ev.scores.final / 100);
      const name = isHi ? ev.cfg.nameHi : ev.cfg.nameEn;
      const sector = isHi ? ev.cfg.sectorHi : ev.cfg.sectorEn;

      const miniItems = [
        { k: t("fMarket"), v: ev.scores.market },
        { k: t("fSent"), v: ev.scores.sentiment },
        { k: t("fFund"), v: ev.scores.fundamentals },
        { k: t("fTech"), v: ev.scores.technicals },
        { k: t("fVal"), v: ev.scores.valuation }
      ];

      return `
        <div class="verdict-card ${isSelected ? "selected" : ""}" data-symbol="${sym}">
          <div class="verdict-top">
            <div>
              <div class="stock-title">${name}</div>
              <div class="stock-sub">NSE: ${ev.cfg.ticker} · ${sector}</div>
              <div class="price-row">
                <span class="price-big">${fmtRs(ev.tech.price, 2)}</span>
                <span class="price-chg ${chg >= 0 ? "up" : "down"}">
                  ${chg >= 0 ? "▲" : "▼"} ${fmtRs(Math.abs(chgVal), 2)} (${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%)
                </span>
              </div>
              <div class="verdict-badge ${ev.verdictClass}">
                <span>●</span> ${ev.verdictText}
              </div>
            </div>

            <div class="gauge-wrap">
              <svg viewBox="0 0 96 96">
                <circle cx="48" cy="48" r="${r}" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="8"></circle>
                <circle cx="48" cy="48" r="${r}" fill="none" stroke="${ev.verdictColor}" stroke-width="8"
                  stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}"></circle>
              </svg>
              <div class="gauge-center">
                <div class="gauge-score" style="color:${ev.verdictColor}">${ev.scores.final}</div>
                <div class="gauge-label">${t("scoreOutOf")}</div>
              </div>
            </div>
          </div>

          <div class="range52">
            <div class="range52-labels">
              <span>52W Low: ${fmtRs(ev.tech.low52, 1)}</span>
              <span>${fmtNum(ev.tech.drawdown52, 1)}% from High</span>
              <span>52W High: ${fmtRs(ev.tech.high52, 1)}</span>
            </div>
            <div class="range52-track">
              <div class="range52-fill" style="width:${ev.tech.pos52}%"></div>
              <div class="range52-thumb" style="left:${ev.tech.pos52}%"></div>
            </div>
          </div>

          <div class="mini-bars">
            ${miniItems.map((m) => `
              <div class="mini-bar-item">
                <span>${m.k}</span>
                <strong>${m.v}</strong>
                <div class="bar-track">
                  <div class="bar-fill" style="width:${m.v}%; background:${scoreColor(m.v)}"></div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".verdict-card").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedSymbol = el.dataset.symbol;
        renderAll();
      });
    });

    // Tabs
    const tabs = document.getElementById("stock-tabs");
    tabs.innerHTML = evals.map((ev) => {
      const label = isHi ? `${ev.cfg.nameHi} (${ev.cfg.ticker})` : `${ev.cfg.nameEn} (${ev.cfg.ticker})`;
      return `<button class="btn btn-sm ${ev.cfg.symbol === state.selectedSymbol ? "active" : ""}" data-tab="${ev.cfg.symbol}" type="button">${label} — ${ev.scores.final}/100</button>`;
    }).join("");
    tabs.querySelectorAll("[data-tab]").forEach((b) => {
      b.addEventListener("click", () => {
        state.selectedSymbol = b.dataset.tab;
        renderAll();
      });
    });
  }

  function renderWhyBox(ev) {
    const isHi = state.lang === "hi";
    const name = isHi ? ev.cfg.nameHi : ev.cfg.nameEn;
    document.getElementById("why-box").innerHTML = `
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
        <div style="font-size:1rem; font-weight:700;">${name} — ${t("whyTitle")}</div>
        <span class="verdict-badge ${ev.verdictClass}" style="margin-top:0;">${ev.verdictText} (${ev.scores.final}/100)</span>
      </div>
      <div class="why-grid">
        <div class="why-col">
          <h4 class="up">✔ ${t("bullishReasons")}</h4>
          <ul class="why-list">
            ${ev.bullish.map((b) => `<li><span class="up">▸</span><span>${b}</span></li>`).join("")}
          </ul>
        </div>
        <div class="why-col">
          <h4 class="flat">⚠ ${t("cautionReasons")}</h4>
          <ul class="why-list">
            ${ev.cautions.map((c) => `<li><span class="flat">▸</span><span>${c}</span></li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  function drawPriceChart(ev) {
    const canvas = document.getElementById("price-chart");
    const tooltip = document.getElementById("chart-tooltip");
    const legend = document.getElementById("chart-legend");
    const name = state.lang === "hi" ? ev.cfg.nameHi : ev.cfg.nameEn;
    document.getElementById("chart-title").textContent = `${name} — ${t("chartTitle")}`;

    const candlesAll = ev.tech.candles || [];
    if (candlesAll.length < 2) return;
    const count = Math.min(candlesAll.length, state.chartDays);
    const startIdx = candlesAll.length - count;
    const candles = candlesAll.slice(startIdx);
    const sma20 = ev.tech.sma20Arr.slice(startIdx);
    const sma50 = ev.tech.sma50Arr.slice(startIdx);

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    const W = Math.max(300, rect.width);
    const H = 300;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    const padL = 56;
    const padR = 16;
    const padT = 16;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const vals = [];
    candles.forEach((c) => { vals.push(c.h, c.l); });
    sma20.forEach((v) => { if (v !== null) vals.push(v); });
    sma50.forEach((v) => { if (v !== null) vals.push(v); });
    vals.push(ev.tech.s1, ev.tech.r1);

    const minV = Math.min(...vals) * 0.985;
    const maxV = Math.max(...vals) * 1.015;
    const range = maxV - minV || 1;

    const xOf = (i) => padL + (i / (candles.length - 1)) * plotW;
    const yOf = (v) => padT + ((maxV - v) / range) * plotH;

    // Grid lines
    ctx.strokeStyle = "rgba(148,163,184,0.14)";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px Inter, sans-serif";
    ctx.textAlign = "right";
    for (let g = 0; g <= 4; g++) {
      const val = minV + (range * g) / 4;
      const y = yOf(val);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
      ctx.fillText("₹" + val.toFixed(0), padL - 7, y + 4);
    }

    // Volume bars (subtle bottom 20%)
    const maxVol = Math.max(...candles.map((c) => c.v || 0), 1);
    const barW = Math.max(1.5, plotW / candles.length - 1);
    candles.forEach((c, i) => {
      const vh = ((c.v || 0) / maxVol) * (plotH * 0.18);
      const x = xOf(i) - barW / 2;
      const y = padT + plotH - vh;
      ctx.fillStyle = c.c >= c.o ? "rgba(16,185,129,0.22)" : "rgba(244,63,94,0.22)";
      ctx.fillRect(x, y, barW, vh);
    });

    // Support & Resistance dashed lines
    const drawHLine = (val, color, lbl) => {
      const y = yOf(val);
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = color;
      ctx.textAlign = "left";
      ctx.font = "bold 10px Inter, sans-serif";
      ctx.fillText(`${lbl}: ₹${val.toFixed(1)}`, padL + 6, y - 4);
      ctx.restore();
    };
    drawHLine(ev.tech.s1, "#10b981", "S1");
    drawHLine(ev.tech.r1, "#f43f5e", "R1");

    // Area fill under close price
    const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
    grad.addColorStop(0, "rgba(56,189,248,0.28)");
    grad.addColorStop(1, "rgba(56,189,248,0.0)");
    ctx.beginPath();
    candles.forEach((c, i) => {
      const x = xOf(i);
      const y = yOf(c.c);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineTo(xOf(candles.length - 1), padT + plotH);
    ctx.lineTo(xOf(0), padT + plotH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Price line
    ctx.beginPath();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.2;
    candles.forEach((c, i) => {
      const x = xOf(i);
      const y = yOf(c.c);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // SMA lines
    const drawMA = (arr, color) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      let started = false;
      arr.forEach((v, i) => {
        if (v === null) return;
        const x = xOf(i);
        const y = yOf(v);
        if (!started) { ctx.moveTo(x, y); started = true; }
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    };
    drawMA(sma20, "#fbbf24");
    drawMA(sma50, "#a78bfa");

    // X-axis date labels
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px Inter, sans-serif";
    ctx.textAlign = "center";
    const step = Math.max(1, Math.floor(candles.length / 5));
    for (let i = 0; i < candles.length; i += step) {
      ctx.fillText(candles[i].date.slice(5), xOf(i), H - 10);
    }

    legend.innerHTML = `
      <span><span class="legend-dot" style="background:#38bdf8"></span>${state.lang === "hi" ? "क्लोज़ प्राइस" : "Close Price"}</span>
      <span><span class="legend-dot" style="background:#fbbf24"></span>SMA 20: ${fmtRs(ev.tech.sma20, 1)}</span>
      <span><span class="legend-dot" style="background:#a78bfa"></span>SMA 50: ${fmtRs(ev.tech.sma50, 1)}</span>
      <span><span class="legend-dot" style="background:#10b981"></span>Support S1: ${fmtRs(ev.tech.s1, 1)}</span>
      <span><span class="legend-dot" style="background:#f43f5e"></span>Resistance R1: ${fmtRs(ev.tech.r1, 1)}</span>
    `;

    // Hover handler
    canvas.onmousemove = (e) => {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const ratio = clamp((mx - padL) / plotW, 0, 1);
      const idx = Math.round(ratio * (candles.length - 1));
      const c = candles[idx];
      if (!c) return;
      tooltip.style.display = "block";
      const leftPos = Math.min(r.width - 170, Math.max(8, xOf(idx) + 12));
      tooltip.style.left = leftPos + "px";
      tooltip.style.top = "14px";
      tooltip.innerHTML = `
        <div style="font-weight:700; margin-bottom:3px;">${c.date}</div>
        <div>Close: <strong>${fmtRs(c.c, 2)}</strong></div>
        <div style="color:var(--text-muted)">H: ${fmtRs(c.h, 2)} · L: ${fmtRs(c.l, 2)}</div>
        <div style="color:#fbbf24">SMA20: ${sma20[idx] ? fmtRs(sma20[idx], 1) : "--"}</div>
        <div style="color:#a78bfa">SMA50: ${sma50[idx] ? fmtRs(sma50[idx], 1) : "--"}</div>
        <div style="color:var(--text-muted)">Vol: ${fmtInt(c.v)}</div>
      `;
    };
    canvas.onmouseleave = () => {
      tooltip.style.display = "none";
    };
  }

  function renderFactorCards(ev) {
    const isHi = state.lang === "hi";
    const s = ev.scores;

    // 1. Market Environment Card
    const secChg = Number(ev.secSeries && ev.secSeries.changePct || 0);
    const sec2Html = ev.sec2Series
      ? `
        <div class="kv-box">
          <div class="kv-label">${isHi ? "निफ्टी रियल्टी (हाउसिंग डिमांड)" : "Nifty Realty (Housing Proxy)"}</div>
          <div class="kv-val ${ev.sec2Series.changePct >= 0 ? "up" : "down"}">${fmtNum(ev.sec2Series.price, 1)} (${ev.sec2Series.changePct >= 0 ? "+" : ""}${fmtNum(ev.sec2Series.changePct, 2)}%)</div>
          <div class="kv-sub">1M: ${ev.sec2Tech.ret1m >= 0 ? "+" : ""}${fmtNum(ev.sec2Tech.ret1m, 1)}%</div>
        </div>`
      : `
        <div class="kv-box">
          <div class="kv-label">${isHi ? "स्टॉक बनाम निफ्टी (1M Relative)" : "Stock vs Nifty (1M Relative)"}</div>
          <div class="kv-val ${(ev.tech.ret1m - ev.mkt.nifty.ret1m) >= 0 ? "up" : "down"}">${(ev.tech.ret1m - ev.mkt.nifty.ret1m) >= 0 ? "+" : ""}${fmtNum(ev.tech.ret1m - ev.mkt.nifty.ret1m, 2)}%</div>
          <div class="kv-sub">${isHi ? "आउटपरफॉर्मेंस अंतर" : "Outperformance spread"}</div>
        </div>`;

    document.getElementById("card-market-factor").innerHTML = `
      <div class="card-title">
        <span>${t("marketCardTitle")}</span>
        <span class="score-chip" style="color:${scoreColor(s.market)}">${s.market}/100</span>
      </div>
      <div class="kv-grid">
        <div class="kv-box">
          <div class="kv-label">Nifty 50 Trend</div>
          <div class="kv-val ${ev.mkt.nifty.price >= (ev.mkt.nifty.sma50 || 0) ? "up" : "down"}">${ev.mkt.nifty.price >= (ev.mkt.nifty.sma50 || 0) ? (isHi ? "तेज़ी (Bullish)" : "Above 50-DMA") : (isHi ? "दबाव (Below 50-DMA)" : "Below 50-DMA")}</div>
          <div class="kv-sub">SMA50: ${fmtNum(ev.mkt.nifty.sma50, 0)} · 1M: ${fmtNum(ev.mkt.nifty.ret1m, 1)}%</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">India VIX (${isHi ? "डर/जोखिम" : "Volatility"})</div>
          <div class="kv-val ${ev.mkt.vix < 14 ? "up" : ev.mkt.vix < 19 ? "flat" : "down"}">${fmtNum(ev.mkt.vix, 2)}</div>
          <div class="kv-sub">${ev.mkt.vix < 14 ? (isHi ? "कम जोखिम / शांत" : "Low fear") : ev.mkt.vix < 19 ? (isHi ? "मध्यम हलचल" : "Moderate") : (isHi ? "उच्च जोखिम" : "Elevated fear")}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">${isHi ? ev.cfg.sectorIndexLabelHi : ev.cfg.sectorIndexLabelEn}</div>
          <div class="kv-val ${secChg >= 0 ? "up" : "down"}">${fmtNum(ev.secSeries && ev.secSeries.price, 1)} (${secChg >= 0 ? "+" : ""}${fmtNum(secChg, 2)}%)</div>
          <div class="kv-sub">1M: ${ev.secTech.ret1m >= 0 ? "+" : ""}${fmtNum(ev.secTech.ret1m, 1)}% · 3M: ${fmtNum(ev.secTech.ret3m, 1)}%</div>
        </div>
        ${sec2Html}
      </div>
      <div class="kv-box">
        <div class="kv-label">${isHi ? "स्टॉक का रिटर्न इतिहास" : "Stock Return Performance"}</div>
        <div style="display:flex; justify-content:space-between; margin-top:6px; font-size:0.84rem; font-weight:700;">
          <span class="${ev.tech.ret1w >= 0 ? "up" : "down"}">1W: ${ev.tech.ret1w >= 0 ? "+" : ""}${fmtNum(ev.tech.ret1w, 1)}%</span>
          <span class="${ev.tech.ret1m >= 0 ? "up" : "down"}">1M: ${ev.tech.ret1m >= 0 ? "+" : ""}${fmtNum(ev.tech.ret1m, 1)}%</span>
          <span class="${ev.tech.ret3m >= 0 ? "up" : "down"}">3M: ${ev.tech.ret3m >= 0 ? "+" : ""}${fmtNum(ev.tech.ret3m, 1)}%</span>
          <span class="${ev.tech.ret6m >= 0 ? "up" : "down"}">6M: ${ev.tech.ret6m >= 0 ? "+" : ""}${fmtNum(ev.tech.ret6m, 1)}%</span>
        </div>
      </div>
    `;

    // 2. News Sentiment Card
    const newsObj = state.newsScope === "market" ? ev.mkt.marketNews : ev.stockNews;
    const articles = newsObj.articles || [];
    const totalN = newsObj.total || articles.length || 1;
    const pPct = Math.round(((newsObj.positive || 0) / totalN) * 100);
    const nPct = Math.round(((newsObj.negative || 0) / totalN) * 100);
    const uPct = Math.max(0, 100 - pPct - nPct);

    document.getElementById("card-sentiment-factor").innerHTML = `
      <div class="card-title">
        <span>${t("sentCardTitle")}</span>
        <span class="score-chip" style="color:${scoreColor(s.sentiment)}">${s.sentiment}/100</span>
      </div>
      <div style="display:flex; gap:6px; margin-bottom:10px;">
        <button class="btn btn-sm ${state.newsScope === "stock" ? "active" : ""}" id="btn-news-stock" type="button">${t("stockNewsTab")} (${ev.stockNews.sentimentIndex})</button>
        <button class="btn btn-sm ${state.newsScope === "market" ? "active" : ""}" id="btn-news-market" type="button">${t("marketNewsTab")} (${ev.mkt.marketNews.sentimentIndex})</button>
      </div>
      <div class="sent-summary">
        <div style="font-size:0.8rem;">
          <span class="pill positive">+${newsObj.positive || 0} ${isHi ? "पॉजिटिव" : "Positive"}</span>
          <span class="pill neutral">${newsObj.neutral || 0} ${isHi ? "न्यूट्रल" : "Neutral"}</span>
          <span class="pill negative">-${newsObj.negative || 0} ${isHi ? "नेगेटिव" : "Negative"}</span>
        </div>
        <div class="holding-bar" style="width:100%; height:8px; margin:4px 0 0;">
          <div style="width:${pPct}%; background:var(--green);"></div>
          <div style="width:${uPct}%; background:var(--text-dim);"></div>
          <div style="width:${nPct}%; background:var(--red);"></div>
        </div>
      </div>
      <div class="news-list">
        ${articles.length
          ? articles.map((a) => `
              <div class="news-item">
                <a href="${a.link}" target="_blank" rel="noopener noreferrer">${a.title}</a>
                <div class="news-meta">
                  <span>${a.source || "News"} · ${a.pubDate || ""}</span>
                  <span class="pill ${a.sentiment}">${a.sentiment === "positive" ? (isHi ? "सकारात्मक" : "Positive") : a.sentiment === "negative" ? (isHi ? "नकारात्मक" : "Negative") : (isHi ? "सामान्य" : "Neutral")}</span>
                </div>
              </div>
            `).join("")
          : `<div class="brand-sub">${isHi ? "लाइव न्यूज़ लोड करने के लिए सर्वर चलाकर रिफ्रेश करें।" : "Run local server and refresh to load live headlines."}</div>`}
      </div>
    `;
    document.getElementById("btn-news-stock").onclick = () => { state.newsScope = "stock"; renderFactorCards(ev); };
    document.getElementById("btn-news-market").onclick = () => { state.newsScope = "market"; renderFactorCards(ev); };

    // 3. Company Profile & Fundamentals Card
    const f = ev.fund;
    const p = ev.cfg.profile;
    document.getElementById("card-fundamental-factor").innerHTML = `
      <div class="card-title">
        <span>${t("fundCardTitle")}</span>
        <div style="display:flex; gap:6px; align-items:center;">
          <button class="btn btn-sm" id="btn-edit-fund" type="button">✎ ${t("editResults")}</button>
          <span class="score-chip" style="color:${scoreColor(s.fundamentals)}">${s.fundamentals}/100</span>
        </div>
      </div>
      <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:10px;">
        ${isHi ? p.summaryHi : p.summaryEn}
        <span style="display:inline-block; margin-left:6px; color:var(--accent); font-weight:600;">[${f.asOfQuarter || "Latest"}]</span>
      </div>
      <div class="kv-grid">
        <div class="kv-box">
          <div class="kv-label">${isHi ? "लाइव P/E रेशियो" : "Live P/E Ratio"}</div>
          <div class="kv-val">${fmtNum(ev.livePe, 1)}x</div>
          <div class="kv-sub">${isHi ? "सेक्टर औसत" : "Sector avg"}: ${f.sectorAvgPe}x · EPS: ₹${f.epsTtm}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">${isHi ? "लाइव P/B रेशियो" : "Live P/B Ratio"}</div>
          <div class="kv-val">${fmtNum(ev.livePb, 2)}x</div>
          <div class="kv-sub">BVPS: ₹${f.bookValue} · MCap: ₹${fmtInt(ev.estMcapCr)} Cr</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">ROE / ${isHi ? "डिविडेंड" : "Dividend"}</div>
          <div class="kv-val">${fmtNum(f.roe, 1)}% / ${fmtNum(f.dividendYield, 2)}%</div>
          <div class="kv-sub">${isHi ? "शेयरधारक रिटर्न" : "Return on Equity"}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">${isHi ? "असेट क्वालिटी (GNPA / NNPA)" : "Asset Quality (GNPA / NNPA)"}</div>
          <div class="kv-val ${f.gnpa <= 2 ? "up" : "flat"}">${fmtNum(f.gnpa, 2)}% / ${fmtNum(f.nnpa, 2)}%</div>
          <div class="kv-sub">${isHi ? "कम NPA = बेहतर सुरक्षा" : "Lower NPA = healthier book"}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">${isHi ? "मुनाफा ग्रोथ (YoY)" : "Net Profit Growth (YoY)"}</div>
          <div class="kv-val ${f.profitGrowthYoY >= 10 ? "up" : "flat"}">+${fmtNum(f.profitGrowthYoY, 1)}%</div>
          <div class="kv-sub">NII Growth: +${fmtNum(f.niiGrowthYoY, 1)}%</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">${ev.cfg.ticker === "BAJAJHFL" ? (isHi ? "AUM ग्रोथ (YoY)" : "AUM Growth (YoY)") : (isHi ? "बिज़नेस ग्रोथ / NIM" : "Business Growth / NIM")}</div>
          <div class="kv-val up">+${fmtNum(f.businessGrowthYoY, 1)}%</div>
          <div class="kv-sub">NIM: ${fmtNum(f.nim, 2)}%${f.casaRatio ? ` · CASA: ${f.casaRatio}%` : ""}</div>
        </div>
      </div>

      <div style="font-size:0.74rem; color:var(--text-muted); margin-top:4px;">${isHi ? "शेयरहोल्डिंग पैटर्न (Shareholding)" : "Shareholding Pattern"}</div>
      <div class="holding-bar">
        <div style="width:${f.promoterHold}%; background:#38bdf8;"></div>
        <div style="width:${f.diiHold}%; background:#10b981;"></div>
        <div style="width:${f.fiiHold}%; background:#a78bfa;"></div>
        <div style="width:${f.retailHold}%; background:#f59e0b;"></div>
      </div>
      <div class="holding-legend">
        <span>● Promoter: ${f.promoterHold}%</span>
        <span>● DII: ${f.diiHold}%</span>
        <span>● FII: ${f.fiiHold}%</span>
        <span>● Retail: ${f.retailHold}%</span>
      </div>

      <div class="pro-con-grid">
        <div class="mini-box">
          <strong class="up">✔ ${isHi ? "कंपनी की ताकत" : "Key Strengths"}</strong>
          <ul>${(isHi ? p.strengthsHi : p.strengthsEn).map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
        <div class="mini-box">
          <strong class="flat">⚠ ${isHi ? "मुख्य जोखिम" : "Key Risks"}</strong>
          <ul>${(isHi ? p.risksHi : p.risksEn).map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      </div>
    `;
    document.getElementById("btn-edit-fund").onclick = () => openFundModal(ev.cfg);

    // 4. Technical Timing Card
    const te = ev.tech;
    const rsiStatus = te.rsi < 32 ? (isHi ? "ओवरसोल्ड (बाउंस मौका)" : "Oversold")
      : te.rsi <= 48 ? (isHi ? "खरीद अनुकूल" : "Accumulate Zone")
      : te.rsi <= 68 ? (isHi ? "सामान्य" : "Neutral")
      : (isHi ? "ओवरबॉट (महंगा)" : "Overbought");

    document.getElementById("card-technical-factor").innerHTML = `
      <div class="card-title">
        <span>${t("techCardTitle")}</span>
        <span class="score-chip" style="color:${scoreColor(s.technicals)}">${s.technicals}/100</span>
      </div>
      <div class="kv-grid">
        <div class="kv-box">
          <div class="kv-label">RSI (14)</div>
          <div class="kv-val ${te.rsi <= 48 ? "up" : te.rsi > 68 ? "down" : "flat"}">${fmtNum(te.rsi, 1)}</div>
          <div class="kv-sub">${rsiStatus}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">MACD Histogram</div>
          <div class="kv-val ${te.macdHist >= 0 ? "up" : "down"}">${te.macdHist >= 0 ? "+" : ""}${fmtNum(te.macdHist, 2)}</div>
          <div class="kv-sub">MACD: ${fmtNum(te.macdVal, 2)} · Sig: ${fmtNum(te.signalVal, 2)}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">SMA 20 / SMA 50</div>
          <div class="kv-val">${fmtRs(te.sma20, 1)} / ${fmtRs(te.sma50, 1)}</div>
          <div class="kv-sub">${te.price >= (te.sma20 || 0) ? "▲ Above SMA20" : "▼ Below SMA20"}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">SMA 200 (${isHi ? "लॉन्ग-टर्म ट्रेंड" : "Long-Term Trend"})</div>
          <div class="kv-val ${te.price >= (te.sma200 || 0) ? "up" : "down"}">${fmtRs(te.sma200, 1)}</div>
          <div class="kv-sub">${te.price >= (te.sma200 || 0) ? (isHi ? "ट्रेंड मजबूत" : "Bullish structure") : (isHi ? "कमज़ोर ट्रेंड" : "Below 200-DMA")}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">Bollinger Band Position</div>
          <div class="kv-val">${fmtNum(te.bbPos, 0)}%</div>
          <div class="kv-sub">L: ${fmtRs(te.bbLower, 1)} · U: ${fmtRs(te.bbUpper, 1)}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">${isHi ? "वॉल्यूम अनुपात (vs 20D Avg)" : "Volume Ratio (vs 20D Avg)"}</div>
          <div class="kv-val ${te.volRatio >= 1.2 ? "up" : ""}">${fmtNum(te.volRatio, 2)}x</div>
          <div class="kv-sub">${te.volRatio >= 1.3 ? (isHi ? "मजबूत वॉल्यूम गतिविधि" : "High activity") : (isHi ? "सामान्य वॉल्यूम" : "Normal volume")}</div>
        </div>
      </div>

      <div style="font-size:0.78rem; font-weight:700; margin-top:12px;">
        ${isHi ? "सपोर्ट और रेजिस्टेंस लेवल (20-दिन Pivot)" : "Support & Resistance Ladder (20D Pivot)"}
      </div>
      <div class="sr-ladder">
        <div class="sr-step"><div class="lbl up">S2</div><div class="val">${fmtRs(te.s2, 1)}</div></div>
        <div class="sr-step"><div class="lbl up">S1</div><div class="val">${fmtRs(te.s1, 1)}</div></div>
        <div class="sr-step"><div class="lbl">Pivot</div><div class="val">${fmtRs(te.pivot, 1)}</div></div>
        <div class="sr-step"><div class="lbl down">R1</div><div class="val">${fmtRs(te.r1, 1)}</div></div>
        <div class="sr-step"><div class="lbl down">R2</div><div class="val">${fmtRs(te.r2, 1)}</div></div>
      </div>
    `;
  }

  function renderCalculator(ev) {
    const sym = ev.cfg.symbol;
    const defaults = (state.snapshot.config && state.snapshot.config.portfolio && state.snapshot.config.portfolio[sym]) || { qty: 10, avgPrice: ev.tech.price, buyBudget: 10000 };
    const p = state.portfolio[sym] || { ...defaults };
    const isHi = state.lang === "hi";

    const curPrice = ev.tech.price;
    const qty = Math.max(0, Number(p.qty) || 0);
    const avgP = Math.max(0, Number(p.avgPrice) || 0);
    const budget = Math.max(0, Number(p.buyBudget) || 0);

    const invested = qty * avgP;
    const curVal = qty * curPrice;
    const pnl = curVal - invested;
    const pnlPct = invested > 0 ? (pnl / invested) * 100 : 0;

    const addQty = curPrice > 0 ? Math.floor(budget / curPrice) : 0;
    const addCost = addQty * curPrice;
    const newQty = qty + addQty;
    const newAvg = newQty > 0 ? (invested + addCost) / newQty : curPrice;

    const [p1, p2, p3] = ev.trancheSplit;
    const t1Amt = Math.round((budget * p1) / 100);
    const t2Amt = Math.round((budget * p2) / 100);
    const t3Amt = Math.max(0, budget - t1Amt - t2Amt);

    document.getElementById("card-calculator").innerHTML = `
      <div class="card-title">
        <span>${t("calcTitle")}</span>
        <span class="score-chip">${ev.cfg.ticker}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${t("qtyHeld")}</label>
          <input id="inp-qty" type="number" min="0" value="${qty}" />
        </div>
        <div class="field">
          <label>${t("avgBuyPrice")}</label>
          <input id="inp-avg" type="number" min="0" step="0.5" value="${avgP}" />
        </div>
        <div class="field">
          <label>${t("buyBudget")}</label>
          <input id="inp-budget" type="number" min="0" step="500" value="${budget}" />
        </div>
      </div>

      <div class="kv-grid">
        <div class="kv-box">
          <div class="kv-label">${isHi ? "मौजूदा प्रॉफिट / लॉस" : "Current P&L"}</div>
          <div class="kv-val ${pnl >= 0 ? "up" : "down"}">${pnl >= 0 ? "+" : ""}${fmtRs(pnl, 0)} (${pnlPct >= 0 ? "+" : ""}${fmtNum(pnlPct, 1)}%)</div>
          <div class="kv-sub">${isHi ? "निवेशित" : "Invested"}: ${fmtRs(invested, 0)}</div>
        </div>
        <div class="kv-box">
          <div class="kv-label">${isHi ? "आज खरीदने पर नया औसत भाव" : "New Avg Price After Buy"}</div>
          <div class="kv-val">${fmtRs(newAvg, 2)}</div>
          <div class="kv-sub">${addQty} ${isHi ? "नए शेयर जुड़ेंगे · कुल" : "shares added · Total"}: ${newQty}</div>
        </div>
      </div>

      <div class="plan-box">
        <strong>${isHi ? "स्मार्ट 3-किस्त खरीदारी प्लान (सिग्नल आधारित)" : "Suggested 3-Step Staggered Buy Plan"}</strong>
        <div class="plan-steps">
          <div class="plan-step">
            <div class="kv-label">${isHi ? `किस्त 1 (${p1}%) — आज` : `Tranche 1 (${p1}%) — Now`}</div>
            <div style="font-weight:800; margin-top:2px;">${fmtRs(t1Amt, 0)}</div>
            <div class="kv-sub">@ ~${fmtRs(curPrice, 1)}</div>
          </div>
          <div class="plan-step">
            <div class="kv-label">${isHi ? `किस्त 2 (${p2}%) — S1 पर` : `Tranche 2 (${p2}%) — Near S1`}</div>
            <div style="font-weight:800; margin-top:2px;">${fmtRs(t2Amt, 0)}</div>
            <div class="kv-sub">@ ~${fmtRs(ev.tech.s1, 1)}</div>
          </div>
          <div class="plan-step">
            <div class="kv-label">${isHi ? `किस्त 3 (${p3}%) — S2 पर` : `Tranche 3 (${p3}%) — Near S2`}</div>
            <div style="font-weight:800; margin-top:2px;">${fmtRs(t3Amt, 0)}</div>
            <div class="kv-sub">@ ~${fmtRs(ev.tech.s2, 1)}</div>
          </div>
        </div>
        <div style="margin-top:9px; font-size:0.78rem; color:var(--text-muted); display:flex; flex-wrap:wrap; gap:12px;">
          <span>${isHi ? "संभावित टार्गेट (नए औसत से):" : "Targets vs New Avg:"}</span>
          <span class="up">+10%: ${fmtRs(newAvg * 1.1, 1)} (+${fmtRs(newAvg * 0.1 * newQty, 0)})</span>
          <span class="up">+15%: ${fmtRs(newAvg * 1.15, 1)} (+${fmtRs(newAvg * 0.15 * newQty, 0)})</span>
          <span class="up">+25%: ${fmtRs(newAvg * 1.25, 1)} (+${fmtRs(newAvg * 0.25 * newQty, 0)})</span>
        </div>
      </div>
    `;

    const bind = (id, key) => {
      document.getElementById(id).addEventListener("change", (e) => {
        state.portfolio[sym] = {
          ...p,
          [key]: Number(e.target.value) || 0
        };
        persistState();
        renderCalculator(ev);
      });
    };
    bind("inp-qty", "qty");
    bind("inp-avg", "avgPrice");
    bind("inp-budget", "buyBudget");
  }

  function renderWeightsCard() {
    const w = state.weights;
    const isHi = state.lang === "hi";
    const rows = [
      { key: "market", label: isHi ? "शेयर मार्केट माहौल" : "Market Environment" },
      { key: "sentiment", label: isHi ? "न्यूज़ और सेंटीमेंट" : "News Sentiment" },
      { key: "fundamentals", label: isHi ? "कंपनी फंडामेंटल" : "Company Fundamentals" },
      { key: "technicals", label: isHi ? "टेक्निकल इंडिकेटर्स" : "Technical Timing" },
      { key: "valuation", label: isHi ? "वैल्यूएशन / 52W ज़ोन" : "Valuation / 52W Zone" }
    ];

    document.getElementById("card-weights").innerHTML = `
      <div class="card-title">
        <span>${t("weightsTitle")}</span>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">
        <button class="btn btn-sm" id="preset-safe" type="button">${t("presetSafe")}</button>
        <button class="btn btn-sm" id="preset-bal" type="button">${t("presetBalanced")}</button>
        <button class="btn btn-sm" id="preset-growth" type="button">${t("presetGrowth")}</button>
      </div>
      ${rows.map((r) => `
        <div class="slider-row">
          <div class="slider-head">
            <span>${r.label}</span>
            <strong>${w[r.key]}%</strong>
          </div>
          <input type="range" min="0" max="50" step="5" value="${w[r.key]}" data-wkey="${r.key}" />
        </div>
      `).join("")}
      <div class="brand-sub">${isHi ? "स्लाइडर बदलते ही दोनों शेयरों का स्कोर तुरंत री-कैलकुलेट होता है।" : "Adjusting sliders recalculates both stock scores immediately."}</div>
    `;

    document.querySelectorAll("[data-wkey]").forEach((el) => {
      el.addEventListener("input", (e) => {
        state.weights[e.target.dataset.wkey] = Number(e.target.value);
        persistState();
        renderAll();
      });
    });

    const applyPreset = (p) => {
      state.weights = { ...p };
      persistState();
      renderAll();
    };
    document.getElementById("preset-safe").onclick = () => applyPreset({ market: 15, sentiment: 10, fundamentals: 40, technicals: 15, valuation: 20 });
    document.getElementById("preset-bal").onclick = () => applyPreset({ market: 20, sentiment: 20, fundamentals: 25, technicals: 25, valuation: 10 });
    document.getElementById("preset-growth").onclick = () => applyPreset({ market: 20, sentiment: 25, fundamentals: 15, technicals: 30, valuation: 10 });
  }

  function renderJournal() {
    const isHi = state.lang === "hi";
    document.getElementById("journal-head").innerHTML = `
      <th>${isHi ? "तारीख" : "Date"}</th>
      <th>${isHi ? "शेयर" : "Stock"}</th>
      <th>${isHi ? "भाव (₹)" : "Price"}</th>
      <th>${isHi ? "निफ्टी" : "Nifty"}</th>
      <th>${isHi ? "सेंटीमेंट" : "Sentiment"}</th>
      <th>${isHi ? "कुल स्कोर" : "Score"}</th>
      <th>${isHi ? "सिग्नल" : "Verdict"}</th>
    `;
    const body = document.getElementById("journal-body");
    if (!state.journal.length) {
      body.innerHTML = `<tr><td colspan="7" style="color:var(--text-muted); text-align:center; padding:18px;">${t("noLog")}</td></tr>`;
      return;
    }
    body.innerHTML = state.journal.map((j) => `
      <tr>
        <td>${j.date}</td>
        <td><strong>${j.ticker}</strong></td>
        <td>${fmtRs(j.price, 2)}</td>
        <td>${fmtNum(j.nifty, 0)}</td>
        <td>${j.sentiment}/100</td>
        <td><strong style="color:${scoreColor(j.score)}">${j.score}/100</strong></td>
        <td><span class="verdict-badge ${j.verdictClass}" style="margin:0; padding:3px 9px; font-size:0.74rem;">${j.verdict}</span></td>
      </tr>
    `).join("");
  }

  function openFundModal(cfg) {
    const f = getEffectiveFundamentals(cfg);
    const isHi = state.lang === "hi";
    document.getElementById("modal-title").textContent = `${isHi ? cfg.nameHi : cfg.nameEn} — ${t("modalTitle")}`;
    document.getElementById("modal-sub").textContent = t("modalSub");
    document.getElementById("btn-reset-fund").textContent = t("resetDef");
    document.getElementById("btn-save-fund").textContent = t("saveRecalc");

    const fields = [
      { key: "asOfQuarter", label: "Quarter Label", type: "text" },
      { key: "epsTtm", label: "EPS (TTM ₹)", type: "number" },
      { key: "bookValue", label: "Book Value (₹)", type: "number" },
      { key: "roe", label: "ROE (%)", type: "number" },
      { key: "gnpa", label: "GNPA (%)", type: "number" },
      { key: "nnpa", label: "NNPA (%)", type: "number" },
      { key: "nim", label: "NIM (%)", type: "number" },
      { key: "profitGrowthYoY", label: "Net Profit Growth YoY (%)", type: "number" },
      { key: "niiGrowthYoY", label: "NII Growth YoY (%)", type: "number" },
      { key: "businessGrowthYoY", label: "Business / AUM Growth (%)", type: "number" },
      { key: "dividendYield", label: "Dividend Yield (%)", type: "number" },
      { key: "promoterHold", label: "Promoter Holding (%)", type: "number" }
    ];

    document.getElementById("modal-fields").innerHTML = fields.map((fld) => `
      <div class="field">
        <label>${fld.label}</label>
        <input data-fkey="${fld.key}" type="${fld.type}" step="0.01" value="${f[fld.key] ?? ""}" />
      </div>
    `).join("");

    const modal = document.getElementById("fund-modal");
    modal.classList.add("open");

    document.getElementById("btn-save-fund").onclick = () => {
      const updated = {};
      modal.querySelectorAll("[data-fkey]").forEach((inp) => {
        const k = inp.dataset.fkey;
        updated[k] = inp.type === "number" ? Number(inp.value) : inp.value;
      });
      state.customFundamentals[cfg.symbol] = updated;
      persistState();
      modal.classList.remove("open");
      renderAll();
      showToast(t("savedToast"));
    };

    document.getElementById("btn-reset-fund").onclick = () => {
      delete state.customFundamentals[cfg.symbol];
      persistState();
      modal.classList.remove("open");
      renderAll();
      showToast(t("savedToast"));
    };
  }

  function renderAll() {
    if (!state.snapshot || !state.snapshot.config) return;
    renderHeader();
    renderMarketStrip();
    const stocksCfg = state.snapshot.config.stocks || [];
    const evals = stocksCfg.map(evaluateStock);
    renderHeroCards(evals);

    const active = evals.find((e) => e.cfg.symbol === state.selectedSymbol) || evals[0];
    if (active) {
      renderWhyBox(active);
      drawPriceChart(active);
      renderFactorCards(active);
      renderCalculator(active);
    }
    renderWeightsCard();
    renderJournal();
  }

  function reloadSeedScript() {
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = `./snapshot_seed.js?t=${Date.now()}`;
      s.onload = () => resolve(Boolean(window.SHARESAATHI_SEED));
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }

  async function fetchSnapshot(forceRefresh = false) {
    const btn = document.getElementById("btn-refresh");
    btn.disabled = true;
    const isStaticHost = location.hostname.endsWith("github.io") || location.protocol === "file:";
    try {
      if (isStaticHost) {
        if (forceRefresh) {
          const ok = await reloadSeedScript();
          if (ok && window.SHARESAATHI_SEED) {
            state.snapshot = window.SHARESAATHI_SEED;
            showToast(state.lang === "hi" ? "ताज़ा क्लाउड स्नैपशॉट लोड हो गया!" : "Latest cloud snapshot loaded!");
          } else {
            showToast(t("offlineToast"));
          }
        } else if (window.SHARESAATHI_SEED) {
          state.snapshot = window.SHARESAATHI_SEED;
        }
        state.isServerConnected = false;
        return;
      }
      const url = forceRefresh ? "/api/snapshot?refresh=1" : "/api/snapshot";
      const resp = await fetch(url, { cache: "no-store" });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const data = await resp.json();
      state.snapshot = data;
      state.isServerConnected = true;
      if (data.userState) mergeServerUserState(data.userState);
      if (forceRefresh) showToast(t("refreshedToast"));
    } catch (_) {
      state.isServerConnected = false;
      if (forceRefresh) await reloadSeedScript();
      if (window.SHARESAATHI_SEED) {
        state.snapshot = window.SHARESAATHI_SEED;
      }
      if (forceRefresh) showToast(t("offlineToast"));
    } finally {
      btn.disabled = false;
      renderAll();
    }
  }

  // -------- Bind Global Events --------
  function bindEvents() {
    document.getElementById("btn-refresh").addEventListener("click", () => fetchSnapshot(true));
    document.getElementById("btn-lang").addEventListener("click", () => {
      state.lang = state.lang === "hi" ? "en" : "hi";
      persistState();
      renderAll();
    });

    document.getElementById("btn-save-log").addEventListener("click", () => {
      if (!state.snapshot) return;
      const evals = (state.snapshot.config.stocks || []).map(evaluateStock);
      const stamp = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
      evals.forEach((ev) => {
        state.journal.unshift({
          date: stamp,
          ticker: ev.cfg.ticker,
          price: ev.tech.price,
          nifty: ev.mkt.nifty.price,
          sentiment: ev.scores.sentiment,
          score: ev.scores.final,
          verdict: ev.verdictText,
          verdictClass: ev.verdictClass
        });
      });
      state.journal = state.journal.slice(0, 60);
      persistState();
      renderJournal();
      showToast(t("logSavedToast"));
    });

    document.getElementById("btn-clear-log").addEventListener("click", () => {
      state.journal = [];
      persistState();
      renderJournal();
    });

    document.querySelectorAll(".tf-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".tf-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.chartDays = Number(b.dataset.tf);
        const evals = (state.snapshot.config.stocks || []).map(evaluateStock);
        const active = evals.find((e) => e.cfg.symbol === state.selectedSymbol) || evals[0];
        if (active) drawPriceChart(active);
      });
    });

    document.getElementById("btn-close-modal").addEventListener("click", () => {
      document.getElementById("fund-modal").classList.remove("open");
    });
    document.getElementById("fund-modal").addEventListener("click", (e) => {
      if (e.target.id === "fund-modal") e.target.classList.remove("open");
    });

    document.getElementById("btn-check-custom").addEventListener("click", async () => {
      const sym = document.getElementById("custom-symbol-input").value.trim().toUpperCase();
      const out = document.getElementById("custom-symbol-result");
      if (!sym) return;
      out.textContent = t("loading");
      try {
        const resp = await fetch(`/api/stock?symbol=${encodeURIComponent(sym)}`);
        const d = await resp.json();
        if (!d.ok) throw new Error(d.error || "Not found");
        const te = analyzeSeries(d);
        const chgCls = d.changePct >= 0 ? "up" : "down";
        out.innerHTML = `<strong>${d.shortName || d.symbol}</strong>: ${fmtRs(d.price, 2)} <span class="${chgCls}">(${d.changePct >= 0 ? "+" : ""}${fmtNum(d.changePct, 2)}%)</span> · RSI(14): <strong>${fmtNum(te.rsi, 1)}</strong> · SMA50: ${fmtRs(te.sma50, 1)} · 52W: ${fmtRs(te.low52, 0)}–${fmtRs(te.high52, 0)}`;
      } catch (err) {
        const isStaticHost = location.hostname.endsWith("github.io") || location.protocol === "file:";
        out.textContent = isStaticHost
          ? (state.lang === "hi"
              ? "अन्य NSE शेयर का लाइव डेटा देखने के लिए कंप्यूटर पर Start_ShareSaathi.bat चलाएँ (मोबाइल लिंक पर Indian Bank और Bajaj Housing ऑटो-अपडेट होते रहते हैं)।"
              : "Quick Check for extra symbols needs the local PC server (Start_ShareSaathi.bat). On the mobile link, Indian Bank & Bajaj Housing auto-update.")
          : (state.lang === "hi"
              ? "लाइव सर्वर चालू करें (Start_ShareSaathi.bat) तभी अन्य शेयर चेक होंगे।"
              : "Start local server (Start_ShareSaathi.bat) to query custom NSE stocks.");
      }
    });

    window.addEventListener("resize", () => {
      if (!state.snapshot) return;
      const evals = (state.snapshot.config.stocks || []).map(evaluateStock);
      const active = evals.find((e) => e.cfg.symbol === state.selectedSymbol) || evals[0];
      if (active) drawPriceChart(active);
    });
  }

  // -------- Boot --------
  loadLocalPrefs();
  bindEvents();
  if (window.SHARESAATHI_SEED) {
    state.snapshot = window.SHARESAATHI_SEED;
    if (window.SHARESAATHI_SEED.config && window.SHARESAATHI_SEED.config.weights && !localStorage.getItem(STORAGE_KEY)) {
      state.weights = { ...window.SHARESAATHI_SEED.config.weights };
    }
    renderAll();
  }
  fetchSnapshot(false);
})();

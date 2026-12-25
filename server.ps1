param(
    [int]$Port = 8090,
    [switch]$GenerateSeedOnly
)

$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$BaseDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PublicDir = Join-Path $BaseDir "public"
$DataDir = Join-Path $BaseDir "data"
$ConfigPath = Join-Path $DataDir "config.json"
$UserStatePath = Join-Path $DataDir "user_state.json"

$script:Cache = @{}

function Read-JsonFile {
    param([string]$Path, $Fallback)
    if (Test-Path $Path) {
        try {
            $raw = [System.IO.File]::ReadAllText($Path, [System.Text.Encoding]::UTF8)
            return $raw | ConvertFrom-Json
        } catch {
            return $Fallback
        }
    }
    return $Fallback
}

function Write-JsonFile {
    param([string]$Path, $Object)
    $dir = Split-Path -Parent $Path
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    $json = $Object | ConvertTo-Json -Depth 12
    [System.IO.File]::WriteAllText($Path, $json, [System.Text.Encoding]::UTF8)
}

function Get-CachedValue {
    param([string]$Key, [int]$TtlSeconds, [scriptblock]$Fetcher)
    $now = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
    if ($script:Cache.ContainsKey($Key)) {
        $entry = $script:Cache[$Key]
        if (($now - $entry.ts) -lt $TtlSeconds) {
            return $entry.data
        }
    }
    $val = & $Fetcher
    if ($null -ne $val) {
        $script:Cache[$Key] = @{ ts = $now; data = $val }
    }
    return $val
}

function Fetch-YahooChart {
    param([string]$Symbol, [string]$Range = "1y")
    $cacheKey = "chart_${Symbol}_${Range}"
    return Get-CachedValue -Key $cacheKey -TtlSeconds 120 -Fetcher {
        try {
            $enc = [uri]::EscapeDataString($Symbol)
            $url = "https://query1.finance.yahoo.com/v8/finance/chart/${enc}?range=${Range}&interval=1d"
            $resp = Invoke-RestMethod -Uri $url -Headers @{ "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" } -TimeoutSec 12
            $res = $resp.chart.result[0]
            $meta = $res.meta
            $timestamps = $res.timestamp
            $quote = $res.indicators.quote[0]
            $candles = New-Object System.Collections.Generic.List[object]

            for ($i = 0; $i -lt $timestamps.Count; $i++) {
                $c = $quote.close[$i]
                if ($null -eq $c) { continue }
                $dt = [DateTimeOffset]::FromUnixTimeSeconds([long]$timestamps[$i]).ToOffset([TimeSpan]::FromHours(5.5))
                $o = if ($null -ne $quote.open[$i]) { [Math]::Round([double]$quote.open[$i], 2) } else { [Math]::Round([double]$c, 2) }
                $h = if ($null -ne $quote.high[$i]) { [Math]::Round([double]$quote.high[$i], 2) } else { [Math]::Round([double]$c, 2) }
                $l = if ($null -ne $quote.low[$i]) { [Math]::Round([double]$quote.low[$i], 2) } else { [Math]::Round([double]$c, 2) }
                $v = if ($null -ne $quote.volume[$i]) { [long]$quote.volume[$i] } else { 0 }
                $candles.Add([ordered]@{
                    date = $dt.ToString("yyyy-MM-dd")
                    o = $o
                    h = $h
                    l = $l
                    c = [Math]::Round([double]$c, 2)
                    v = $v
                })
            }

            $price = [Math]::Round([double]$meta.regularMarketPrice, 2)
            $prevClose = if ($candles.Count -ge 2) { [double]$candles[$candles.Count - 2].c } elseif ($null -ne $meta.chartPreviousClose) { [double]$meta.chartPreviousClose } else { $price }
            $change = [Math]::Round($price - $prevClose, 2)
            $changePct = if ($prevClose -gt 0) { [Math]::Round(($change / $prevClose) * 100, 2) } else { 0 }

            return [ordered]@{
                symbol = $meta.symbol
                shortName = $meta.shortName
                currency = $meta.currency
                exchange = $meta.exchangeName
                price = $price
                prevClose = [Math]::Round($prevClose, 2)
                change = $change
                changePct = $changePct
                dayHigh = if ($null -ne $meta.regularMarketDayHigh) { [Math]::Round([double]$meta.regularMarketDayHigh, 2) } else { $price }
                dayLow = if ($null -ne $meta.regularMarketDayLow) { [Math]::Round([double]$meta.regularMarketDayLow, 2) } else { $price }
                fiftyTwoWeekHigh = if ($null -ne $meta.fiftyTwoWeekHigh) { [Math]::Round([double]$meta.fiftyTwoWeekHigh, 2) } else { $price }
                fiftyTwoWeekLow = if ($null -ne $meta.fiftyTwoWeekLow) { [Math]::Round([double]$meta.fiftyTwoWeekLow, 2) } else { $price }
                regularMarketVolume = if ($null -ne $meta.regularMarketVolume) { [long]$meta.regularMarketVolume } else { 0 }
                marketTime = if ($null -ne $meta.regularMarketTime) { [DateTimeOffset]::FromUnixTimeSeconds([long]$meta.regularMarketTime).ToOffset([TimeSpan]::FromHours(5.5)).ToString("yyyy-MM-dd HH:mm IST") } else { "" }
                candles = $candles
                ok = $true
            }
        } catch {
            return [ordered]@{
                symbol = $Symbol
                ok = $false
                error = $_.Exception.Message
                candles = @()
            }
        }
    }
}

$script:PositiveWords = @(
    @{ w = "surge"; s = 2 }, @{ w = "surges"; s = 2 }, @{ w = "soar"; s = 2 }, @{ w = "soars"; s = 2 },
    @{ w = "rally"; s = 2 }, @{ w = "rallies"; s = 2 }, @{ w = "jump"; s = 2 }, @{ w = "jumps"; s = 2 },
    @{ w = "profit jumps"; s = 3 }, @{ w = "profit rises"; s = 2 }, @{ w = "profit grows"; s = 2 },
    @{ w = "net profit up"; s = 2 }, @{ w = "beats estimate"; s = 3 }, @{ w = "strong results"; s = 3 },
    @{ w = "buy rating"; s = 3 }, @{ w = "upgrade"; s = 2 }, @{ w = "upgraded"; s = 2 }, @{ w = "outperform"; s = 2 },
    @{ w = "target raised"; s = 3 }, @{ w = "bullish"; s = 2 }, @{ w = "record high"; s = 2 },
    @{ w = "52-week high"; s = 2 }, @{ w = "milestone"; s = 2 }, @{ w = "growth"; s = 1 },
    @{ w = "improves"; s = 2 }, @{ w = "improved"; s = 2 }, @{ w = "npa falls"; s = 3 }, @{ w = "npa improves"; s = 3 },
    @{ w = "dividend"; s = 1 }, @{ w = "rate cut"; s = 1 }, @{ w = "boost"; s = 2 }, @{ w = "gains"; s = 1 },
    @{ w = "gain"; s = 1 }, @{ w = "rise"; s = 1 }, @{ w = "rises"; s = 1 }, @{ w = "up "; s = 1 },
    @{ w = "expand"; s = 1 }, @{ w = "rebound"; s = 2 }, @{ w = "recovery"; s = 1 }, @{ w = "resilient"; s = 1 },
    @{ w = "strong"; s = 1 }, @{ w = "optimism"; s = 2 }, @{ w = "positive"; s = 1 }, @{ w = "accumulate"; s = 2 }
)

$script:NegativeWords = @(
    @{ w = "fall"; s = -1 }, @{ w = "falls"; s = -1 }, @{ w = "drop"; s = -1 }, @{ w = "drops"; s = -1 },
    @{ w = "plunge"; s = -2 }, @{ w = "plunges"; s = -2 }, @{ w = "slump"; s = -2 }, @{ w = "slumps"; s = -2 },
    @{ w = "crash"; s = -3 }, @{ w = "selloff"; s = -2 }, @{ w = "sell-off"; s = -2 }, @{ w = "tumble"; s = -2 },
    @{ w = "downgrade"; s = -3 }, @{ w = "downgraded"; s = -3 }, @{ w = "underperform"; s = -2 }, @{ w = "sell rating"; s = -3 },
    @{ w = "bearish"; s = -2 }, @{ w = "52-week low"; s = -2 }, @{ w = "record low"; s = -2 },
    @{ w = "misses estimate"; s = -3 }, @{ w = "weak results"; s = -3 }, @{ w = "profit falls"; s = -3 },
    @{ w = "profit drops"; s = -3 }, @{ w = "npa rises"; s = -3 }, @{ w = "npa jump"; s = -3 },
    @{ w = "fraud"; s = -4 }, @{ w = "penalty"; s = -2 }, @{ w = "fine"; s = -1 }, @{ w = "probe"; s = -2 },
    @{ w = "concern"; s = -1 }, @{ w = "worries"; s = -1 }, @{ w = "risk"; s = -1 }, @{ w = "pressure"; s = -1 },
    @{ w = "decline"; s = -1 }, @{ w = "declines"; s = -1 }, @{ w = "slips"; s = -1 }, @{ w = "slip"; s = -1 },
    @{ w = "loses"; s = -1 }, @{ w = "loss"; s = -2 }, @{ w = "outflow"; s = -2 }, @{ w = "overhang"; s = -2 },
    @{ w = "stake sale"; s = -2 }, @{ w = "block deal"; s = -1 }, @{ w = "volatile"; s = -1 }, @{ w = "war"; s = -2 },
    @{ w = "tariff"; s = -2 }, @{ w = "inflation"; s = -1 }, @{ w = "down "; s = -1 }, @{ w = "drag"; s = -1 },
    @{ w = "cautious"; s = -1 }, @{ w = "muted"; s = -1 }, @{ w = "shares fall"; s = -2 }, @{ w = "margin falls"; s = -2 },
    @{ w = "slip "; s = -1 }, @{ w = "dip "; s = -1 }, @{ w = "spoil"; s = -1 }, @{ w = "selling pressure"; s = -2 },
    @{ w = "weak"; s = -1 }, @{ w = "slowdown"; s = -2 }, @{ w = "npa increase"; s = -2 }, @{ w = "npas increase"; s = -2 }
)

function Get-HeadlineSentiment {
    param([string]$Title)
    $t = (" " + $Title.ToLowerInvariant() + " ")
    $score = 0
    foreach ($p in $script:PositiveWords) {
        if ($t.Contains($p.w)) { $score += $p.s }
    }
    foreach ($n in $script:NegativeWords) {
        if ($t.Contains($n.w)) { $score += $n.s }
    }
    $clamped = [Math]::Max(-3, [Math]::Min(3, $score))
    if ($clamped -ge 1) { return @{ score = $clamped; label = "positive" } }
    if ($clamped -le -1) { return @{ score = $clamped; label = "negative" } }
    return @{ score = 0; label = "neutral" }
}

function Fetch-GoogleNews {
    param([string]$Query, [int]$MaxItems = 12)
    $cacheKey = "news_${Query}"
    return Get-CachedValue -Key $cacheKey -TtlSeconds 300 -Fetcher {
        try {
            $enc = [uri]::EscapeDataString($Query)
            $url = "https://news.google.com/rss/search?q=${enc}&hl=en-IN&gl=IN&ceid=IN:en"
            $resp = Invoke-WebRequest -Uri $url -Headers @{ "User-Agent" = "Mozilla/5.0" } -UseBasicParsing -TimeoutSec 12
            [xml]$xml = $resp.Content
            $items = New-Object System.Collections.Generic.List[object]
            $nodes = $xml.rss.channel.item
            $count = 0
            $sumScore = 0
            $posCount = 0
            $negCount = 0
            $neuCount = 0

            foreach ($node in $nodes) {
                if ($count -ge $MaxItems) { break }
                $rawTitle = [string]$node.title
                $sourceName = ""
                if ($node.source -and $node.source.'#text') {
                    $sourceName = [string]$node.source.'#text'
                } elseif ($node.source) {
                    $sourceName = [string]$node.source
                }
                $cleanTitle = $rawTitle
                if ($sourceName -and $rawTitle.EndsWith(" - $sourceName")) {
                    $cleanTitle = $rawTitle.Substring(0, $rawTitle.Length - $sourceName.Length - 3)
                }
                if ($cleanTitle -match "^News by .+ on TradingView") { continue }
                if ($Query -like "*Indian Bank*" -and $cleanTitle -match "South Indian Bank") { continue }
                $pubStr = ""
                try {
                    $pubDt = [DateTimeOffset]::Parse([string]$node.pubDate).ToOffset([TimeSpan]::FromHours(5.5))
                    $pubStr = $pubDt.ToString("dd MMM yyyy, HH:mm")
                } catch {
                    $pubStr = [string]$node.pubDate
                }
                $sent = Get-HeadlineSentiment -Title $cleanTitle
                $sumScore += $sent.score
                if ($sent.label -eq "positive") { $posCount++ }
                elseif ($sent.label -eq "negative") { $negCount++ }
                else { $neuCount++ }

                $items.Add([ordered]@{
                    title = $cleanTitle
                    source = $sourceName
                    pubDate = $pubStr
                    link = [string]$node.link
                    sentiment = $sent.label
                    sentimentScore = $sent.score
                })
                $count++
            }

            $normalized = 50
            if ($count -gt 0) {
                $avg = $sumScore / [double]$count
                $normalized = [Math]::Round([Math]::Max(8, [Math]::Min(92, 50 + ($avg * 14))), 0)
            }

            return [ordered]@{
                ok = $true
                query = $Query
                sentimentIndex = $normalized
                positive = $posCount
                negative = $negCount
                neutral = $neuCount
                total = $count
                articles = $items
            }
        } catch {
            return [ordered]@{
                ok = $false
                query = $Query
                sentimentIndex = 50
                positive = 0
                negative = 0
                neutral = 0
                total = 0
                articles = @()
                error = $_.Exception.Message
            }
        }
    }
}

function Build-Snapshot {
    $cfg = Read-JsonFile -Path $ConfigPath -Fallback @{}
    $userState = Read-JsonFile -Path $UserStatePath -Fallback $null

    $indexSymbols = @("^NSEI", "^BSESN", "^NSEBANK", "^CNXPSUBANK", "NIFTY_FIN_SERVICE.NS", "^CNXREALTY", "^INDIAVIX")
    $indices = [ordered]@{}
    foreach ($sym in $indexSymbols) {
        $indices[$sym] = Fetch-YahooChart -Symbol $sym -Range "1y"
    }

    $stocksData = [ordered]@{}
    $newsData = [ordered]@{}

    $marketNews = Fetch-GoogleNews -Query "(Nifty OR Sensex OR \"Bank Nifty\") (rallies OR falls OR drops OR RBI OR FII OR results) India" -MaxItems 10
    $newsData["MARKET"] = $marketNews

    if ($cfg.stocks) {
        foreach ($st in $cfg.stocks) {
            $sym = [string]$st.symbol
            $stocksData[$sym] = Fetch-YahooChart -Symbol $sym -Range "1y"
            $newsData[$sym] = Fetch-GoogleNews -Query ([string]$st.newsQuery) -MaxItems 12
        }
    }

    $nowIst = [DateTimeOffset]::UtcNow.ToOffset([TimeSpan]::FromHours(5.5)).ToString("dd MMM yyyy, HH:mm:ss IST")

    return [ordered]@{
        generatedAt = $nowIst
        source = "live"
        config = $cfg
        userState = $userState
        indices = $indices
        stocks = $stocksData
        news = $newsData
    }
}

if ($GenerateSeedOnly) {
    Write-Host "Fetching live market snapshot to generate public\snapshot_seed.js ..."
    $snap = Build-Snapshot
    $snap["source"] = "seed"
    $json = $snap | ConvertTo-Json -Depth 16 -Compress
    $seedPath = Join-Path $PublicDir "snapshot_seed.js"
    [System.IO.File]::WriteAllText($seedPath, "window.SHARESAATHI_SEED = " + $json + ";", [System.Text.Encoding]::UTF8)
    Write-Host "Saved seed snapshot to $seedPath ($($json.Length) bytes)"
    exit 0
}

function Send-Response {
    param($Context, [int]$StatusCode, [string]$ContentType, [byte[]]$Body)
    $resp = $Context.Response
    $resp.StatusCode = $StatusCode
    $resp.ContentType = $ContentType
    $resp.Headers.Add("Cache-Control", "no-store")
    $resp.Headers.Add("Access-Control-Allow-Origin", "*")
    $resp.Headers.Add("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    $resp.Headers.Add("Access-Control-Allow-Headers", "Content-Type")
    $resp.ContentLength64 = $Body.Length
    $resp.OutputStream.Write($Body, 0, $Body.Length)
    $resp.OutputStream.Close()
}

function Send-Json {
    param($Context, $Data, [int]$StatusCode = 200)
    $json = $Data | ConvertTo-Json -Depth 16 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    Send-Response -Context $Context -StatusCode $StatusCode -ContentType "application/json; charset=utf-8" -Body $bytes
}

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".ico"  = "image/x-icon"
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:${Port}/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  ShareSaathi Server Running at $prefix" -ForegroundColor Green
Write-Host "  Press Ctrl+C to stop." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $req = $context.Request
        $path = $req.Url.AbsolutePath

        if ($req.HttpMethod -eq "OPTIONS") {
            Send-Response -Context $context -StatusCode 204 -ContentType "text/plain" -Body ([byte[]]@())
            continue
        }

        try {
            if ($path -eq "/api/snapshot") {
                $force = $req.QueryString["refresh"] -eq "1"
                if ($force) { $script:Cache.Clear() }
                $snap = Build-Snapshot
                Send-Json -Context $context -Data $snap
            }
            elseif ($path -eq "/api/stock") {
                $sym = $req.QueryString["symbol"]
                if (-not $sym) {
                    Send-Json -Context $context -Data @{ ok = $false; error = "symbol required" } -StatusCode 400
                } else {
                    if ($sym -notmatch "\." -and $sym -notmatch "^\^") { $sym = "$sym.NS" }
                    $data = Fetch-YahooChart -Symbol $sym -Range "1y"
                    Send-Json -Context $context -Data $data
                }
            }
            elseif ($path -eq "/api/news") {
                $q = $req.QueryString["q"]
                if (-not $q) { $q = "Indian stock market Nifty" }
                $data = Fetch-GoogleNews -Query $q -MaxItems 12
                Send-Json -Context $context -Data $data
            }
            elseif ($path -eq "/api/user-state" -and $req.HttpMethod -eq "GET") {
                $state = Read-JsonFile -Path $UserStatePath -Fallback @{}
                Send-Json -Context $context -Data @{ ok = $true; userState = $state }
            }
            elseif ($path -eq "/api/user-state" -and $req.HttpMethod -eq "POST") {
                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $body = $reader.ReadToEnd()
                $reader.Close()
                $obj = $body | ConvertFrom-Json
                Write-JsonFile -Path $UserStatePath -Object $obj
                Send-Json -Context $context -Data @{ ok = $true }
            }
            elseif ($path -eq "/api/ping") {
                Send-Json -Context $context -Data @{ ok = $true; app = "ShareSaathi"; time = (Get-Date).ToString("o") }
            }
            else {
                $rel = if ($path -eq "/" -or $path -eq "") { "index.html" } else { $path.TrimStart("/") }
                $rel = $rel.Replace("/", [IO.Path]::DirectorySeparatorChar)
                $fullPath = [IO.Path]::GetFullPath((Join-Path $PublicDir $rel))
                $pubFull = [IO.Path]::GetFullPath($PublicDir)
                if ($fullPath.StartsWith($pubFull) -and (Test-Path $fullPath -PathType Leaf)) {
                    $ext = [IO.Path]::GetExtension($fullPath).ToLowerInvariant()
                    $ct = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
                    $bytes = [System.IO.File]::ReadAllBytes($fullPath)
                    Send-Response -Context $context -StatusCode 200 -ContentType $ct -Body $bytes
                } else {
                    $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $path")
                    Send-Response -Context $context -StatusCode 404 -ContentType "text/plain; charset=utf-8" -Body $msg
                }
            }
        } catch {
            Write-Host "ERR $path : $($_.Exception.Message)" -ForegroundColor Red
            Send-Json -Context $context -Data @{ ok = $false; error = $_.Exception.Message } -StatusCode 500
        }
    }
} finally {
    if ($listener.IsListening) { $listener.Stop() }
    $listener.Close()
}

---
name: esun-trade-api
description: Assist with E.SUN Securities (玉山證券) programmatic trading and market data API development using esun_trade, esun_marketdata, @esun/trade, and @esun/marketdata (v2.2.0+). Use whenever the user asks to write, debug, review, or migrate E.SUN Securities Python or Node.js code, place/modify/cancel Taiwan stock orders, query inventories/transactions/settlements, stream real-time stock or futures quotes via WebSocket, check rate limits, or troubleshoot E.SUN API error codes (AG*, AGA*, AGR*, C*, AW*, O00001-O00017).
---

# esun-trade-api

Provide accurate, production-safe code generation, debugging, code review, and architecture guidance for the E.SUN Securities (玉山證券) Trading SDK (`esun_trade` / `@esun/trade`) and Market Data SDK (`esun_marketdata` / `@esun/marketdata`, v2.2.0+).

## First-Use Security & Disclaimer Notice

When assisting a user for the first time with E.SUN Securities API setup or onboarding, briefly remind them of these rules before requesting any environment details:

- **機密資訊僅限本機存取**：`config.ini`、`.p12` 憑證與帳號／憑證密碼皆僅存於本機環境，由玉山證券官方 SDK 於本機讀取並進行加密驗章，**不會上傳至 AI 模型或任何第三方主機**。請勿將上述檔案或明文金鑰貼入 AI 對話框，並務必加入 `.gitignore`。
- **防範不明來源程式碼**：請僅透過玉山證券官方「SDK 下載」頁面取得 `.whl`／`.tgz` 套件，切勿安裝來源不明的程式或擴充套件。若對第三方程式碼或腳本有疑慮，執行前可先請 AI 進行靜態資安掃描（例如執行 `scripts/audit_esun_code.py`），確認無外傳憑證、異常連線或惡意語法。
- **免責聲明**：本技能包與相關範例程式碼僅供程式開發與技術研究參考，**不構成任何投資建議**，亦不會在未經使用者明確授權與確認的情況下進行任何交易。實際下單前請先於模擬環境測試，所有交易決策與風險皆由使用者自行承擔。

## When to Use

- Writing or reviewing Python (`esun_trade`, `esun_marketdata`) or Node.js (`@esun/trade`, `@esun/marketdata`) code for E.SUN Securities.
- Migrating legacy `fugle_trade` or `fugle_marketdata` projects to E.SUN SDK v2.2.0+.
- Building Taiwan stock order execution (`place_order`, `modify_price`, `cancel_order` in Python; `placeOrder`, `replacePrice`, `replaceQuantity`, `cancelOrder` in Node.js), account/inventory/settlement queries, or order/dealt WebSocket listeners.
- Fetching Taiwan stock or TAIFEX futures/options market data via REST (`intraday`, `snapshot`, `historical`) or WebSocket (`trades`, `candles`, `books`, `aggregates`, `indices`).
- Diagnosing E.SUN API errors (`AG*`, `AGA*`, `AGR*`, `AWA*`, `AW*`, `C00000-C00005`, `A00001-A00006`, `O00001-O00017`), rate limits, or certificate/time-sync issues.

## Workflow

1. **Navigate with the index or search script first**: Read `references/llms.txt` for fast navigation, or run `python3 scripts/search_docs.py "<keyword-or-error-code>"` to pull only the relevant sections from `references/llms-full.txt` without bloating context.

2. **Verify exact specs before writing code**: Consult `references/llms-full.txt` for exact Python and Node.js method signatures, `OrderObject` / `Order` fields, enum values (`Action`, `APCode`, `Trade`, `PriceFlag`, `BSFlag`, `KeyScope`), JSON response shapes, rate limits, and error codes. Do not guess parameter names or enum values from memory.

3. **Confirm environment and mode**: Verify whether the user is targeting `SIMULATION` (`config.simulation.ini`) or production (`config.ini`), and whether they use Python (3.7-3.13, `.whl` local install) or Node.js (16+, `.tgz` local install). If the user has a clean computer without Python/Node.js installed or environment checks fail, read `references/getting-started.md` first: list what they need to prepare and install, then guide them step by step (1-2 steps per turn with verification commands). Otherwise, offer `python3 scripts/check_env.py --config <path>` to verify SDK versions and `.p12` certificate paths.

4. **Reuse production templates where applicable**:

   - For market data WebSocket streaming, start from `assets/ws_reconnect_template.py` (30s heartbeat watchdog, exponential backoff reconnect, automatic re-subscription, and market-order `price == 0` guard).
   - For order execution or MCP/agent integrations, follow `assets/safe_execution_guard.py` (dual-key `KeyScope.Query` vs. `KeyScope.Trade` separation, `DRY_RUN` / `SIMULATION` guard, pre-flight `O00001-O00017` validation, and 180s `get_balance()` caching).

5. **Apply mandatory SDK v2.2.0+ guardrails**:

   - Use `esun_trade` / `@esun/trade` instead of deprecated `fugle_trade` (discontinued 2026-01-01).
   - Use `esun_marketdata` / `@esun/marketdata` with `ConfigParser` + `EsunMarketdata(config)` + `sdk.login()` instead of legacy `RestClient(api_key=...)`.
   - Set `price=None` whenever `price_flag` is not `PriceFlag.Limit` (`Market`, `LimitUp`, `LimitDown`, `Flat`), otherwise the SDK rejects with `O00014`.
   - Enforce `APCode` unit rules: `Common` and `AfterMarket` use lots (1-499 張); `Odd` and `IntradayOdd` use shares (1-999 股); `Emg` uses shares (1-999 or multiples of 1000 up to 499000, `Limit` + `Cash` only).
   - Restrict price modification to ROD limit orders only; reservation orders (`ord_status == "1"`) cannot be modified and must be cancelled and re-placed (`AG00006` / `O00017`).

6. **Audit before delivery**: Run `python3 scripts/audit_esun_code.py <target_path>` on generated or reviewed projects to catch deprecated imports, `O00014` hazards, `get_balance()` loops, hardcoded secrets, or missing `.gitignore` entries.

## Security and Operational Safety

- Never hardcode or log `.p12` certificate passwords, account passwords, or `config.ini` secrets. Keep `.p12` and `config.ini` in `.gitignore` and outside LLM prompts.
- Respect rate limits: cache `get_balance()` (max 1 call per 180s), throttle account queries (12/min for inventories/orders/transactions, 3/min for settlements), and keep historical REST calls under 60/min.
- Flag orderbook edge cases: in `intraday.quote` and WebSocket `aggregates`/`books`, a top-of-book `price == 0` indicates a market order, not a zero price.
- Remind users when relevant that `get_settlements()` returns provisional estimates during market hours and finalizes T+2 figures after 21:00.

## Bundled Resources

- `references/getting-started.md`: Zero-to-one onboarding guide (preparation checklist, required software list, Windows/macOS/Linux Python 3.12 setup, and `.whl` installation).
- `references/llms.txt`: Compact table of contents, endpoint map, and quick guardrails.
- `references/llms-full.txt`: Full Python and Node.js technical reference, enum matrices, rate limits, error codes, and production checklist.
- `references/skill-tests.md`: 10 regression evaluation prompts for verifying AI accuracy.
- `scripts/search_docs.py`: Fast CLI section search over `llms.txt` / `llms-full.txt`.
- `scripts/audit_esun_code.py`: Static migration and safety auditor for Python and JS/TS codebases.
- `scripts/check_env.py`: Local Python, SDK version, and `.p12` config health checker.
- `assets/ws_reconnect_template.py`: Resilient WebSocket client with heartbeat watchdog and auto-resubscribe.
- `assets/safe_execution_guard.py`: Dual-key isolation, `DRY_RUN` guard, and pre-flight order validator.

## Gotchas

- **Node.js method naming differs from Python**: `@esun/trade` uses `replacePrice(order, price)`, `replaceQuantity(order, quantity)`, `replaceOrder(order, options)`, `getOrders()`, `getHistoricalOrders()`, and `esun.streamer` (`'order'` and `'trade'` events), NOT `modifyPrice` or `on('dealt')`.
- **Python `from` keyword**: `rest_stock.historical.candles()` accepts a `from` parameter, which is a Python reserved keyword. Always pass it via dictionary unpacking: `rest_stock.historical.candles(**{"symbol": "0050", "from": "2023-02-06", "to": "2023-02-08"})`.
- **Intraday minute candles in `historical.candles`**: Timeframes `1` through `60` do not accept `from`/`to` dates (always return the latest 5 trading days) and do not support `turnover` or `change` fields.
- **Simulation environment behavior**: Simulation orders do not fill automatically, do not support `user_def`, and account/symbol data may differ from production.
- **Timestamp drift**: Local clock drift causes `AGA0005` / `AWA0005`. Advise NTP sync and checking `sdk.get_machine_time()`.
- **Futures night session dates**: `intraday/*` and WebSocket return the night-session opening date (`session='afterhours'`), whereas TAIFEX historical data assigns night sessions to the next trading day (a 3-day gap on Fridays).

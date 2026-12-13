# esun-trade-api Skill（跨 AI 通用玉山證券 API 開發技能包 v2）

本技能包遵循開放式 **Agent Skills（`SKILL.md` + `references/` + `scripts/` + `assets/`）** 規範與 **`llms.txt` / `llms-full.txt`** 標準，可供 Gemini、Claude Code、OpenAI Codex、Cursor、Windsurf 等 AI 工具直接讀取與執行驗證。

> **電腦完全沒裝過 Python 或開發環境？** 請直接閱讀 `references/getting-started.md`（內含事前準備清單與安裝項目總表），或直接對 AI 說：「我電腦是全新的，請帶我從零安裝玉山 API 環境」。

## 首次使用資安與免責聲明

- **機密資訊僅限本機存取**：`config.ini`、`.p12` 憑證與帳號／憑證密碼皆僅存於您的本機環境，由玉山證券官方 SDK 於本機讀取並進行加密驗章，**不會上傳至 AI 模型或任何第三方主機**。請勿將上述檔案或明文金鑰貼入 AI 對話框，亦請加入 `.gitignore` 避免誤傳至版本控制系統。
- **防範不明來源程式碼**：請務必僅透過玉山證券官方「SDK 下載」頁面取得 `.whl`／`.tgz` 套件，切勿安裝來源不明的程式或擴充套件。若對第三方程式碼或腳本有疑慮，執行前可先請 AI 協助進行靜態資安掃描，確認無外傳憑證、異常連線或惡意語法。
- **免責聲明**：本技能包與相關範例程式碼僅供程式開發與技術研究參考，**不構成任何投資建議**，亦不會在未經您明確授權與確認的情況下進行任何交易。實際下單前請務必先於模擬環境測試，所有交易決策與風險皆由使用者自行承擔。

## 目錄結構

```text
esun-trade-api/
├── SKILL.md                          # AI 觸發條件、開發工作流與防呆守則
├── AGENTS.md                         # 跨工具薄層轉接入口（適用 Codex / Cursor / 多代理專案）
├── README.md                         # 安裝與使用說明
├── references/
│   ├── getting-started.md            # 零基礎環境建置指南（準備清單與安裝步驟）
│   ├── llms.txt                      # 精簡目錄索引（快速導覽用）
│   ├── llms-full.txt                 # 完整技術參考（Python + Node.js + 錯誤碼 + 限流）
│   └── skill-tests.md                # 10 題 AI 回歸測試題庫
├── scripts/
│   ├── search_docs.py                # 關鍵字／錯誤碼快速檢索（省 Token）
│   ├── audit_esun_code.py            # 靜態防呆與舊版遷移掃描器
│   └── check_env.py                  # 本機 Python / SDK 版本與 .p12 健檢工具
└── assets/
    ├── ws_reconnect_template.py      # WebSocket 30s 心跳監測與指數退避重連範本
    └── safe_execution_guard.py       # 雙金鑰隔離、DRY_RUN 防呆與下單前參數檢核範本
```

## 跨 AI 工具安裝方式

- **Gemini / Gemini CLI / Antigravity**：放到專案 `.agents/skills/esun-trade-api/`，或透過 Gemini Skills Manager 匯入。
- **Claude Code**：放到專案 `.claude/skills/esun-trade-api/` 或全域 `~/.claude/skills/esun-trade-api/`。
- **OpenAI Codex**：放到 `~/.codex/skills/esun-trade-api/`（Windows 為 `%USERPROFILE%\.codex\skills\esun-trade-api\`）。
- **Cursor / Windsurf**：放到 `.agents/skills/esun-trade-api/`，並可將 `AGENTS.md` 納入專案規則。
- **一般網頁版 AI**：直接上傳 `references/llms-full.txt` 並搭配 `SKILL.md` 提示即可。

## 內建腳本快速指令

```bash
# 1. 快速查詢錯誤碼或方法規格
python3 scripts/search_docs.py "O00014"

# 2. 靜態掃描專案是否殘留舊版 Fugle 寫法或安全漏洞
python3 scripts/audit_esun_code.py /path/to/your/project

# 3. 檢查本機 Python 版本、SDK >= 2.2.0 與憑證路徑
python3 scripts/check_env.py --config ./config.simulation.ini
```

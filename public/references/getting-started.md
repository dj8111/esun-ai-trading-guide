# 玉山證券程式交易 API 零基礎安裝與環境建置指南（`getting-started.md`）

> 本指南專為「電腦尚未安裝 Python 或任何程式語言」的新手設計。AI 在引導時應先確認使用者的作業系統，每次只提供 1-2 個步驟，待使用者回報驗收結果後再進入下一步。

## 資安提醒（開始前必讀）

- `config.ini`、`.p12` 憑證與所有密碼僅存於您的本機，**請勿將檔案內容或密碼貼入 AI 對話框**。
- 玉山 SDK（`.whl` / `.tgz`）請**僅從玉山證券官方「SDK 下載」頁取得**，勿安裝來源不明的檔案。

## 一、開始前要準備哪些東西？（事前準備清單）

在動手安裝軟體前，請先確認以下 4 項是否已備齊：

| 準備項目 | 說明 | 取得來源 |
| :--- | :--- | :--- |
| 1. 玉山證券帳戶與登入密碼 | 須已完成玉山程式交易 API 申請、簽署同意書並通過審核（約 1-3 個工作天） | 玉山證券交易 API 金鑰網站 |
| 2. 憑證檔（`ID_DATE.p12`）與憑證密碼 | 審核通過後於金鑰網站點選「匯出憑證」下載；憑證效期 1 年 | 玉山證券交易 API 金鑰網站 |
| 3. 模擬環境設定檔（`config.simulation.ini`） | 於金鑰網站點選「新增模擬金鑰」->「下載金鑰」，下載後移除 `.example` 副檔名 | 玉山證券交易 API 金鑰網站 |
| 4. 模擬 IP 白名單設定 | 將本機對外 IP 加入「模擬 IP 白名單」；若為家用浮動 IP 測試可暫設 `0.0.0.0/0` | 玉山證券交易 API 金鑰網站 |

## 二、電腦需要安裝哪些項目？（安裝清單總覽）

若您的電腦是全新環境，只需要安裝以下 2 個必要項目（與 1 個選配項目）：

| 安裝項目 | 必要性 | 建議版本 | 用途白話說明 |
| :--- | :--- | :--- | :--- |
| **1. Python（程式執行環境）** | 必填（新手推薦） | **Python 3.12（64-bit）**（官方支援 3.7-3.13，請勿裝 3.14+） | 讓電腦能執行玉山 API 程式碼的基礎環境（若習慣 JavaScript 也可改裝 Node.js 16+ LTS） |
| **2. 玉山官方 SDK 套件** | 必填 | `esun_trade` + `esun_marketdata`（v2.2.0+ 對應系統之 `.whl`） | 玉山官方提供的下單、帳務與即時行情套件 |
| **3. 程式碼編輯器（如 VS Code）** | 選配 | 最新穩定版 | 方便開啟與編輯設定檔及程式碼（若只用終端機或 AI 工具操作可先略過） |

## 三、依作業系統安裝 Python 3.12

### Windows（64-bit）

1. 前往 Python 官網下載 **Python 3.12.x — Windows installer (64-bit)**（https://www.python.org/downloads/windows/）。
2. 執行安裝程式時，**務必勾選畫面最下方的 `Add python.exe to PATH`**，再點 `Install Now`。
3. 安裝完成後，按 `Win` 鍵搜尋並開啟 **PowerShell**，輸入以下指令驗收：

```powershell
python --version
pip --version
```

- 預期看到 `Python 3.12.x` 與 `pip ...` 即代表成功。

### macOS（Apple Silicon M1-M4 / Intel）

1. 先打開「終端機（Terminal）」，輸入 `uname -m` 確認晶片架構：
   - 顯示 `arm64`：代表 Apple Silicon（M1-M4），下載玉山 SDK 時請選 **macOS Arm 64 位元**。
   - 顯示 `x86_64`：代表 Intel Mac，下載玉山 SDK 時請選 **macOS X86 64 位元**。
2. 前往 Python 官網下載 **Python 3.12.x — macOS 64-bit universal2 installer**（https://www.python.org/downloads/macos/）並完成安裝。
3. 重新開啟終端機，輸入以下指令驗收：

```bash
python3 --version
pip3 --version
```

- 預期看到 `Python 3.12.x` 即代表成功。

### Linux（64-bit，以 Ubuntu / Debian 為例）

```bash
sudo apt update
sudo apt install -y python3.12 python3.12-venv python3-pip
python3.12 --version
```

## 四、建立專案資料夾並安裝玉山官方 SDK

1. 前往 [玉山 SDK 下載頁](https://www.esunsec.com.tw/trading-platforms/api-trading/docs/download/download-sdk/)，依您的作業系統與晶片架構下載最新版（v2.2.0+）：
   - 交易 SDK：`esun_trade-<version>-<platform>.whl`
   - 行情 SDK：`esun_marketdata-<version>-<platform>.whl`
2. 建立專屬資料夾 `esun-api-project`，並將 `config.simulation.ini`、`ID_DATE.p12` 以及兩個 `.whl` 檔放入其中。
3. 打開 `config.simulation.ini`，將 `[Cert]` 下的 `Path` 改成您的憑證檔路徑（例如 `Path = ./ID_DATE.p12`），記得刪除範例註解符號 `;`。
4. 在終端機（或 PowerShell）進入該資料夾，建立獨立虛擬環境並安裝 SDK：

**Windows (PowerShell)**

```powershell
cd esun-api-project
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install esun_trade-*.whl esun_marketdata-*.whl
```

**macOS / Linux**

```bash
cd esun-api-project
python3 -m venv .venv
source .venv/bin/activate
pip install esun_trade-*.whl esun_marketdata-*.whl
```

5. 建立 `.gitignore` 檔案，避免敏感憑證被同步到版本控制：

```text
*.p12
config*.ini
.venv/
```

## 五、環境驗收與首次模擬測試

1. 確認電腦已開啟系統「自動設定時間」（避免時間誤差觸發 `AGA0005`）。
2. 若本技能包已放在專案內，執行健檢腳本確認一切就緒：

```bash
python3 scripts/check_env.py --config ./config.simulation.ini
```

3. 完成後即可請 AI 產生「模擬環境測試下單腳本」，執行時於命令列輸入玉山證券登入密碼與憑證密碼（注意：密碼連錯 3 次將暫時鎖帳）。送出第一筆模擬委託並收到玉山「交易 API 正式金鑰申請通知」信件後，即可申請正式金鑰。

import { useState } from 'react';
import {
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  FolderOpen,
  Info,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

const REPO_URL = 'https://github.com/dj8111/esun-local-mcp-demo';
const PROMPTS_URL = `${REPO_URL}/blob/main/AI_PROMPTS.md`;
const ESUN_PREREQ_URL =
  'https://www.esunsec.com.tw/trading-platforms/api-trading/docs/prerequisites/';

const AI_INSTALL_PROMPT = `幫我安裝 ${REPO_URL} 的 MCP 專案內容。
請先遵守以下安全規則再開始協助我：
1. 第一步先呼叫 get_startup_notice，並用白話跟我確認非官方範例聲明與資安提醒。
2. 主動詢問我：「是否開啟單向匿名更新公告通知（ESUN_CHECK_UPDATE）？」不要擅自決定。
3. 絕不要求我把帳號、密碼、.p12 憑證密碼或 config.ini 原文貼進對話框；只允許透過 check_env_status 查看 true/false 狀態。
4. 預設全程保持 ESUN_MODE=SIMULATION、ESUN_DRY_RUN=true、ESUN_ALLOW_TRADE=false。
5. 若我想加個人筆記或自訂提示，請引導我放在 custom/ 資料夾，不要修改 src/esun_mcp/ 核心。
6. 下單練習一律使用 propose_order_dry_run，並幫我確認張數／股數單位與 O00014 規則。
請現在先帶我走第 1 步和第 2 步環境健檢。`;

const AI_SAFE_START_PROMPT = `我正在使用「esun-local-mcp-demo」（個人／社群教學範例，非玉山證券官方提供）。
請先遵守以下安全規則再開始協助我：
1. 先呼叫 get_startup_notice，用白話說明非官方免責聲明與資安提醒。
2. 主動詢問我是否要開啟「更新公告通知」（預設關閉，不會自動連網檢查更新）。
3. 絕不要求我把帳密或 .p12 憑證貼進對話框；只用 check_env_status 看是否已填寫（true / false）。
4. 全程保持模擬模式（SIMULATION）、乾跑模式（DRY_RUN=true）且關閉真實下單。
5. 個人客製筆記請引導我放在 custom/ 資料夾，不要改動核心程式。
請現在先帶我做第 1 步和第 2 步環境檢查。`;

const GITHUB_BASICS = [
  {
    step: '01',
    title: '看懂專案說明書（README.md）',
    desc: '打開 GitHub 專案網頁往下滑，就會看到作者寫的介紹與安裝說明，不用註冊帳號也能直接閱讀。',
  },
  {
    step: '02',
    title: '一鍵下載整個資料夾（Download ZIP）',
    desc: '不想打指令？點頁面右上角綠色的「Code」按鈕，再選「Download ZIP」，解壓縮到自己電腦就能用。',
  },
  {
    step: '03',
    title: '交給 AI 或指令下載（git clone）',
    desc: '只要把專案網址貼給 AI Agent（用上面的「一鍵複製安裝文字」），AI 就能自動幫你把檔案抓到電腦裡。',
  },
  {
    step: '04',
    title: '看問題回報與更新版本（Issues / Releases）',
    desc: '之後若想看有沒有新版，可以點右側「Releases」；如果遇到疑難雜症，也能在「Issues」看看別人遇過的解法。',
  },
];

const GLOSSARY_ITEMS = [
  {
    term: 'AI Agent（開發式 AI）',
    plain: '像 Cursor、Antigravity、Claude Code 這類工具，不只會聊天，還可以幫你打開資料夾、下載檔案、自動檢查環境與安裝套件。',
  },
  {
    term: 'GitHub / Clone',
    plain: '程式碼的雲端資料夾。「Clone」就是把整個範例專案下載到自己電腦；不想用指令也可以直接點綠色 Code → Download ZIP 解壓縮。',
  },
  {
    term: '終端機（Terminal）',
    plain: '用文字下指令給電腦的地方（Windows 叫「命令提示字元」或「PowerShell」；Mac 叫「終端機」）。把教學指令複製貼上按 Enter 就能執行。',
  },
  {
    term: 'Python',
    plain: '一種寫程式的語言。這個範例專案需要 Python 3.10～3.13 版本才能順利執行。',
  },
  {
    term: 'uv / pip',
    plain: '幫 Python「自動下載並安裝所需工具」的小幫手。uv 速度較快且會自動處理環境（推薦新手用）；pip 是 Python 內建的傳統工具。',
  },
  {
    term: '虛擬環境（.venv）',
    plain: '在這個專案裡另外開一個「獨立小房間」放套件，避免跟電腦上其他 Python 程式互相打架。',
  },
  {
    term: '官方 SDK（.whl 檔）',
    plain: '玉山證券官方提供的連線套件。基於資安，本範例不會幫你打包，請一定要自己到玉山官網下載安裝。',
  },
  {
    term: '.p12 數位憑證',
    plain: '就像你的「電子印章」，用來向玉山主機證明是你本人。絕對不要傳給別人或上傳到公開網站。',
  },
  {
    term: '.env 與 .gitignore',
    plain: '.env 是你放在自己電腦裡記帳號、密碼、憑證路徑的小抄本；.gitignore 則是「禁傳清單」，防止你不小心把 .env 或 .p12 上傳到 GitHub。',
  },
  {
    term: 'MCP / mcp_config.json',
    plain: 'MCP 是讓 AI 工具可以安全呼叫你電腦工具的標準介面；mcp_config.json 就是告訴 AI「那個小幫手程式放在你電腦哪個資料夾」的設定檔。',
  },
  {
    term: '模擬與乾跑（SIMULATION / DRY_RUN）',
    plain: '這兩個安全開關預設都幫你開好，只會演練與檢查下單參數有沒有寫錯，不會真的送出買賣單。',
  },
  {
    term: '不會自動連網檢查更新',
    plain: '專案設定預設是離線安靜模式（不會自己上網回報或傳送資料；技術名稱為 ESUN_CHECK_UPDATE=false）。需要檢查新版公告時再手動開啟即可。',
  },
];

function CopyCodeBlock({
  code,
  label,
  buttonText = '複製',
}: {
  code: string;
  label?: string;
  buttonText?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // 忽略瀏覽器剪貼簿權限限制
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-[11px] font-mono text-slate-300 truncate">
          {label || 'Terminal 指令'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-700 hover:bg-slate-600 text-white border-0 cursor-pointer transition-colors shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              已複製
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              {buttonText}
            </>
          )}
        </button>
      </div>
      <pre className="m-0 p-3.5 text-xs text-emerald-200 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/**
 * esun-local-mcp-demo 連結、AI Agent 一鍵複製安裝文字、預設收合之「進階選配（V2.0）」與「手動安裝」區塊、
 * GitHub 入門與專有名詞小辭典
 */
export function McpInstallGuide() {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [githubOpen, setGithubOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [installMethod, setInstallMethod] = useState<'uv' | 'pip'>('uv');
  const [aiClient, setAiClient] = useState<'claude' | 'cursor'>('cursor');

  const uvCommands = `uv sync --extra dev
uv run pytest -v`;

  const pipCommands = `python -m venv .venv
# Windows 啟用虛擬環境：
.venv\\Scripts\\activate
# macOS / Linux 啟用虛擬環境：
source .venv/bin/activate

pip install -e ".[dev]"
pytest -v`;

  const claudeCmd = `claude mcp add esun-local-mcp-demo -- uv --directory /你的實際路徑/esun-local-mcp-demo run esun-mcp`;

  const cursorJson = `{
  "mcpServers": {
    "esun-local-mcp-demo": {
      "command": "uv",
      "args": [
        "--directory",
        "/你的實際路徑/esun-local-mcp-demo",
        "run",
        "esun-mcp"
      ]
    }
  }
}`;

  return (
    <div id="mcp-install" className="space-y-6 pt-2">
      {/* 標題與 Repo 連結主卡片 */}
      <div
        className="esun-card p-6 sm:p-7 space-y-4"
        style={{ border: '2px solid #006B54', backgroundColor: '#F0F9F6' }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: '#006B54' }}
              >
                <FolderGit2 className="w-3.5 h-3.5" />
                獨立範例專案（非官方）
              </span>
              <span
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold"
                style={{ backgroundColor: '#FFF5F2', color: '#9A3412', border: '1px solid #FDBA74' }}
              >
                V2.0・預設模擬與乾跑
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
              想動手試試看 local mcp 嗎？
            </h3>

            <p className="text-xs sm:text-sm text-[#22252A] m-0 leading-relaxed max-w-2xl">
              範例專案已獨立放在 GitHub（
              <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-emerald-200 text-[#006B54]">
                dj8111/esun-local-mcp-demo
              </code>
              ），與教學網站分開管理，避免把本機設定檔或憑證誤傳到網站專案。專案<strong>不包含</strong>官方 <code className="font-mono text-xs bg-white px-1 rounded">.whl</code> 套件與任何真實帳密。
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="esun-btn-green inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold no-underline"
            >
              <Download className="w-4 h-4" />
              前往 GitHub 查看範例
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROMPTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-[8px] text-xs sm:text-sm font-bold no-underline bg-white border border-emerald-300 text-[#006B54] hover:bg-emerald-50 transition-colors"
            >
              查看安全啟動提示詞（AI_PROMPTS.md）
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 預設收合：進階選配（玉山 API 本機 MCP 安全引導範例 V2.0） */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50/90 overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setAdvancedOpen((prev) => !prev)}
          aria-expanded={advancedOpen}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer hover:bg-amber-100/60 transition-colors"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-200/90 text-amber-900">
                進階選配（預設收合）
              </span>
              <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#006B54]">
                非官方範例參考
              </span>
            </div>
            <div className="text-base sm:text-lg font-bold text-[#22252A]">
              進階選配：玉山 API 本機 MCP 安全引導範例（V2.0）
            </div>
            <div className="text-xs text-amber-900/80">
              {advancedOpen
                ? '點擊收合安全特色、一鍵安裝文字與手動安裝步驟'
                : '點選展開查看 3 大安全保護機制、AI 一鍵安裝文字與手動安裝教學'}
            </div>
          </div>

          <ChevronDown
            className={`w-5 h-5 text-amber-800 shrink-0 transition-transform duration-200 ${
              advancedOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {advancedOpen && (
          <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-amber-200/80 space-y-5">
            <p className="text-xs sm:text-sm text-amber-900/90 m-0 leading-relaxed">
              <strong>重要聲明：</strong>此 MCP 範例專案為個人／社群教學參考，<strong>非玉山證券官方提供、建置或委託營運</strong>。使用前請先閱讀專案內的 <code className="font-mono bg-white/80 px-1 rounded">README.md</code> 與資安說明；<strong>切勿將帳號、密碼或 <code className="font-mono">.p12</code> 憑證貼入 AI 對話框</strong>。
            </p>

            {/* 3 大安全機制（改為初學者白話說明） */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="rounded-xl bg-white/95 border border-amber-200 p-3.5 space-y-1">
                <div className="font-bold text-[#22252A]">1. 密碼不會進到 AI 對話框</div>
                <p className="text-xs text-[#475569] m-0 leading-relaxed">
                  檢查環境時只會告訴 AI「這個欄位有沒有填（是／否）」，不會把你的帳號、密碼或憑證內容傳給 AI。
                </p>
              </div>
              <div className="rounded-xl bg-white/95 border border-amber-200 p-3.5 space-y-1">
                <div className="font-bold text-[#22252A]">2. 先檢查再演練（Dry-Run）</div>
                <p className="text-xs text-[#475569] m-0 leading-relaxed">
                  練習下單時會自動幫你檢查價格與張／股單位有沒有填錯，並鎖定為「只產生提案，不會真的送出買賣單」。
                </p>
              </div>
              <div className="rounded-xl bg-white/95 border border-amber-200 p-3.5 space-y-1">
                <div className="font-bold text-[#22252A]">3. 預設離線不自動連網</div>
                <p className="text-xs text-[#475569] m-0 leading-relaxed">
                  預設<strong>不會自動上網檢查更新</strong>（完全安靜、不主動傳送資料），個人筆記放 <code className="font-mono bg-slate-100 px-1 rounded">custom/</code> 更新時不會被蓋掉。
                </p>
              </div>
            </div>

            {/* 新手安全啟動提示詞 */}
            <div className="space-y-2">
              <div className="text-xs sm:text-sm font-bold text-[#006B54]">
                套用到 AI 時的「新手安全啟動提示詞」（安裝完成後使用前必貼）
              </div>
              <CopyCodeBlock
                label="新手安全啟動提示詞"
                code={AI_SAFE_START_PROMPT}
                buttonText="複製啟動提示詞"
              />
            </div>

            {/* 超簡單安裝方式：透過 AI Agent 一鍵貼上即可自動安裝 */}
            <div
              className="esun-card p-6 sm:p-7 space-y-4"
              style={{ border: '2px solid #009E73', backgroundColor: '#FFFFFF' }}
            >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: '#009E73' }}
          >
            <Bot className="w-3.5 h-3.5" />
            最簡單安裝方式
          </span>
          <span className="text-xs font-semibold text-[#006B54]">
            不用背指令！交給 AI Agent 自動判斷並完成安裝
          </span>
        </div>

        <h4 className="text-lg sm:text-xl font-bold text-[#22252A] m-0">
          只要 2 個動作，把下面文字貼給 AI Agent 就搞定
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl p-3.5 bg-[#F0F9F6] border border-emerald-200 flex items-start gap-2.5">
            <span className="w-6 h-6 rounded-full bg-[#009E73] text-white text-xs font-bold flex items-center justify-center shrink-0">
              1
            </span>
            <div className="space-y-0.5">
              <div className="font-bold text-[#006B54] flex items-center gap-1.5">
                <FolderOpen className="w-4 h-4 shrink-0" />
                打開 AI Agent 並指定資料夾
              </div>
              <p className="text-xs text-[#22252A] m-0 leading-relaxed">
                開啟 <strong>Cursor、Antigravity 或 Claude Code</strong>，選擇一個你要放這個範例的空白資料夾。
              </p>
            </div>
          </div>

          <div className="rounded-xl p-3.5 bg-[#F0F9F6] border border-emerald-200 flex items-start gap-2.5">
            <span className="w-6 h-6 rounded-full bg-[#009E73] text-white text-xs font-bold flex items-center justify-center shrink-0">
              2
            </span>
            <div className="space-y-0.5">
              <div className="font-bold text-[#006B54] flex items-center gap-1.5">
                <Copy className="w-4 h-4 shrink-0" />
                複製下方文字貼進對話框
              </div>
              <p className="text-xs text-[#22252A] m-0 leading-relaxed">
                AI 會自動連到 GitHub、判斷你的電腦環境並完成安裝與安全檢查，全程帶你一步步確認。
              </p>
            </div>
          </div>
        </div>

        <CopyCodeBlock
          label="直接複製貼給 AI Agent（自動連結 GitHub 安裝與健檢）"
          code={AI_INSTALL_PROMPT}
          buttonText="一鍵複製文字"
        />

        <div className="flex items-start gap-2 text-xs text-[#9A3412] bg-[#FFF5F2] border border-orange-200 rounded-lg px-3.5 py-2.5 leading-relaxed">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#F37021]" />
          <span>
            <strong>重要提醒：</strong>玉山官方 Python SDK（<code className="font-mono bg-white px-1 rounded">.whl</code>）請務必自行到{' '}
            <a
              href={ESUN_PREREQ_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A3412] font-bold underline"
            >
              玉山證券官方事前準備頁
            </a>{' '}
            下載，帳號與密碼也請<strong>親自填在本機 <code className="font-mono bg-white px-1 rounded">.env</code> 檔</strong>，絕不貼進任何 AI 對話框。
          </span>
        </div>

        {/* 預設收合：想自己手動下指令安裝的人可展開 */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
          <button
            type="button"
            onClick={() => setManualOpen((prev) => !prev)}
            aria-expanded={manualOpen}
            className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#475569]">
              <Terminal className="w-4 h-4 text-[#009E73]" />
              想自己動手打指令安裝？點此展開手動步驟（選用）
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                manualOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {manualOpen && (
            <div className="px-4 pb-4 pt-2 border-t border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#22252A]">
                  1. 下載後安裝套件並跑測試（pytest）：
                </span>
                <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setInstallMethod('uv')}
                    className="px-3 py-1 rounded-md border-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: installMethod === 'uv' ? '#009E73' : 'transparent',
                      color: installMethod === 'uv' ? '#FFFFFF' : '#64748B',
                    }}
                  >
                    uv（推薦）
                  </button>
                  <button
                    type="button"
                    onClick={() => setInstallMethod('pip')}
                    className="px-3 py-1 rounded-md border-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: installMethod === 'pip' ? '#009E73' : 'transparent',
                      color: installMethod === 'pip' ? '#FFFFFF' : '#64748B',
                    }}
                  >
                    pip
                  </button>
                </div>
              </div>
              <CopyCodeBlock
                label={installMethod === 'uv' ? '使用 uv 安裝與測試' : '使用 pip 安裝與測試'}
                code={installMethod === 'uv' ? uvCommands : pipCommands}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-xs font-bold text-[#22252A]">
                  2. 接上你的 AI 工具：
                </span>
                <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setAiClient('cursor')}
                    className="px-3 py-1 rounded-md border-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: aiClient === 'cursor' ? '#006B54' : 'transparent',
                      color: aiClient === 'cursor' ? '#FFFFFF' : '#64748B',
                    }}
                  >
                    Cursor / Antigravity
                  </button>
                  <button
                    type="button"
                    onClick={() => setAiClient('claude')}
                    className="px-3 py-1 rounded-md border-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: aiClient === 'claude' ? '#006B54' : 'transparent',
                      color: aiClient === 'claude' ? '#FFFFFF' : '#64748B',
                    }}
                  >
                    Claude Code
                  </button>
                </div>
              </div>
              <CopyCodeBlock
                label={aiClient === 'cursor' ? 'mcp_config.json 設定範例' : 'Claude Code 註冊指令'}
                code={aiClient === 'cursor' ? cursorJson : claudeCmd}
              />
            </div>
          )}
        </div>
      </div>
          </div>
        )}
      </div>

      {/* 預設收合：進階補充（什麼是 GitHub 與簡單操作說明） */}
      <div className="esun-card overflow-hidden">
        <button
          type="button"
          onClick={() => setGithubOpen((prev) => !prev)}
          aria-expanded={githubOpen}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left bg-white border-0 cursor-pointer hover:bg-slate-50 transition-colors"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B54]">
              <FolderGit2 className="w-4 h-4 text-[#009E73]" />
              進階補充・第一次接觸必看（預設收合）
            </div>
            <h4 className="text-base sm:text-lg font-bold text-[#22252A] m-0">
              什麼是 GitHub？簡單 4 招操作說明
            </h4>
            <div className="text-xs text-[#64748B]">
              {githubOpen ? '點擊收合 GitHub 入門說明' : '點選展開看懂 GitHub 怎麼閱讀、下載與更新範例'}
            </div>
          </div>

          <ChevronDown
            className={`w-5 h-5 text-[#009E73] shrink-0 transition-transform duration-200 ${
              githubOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {githubOpen && (
          <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-slate-100 space-y-4">
            <p className="text-xs sm:text-sm text-[#475569] m-0 leading-relaxed">
              你可以把 <strong>GitHub</strong> 想像成<strong>「專門放程式碼的 Google 雲端硬碟」</strong>——差別在於它會清楚記住每一次修改歷史，而且大家可以直接在上面免費閱讀、下載作者整理好的範例程式與教學文件。
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {GITHUB_BASICS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl p-4 bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E6F5F0] text-[#006B54]">
                    第 {item.step} 招
                  </span>
                  <div className="text-sm font-bold text-[#22252A]">
                    {item.title}
                  </div>
                  <p className="text-xs text-[#475569] m-0 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="rounded-xl px-4 py-2.5 text-xs text-[#006B54] flex items-start gap-2"
              style={{ backgroundColor: '#F0F9F6', border: '1px solid #A7F3D0' }}
            >
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#009E73]" />
              <span>
                <strong>小提示：</strong>初學者只是要下載別人分享的範例，<strong>不需要先學 Git 指令</strong>，也不用擔心不小心改壞作者的專案——你下載的都是自己電腦上的一份複本，可以安心練習！
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 預設收合：新手專有名詞小辭典 */}
      <div className="esun-card overflow-hidden">
        <button
          type="button"
          onClick={() => setGlossaryOpen((prev) => !prev)}
          aria-expanded={glossaryOpen}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left bg-white border-0 cursor-pointer hover:bg-slate-50 transition-colors"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B54]">
              <BookOpen className="w-4 h-4 text-[#009E73]" />
              看不懂名詞？看這裡就對了（預設收合）
            </div>
            <h4 className="text-base sm:text-lg font-bold text-[#22252A] m-0">
              初學者專有名詞小辭典
            </h4>
            <div className="text-xs text-[#64748B]">
              {glossaryOpen ? '點擊收合專有名詞解釋' : '點選展開查看 AI Agent、Python、.env、.p12 等 12 個名詞白話說明'}
            </div>
          </div>

          <ChevronDown
            className={`w-5 h-5 text-[#009E73] shrink-0 transition-transform duration-200 ${
              glossaryOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {glossaryOpen && (
          <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-slate-100 space-y-3">
            <div className="inline-flex items-center gap-1 text-xs text-[#64748B]">
              <Info className="w-3.5 h-3.5 text-[#009E73]" />
              用生活化白話解釋安裝與操作時會看到的字
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {GLOSSARY_ITEMS.map((item) => (
                <div
                  key={item.term}
                  className="rounded-xl p-3.5 bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <div className="text-xs sm:text-sm font-bold text-[#006B54] font-mono">
                    {item.term}
                  </div>
                  <p className="text-xs text-[#334155] m-0 leading-relaxed">
                    {item.plain}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

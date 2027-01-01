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
  Info,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

const REPO_URL = 'https://github.com/dj8111/esun-local-mcp-demo';
const PROMPTS_URL = `${REPO_URL}/blob/main/AI_PROMPTS.md`;
const ESUN_PREREQ_URL =
  'https://www.esunsec.com.tw/trading-platforms/api-trading/docs/prerequisites/';

const AI_INSTALL_PROMPT = `請幫我從 GitHub 下載並安裝玉山 API 本機 MCP 範例專案：
${REPO_URL}

（提醒：這是個人／社群教學範例，非玉山證券官方提供。）
請依序幫我完成：
1. 先下載（git clone）專案到我指定的資料夾，並幫我檢查電腦是否有 Python 3.10～3.13。
2. 優先使用 uv（若沒有則改用 pip 建立 .venv 虛擬環境）安裝套件並執行 pytest -v 安全測試。
3. 幫我設定這個 AI 工具的 MCP 連線（mcp_config.json 或 claude mcp add）。
4. 提醒我玉山官方 SDK（.whl）必須自行去玉山證券官網下載，不要從不明來源安裝。
5. 全程保持「模擬模式＋乾跑模式＋禁止真實下單」，且預設不要自動連網檢查更新。
6. 絕不要求我把帳號、密碼或 .p12 憑證貼進對話框；請引導我親自在本機編輯器填寫 .env。`;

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
    desc: '只要把專案網址貼給 AI Agent（用上面的「一鍵複製安裝提示詞」），AI 就能自動幫你把檔案抓到電腦裡。',
  },
  {
    step: '04',
    title: '看問題回報與更新版本（Issues / Releases）',
    desc: '之後若想看有沒有新版，可以點右側「Releases」；如果遇到疑難雜症，也能在「Issues」看看別人遇過的解法。',
  },
];

const GLOSSARY_ITEMS = [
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
  {
    term: 'pytest / Token',
    plain: 'pytest 是自動檢查工具，跑完看到綠燈（passed）代表安裝正確；Token 是 AI 對話用量額度，做成獨立程式後就不會消耗。',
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
 * esun-local-mcp-demo 連結、預設收合之「進階選配（V2.0）」區塊、
 * AI Agent 一鍵安裝提示詞、初學者安裝教學、GitHub 入門與專有名詞小辭典
 */
export function McpInstallGuide() {
  const [advancedOpen, setAdvancedOpen] = useState(false);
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
              想動手試試看？前往{' '}
              <code className="font-mono text-base sm:text-xl bg-white px-2 py-0.5 rounded border border-emerald-200 text-[#006B54]">
                dj8111/esun-local-mcp-demo
              </code>
            </h3>

            <p className="text-xs sm:text-sm text-[#22252A] m-0 leading-relaxed max-w-2xl">
              這個範例專案已獨立放在 GitHub，與教學網站分開管理，避免把你的本機設定檔或憑證誤傳到網站專案。專案<strong>不包含</strong>官方 <code className="font-mono text-xs bg-white px-1 rounded">.whl</code> 套件與任何真實帳密。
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
                ? '點擊收合安全特色說明與啟動提示詞'
                : '點選展開查看 3 大安全保護機制、AI 一鍵安裝文字與新手安全啟動提示詞'}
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
          </div>
        )}
      </div>

      {/* 最省事方式：直接複製文字給 AI Agent 幫你從 GitHub 安裝 */}
      <div
        className="esun-card p-6 sm:p-7 space-y-3"
        style={{ border: '2px solid #009E73', backgroundColor: '#FFFFFF' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: '#009E73' }}
          >
            <Bot className="w-3.5 h-3.5" />
            懶人推薦・一鍵複製
          </span>
          <span className="text-xs font-semibold text-[#006B54]">
            不想自己打指令？直接貼給 AI Agent 幫你裝
          </span>
        </div>

        <h4 className="text-lg sm:text-xl font-bold text-[#22252A] m-0">
          把這段文字貼給 AI，就能自動連上 GitHub 下載並安裝 MCP
        </h4>
        <p className="text-xs sm:text-sm text-[#475569] m-0 leading-relaxed">
          如果你已經在用 <strong>Cursor、Antigravity 或 Claude Code</strong>，點右上角「複製安裝指令」，直接貼進對話框送出即可，AI 會照著安全步驟帶你安裝。
        </p>

        <CopyCodeBlock
          label="直接複製貼給 AI Agent（自動連結 GitHub 安裝 MCP）"
          code={AI_INSTALL_PROMPT}
          buttonText="複製安裝指令"
        />
      </div>

      {/* 初學者 4 步手動安裝教學 */}
      <div className="esun-card p-6 sm:p-7 space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B54]">
            <Terminal className="w-4 h-4 text-[#009E73]" />
            手動安裝教學（跟著做 4 步驟）
          </div>
          <h4 className="text-lg sm:text-xl font-bold text-[#22252A] m-0">
            如果你想自己動手裝，每一步也都附白話解釋
          </h4>
        </div>

        {/* Step 1: 下載專案與準備環境 */}
        <div className="rounded-xl p-4 sm:p-5 bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-[#009E73] text-white text-xs font-bold flex items-center justify-center shrink-0">
              1
            </span>
            <h5 className="text-sm sm:text-base font-bold text-[#22252A] m-0">
              先準備 Python（3.10～3.13）並下載範例專案
            </h5>
          </div>
          <p className="text-xs sm:text-sm text-[#475569] m-0 leading-relaxed">
            到{' '}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#006B54] font-semibold underline"
            >
              GitHub 專案頁
            </a>{' '}
            點綠色 <strong>Code → Download ZIP</strong> 解壓縮到你的電腦資料夾；如果電腦有裝 Git，也可以直接在終端機貼上下方指令下載（Clone）：
          </p>
          <CopyCodeBlock
            label="下載專案並進入資料夾"
            code={`git clone https://github.com/dj8111/esun-local-mcp-demo.git
cd esun-local-mcp-demo`}
          />
          <p className="text-xs text-[#64748B] m-0">
            小提醒：玉山官方 Python SDK（<code className="font-mono bg-white px-1 rounded">.whl</code>）請另外到{' '}
            <a
              href={ESUN_PREREQ_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#006B54] font-semibold underline"
            >
              玉山證券官方事前準備頁
            </a>{' '}
            下載，切勿安裝來路不明的套件。
          </p>
        </div>

        {/* Step 2: 安裝套件並跑安全檢查 */}
        <div className="rounded-xl p-4 sm:p-5 bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#009E73] text-white text-xs font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <h5 className="text-sm sm:text-base font-bold text-[#22252A] m-0">
                安裝必要工具並跑一次安全檢查（pytest）
              </h5>
            </div>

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
                pip（傳統方式）
              </button>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#475569] m-0 leading-relaxed">
            {installMethod === 'uv'
              ? 'uv 是目前最省事的 Python 安裝工具，會自動幫你建立獨立的虛擬環境並裝好套件。最後一行 pytest 會幫你確認 4 項安全測試是否全部通過。'
              : '如果電腦沒裝 uv，也可以改用 Python 內建的 pip。先建立並進入 .venv 虛擬環境（獨立小房間），再安裝並跑 pytest 安全測試。'}
          </p>

          <CopyCodeBlock
            label={installMethod === 'uv' ? '使用 uv 安裝與測試（推薦）' : '使用 pip 安裝與測試'}
            code={installMethod === 'uv' ? uvCommands : pipCommands}
          />
        </div>

        {/* Step 3: 接上 AI 工具 */}
        <div className="rounded-xl p-4 sm:p-5 bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#009E73] text-white text-xs font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <h5 className="text-sm sm:text-base font-bold text-[#22252A] m-0">
                把這個小幫手接上你的 AI 工具
              </h5>
            </div>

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

          <p className="text-xs sm:text-sm text-[#475569] m-0 leading-relaxed">
            {aiClient === 'cursor'
              ? '打開工具的 MCP 設定檔（mcp_config.json），貼上下方設定。記得把「/你的實際路徑/esun-local-mcp-demo」換成你電腦上的真實資料夾位置（Windows 請把反斜線 \\ 改成斜線 / 或雙反斜線 \\\\）。'
              : '在終端機貼上下方指令即可註冊。記得把「/你的實際路徑/esun-local-mcp-demo」換成你電腦上的真實資料夾位置。'}
          </p>

          <CopyCodeBlock
            label={aiClient === 'cursor' ? 'mcp_config.json 設定範例' : 'Claude Code 註冊指令'}
            code={aiClient === 'cursor' ? cursorJson : claudeCmd}
          />
        </div>

        {/* Step 4: 安全啟動與親填 .env */}
        <div
          className="rounded-xl p-4 sm:p-5 space-y-2.5"
          style={{ backgroundColor: '#F0F9F6', border: '1.5px solid #A7F3D0' }}
        >
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-[#006B54] text-white text-xs font-bold flex items-center justify-center shrink-0">
              4
            </span>
            <h5 className="text-sm sm:text-base font-bold text-[#006B54] m-0">
              親手在本機填寫 .env，開始模擬練習
            </h5>
          </div>
          <p className="text-xs sm:text-sm text-[#22252A] m-0 leading-relaxed">
            把專案裡的{' '}
            <a
              href={PROMPTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#006B54] font-semibold underline"
            >
              AI_PROMPTS.md
            </a>{' '}
            貼給 AI，讓它依序帶你完成 <strong>免責提醒 → 環境檢查 → 建立空白 .env → 模擬測試</strong>。
          </p>
          <div className="flex items-start gap-2 text-xs text-[#9A3412] bg-[#FFF5F2] border border-orange-200 rounded-lg px-3 py-2 leading-relaxed">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#F37021]" />
            <span>
              <strong>記住最重要原則：</strong>帳號、密碼、憑證密碼請<strong>親自在本機編輯器填進 .env 檔</strong>，絕不要貼進 AI 對話框。所有安全開關預設都會<strong>鎖定在「模擬與乾跑模式」</strong>，而且<strong>不會自動連網檢查更新</strong>（完全安靜、不會偷傳資料）。
            </span>
          </div>
        </div>
      </div>

      {/* 進階內容：什麼是 GitHub 與簡單操作說明 */}
      <div className="esun-card p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B54]">
              <FolderGit2 className="w-4 h-4 text-[#009E73]" />
              進階補充・第一次接觸必看
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-[#22252A] m-0">
              什麼是 GitHub？簡單 4 招操作說明
            </h4>
          </div>
        </div>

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

      {/* 新手專有名詞小辭典 */}
      <div className="esun-card p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B54]">
              <BookOpen className="w-4 h-4 text-[#009E73]" />
              看不懂名詞？看這裡就對了
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-[#22252A] m-0">
              初學者專有名詞小辭典
            </h4>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
            <Info className="w-3.5 h-3.5 text-[#009E73]" />
            用生活化白話解釋安裝時會看到的字
          </span>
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
    </div>
  );
}

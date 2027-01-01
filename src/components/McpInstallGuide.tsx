import { useState } from 'react';
import {
  BookOpen,
  Check,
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

const GLOSSARY_ITEMS = [
  {
    term: 'GitHub / Clone',
    plain: '程式碼的雲端資料夾。「Clone」就是把整個範例專案下載到自己電腦；不想用指令也可以直接在 GitHub 網頁點綠色的 Code → Download ZIP 解壓縮。',
  },
  {
    term: '終端機（Terminal）',
    plain: '用文字下指令給電腦的地方（Windows 叫「命令提示字元」或「PowerShell」；Mac 叫「終端機」）。把教學裡的指令複製貼上按 Enter 就能執行。',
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
    term: 'SIMULATION / DRY_RUN',
    plain: '模擬模式（SIMULATION）與乾跑模式（DRY_RUN=true）。這兩個開關預設都幫你開好，只會演練與檢查參數，不會真的送出買賣單。',
  },
  {
    term: 'pytest',
    plain: '自動檢查工具。跑完看到全部綠燈（passed），就代表你的本機安裝與安全設定沒有漏掉。',
  },
  {
    term: 'Token（AI 額度）',
    plain: 'AI 工具計算對話用量的單位。每次透過 AI 聊天呼叫工具都會消耗一些額度，但做成獨立程式後就不會消耗。',
  },
];

function CopyCodeBlock({
  code,
  label,
}: {
  code: string;
  label?: string;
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
              複製
            </>
          )}
        </button>
      </div>
      <pre className="m-0 p-3.5 text-xs text-emerald-200 font-mono overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/**
 * esun-local-mcp-demo 連結、初學者安裝教學與專有名詞小辭典
 */
export function McpInstallGuide() {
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

      {/* 初學者 4 步安裝教學 */}
      <div className="esun-card p-6 sm:p-7 space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B54]">
            <Terminal className="w-4 h-4 text-[#009E73]" />
            初學者安裝教學（跟著做 4 步驟）
          </div>
          <h4 className="text-lg sm:text-xl font-bold text-[#22252A] m-0">
            從下載到接上 AI 工具，每一步都附白話解釋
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
              複製「安全啟動提示詞」，親手在本機填寫 .env
            </h5>
          </div>
          <p className="text-xs sm:text-sm text-[#22252A] m-0 leading-relaxed">
            開啟專案裡的{' '}
            <a
              href={PROMPTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#006B54] font-semibold underline"
            >
              AI_PROMPTS.md
            </a>{' '}
            貼給 AI，讓它依序幫你跑 <strong>免責提醒 → 環境檢查 → 建立空白 .env → 模擬測試</strong>。
          </p>
          <div className="flex items-start gap-2 text-xs text-[#9A3412] bg-[#FFF5F2] border border-orange-200 rounded-lg px-3 py-2">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#F37021]" />
            <span>
              <strong>記住最重要原則：</strong>帳號、密碼、憑證密碼請<strong>親自在本機編輯器填進 .env 檔</strong>，絕不要貼進 AI 對話框。預設 <code className="font-mono bg-white px-1 rounded">ESUN_MODE=SIMULATION</code>、<code className="font-mono bg-white px-1 rounded">ESUN_DRY_RUN=true</code>、<code className="font-mono bg-white px-1 rounded">ESUN_ALLOW_TRADE=false</code>、<code className="font-mono bg-white px-1 rounded">ESUN_CHECK_UPDATE=false</code>，不會自動下單也不會偷連網。
            </span>
          </div>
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

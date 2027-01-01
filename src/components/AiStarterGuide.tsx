import { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  FolderArchive,
  FolderOpen,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { withBase } from '../utils/paths';

interface AiStarterGuideProps {
  baseUrl?: string;
}

type ToolTabId = 'ide' | 'claude' | 'codex' | 'web';

const TOOL_GUIDES: Record<
  ToolTabId,
  { label: string; title: string; pathHint: string; steps: string[] }
> = {
  ide: {
    label: 'Cursor / Antigravity / Windsurf',
    title: '最推薦：開發式 AI 工具（Agent IDE）',
    pathHint: '.agents/skills/esun-trade-api/',
    steps: [
      '在電腦新建一個資料夾（例如 esun-api-project），把解壓縮後的懶人包放進去。',
      '若想讓工具長期記住規則，可把懶人包放到專案內的 .agents/skills/esun-trade-api/。',
      '用 Cursor、Antigravity 或 Windsurf 開啟這個資料夾，直接貼上「開局第一句話」。',
    ],
  },
  claude: {
    label: 'Claude Code',
    title: '終端機開發工具（Claude Code）',
    pathHint: '.claude/skills/esun-trade-api/',
    steps: [
      '把解壓縮後的懶人包放到專案的 .claude/skills/esun-trade-api/（或全域 ~/.claude/skills/esun-trade-api/）。',
      '在專案資料夾打開終端機啟動 Claude Code，它會自動讀取 SKILL.md 規範。',
      '貼上下方「開局第一句話」，讓 AI 先帶你檢查環境。',
    ],
  },
  codex: {
    label: 'OpenAI Codex',
    title: 'OpenAI Codex',
    pathHint: '~/.codex/skills/esun-trade-api/',
    steps: [
      '把懶人包放到 ~/.codex/skills/esun-trade-api/（Windows 為 %USERPROFILE%\\.codex\\skills\\esun-trade-api\\）。',
      '開啟你的專案資料夾，並確認 .p12 憑證與模擬設定檔放在本機（不要貼進對話框）。',
      '貼上「開局第一句話」就能開始依規範開發。',
    ],
  },
  web: {
    label: '一般網頁版 AI',
    title: '網頁版 ChatGPT / Gemini / Claude',
    pathHint: '直接上傳附件檔案',
    steps: [
      '開啟新的對話視窗，點擊「上傳檔案」，把懶人包裡的 references/llms-full.txt 與 SKILL.md 上傳上去。',
      '貼上下方提示詞，請 AI 先照著官方規則幫你整理規格與程式碼。',
      '因為網頁版無法直接操作你的電腦，複製程式後需要自己在電腦執行並把紅字錯誤貼回去修正。',
    ],
  },
};

const PROMPTS = [
  {
    id: 'starter',
    badge: '第 1 步必貼',
    title: '開局第一句話（環境檢查＋建模擬專案）',
    desc: '第一次把懶人包交給 AI 時，直接複製這段文字，AI 會先幫你讀規則並檢查電腦環境。',
    code: `請先閱讀這個資料夾裡的 README.md、SKILL.md 與 references/getting-started.md。
我想要使用玉山證券 API（目前先用模擬環境練習）。
請遵守以下安全原則：
1. 不要要求我把帳號、密碼、.p12 憑證密碼或 config.ini 內容貼進對話框。
2. 先確認我的作業系統與 Python（3.10～3.13）環境是否準備好，每次只給 1～2 個步驟。
3. 官方 SDK（.whl）提醒我自行從玉山證券官網下載。
4. 程式預設鎖定模擬環境（SIMULATION）與乾跑模式（DRY_RUN=true）。
現在請先帶我完成環境健檢！`,
  },
  {
    id: 'spec-gui',
    badge: '提出需求',
    title: '用白話提出功能需求（含 GUI 固定介面按鈕）',
    desc: '寫清楚想做什麼功能、風控條件，也可以多加一句請 AI 順便做好有按鈕的操作視窗。',
    code: `我想開發一個玉山證券 API 小工具，請先幫我整理規格，我確認後再開始寫程式：
- 目標商品：例如 0050 或 2330
- 想要的功能：查詢即時報價、查詢目前庫存、模擬下單測試
- 操作介面：請順便幫我做一個簡單的「有按鈕畫面（GUI）」，按下單前要再跳出一次人工確認視窗
- 風控與安全：預設 DRY_RUN=true，並設定單筆數量上限，非限價單不要帶價格（避免 O00014）
請先列出規格清單跟我確認！`,
  },
  {
    id: 'debug',
    badge: '除錯專用',
    title: '遇到紅色錯誤訊息時（不要整份重寫）',
    desc: '程式執行失敗時，把終端機出現的紅字貼進【】裡面交給 AI。',
    code: `我執行時出現以下錯誤訊息：
【把終端機的紅字錯誤貼在這裡】

請先對照懶人包裡的 references/llms.txt 或錯誤碼說明找出原因。
請不要整份程式重寫，只修正有問題的那一小段，並用白話告訴我為什麼出錯。`,
  },
];

const FOLDER_ITEMS = [
  {
    icon: FileText,
    name: 'SKILL.md',
    plain: '給 AI 看的「工作守則」，教 AI 正確的開發順序與防呆習慣。',
  },
  {
    icon: FileCode2,
    name: 'references/getting-started.md',
    plain: '給零基礎新手看的電腦安裝清單（Python 怎麼裝、玉山憑證放哪）。',
  },
  {
    icon: FileText,
    name: 'references/llms.txt',
    plain: '玉山 API 的精簡說明目錄，幫 AI 快速查資料、減少亂編參數的機率。',
  },
  {
    icon: Wrench,
    name: 'scripts/check_env.py',
    plain: '環境健檢小工具，幫你確認 Python 版本、官方 SDK 與憑證路徑是否正確。',
  },
];

function CopyPromptCard({
  badge,
  title,
  desc,
  code,
}: {
  badge: string;
  title: string;
  desc: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // 忽略瀏覽器剪貼簿限制
    }
  };

  return (
    <div className="esun-card p-5 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <span
            className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full"
            style={{ backgroundColor: '#E6F5F0', color: '#006B54' }}
          >
            {badge}
          </span>
          <h4 className="text-base font-bold text-[#22252A] m-0">{title}</h4>
          <p className="text-xs sm:text-sm text-[#64748B] m-0">{desc}</p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="esun-btn-green inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold border-0 cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              已複製
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              一鍵複製
            </>
          )}
        </button>
      </div>

      <pre className="m-0 p-4 rounded-xl bg-slate-900 text-emerald-200 text-xs font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/**
 * AI 輔助開發教學說明元件
 * 教初學者如何把 AI 懶人包（esun-ai-starter-pack.zip / SKILL.md / llms.txt）提供給 AI 進行開發
 */
export function AiStarterGuide({ baseUrl = '/' }: AiStarterGuideProps) {
  const [activeTool, setActiveTool] = useState<ToolTabId>('ide');
  const currentTool = TOOL_GUIDES[activeTool];

  return (
    <div className="space-y-10">
      {/* 1. 下載 AI 懶人包卡片 */}
      <div
        className="esun-card p-6 sm:p-7 space-y-4"
        style={{ border: '2px solid #009E73', backgroundColor: '#F0F9F6' }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: '#009E73' }}
            >
              <FolderArchive className="w-3.5 h-3.5" />
              AI 開發懶人包（Skill + llms.txt）
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
              先把這包「說明書」下載下來，交給 AI 讀懂
            </h2>
            <p className="text-xs sm:text-sm text-[#22252A] m-0 leading-relaxed max-w-2xl">
              可以把 AI 懶人包想像成給 AI 看的<strong>「玉山 API 專用教材」</strong>。少了它，AI 很容易憑印象猜錯語法；先放進資料夾讓 AI 讀過，開發成功率與安全性都會高很多。
            </p>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0">
            <a
              href={withBase(baseUrl, '/esun-ai-starter-pack.zip')}
              download
              className="esun-btn-cta inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold no-underline"
            >
              <Download className="w-4 h-4" />
              下載完整懶人包（.zip）
            </a>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <a
                href={withBase(baseUrl, '/SKILL.md')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#006B54] font-semibold underline inline-flex items-center gap-0.5"
              >
                SKILL.md <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-400">|</span>
              <a
                href={withBase(baseUrl, '/llms.txt')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#006B54] font-semibold underline inline-flex items-center gap-0.5"
              >
                llms.txt <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-400">|</span>
              <a
                href={withBase(baseUrl, '/references/getting-started.md')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#006B54] font-semibold underline inline-flex items-center gap-0.5"
              >
                getting-started.md <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 把懶人包提供給 AI 的 4 步驟視覺流程 */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            把 AI 懶人包交給 AI 進行開發的 4 個步驟
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            照著這個順序做，第一次用 AI 寫程式也能順順上手
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: '01',
              icon: FolderArchive,
              title: '下載並解壓縮懶人包',
              desc: '在電腦新增一個專案資料夾，把 zip 解壓縮進去；玉山官網下載的憑證與設定檔也放在同資料夾（僅存本機）。',
            },
            {
              step: '02',
              icon: FolderOpen,
              title: '交給你的 AI 工具開啟',
              desc: '用 Cursor、Antigravity、Claude Code 打開該資料夾；若用網頁版 AI，則上傳 llms-full.txt 與 SKILL.md。',
            },
            {
              step: '03',
              icon: Bot,
              title: '貼上「開局第一句話」',
              desc: '請 AI 先讀過懶人包並幫你檢查 Python 與環境是否就緒，不要一開始就直接寫下單程式。',
            },
            {
              step: '04',
              icon: LayoutDashboard,
              title: '說出需求（也能做按鈕介面）',
              desc: '用白話確認規格與風控上限，可請 AI 一併寫出 GUI 固定操作視窗，最後在模擬環境完整驗收。',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="relative esun-card p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: idx < 2 ? '#009E73' : '#006B54' }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#64748B]">
                    STEP {item.step}
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-[#22252A] m-0">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#64748B] m-0 leading-relaxed">
                  {item.desc}
                </p>
                {idx < 3 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#009E73] absolute -right-2.5 top-1/2 -translate-y-1/2 bg-[#F7F9FA] rounded-full" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. 不同 AI 工具該放哪裡？（分頁切換） */}
      <div className="esun-card p-6 sm:p-7 space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006B54]">
            <Sparkles className="w-4 h-4 text-[#009E73]" />
            依你使用的 AI 工具操作
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#22252A] m-0">
            懶人包要放在哪個位置，AI 才讀得到？
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(TOOL_GUIDES) as ToolTabId[]).map((tabId) => {
            const active = activeTool === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => setActiveTool(tabId)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer"
                style={{
                  backgroundColor: active ? '#009E73' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#22252A',
                  borderColor: active ? '#009E73' : '#CBD5E1',
                }}
              >
                {TOOL_GUIDES[tabId].label}
              </button>
            );
          })}
        </div>

        <div
          className="rounded-xl p-5 space-y-3 border"
          style={{ backgroundColor: '#F0F9F6', borderColor: '#A7F3D0' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-bold text-[#006B54] m-0">
              {currentTool.title}
            </h4>
            <code className="text-xs font-mono bg-white px-2.5 py-1 rounded border border-emerald-200 text-[#006B54]">
              建議路徑：{currentTool.pathHint}
            </code>
          </div>
          <ol className="space-y-2 m-0 pl-5 text-xs sm:text-sm text-[#22252A] leading-relaxed">
            {currentTool.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* 4. 直接複製就能用的 3 組開發提示詞 */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            可直接複製貼給 AI 的 3 組實用提示詞
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            照著階段複製貼上，就能讓 AI 乖乖按安全規則幫你開發
          </p>
        </div>

        <div className="space-y-4">
          {PROMPTS.map((p) => (
            <CopyPromptCard key={p.id} {...p} />
          ))}
        </div>
      </div>

      {/* 5. 懶人包裡面有哪些檔案？（白話導覽） */}
      <div className="esun-card p-6 sm:p-7 space-y-4">
        <h3 className="text-lg sm:text-xl font-bold text-[#22252A] m-0">
          懶人包裡面主要有哪些檔案？（白話認識）
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {FOLDER_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="rounded-xl p-4 bg-slate-50 border border-slate-200 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[#E6F5F0] text-[#006B54] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <code className="text-xs sm:text-sm font-bold text-[#006B54] font-mono">
                    {item.name}
                  </code>
                  <p className="text-xs text-[#475569] m-0 leading-relaxed">
                    {item.plain}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. 開發完成前安全檢查 */}
      <div
        className="rounded-2xl p-5 sm:p-6 space-y-3"
        style={{ backgroundColor: '#FFF5F2', border: '1.5px solid #FDBA74' }}
      >
        <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#9A3412]">
          <ShieldCheck className="w-5 h-5 text-[#F37021] shrink-0" />
          開發完成後、正式使用前必確認 3 件事
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm text-[#22252A]">
          <div className="bg-white rounded-xl p-3.5 border border-orange-200 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#009E73] shrink-0 mt-0.5" />
            <span>帳密與 <code className="font-mono text-xs">.p12</code> 只留在本機，沒有被貼進對話框或上傳 GitHub。</span>
          </div>
          <div className="bg-white rounded-xl p-3.5 border border-orange-200 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#009E73] shrink-0 mt-0.5" />
            <span>已在模擬環境依序測完「<strong>查報價 → 模擬下單 → 查成交庫存 → 刪單</strong>」。</span>
          </div>
          <div className="bg-white rounded-xl p-3.5 border border-orange-200 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#009E73] shrink-0 mt-0.5" />
            <span>完成後可獨立於本機執行，日常運作不再經過 AI 對話視窗。</span>
          </div>
        </div>
      </div>
    </div>
  );
}

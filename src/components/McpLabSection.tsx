import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Info,
  LayoutDashboard,
  MessageSquareText,
  MonitorCheck,
  Server,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TerminalSquare,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { McpInstallGuide } from './McpInstallGuide';

type PathTabId = 'self-api' | 'ai-api' | 'ai-mcp';
type FaqCategory = '全部' | '透過 API 自行開發程式' | 'AI 輔助 API 開發' | 'AI 串接 MCP 開發' | '環境與資安';

interface PathStep {
  title: string;
  description: string;
}

const SELF_API_STEPS: PathStep[] = [
  {
    title: '官網申請與下載工具',
    description:
      '到玉山證券官網申請 API 服務，下載數位憑證（.p12）與官方 Python／Node.js 套件。',
  },
  {
    title: '自行撰寫程式邏輯',
    description:
      '對照官方文件，自己寫出查報價、下單條件、風控上限與錯誤處理程式。',
  },
  {
    title: '模擬環境逐項測試',
    description:
      '用模擬帳號依序實測「查報價 → 模擬下單 → 查成交與庫存 → 刪單」，確認每一步都正確。',
  },
  {
    title: '電腦或雲端獨立執行',
    description:
      '驗證無誤後排程常駐執行。全程不用開 AI、不花 Token，速度最快也最穩定。',
  },
];

const AI_API_STEPS: PathStep[] = [
  {
    title: '官網申請並準備資料夾',
    description:
      '同樣先到玉山證券官網下載 .p12 憑證與官方套件，並把本站懶人包放進同一個專案資料夾。',
  },
  {
    title: '用白話說清楚需求（也能做 GUI 介面）',
    description:
      '先跟 AI 說明想買賣的商品、進出場條件、風控上限；你也可以請 AI 一併畫出「有按鈕的操作介面（GUI）」，做到固定介面下單。',
  },
  {
    title: '模擬環境四步驗收',
    description:
      '搭配官方文件規則產生程式後，在模擬環境實測「查報價 → 模擬下單 → 查成交庫存 → 刪單」，並確認 DRY_RUN 開關與系統自動校時。',
  },
  {
    title: '變成獨立程式安心執行',
    description:
      '完成後就像一般電腦軟體或腳本一樣獨立運行，執行時不再需要開著 AI 對話框，也不會上傳交易資料。',
  },
];

const AI_MCP_STEPS: PathStep[] = [
  {
    title: '啟動 Local MCP 範例引導（非官方）',
    description:
      '在支援 MCP 的桌面工具中啟動範例程式，確認免責聲明並自動檢查 Python 版本與官方 SDK 是否已安裝。',
  },
  {
    title: '親自在電腦填寫 .env',
    description:
      '把帳號密碼與憑證路徑親手填進本機 .env 檔案；AI 只會看到是否已設定（true / false），不會讀到你的密碼原文。',
  },
  {
    title: '對話操作，也可搭配 GUI 固定介面',
    description:
      '除了直接用白話查報價、查帳務、產生「模擬下單提案」外，也能請 AI 串接 MCP 做出有按鈕的 GUI 視窗，採固定介面確認後再下單。',
  },
  {
    title: '個人規則統一放 custom/',
    description:
      '想新增個人選股條件或濾網，請放進獨立的 custom/ 資料夾，避免覆蓋範例核心程式，也方便日後更新與維護。',
  },
];

const PROS_LIST = [
  {
    title: '不用先背程式語法也能起步',
    desc: '用平常講話的方式就能查報價、看庫存與檢查環境，最適合初學者跨出第一步。',
  },
  {
    title: '幫你把關環境設定',
    desc: '範例精靈可協助檢查 Python 版本、官方 SDK 狀態與系統校時，減少卡關挫折。',
  },
  {
    title: '帳密與憑證留在自己電腦',
    desc: '密碼只存在本機 .env 檔案，不貼進 AI 對話框；下單預設為「模擬提案＋人工確認」。',
  },
  {
    title: '同樣可以搭配介面（GUI）',
    desc: '不只是純聊天，也可以請 AI 做出有按鈕、有欄位的固定畫面，點擊就能照固定流程確認下單。',
  },
];

const CONS_LIST = [
  {
    title: '僅為範例演示，非官方提供',
    desc: '本內容提及的 Local MCP 屬於教學範例程式，非玉山證券官方提供；使用前務必自行閱讀注意事項並完整驗證。',
  },
  {
    title: '不適合搶秒殺或高頻盯盤',
    desc: '若每次操作都要等 AI 思考與回傳，速度會比獨立執行的 API 程式慢。',
  },
  {
    title: '長期透過 AI 對話會消耗額度',
    desc: '頻繁請 AI 呼叫工具會消耗 Claude／Cursor／Antigravity 等工具的方案額度。',
  },
  {
    title: '不能取代固定風控與電腦環境',
    desc: '依然需要電腦或雲端主機安裝憑證與 SDK，嚴格的停損停利仍須靠固定邏輯與人工覆核。',
  },
];

const COMPARISON_ROWS = [
  {
    aspect: '最適合誰',
    selfApi: '已有程式基礎、想完全掌握細節的人',
    aiApi: '初學者或有想法、想做出獨立程式的人',
    aiMcp: '剛起步、想用白話互動與先體驗的人',
  },
  {
    aspect: '上手門檻',
    selfApi: '高（需自己讀文件、寫程式除錯）',
    aiApi: '中～低（用白話說需求，AI 幫你寫）',
    aiMcp: '低（對話引導檢查與操作）',
  },
  {
    aspect: '能不能做 GUI 固定介面下單？',
    selfApi: '可以（自行開發介面）',
    aiApi: '可以！請 AI 一併寫出按鈕介面',
    aiMcp: '可以！串接 MCP 做出固定操作視窗',
  },
  {
    aspect: '實際運作方式',
    selfApi: '本機／雲端程式獨立運作',
    aiApi: 'AI 幫你產出程式後獨立運作',
    aiMcp: '可透過 AI 對話或固定介面呼叫範例工具',
  },
  {
    aspect: '速度與穩定度',
    selfApi: '快且穩定（適合監控與下單）',
    aiApi: '快且穩定（成品等同自行開發）',
    aiMcp: '對話模式較慢（需等 AI 思考）',
  },
  {
    aspect: '長期 AI 額度成本',
    selfApi: '無額外 AI 成本',
    aiApi: '只有開發與修改時會用到額度',
    aiMcp: '每次透過 AI 對話操作都會消耗額度',
  },
];

const ALL_FAQS: { category: Exclude<FaqCategory, '全部'>; q: string; a: string }[] = [
  {
    category: '透過 API 自行開發程式',
    q: '完全不會寫程式，可以直接走「透過 API 自行開發程式」嗎？',
    a: '不建議一開始就直接硬寫。這條路需要自行看懂 Python 或 Node.js 語法、API 文件與錯誤碼。如果你是初學者，建議先從「AI 串接 MCP 開發」體驗流程，或用「AI 輔助 API 開發」讓 AI 幫你把想法變成程式。',
  },
  {
    category: '透過 API 自行開發程式',
    q: '自己寫 API 程式時，最容易踩到哪些地雷？',
    a: '最常見有三個：1. 忘記先設模擬模式與 DRY_RUN 開關就測試下單；2. 用無限迴圈每秒狂查帳務或歷史資料，觸發系統限流；3. 查無庫存或委託時把空清單當成程式當機。上線前建議逐一用模擬帳號測過。',
  },
  {
    category: 'AI 輔助 API 開發',
    q: 'AI 輔助寫出來的程式，也能有「有按鈕的畫面（GUI）」嗎？',
    a: '可以！你在提需求時，只要多說一句「請幫我做一個簡單的視窗介面，有查報價、查庫存與下單確認按鈕，按下前都要再跳出確認視窗」，AI 就能幫你把核心邏輯跟固定操作介面（GUI）一起做好，不用每次都打字問 AI。',
  },
  {
    category: 'AI 輔助 API 開發',
    q: '用 AI 輔助寫 API，執行程式時交易資料會被傳給 AI 嗎？',
    a: '不會。AI 只在「開發與修改程式」的階段幫你寫程式碼；等程式完成並在你的電腦或雲端獨立執行後，它只會直接跟玉山證券主機連線，交易隱私與下單過程不再經過 AI，也不會消耗 AI 額度。',
  },
  {
    category: 'AI 輔助 API 開發',
    q: 'AI 有時候會寫錯 API 參數怎麼辦？',
    a: '這是新手最常遇到的狀況。建議先把官方文件規則（SKILL.md／llms.txt）放進專案資料夾，要求 AI 照著官方規範寫；完成後務必在模擬環境跑一遍「查報價 → 模擬下單 → 查成交與庫存 → 刪單」，不要跳過測試直接用真錢。',
  },
  {
    category: 'AI 串接 MCP 開發',
    q: '這裡提供的 Local MCP 是玉山證券官方工具嗎？',
    a: '不是喔！本網站提及的 Local MCP 僅為教學用範例程式，僅供範例演示，非玉山證券官方提供之內容。使用前請務必詳閱相關注意事項、資安說明，並在模擬環境自行完整驗證後再評估使用。',
  },
  {
    category: 'AI 串接 MCP 開發',
    q: '用 AI 串接 MCP，也可以做成「固定介面（GUI）下單」嗎？',
    a: '可以！和「AI 輔助 API 開發」一樣，你也可以請 AI 在 MCP 工具外層加上固定按鈕與輸入框的視窗介面（GUI），讓常用動作固定化、減少 AI 誤判風險。不過在真實送出委託前，仍建議保留「人工二次確認」步驟。',
  },
  {
    category: 'AI 串接 MCP 開發',
    q: '這個範例會自己上網檢查更新嗎？自訂條件放哪裡才不會被蓋掉？',
    a: '預設不會自動連網檢查更新（離線安靜、不主動傳送任何資料；技術設定為 ESUN_CHECK_UPDATE=false），只有你主動開啟並查詢時才會讀取公開公告。若有自己的選股或濾網條件，請統一放進 custom/ 資料夾，就不用擔心日後更新被蓋掉。',
  },
  {
    category: '環境與資安',
    q: '三種開發路徑都可以只在手機上完成嗎？',
    a: '不行。不論選哪一條路，玉山 API 套件與 .p12 數位憑證目前都必須安裝在個人電腦（Windows／macOS／Linux）或雲端主機。若想用手機查看，可採「電腦／雲端常駐執行＋遠端桌面或 Telegram／LINE 通知機器人」。',
  },
  {
    category: '環境與資安',
    q: '如果不小心把交易密碼貼進 AI 對話框怎麼辦？',
    a: '請立刻前往玉山證券變更密碼！平常務必把帳號密碼與憑證路徑只填在自己電腦的 .env 或 config.ini 檔案中，絕不要直接貼到任何 AI 聊天視窗或第三方機器人。',
  },
];

const FAQ_CATEGORIES: FaqCategory[] = [
  '全部',
  '透過 API 自行開發程式',
  'AI 輔助 API 開發',
  'AI 串接 MCP 開發',
  '環境與資安',
];

/**
 * 開發路徑與 Local MCP 教學模組（#mcp-lab）
 * 對象：API 與 AI 初學者，以白話說明、視覺流程圖、GUI 介面示意與三路徑完整 FAQ 引導
 */
export function McpLabSection() {
  const [activeTab, setActiveTab] = useState<PathTabId>('ai-api');
  const [activeFaqCategory, setActiveFaqCategory] = useState<FaqCategory>('全部');
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(ALL_FAQS[0].q);

  const visibleFaqs =
    activeFaqCategory === '全部'
      ? ALL_FAQS
      : ALL_FAQS.filter((item) => item.category === activeFaqCategory);

  const currentSteps =
    activeTab === 'self-api'
      ? SELF_API_STEPS
      : activeTab === 'ai-api'
        ? AI_API_STEPS
        : AI_MCP_STEPS;

  return (
    <div className="space-y-11">
      {/* 1. 置頂提醒：手機環境 + Local MCP 非官方範例聲明 */}
      <div className="space-y-3 max-w-4xl mx-auto">
        <div
          className="flex items-start gap-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm leading-relaxed"
          style={{
            backgroundColor: '#FFF5F2',
            border: '1.5px solid #F37021',
            color: '#9A3412',
          }}
        >
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#F37021]" />
          <span>
            <strong>重要聲明（Local MCP）：</strong>本內容所提供或提及之{' '}
            <strong>Local MCP 僅為範例程式，僅供範例演示，非玉山證券官方提供之內容</strong>
            。實際使用前仍須確認相關注意事項、資安風險，並於模擬環境自行驗證。
          </span>
        </div>

        <div
          className="flex items-start gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm leading-relaxed"
          style={{
            backgroundColor: '#F8FAFC',
            border: '1px solid #CBD5E1',
            color: '#334155',
          }}
        >
          <Smartphone className="w-4 h-4 shrink-0 mt-0.5 text-[#009E73]" />
          <span>
            <strong>設備前置提醒：</strong>玉山憑證與 API 套件須安裝在{' '}
            <strong>電腦或雲端環境</strong>，手機無法獨立執行。外出想看盤或接收提醒，請搭配「電腦掛機＋遠端桌面或通知機器人（LINE／Telegram）」。
          </span>
        </div>
      </div>

      {/* 2. 區塊標題與生活化開場 */}
      <div className="text-center space-y-2.5 max-w-3xl mx-auto">
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
          style={{ backgroundColor: '#E6F5F0', color: '#006B54' }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          初學者必看｜3 種開發路徑一看就懂
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#22252A] leading-snug m-0">
          不會寫程式也能開始！
          <br className="hidden sm:inline" />
          用圖解搞懂 <span style={{ color: '#009E73' }}>API</span> 與{' '}
          <span style={{ color: '#006B54' }}>MCP</span> 三條路怎麼選
        </h2>
        <p className="text-sm sm:text-base text-[#64748B] m-0 leading-relaxed">
          把 <strong>API</strong> 想像成「給程式跑的標準廚房」，把 <strong>MCP</strong>{' '}
          想像成「陪你查資料、開好菜單的聰明助手」。後面兩條有 AI 幫忙的路，<strong>一樣可以做出有按鈕的畫面（GUI）進行固定介面下單！</strong>
        </p>
      </div>

      {/* 3. 生活化雙欄比喻卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div
          className="esun-card p-6 space-y-2.5"
          style={{ borderTop: '4px solid #009E73' }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: '#009E73' }}
            >
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#006B54] block">
                超白話比喻
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#22252A] m-0">
                API（標準廚房與食譜）
              </h3>
            </div>
          </div>
          <p className="text-sm text-[#64748B] m-0 leading-relaxed">
            把廚具與食譜寫成固定步驟，架好之後每天自動照表執行、速度最快，也不用再付 AI 對話費用。現在還能請 AI 幫你把廚房架好、順便做一個「按按鈕就能操作」的面板！
          </p>
        </div>

        <div
          className="esun-card p-6 space-y-2.5"
          style={{ borderTop: '4px solid #006B54', backgroundColor: '#F0F9F6' }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: '#006B54' }}
            >
              <MessageSquareText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#006B54] block">
                超白話比喻（範例演示・非官方）
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#22252A] m-0">
                Local MCP（站在旁邊的聰明助手）
              </h3>
            </div>
          </div>
          <p className="text-sm text-[#22252A] m-0 leading-relaxed">
            你用平常講話的方式問：「幫我查 0050 報價」、「幫我列出一筆模擬買單提案」，它就呼叫你電腦上的範例工具去查；最後要不要送出真實委託，還是由你親自點頭確認。
          </p>
        </div>
      </div>

      {/* 4. 三種開發路徑視覺流程圖（一看就懂） */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            三條開發路徑流程圖解
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            不用看懂複雜名詞，一眼看出每一條路怎麼從你的想法連到玉山證券
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* 流程圖 1：透過 API 自行開發程式 */}
          <div className="esun-card p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#475569]">
                路徑 1
              </span>
              <span className="text-xs text-[#64748B]">適合有程式基礎</span>
            </div>
            <h4 className="text-base font-bold text-[#22252A] m-0">
              透過 API 自行開發程式
            </h4>

            <div className="flex flex-col items-center gap-2 py-2 flex-1 justify-center">
              <div className="w-full rounded-xl p-3 bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#22252A]">
                <Code2 className="w-4 h-4 text-slate-600 shrink-0" />
                自己寫 Python／Node.js 程式
              </div>
              <ArrowDown className="w-4 h-4 text-slate-400" />
              <div className="w-full rounded-xl p-3 bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#22252A]">
                <Cpu className="w-4 h-4 text-slate-600 shrink-0" />
                官方 SDK ＋ 本機 .p12 憑證
              </div>
              <ArrowDown className="w-4 h-4 text-slate-400" />
              <div className="w-full rounded-xl p-3 bg-[#E6F5F0] border border-emerald-200 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#006B54]">
                <Server className="w-4 h-4 text-[#009E73] shrink-0" />
                玉山證券主機（獨立快速）
              </div>
            </div>
          </div>

          {/* 流程圖 2：AI 輔助 API 開發 */}
          <div
            className="esun-card p-5 flex flex-col gap-3"
            style={{ border: '2px solid #009E73', backgroundColor: '#F0F9F6' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#009E73] text-white">
                路徑 2・推薦
              </span>
              <span className="text-xs font-bold text-[#006B54]">可做 GUI 按鈕介面</span>
            </div>
            <h4 className="text-base font-bold text-[#006B54] m-0">
              AI 輔助 API 開發
            </h4>

            <div className="flex flex-col items-center gap-2 py-2 flex-1 justify-center">
              <div className="w-full rounded-xl p-3 bg-white border border-emerald-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#22252A]">
                <Bot className="w-4 h-4 text-[#009E73] shrink-0" />
                用白話說需求，AI 幫你寫程式
              </div>
              <ArrowDown className="w-4 h-4 text-[#009E73]" />
              <div className="w-full rounded-xl p-3 bg-white border border-emerald-300 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#006B54]">
                <LayoutDashboard className="w-4 h-4 text-[#009E73] shrink-0" />
                獨立程式／GUI 固定按鈕介面
              </div>
              <ArrowDown className="w-4 h-4 text-[#009E73]" />
              <div className="w-full rounded-xl p-3 bg-[#009E73] text-white flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                <Server className="w-4 h-4 shrink-0" />
                電腦獨立連線玉山主機（省額度）
              </div>
            </div>
          </div>

          {/* 流程圖 3：AI 串接 MCP 開發 */}
          <div
            className="esun-card p-5 flex flex-col gap-3"
            style={{ border: '2px solid #006B54', backgroundColor: '#FFFFFF' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#006B54] text-white">
                路徑 3・範例演示
              </span>
              <span className="text-xs font-bold text-[#006B54]">可做 GUI 按鈕介面</span>
            </div>
            <h4 className="text-base font-bold text-[#22252A] m-0">
              AI 串接 MCP 開發
            </h4>

            <div className="flex flex-col items-center gap-2 py-2 flex-1 justify-center">
              <div className="w-full rounded-xl p-3 bg-[#F0F9F6] border border-emerald-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#22252A]">
                <MessageSquareText className="w-4 h-4 text-[#006B54] shrink-0" />
                對話提問 或 點擊 GUI 固定介面
              </div>
              <ArrowDown className="w-4 h-4 text-[#006B54]" />
              <div className="w-full rounded-xl p-3 bg-[#FFF5F2] border border-orange-200 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#9A3412]">
                <UserCheck className="w-4 h-4 text-[#F37021] shrink-0" />
                Local MCP 範例工具＋人工確認
              </div>
              <ArrowDown className="w-4 h-4 text-[#006B54]" />
              <div className="w-full rounded-xl p-3 bg-[#006B54] text-white flex items-center gap-2.5 text-xs sm:text-sm font-bold">
                <Server className="w-4 h-4 shrink-0" />
                玉山證券主機（非官方範例演示）
              </div>
            </div>
          </div>
        </div>

        {/* 重點提醒：GUI 固定介面下單示意橫幅 */}
        <div
          className="esun-card p-5 flex flex-col md:flex-row items-start md:items-center gap-4"
          style={{ backgroundColor: '#F0F9F6', border: '1.5px solid #009E73' }}
        >
          <div className="flex items-start gap-3 flex-1">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: '#009E73' }}
            >
              <MonitorCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-bold text-[#006B54]">
                小知識：「AI 輔助 API 開發」和「AI 串接 MCP 開發」都能做出有按鈕的畫面（GUI）！
              </div>
              <p className="text-xs sm:text-sm text-[#22252A] m-0 leading-relaxed">
                如果你不喜歡一直打字聊天、擔心 AI 聽錯指令，這兩條路都可以請 AI 幫你把常用功能做成<strong>固定操作視窗</strong>，照著按鈕選股票、填張數、人工按確認再送出。
              </p>
            </div>
          </div>

          {/* 迷你 GUI 按鈕畫面示意圖 */}
          <div className="w-full md:w-64 shrink-0 rounded-xl bg-white border border-emerald-200 p-3 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#64748B] border-b border-slate-100 pb-1.5">
              <span>簡易固定介面示意（GUI）</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[#006B54]">模擬模式</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              <div className="rounded bg-slate-50 border border-slate-200 px-2 py-1 text-[#22252A]">代號：0050</div>
              <div className="rounded bg-slate-50 border border-slate-200 px-2 py-1 text-[#22252A]">股數：1000</div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold text-center">
              <div className="rounded-lg py-1.5 bg-[#E6F5F0] text-[#006B54]">查詢報價</div>
              <div className="rounded-lg py-1.5 bg-[#F37021] text-white">確認下單提案</div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Local MCP 範例程式優缺點（雙欄對照卡片） */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            Local MCP 範例程式的優缺點
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            （提醒：Local MCP 僅為範例演示，非玉山證券官方提供）
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            className="esun-card p-6 space-y-4"
            style={{ backgroundColor: '#E6F5F0', borderColor: '#A7F3D0' }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white bg-[#009E73]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              優點（Pros）
            </div>
            <ul className="space-y-3 m-0 p-0 list-none">
              {PROS_LIST.map((item) => (
                <li
                  key={item.title}
                  className="bg-white/90 rounded-xl p-3.5 border border-emerald-200/80 space-y-1"
                >
                  <div className="text-sm font-bold text-[#006B54] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#009E73] shrink-0" />
                    {item.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#22252A] m-0 leading-relaxed pl-5.5">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="esun-card p-6 space-y-4"
            style={{ backgroundColor: '#FFF5F2', borderColor: '#FDBA74' }}
          >
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: '#F37021' }}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              缺點與限制（Cons）
            </div>
            <ul className="space-y-3 m-0 p-0 list-none">
              {CONS_LIST.map((item) => (
                <li
                  key={item.title}
                  className="bg-white/90 rounded-xl p-3.5 border border-orange-200/80 space-y-1"
                >
                  <div className="text-sm font-bold text-[#9A3412] flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-[#F37021] shrink-0" />
                    {item.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#22252A] m-0 leading-relaxed pl-5.5">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 6. 三種開發路徑對照表 */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            三種開發路徑完整對照表
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            一張表比較「透過 API 自行開發程式」、「AI 輔助 API 開發」與「AI 串接 MCP 開發」
          </p>
        </div>

        <div className="esun-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#64748B] w-[19%]">
                    比較面向
                  </th>
                  <th className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#22252A] w-[26%]">
                    透過 API 自行開發程式
                  </th>
                  <th
                    className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#006B54] w-[28%]"
                    style={{ backgroundColor: '#E6F5F0' }}
                  >
                    AI 輔助 API 開發
                    <span className="ml-1.5 inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#009E73] text-white align-middle">
                      推薦
                    </span>
                  </th>
                  <th
                    className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#006B54] w-[27%]"
                    style={{ backgroundColor: '#F0F9F6' }}
                  >
                    AI 串接 MCP 開發
                    <span className="ml-1.5 inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#006B54] text-white align-middle">
                      範例演示
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-bold text-[#22252A]">
                      {row.aspect}
                    </td>
                    <td className="py-3.5 px-4 text-[#64748B]">{row.selfApi}</td>
                    <td
                      className="py-3.5 px-4 font-medium text-[#22252A]"
                      style={{ backgroundColor: 'rgba(230, 245, 240, 0.45)' }}
                    >
                      {row.aiApi}
                    </td>
                    <td
                      className="py-3.5 px-4 font-medium text-[#22252A]"
                      style={{ backgroundColor: 'rgba(240, 249, 246, 0.45)' }}
                    >
                      {row.aiMcp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="px-5 py-3.5 border-t border-emerald-200 text-xs sm:text-sm text-[#22252A]"
            style={{ backgroundColor: '#E6F5F0' }}
          >
            <strong className="text-[#006B54]">一句話選路建議：</strong>
            想先體驗白話互動，可以從 <strong>AI 串接 MCP 開發（範例演示）</strong> 開始；一旦想讓功能穩定長期自動跑，推薦改用{' '}
            <strong>AI 輔助 API 開發</strong>，兩者都能請 AI 做出有按鈕的固定介面（GUI）來安心下單！
          </div>
        </div>
      </div>

      {/* 7. 三條開發路徑互動步驟（Tab 切換） */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            三條開發路徑操作步驟
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            點選分頁，照著白話 4 步驟一步一步來
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('self-api')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'self-api' ? '#334155' : '#FFFFFF',
              color: activeTab === 'self-api' ? '#FFFFFF' : '#22252A',
              borderColor: activeTab === 'self-api' ? '#334155' : '#CBD5E1',
            }}
          >
            <Code2 className="w-4 h-4" />
            1. 透過 API 自行開發程式
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ai-api')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'ai-api' ? '#009E73' : '#FFFFFF',
              color: activeTab === 'ai-api' ? '#FFFFFF' : '#22252A',
              borderColor: activeTab === 'ai-api' ? '#009E73' : '#CBD5E1',
            }}
          >
            <Cpu className="w-4 h-4" />
            2. AI 輔助 API 開發（推薦）
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ai-mcp')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'ai-mcp' ? '#006B54' : '#FFFFFF',
              color: activeTab === 'ai-mcp' ? '#FFFFFF' : '#22252A',
              borderColor: activeTab === 'ai-mcp' ? '#006B54' : '#CBD5E1',
            }}
          >
            <TerminalSquare className="w-4 h-4" />
            3. AI 串接 MCP 開發（範例演示）
          </button>
        </div>

        <div className="esun-card p-6 sm:p-7 space-y-5">
          {activeTab === 'ai-mcp' && (
            <div
              className="rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#9A3412] flex items-start gap-2"
              style={{ backgroundColor: '#FFF5F2', border: '1px solid #FDBA74' }}
            >
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#F37021]" />
              <span>
                提醒：此處 Local MCP 僅為範例程式與演示用途，非玉山證券官方提供；使用前請自行確認相關注意事項並完成模擬測試。
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentSteps.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-xl p-4 border space-y-2 h-full"
                style={{
                  backgroundColor:
                    activeTab === 'self-api' ? '#F8FAFC' : '#F0F9F6',
                  borderColor:
                    activeTab === 'self-api' ? '#E2E8F0' : '#A7F3D0',
                }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-6 h-6 rounded-full text-xs font-bold text-white flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor:
                        activeTab === 'self-api'
                          ? '#334155'
                          : activeTab === 'ai-api'
                            ? '#009E73'
                            : '#006B54',
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-[#64748B]">
                    STEP 0{idx + 1}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#22252A] m-0 leading-snug">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#64748B] m-0 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {activeTab === 'ai-mcp' && (
            <button
              type="button"
              onClick={() => setActiveTab('ai-api')}
              className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border-2 transition-colors cursor-pointer hover:bg-[#FFF0E6]"
              style={{
                backgroundColor: '#FFF5F2',
                borderColor: '#F37021',
              }}
            >
              <span className="text-xs sm:text-sm font-semibold text-[#9A3412] leading-relaxed">
                已經體驗過 MCP 流程了嗎？點此切換到 <strong>AI 輔助 API 開發</strong>，把功能做成不需開 AI 對話框也能穩定執行的獨立程式或 GUI 視窗！
              </span>
              <span
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold text-white shrink-0"
                style={{ backgroundColor: '#F37021' }}
              >
                查看 AI 輔助 API 開發
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          )}
        </div>
      </div>

      {/* 7.5. esun-local-mcp-demo 連結、初學者安裝教學與專有名詞小辭典 */}
      <McpInstallGuide />

      {/* 8. 安全防呆檢核清單 */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            不同開發路徑的安全注意重點
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            初學者只要守住這幾條原則，就能安心練習與驗證
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="esun-card p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#006B54]">
              <ShieldCheck className="w-4 h-4 text-[#009E73] shrink-0" />
              1. 自行開發 API／AI 輔助 API 開發
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#22252A] m-0 pl-4 leading-relaxed">
              <li>
                <strong>先鎖定模擬與乾跑：</strong>測試期間一律設好{' '}
                <code className="font-mono text-xs bg-slate-100 px-1 rounded">
                  SIMULATION
                </code>{' '}
                與{' '}
                <code className="font-mono text-xs bg-slate-100 px-1 rounded">
                  DRY_RUN=true
                </code>
                。
              </li>
              <li>
                <strong>不要高頻狂查：</strong>避免無限迴圈一直查帳務或歷史資料，以免被系統限流。
              </li>
              <li>
                <strong>查無資料屬於正常：</strong>沒庫存、沒委託時視為空清單，不要當作程式當機。
              </li>
              <li>
                <strong>留意憑證與套件更新：</strong>.p12 憑證到期或官方 SDK 更新時需記得更新。
              </li>
            </ul>
          </div>

          <div
            className="esun-card p-5 space-y-3"
            style={{ backgroundColor: '#F0F9F6', borderColor: '#A7F3D0' }}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[#006B54]">
              <ShieldAlert className="w-4 h-4 text-[#F37021] shrink-0" />
              2. AI 串接 MCP 開發（非官方範例）
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#22252A] m-0 pl-4 leading-relaxed">
              <li>
                <strong>密碼絕不貼進 AI 對話框：</strong>所有機密只放本機{' '}
                <code className="font-mono text-xs bg-white px-1 rounded">.env</code>
                ；若誤貼請立即換密碼。
              </li>
              <li>
                <strong>「提案」不等於「成交」：</strong>即使搭配 GUI 介面，真實下單前務必經過人工確認。
              </li>
              <li>
                <strong>自訂規則請放 custom/：</strong>避免直接改動範例核心，降低升級覆蓋風險。
              </li>
              <li>
                <strong>自行確認並驗證：</strong>Local MCP 僅為範例演示，非官方提供，正式使用前請務必自行驗證邏輯。
              </li>
            </ul>
          </div>

          <div
            className="esun-card p-5 space-y-3"
            style={{ backgroundColor: '#FFF5F2', borderColor: '#FDBA74' }}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[#9A3412]">
              <Smartphone className="w-4 h-4 text-[#F37021] shrink-0" />
              3. 手機端使用共同提醒
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#22252A] m-0 pl-4 leading-relaxed">
              <li>
                <strong>憑證與套件需在電腦／雲端：</strong>手機目前無法獨立掛載玉山 API 與{' '}
                <code className="font-mono text-xs bg-white px-1 rounded">.p12</code>{' '}
                憑證。
              </li>
              <li>
                <strong>遠端查看解法：</strong>採「電腦或雲端常駐執行＋遠端桌面／LINE 或 Telegram 通知機器人」，並妥善控管存取權限。
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 9. 常見問題（涵蓋三種開發路徑＋環境資安） */}
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="text-center space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            常見問題（FAQ）
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            涵蓋三種開發路徑與環境資安問題，可點選分類篩選
          </p>
        </div>

        {/* 分類篩選按鈕 */}
        <div className="flex flex-wrap justify-center gap-2">
          {FAQ_CATEGORIES.map((cat) => {
            const active = activeFaqCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFaqCategory(cat);
                  setOpenFaqKey(null);
                }}
                className="px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer"
                style={{
                  backgroundColor: active ? '#009E73' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#475569',
                  borderColor: active ? '#009E73' : '#CBD5E1',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          {visibleFaqs.map((item) => {
            const isOpen = openFaqKey === item.q;
            return (
              <div key={item.q} className="esun-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaqKey(isOpen ? null : item.q)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left bg-white border-0 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <div className="space-y-1">
                    <span
                      className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: '#E6F5F0', color: '#006B54' }}
                    >
                      {item.category}
                    </span>
                    <div className="text-sm sm:text-base font-bold text-[#22252A]">
                      Q：{item.q}
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#009E73] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    className="px-5 py-4 text-xs sm:text-sm text-[#22252A] leading-relaxed border-t border-slate-100"
                    style={{ backgroundColor: '#F0F9F6' }}
                  >
                    <strong className="text-[#006B54]">A：</strong>
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

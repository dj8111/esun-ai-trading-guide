import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  MessageSquareText,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TerminalSquare,
  XCircle,
} from 'lucide-react';

interface PathStep {
  title: string;
  description: string;
}

const API_PATH_STEPS: PathStep[] = [
  {
    title: '官網開通與下載',
    description:
      '前往玉山證券官網完成 API 申請，下載 .p12 憑證與官方 .whl／.tgz 套件。',
  },
  {
    title: '先寫規格，再寫程式（Spec-Driven）',
    description:
      '先用白話跟 AI 定義清楚商品、進出場條件、風控上限與 DRY_RUN 開關，再搭配 esun-trade-api Skill／llms.txt 產生程式碼。',
  },
  {
    title: '模擬環境四步驗收（Sandbox）',
    description:
      '依序實測「查詢報價 → 模擬下單 → 查成交與庫存 → 刪單」，並確認非限價單不帶價格（避免 O00014）與系統已自動校時（避免 AGA0005／AWA0005）。',
  },
  {
    title: '獨立部署上線',
    description:
      '程式驗證無誤後即可獨立排程運作，執行階段不再依賴 AI 對話視窗，零 Token 消耗。',
  },
];

const MCP_PATH_STEPS: PathStep[] = [
  {
    title: '啟動 5 步引導精靈（無內建 .whl）',
    description:
      '在支援 MCP 的桌面工具中啟動本機 MCP，依序確認免責聲明、選擇是否開啟 ESUN_CHECK_UPDATE 匿名更新通知，並自動健檢 Python 3.7–3.13 與 SDK。',
  },
  {
    title: '本機親填 .env（機密隔離）',
    description:
      '工具會建立空白 .env 與 .gitignore，請親自在電腦編輯器填入帳密與憑證路徑；AI 只會看到 true / false 狀態，絕不讀取密碼原文。',
  },
  {
    title: '通過煙霧測試並使用提案模式',
    description:
      '完成唯讀模擬測試後，即可用白話查報價、查帳務，或透過 propose_order_dry_run 產生「下單提案」，經人工確認才決定是否執行。',
  },
  {
    title: '個人化擴充放 custom/',
    description:
      '未來若想請 AI 幫 MCP 增加個人濾網或規則，一律放進獨立的 custom/ 資料夾，不改動官方核心，且每次調整前確認是否保留更新公告通知。',
  },
];

const PROS_LIST = [
  {
    title: '零門檻對話體驗',
    desc: '免寫完整程式即可用自然語言查報價、查庫存與帳務，新手更容易跨出第一步。',
  },
  {
    title: '內建 5 步健檢與白話排錯',
    desc: '協助偵測 Python 版本、官方 SDK 狀態與系統校時，減少卡在環境設定的挫折。',
  },
  {
    title: '機密與憑證留在本機',
    desc: '帳密與 .p12 憑證只放在自己電腦的 .env，絕不貼進 AI 對話框，並預設模擬與人工確認閘門。',
  },
  {
    title: '快速驗證交易想法',
    desc: '適合先用對話產生模擬下單提案、確認參數邏輯，降低初學者誤操作風險。',
  },
];

const CONS_LIST = [
  {
    title: '不適合高頻與毫秒級盯盤',
    desc: '每次對話查詢都需要等待 AI 模型思考與回傳，速度不如獨立執行的 API 程式。',
  },
  {
    title: '長期高頻使用有模型成本',
    desc: '受 Claude／Cursor／Antigravity 等 AI 工具方案與 Token 額度限制，日常高頻呼叫會消耗額度。',
  },
  {
    title: '仍需電腦或雲端環境',
    desc: '本機 MCP 無法脫離官方 SDK 與 .p12 憑證獨立跑在手機上。',
  },
  {
    title: '不能取代確定性風控程式',
    desc: 'AI 適合輔助分析與提案，正式下單與嚴格停損停利仍須靠固定邏輯程式與人工覆核。',
  },
];

const COMPARISON_ROWS = [
  {
    aspect: '最適合誰',
    pureApi: '已有程式基礎的開發者',
    aiApi: '有策略想法、不想從零手刻的新手',
    mcp: '只想對話查帳、先體驗看看的新手',
  },
  {
    aspect: '上手門檻',
    pureApi: '高（需自行讀文件除錯）',
    aiApi: '中（需能跑 Python 與看懂邏輯）',
    mcp: '低（對話式引導安裝與查詢）',
  },
  {
    aspect: '實際運作方式',
    pureApi: '本機／雲端程式獨立運作',
    aiApi: 'AI 協助產出程式後獨立運作',
    mcp: '每次操作透過 AI 呼叫本機工具',
  },
  {
    aspect: '速度與穩定度',
    pureApi: '快且穩定（適合監控與下單）',
    aiApi: '快且穩定（成品同純 API）',
    mcp: '較慢（需等待 AI 思考與回傳）',
  },
  {
    aspect: '長期模型成本',
    pureApi: '無額外 AI 成本',
    aiApi: '僅開發與除錯階段消耗額度',
    mcp: '每次對話查詢皆消耗額度',
  },
  {
    aspect: '主要定位',
    pureApi: '正式策略、回測、即時監控',
    aiApi: '打造專屬可重跑的交易腳本',
    mcp: '環境健檢、白話查帳、提案確認',
  },
];

const MCP_FAQS = [
  {
    q: '用了 MCP 之後，是不是就永遠不用學寫程式了？',
    a: '如果你只是偶爾查報價、看庫存或確認環境，確實不用寫程式。但如果你想跑自動策略、長期回測或固定條件監控，仍建議改用「AI 輔助寫 API」產出能獨立執行的程式，速度更快也更省 AI 額度。',
  },
  {
    q: '我關閉了 MCP 的更新通知（ESUN_CHECK_UPDATE=false），會不會出問題？',
    a: '平時完全沒問題，關閉後不會發出任何更新檢查請求。但若遇到重大資安漏洞或玉山伺服器端停用舊版本時，系統仍會回覆版本過舊訊息，屆時再回到玉山官方專區更新即可。',
  },
  {
    q: '我可以把自己寫好的選股條件放進 MCP 嗎？',
    a: '可以。請把自訂規則、提示詞與個人參數統一放在 custom/ 資料夾中，不要直接覆蓋官方核心程式。每次請 AI 幫你調整專案時，也記得確認是否要保留更新公告通知開關。',
  },
  {
    q: '不小心把交易密碼貼進 AI 對話框怎麼辦？',
    a: '請立即前往玉山證券更換密碼，之後只在自己電腦的 .env 檔案裡填寫帳密與憑證路徑，絕不貼進任何 AI 視窗。',
  },
];

/**
 * MCP 實驗室模組（#mcp-lab）
 * 包含：前置提醒、費曼白話比喻、MCP 優缺點、三路徑對照表、雙路徑互動步驟、安全檢核清單與 FAQ
 */
export function McpLabSection() {
  const [activeTab, setActiveTab] = useState<'api' | 'mcp'>('mcp');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="space-y-10">
      {/* 1. 前置提醒徽章 + Hero 標題與副標題 */}
      <div className="text-center space-y-4">
        <div
          className="inline-flex items-start sm:items-center gap-2 px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-medium text-left sm:text-center max-w-4xl mx-auto"
          style={{
            backgroundColor: '#FFF5F2',
            border: '1px solid #FDBA74',
            color: '#9A3412',
          }}
        >
          <Smartphone className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0 text-[#F37021]" />
          <span>
            <strong>前置提醒：</strong>玉山憑證與 API 套件目前仍須安裝在{' '}
            <strong>電腦或雲端環境</strong>，手機無法獨立執行。若想用手機查看，需搭配電腦掛機＋遠端桌面或通知機器人（LINE／Telegram）。
          </span>
        </div>

        <div className="space-y-2.5 max-w-3xl mx-auto">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
            style={{ backgroundColor: '#E6F5F0', color: '#006B54' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            MCP 實驗室｜開發路徑選擇指南
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#22252A] leading-snug m-0">
            不確定該直接寫程式，還是先用 AI 對話操作？
            <br className="hidden sm:inline" />
            先看懂 <span style={{ color: '#009E73' }}>API</span> 與{' '}
            <span style={{ color: '#006B54' }}>MCP</span> 的差別
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] m-0 leading-relaxed">
            把 API 當作「給程式跑的標準廚房」，把 MCP 當作「陪你查資料、開好菜單的聰明助手」。不用急著一次到位——你可以先用本機 MCP 安全體驗，有固定策略需求後，再升級到獨立執行的 API 程式。
          </p>
        </div>
      </div>

      {/* 2. 費曼白話比喻卡片（雙欄） */}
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
                費曼白話比喻
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#22252A] m-0">
                API（標準廚房與食譜）
              </h3>
            </div>
          </div>
          <p className="text-sm text-[#64748B] m-0 leading-relaxed">
            就像把廚具與食譜寫成固定流程，只要設定好就能每天自動照表開火、速度最快、也不用付額外的「助手費用」；缺點是第一次要自己把廚房架好、看懂流程。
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
                費曼白話比喻
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#22252A] m-0">
                本機 MCP（站在旁邊的聰明助手）
              </h3>
            </div>
          </div>
          <p className="text-sm text-[#22252A] m-0 leading-relaxed">
            你只要用平常講話的方式問：「幫我查 0050 報價」、「幫我檢查環境裝好了沒」、「幫我列出一筆模擬買單提案」，它就會呼叫你電腦上的安全工具去查；但最後要不要真的開火（送出真實委託），依然要你親自點頭。
          </p>
        </div>
      </div>

      {/* 3. 本機 MCP 優缺點（雙欄對照卡片） */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            使用本機 MCP 的優缺點
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            先了解適合與不適合的場景，再決定是否從對話式助手起步
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 優點 Pros */}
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

          {/* 缺點 Cons */}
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

      {/* 4. 三種開發與使用路徑對照表 */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            三種開發與使用路徑對照表
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            一張表比較「純 API」、「AI 輔助寫 API」與「本機 MCP 操作」
          </p>
        </div>

        <div className="esun-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#64748B] w-[18%]">
                    比較面向
                  </th>
                  <th className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#22252A] w-[27%]">
                    純 API 開發
                  </th>
                  <th
                    className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#006B54] w-[28%]"
                    style={{ backgroundColor: '#E6F5F0' }}
                  >
                    AI 輔助寫 API（Skill / llms.txt）
                    <span className="ml-1.5 inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#009E73] text-white align-middle">
                      進階推薦
                    </span>
                  </th>
                  <th
                    className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#006B54] w-[27%]"
                    style={{ backgroundColor: '#F0F9F6' }}
                  >
                    本機 MCP 操作
                    <span className="ml-1.5 inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#006B54] text-white align-middle">
                      新手體驗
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
                    <td className="py-3.5 px-4 text-[#64748B]">{row.pureApi}</td>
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
                      {row.mcp}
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
            新手可先從 <strong>本機 MCP</strong> 確認環境與體驗流程；一旦有了每天重複執行的策略想法，就改走{' '}
            <strong>AI 輔助寫 API</strong>，產出不需開著 AI 也能穩定執行的獨立程式。
          </div>
        </div>
      </div>

      {/* 5. 兩條開發路徑互動步驟（Stepper / Tab 元件） */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            兩條開發路徑互動步驟
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            切換分頁，查看從環境準備到上線執行的完整 4 步驟
          </p>
        </div>

        {/* Tab 切換列 */}
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('mcp')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border-2 transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'mcp' ? '#009E73' : '#FFFFFF',
              color: activeTab === 'mcp' ? '#FFFFFF' : '#22252A',
              borderColor: activeTab === 'mcp' ? '#009E73' : '#CBD5E1',
            }}
          >
            <TerminalSquare className="w-4 h-4" />
            透過 MCP 開發與使用（對話式本機助手）
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('api')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border-2 transition-all cursor-pointer"
            style={{
              backgroundColor: activeTab === 'api' ? '#006B54' : '#FFFFFF',
              color: activeTab === 'api' ? '#FFFFFF' : '#22252A',
              borderColor: activeTab === 'api' ? '#006B54' : '#CBD5E1',
            }}
          >
            <Cpu className="w-4 h-4" />
            透過 API 開發（能自己長期跑的程式）
          </button>
        </div>

        {/* 步驟卡片區 */}
        <div className="esun-card p-6 sm:p-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(activeTab === 'api' ? API_PATH_STEPS : MCP_PATH_STEPS).map(
              (step, idx) => (
                <div
                  key={step.title}
                  className="rounded-xl p-4 border space-y-2 h-full"
                  style={{
                    backgroundColor: activeTab === 'mcp' ? '#F0F9F6' : '#F8FAFC',
                    borderColor: activeTab === 'mcp' ? '#A7F3D0' : '#E2E8F0',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-6 h-6 rounded-full text-xs font-bold text-white flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor:
                          activeTab === 'mcp' ? '#009E73' : '#006B54',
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
              )
            )}
          </div>

          {activeTab === 'mcp' && (
            <button
              type="button"
              onClick={() => setActiveTab('api')}
              className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border-2 transition-colors cursor-pointer hover:bg-[#FFF0E6]"
              style={{
                backgroundColor: '#FFF5F2',
                borderColor: '#F37021',
              }}
            >
              <span className="text-xs sm:text-sm font-semibold text-[#9A3412] leading-relaxed">
                已經用 MCP 跑順了？點此查看如何用 <strong>AI 輔助寫 API</strong>，把你的查詢與檢查邏輯變成一支不用開對話框就能每天自動跑的 Python 腳本！
              </span>
              <span
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold text-white shrink-0"
                style={{ backgroundColor: '#F37021' }}
              >
                切換看 API 開發路徑
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          )}
        </div>
      </div>

      {/* 6. 不同使用方式的注意重點（安全防呆檢核清單） */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            不同使用方式的注意重點（安全防呆檢核）
          </h3>
          <p className="text-sm text-[#64748B] m-0">
            不論選哪條路，先勾對這些安全守則再開始實作
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="esun-card p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#006B54]">
              <ShieldCheck className="w-4 h-4 text-[#009E73] shrink-0" />
              1. 純 API／AI 輔助寫 API
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#22252A] m-0 pl-4 leading-relaxed">
              <li>
                <strong>預設鎖定模擬與乾跑：</strong>上線前一律先設{' '}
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
                <strong>尊重查詢頻率與快取限制：</strong>避免無限迴圈高頻輪詢帳務或歷史資料，以免觸發系統限流。
              </li>
              <li>
                <strong>優雅處理查無資料：</strong>無庫存、無委託或無成交時要視為正常空清單，不要當作程式當機。
              </li>
              <li>
                <strong>定期檢視憑證與 SDK 版本：</strong>.p12 憑證到期或官方 SDK 更新時，需自行安排展期與升級。
              </li>
            </ul>
          </div>

          <div
            className="esun-card p-5 space-y-3"
            style={{ backgroundColor: '#F0F9F6', borderColor: '#A7F3D0' }}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[#006B54]">
              <ShieldAlert className="w-4 h-4 text-[#F37021] shrink-0" />
              2. 本機 MCP 對話操作
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#22252A] m-0 pl-4 leading-relaxed">
              <li>
                <strong>密碼絕不貼進 AI 對話框：</strong>所有機密只存本機{' '}
                <code className="font-mono text-xs bg-white px-1 rounded">.env</code>
                ；若不慎貼入對話框，請立即更換密碼。
              </li>
              <li>
                <strong>「提案」不等於「成交」：</strong>對話式下單必須經過人工確認，切勿把 MCP 當成搶秒殺或自動追價工具。
              </li>
              <li>
                <strong>客製化修改請放 custom/：</strong>避免直接修改官方核心造成升級覆蓋；官方僅對未修改核心之版本提供排錯支援。
              </li>
              <li>
                <strong>清楚掌握更新通知開關：</strong>可隨時於 .env 切換{' '}
                <code className="font-mono text-xs bg-white px-1 rounded">
                  ESUN_CHECK_UPDATE=true|false
                </code>
                ；關閉時為零網路請求，開啟時亦僅為單向匿名讀取公開公告。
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
                <strong>憑證與套件需在電腦／雲端運作：</strong>手機目前無法獨立掛載玉山 API 與{' '}
                <code className="font-mono text-xs bg-white px-1 rounded">.p12</code>{' '}
                憑證。
              </li>
              <li>
                <strong>替代遠端方案：</strong>若需在外面看盤或互動，請採「電腦或雲端主機執行＋遠端桌面／LINE 或 Telegram 通知機器人」，並妥善控管存取權限。
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 7. 常見問題（FAQ 摺疊元件） */}
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#22252A] m-0">
            MCP 常見問題（FAQ）
          </h3>
        </div>

        <div className="space-y-3">
          {MCP_FAQS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.q} className="esun-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left bg-white border-0 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-[#22252A]">
                    Q：{item.q}
                  </span>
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

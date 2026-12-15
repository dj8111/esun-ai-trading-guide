import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Check,
  Copy,
  Download,
  FileText,
  Film,
  FolderOpen,
  Landmark,
  Layers,
  LayoutGrid,
  Loader2,
  MousePointerClick,
  Play,
  Send,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  DEMO_SCENARIOS,
  STARTER_PACK_FILES,
  withBase,
  type DemoScenario,
  type ScenarioId,
} from '../data/demoScenarios';
import {
  PERSONA_CHANGE_EVENT,
  PERSONA_PROFILES,
  QUIZ_STORAGE_KEY,
  type PersonaId,
} from '../data/quizConfig';
import { VideoModal } from './VideoModal';

/**
 * 右側純視覺成果卡片（完全不放程式碼）
 */
function ScenarioVisualCard({ scenarioId }: { scenarioId: ScenarioId }) {
  const [shockEvent, setShockEvent] = useState<'tsmc-down' | 'ai-up'>('tsmc-down');
  if (scenarioId === 'inventory-pnl') {
    const holdings = [
      { code: '2330', name: '台積電', ratio: '52%', pnl: '+24,800', pct: '+6.4%' },
      { code: '0050', name: '元大台灣50', ratio: '31%', pnl: '+11,250', pct: '+4.8%' },
      { code: '00878', name: '國泰永續高股息', ratio: '17%', pnl: '-1,120', pct: '-0.9%' },
    ];
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#F7F9FA] border border-slate-200 p-3.5">
            <div className="text-xs text-[#64748B]">庫存總市值（模擬）</div>
            <div className="text-lg sm:text-xl font-bold text-[#22252A] tabular-nums mt-0.5">
              NT$ 1,284,500
            </div>
          </div>
          <div className="rounded-xl bg-red-50 border border-red-200 p-3.5">
            <div className="text-xs text-red-700">今日未實現損益</div>
            <div className="text-lg sm:text-xl font-bold text-red-600 tabular-nums mt-0.5">
              +34,930 (+2.79%)
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {holdings.map((h) => {
            const isUp = h.pnl.startsWith('+');
            return (
              <div
                key={h.code}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#22252A]">{h.code}</span>
                  <span className="text-[#64748B]">{h.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#E6F5F0] text-[#006B54] text-xs font-semibold">
                    佔 {h.ratio}
                  </span>
                </div>
                <div className={`font-bold tabular-nums ${isUp ? 'text-red-600' : 'text-emerald-700'}`}>
                  {h.pnl} ({h.pct})
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl p-3.5 text-xs sm:text-sm text-[#006B54] bg-[#F0F9F6] border border-emerald-200">
          <strong>AI 白話摘要：</strong>今日整體帳務呈現獲利，主要動能來自 2330 台積電與 0050，兩檔合計佔總資產 83%。
        </div>
      </div>
    );
  }

  if (scenarioId === '0050-chart') {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs text-[#64748B]">0050 元大台灣50 日內走勢（模擬範例）</div>
            <div className="text-lg font-bold text-[#22252A] tabular-nums">
              196.20 <span className="text-sm text-red-600">+2.45 (+1.26%)</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-2.5 py-1 rounded bg-red-50 text-red-600 border border-red-200">
              最高 196.80
            </span>
            <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
              最低 193.40
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-[#F7F9FA] border border-slate-200 p-3">
          <svg viewBox="0 0 460 170" className="w-full h-auto block">
            <defs>
              <linearGradient id="onepage0050Fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#009E73" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#009E73" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <line x1="20" y1="35" x2="440" y2="35" stroke="#E2E8F0" strokeDasharray="4 4" />
            <line x1="20" y1="85" x2="440" y2="85" stroke="#E2E8F0" strokeDasharray="4 4" />
            <line x1="20" y1="135" x2="440" y2="135" stroke="#E2E8F0" strokeDasharray="4 4" />
            <path
              d="M24 102 L65 92 L106 128 L150 98 L195 82 L240 88 L280 54 L322 28 L368 48 L406 42 L436 38 L436 148 L24 148 Z"
              fill="url(#onepage0050Fill)"
            />
            <polyline
              fill="none"
              stroke="#009E73"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="24,102 65,92 106,128 150,98 195,82 240,88 280,54 322,28 368,48 406,42 436,38"
            />
            <circle cx="106" cy="128" r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="70" y="135" width="74" height="20" rx="5" fill="#059669" />
            <text x="107" y="149" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              最低 193.40
            </text>
            <circle cx="322" cy="28" r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="285" y="4" width="74" height="20" rx="5" fill="#DC2626" />
            <text x="322" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              最高 196.80
            </text>
          </svg>
        </div>
      </div>
    );
  }

  if (scenarioId === 'etf-lookthrough') {
    const constituents = [
      { code: '2330', name: '台積電（直投 + 0050 穿透）', weight: '42.6%', value: 'NT$ 547,200' },
      { code: '2317', name: '鴻海（0050 + 00878 穿透）', weight: '8.4%', value: 'NT$ 107,900' },
      { code: '2454', name: '聯發科（0050 + 00878 穿透）', weight: '7.1%', value: 'NT$ 91,200' },
      { code: '2881/2882', name: '金融族群合計（ETF 穿透）', weight: '14.5%', value: 'NT$ 186,250' },
    ];
    const isDown = shockEvent === 'tsmc-down';
    return (
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold text-[#006B54]">
            穿透拆解後：真實前四大成分股曝險（已合併 0050 / 00878）
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setShockEvent('tsmc-down')}
              className="px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer"
              style={{
                backgroundColor: isDown ? '#FFF5F2' : '#FFFFFF',
                borderColor: isDown ? '#E85D04' : '#CBD5E1',
                color: isDown ? '#C2410C' : '#64748B',
              }}
            >
              事件：台積電 -5%
            </button>
            <button
              type="button"
              onClick={() => setShockEvent('ai-up')}
              className="px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer"
              style={{
                backgroundColor: !isDown ? '#F0F9F6' : '#FFFFFF',
                borderColor: !isDown ? '#009E73' : '#CBD5E1',
                color: !isDown ? '#006B54' : '#64748B',
              }}
            >
              事件：AI 供應鏈 +6%
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {constituents.map((item) => (
            <div
              key={item.code}
              className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F7F9FA] text-xs sm:text-sm"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-bold text-[#22252A] shrink-0">{item.code}</span>
                <span className="text-[#64748B] truncate">{item.name}</span>
              </div>
              <div className="flex items-center gap-2.5 shrink-0 tabular-nums">
                <span className="text-xs text-[#64748B]">{item.value}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#E6F5F0] text-[#006B54] font-bold text-xs">
                  {item.weight}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl p-3.5 border text-xs sm:text-sm"
          style={{
            backgroundColor: isDown ? '#FFF5F2' : '#F0F9F6',
            borderColor: isDown ? '#FDBA74' : '#A7F3D0',
            color: isDown ? '#9A3412' : '#006B54',
          }}
        >
          <strong>事件損益試算結果：</strong>
          {isDown
            ? '若台積電單日下跌 5%，因你直投加上 0050 成分股合計占比達 42.6%，總庫存預估影響約 -27,360 元（-2.13%）。'
            : '若半導體與 AI 供應鏈上漲 6%，合計相關成分股占比達 58.1%，總庫存預估增加約 +44,770 元（+3.48%）。'}
        </div>
      </div>
    );
  }

  if (scenarioId === 'buying-power') {
    return (
      <div className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#F7F9FA] border border-slate-200 p-3">
            <div className="text-xs text-[#64748B]">銀行帳戶餘額</div>
            <div className="text-base font-bold text-[#22252A] tabular-nums mt-0.5">
              NT$ 420,000
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
            <div className="text-xs text-[#006B54]">明日交割應收（T+1）</div>
            <div className="text-base font-bold text-[#009E73] tabular-nums mt-0.5">
              + NT$ 85,000
            </div>
          </div>
          <div className="rounded-xl bg-orange-50 border border-orange-200 p-3">
            <div className="text-xs text-[#C2410C]">今日待交割扣除</div>
            <div className="text-base font-bold text-[#E85D04] tabular-nums mt-0.5">
              - NT$ 135,000
            </div>
          </div>
        </div>

        <div
          className="rounded-xl p-4 border-2 flex flex-wrap items-center justify-between gap-3"
          style={{ backgroundColor: '#F0F9F6', borderColor: '#009E73' }}
        >
          <div>
            <div className="text-xs font-bold text-[#006B54]">扣除今日交割後・實際可用購買力</div>
            <div className="text-2xl font-bold text-[#006B54] tabular-nums mt-0.5">
              NT$ 370,000
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#009E73] text-white">
            交割安全水位正常
          </span>
        </div>

        <div className="rounded-xl p-3 text-xs sm:text-sm text-[#64748B] bg-[#F7F9FA] border border-slate-200">
          <strong>AI 計算明細：</strong>銀行餘額 420,000 + T+1 應收 85,000 − 今日待交割 135,000 = <strong>370,000 元</strong>（已主動扣除今日待扣款項，避免誤判餘額導致違約交割）。
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs font-bold text-[#006B54]">
          <Bot className="w-4 h-4 text-[#009E73]" />
          <span>Telegram 手機推播與控制預覽</span>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[#64748B]">
          電腦主機常駐中
        </span>
      </div>

      <div className="rounded-xl px-3.5 py-2.5 text-xs bg-[#FFF5F2] border border-orange-200 text-[#9A3412]">
        <strong>前置步驟：</strong>若要透過 Telegram 接收通知或控制，需先向官方 <code className="font-mono bg-white px-1 rounded">@BotFather</code> 建立機器人並完成個人 <code className="font-mono bg-white px-1 rounded">Chat ID</code> 綁定（可請 AI 逐步引導設定）。
      </div>

      <div className="space-y-2.5 text-xs sm:text-sm">
        <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-slate-200 p-3 shadow-2xs">
          <div className="font-bold text-[#C2410C] mb-1">到價警示通知</div>
          <div className="text-[#22252A]">
            2330 台積電即時成交價跌破設定價 1,050 元（目前 1,048 元）。
          </div>
        </div>

        <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-white flex items-center justify-end gap-1.5" style={{ backgroundColor: '#009E73' }}>
          <Send className="w-3.5 h-3.5" />
          <span>/status 查詢目前狀態</span>
        </div>

        <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-slate-200 p-3 shadow-2xs">
          <div className="font-bold text-[#006B54] mb-1">主機回報：運行正常</div>
          <div className="text-[#22252A]">
            模式：模擬環境｜監控標的：2330、0050｜今日已發送 1 次通知。
          </div>
        </div>
      </div>
    </div>
  );
}

type FixedActionId = '0050-chart' | 'inventory-pnl' | 'etf-lookthrough' | 'buying-power' | 'order-preview';

const FIXED_BUTTONS: { id: FixedActionId; label: string; desc: string }[] = [
  { id: '0050-chart', label: '查詢 0050 走勢圖', desc: '固定抓日內 K 線並標高低點' },
  { id: 'inventory-pnl', label: '查詢庫存與損益', desc: '固定讀取目前持股與未實現損益' },
  { id: 'etf-lookthrough', label: 'ETF 成分股穿透', desc: '固定拆解持股成分與壓力試算' },
  { id: 'buying-power', label: '銀行餘額購買力', desc: '固定計算扣除今日交割可用額度' },
  { id: 'order-preview', label: '模擬下單送出確認', desc: '固定格式：買進 0050 零股檢核' },
];

/**
 * 固定介面模式：點選左側固定功能按鈕，右側立即依循固定流程顯示對應畫面
 */
function FixedUiPanel() {
  const [selectedBtn, setSelectedBtn] = useState<FixedActionId>('0050-chart');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  return (
    <div className="esun-card overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* 左側：固定功能按鈕列 */}
        <div className="lg:col-span-4 p-5 sm:p-6 bg-[#F7F9FA] border-b lg:border-b-0 lg:border-r border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#C2410C]">
            <MousePointerClick className="w-4 h-4 text-[#F37021]" />
            <span>固定介面操作面板（點擊按鍵執行）</span>
          </div>

          <p className="m-0 text-xs text-[#64748B] leading-relaxed bg-white p-2.5 rounded-lg border border-slate-200">
            透過 AI 開發功能時，順便請 AI 設計操作介面與按鈕，並指定每顆按鈕對應的固定功能，即可達成穩定的固定介面作業。
          </p>

          <div className="grid gap-2">
            {FIXED_BUTTONS.map((btn) => {
              const active = selectedBtn === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    setSelectedBtn(btn.id);
                    setOrderSubmitted(false);
                  }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? '#F37021' : '#FFFFFF',
                    borderColor: active ? '#F37021' : '#E2E8F0',
                    color: active ? '#FFFFFF' : '#22252A',
                  }}
                >
                  <div className="font-bold text-sm">{btn.label}</div>
                  <div
                    className="text-xs mt-0.5"
                    style={{ color: active ? '#FFF7ED' : '#64748B' }}
                  >
                    {btn.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 右側：固定按鈕對應顯示畫面 */}
        <div className="lg:col-span-8 p-5 sm:p-6 bg-white space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-sm sm:text-base text-[#22252A]">
              固定功能執行畫面：{FIXED_BUTTONS.find((b) => b.id === selectedBtn)?.label}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FFF4ED] text-[#C2410C]">
              依循固定流程作業
            </span>
          </div>

          {selectedBtn === 'order-preview' ? (
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-5 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <div className="text-[#64748B]">交易標的</div>
                  <div className="font-bold text-[#22252A] mt-0.5">0050 元大台灣50</div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <div className="text-[#64748B]">買賣別 / 盤別</div>
                  <div className="font-bold text-red-600 mt-0.5">買進（盤中零股）</div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <div className="text-[#64748B]">委託價格 / 股數</div>
                  <div className="font-bold text-[#22252A] mt-0.5">195.00 × 50 股</div>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <div className="text-[#64748B]">單筆金額檢核</div>
                  <div className="font-bold text-[#009E73] mt-0.5">9,750 元（安全）</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setOrderSubmitted(true)}
                  className="esun-btn-cta px-4 py-2 text-xs sm:text-sm font-bold border-0 cursor-pointer"
                >
                  {orderSubmitted ? '已送出模擬委託單' : '送出模擬委託測試'}
                </button>
                {orderSubmitted && (
                  <span className="text-xs sm:text-sm font-semibold text-[#006B54]">
                    模擬委託成功（單號 #SIM-00921），已於模擬環境記錄狀態。
                  </span>
                )}
              </div>
            </div>
          ) : (
            <ScenarioVisualCard scenarioId={selectedBtn} />
          )}
        </div>
      </div>
    </div>
  );
}

const STARTER_OPENING_PROMPT =
  '請先閱讀資料夾裡的 README.md 與 references/getting-started.md，幫我檢查電腦環境並自動建好玉山證券 API 模擬測試專案。';

/**
 * 第 4 屏：AI + 玉山 API 實戰場景演示（支援「無固定介面」與「固定介面」雙模式）
 */
export function SkillDemoPlayer() {
  const [uiMode, setUiMode] = useState<'intent' | 'fixed'>('intent');
  const [activeId, setActiveId] = useState<ScenarioId>(DEMO_SCENARIOS[0].id);
  const [phase, setPhase] = useState<'typing' | 'loading' | 'ready'>('ready');
  const [typedText, setTypedText] = useState(DEMO_SCENARIOS[0].prompt);
  const [copied, setCopied] = useState(false);
  const [copiedStarter, setCopiedStarter] = useState(false);
  const [downloadedPack, setDownloadedPack] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const activeScenario: DemoScenario =
    DEMO_SCENARIOS.find((s) => s.id === activeId) ?? DEMO_SCENARIOS[0];

  const startTypewriter = (scenario: DemoScenario) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('typing');
    setTypedText('');

    let idx = 0;
    const step = () => {
      idx += 1;
      setTypedText(scenario.prompt.slice(0, idx));
      if (idx < scenario.prompt.length) {
        timerRef.current = window.setTimeout(step, 30);
      } else {
        setPhase('loading');
        timerRef.current = window.setTimeout(() => {
          setPhase('ready');
        }, 1200);
      }
    };
    timerRef.current = window.setTimeout(step, 50);
  };

  /** 讀取與監聽問卷選出的身分，自動切換至最推薦的演示場景 */
  useEffect(() => {
    const syncScenarioFromPersona = () => {
      try {
        const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as { personaId?: PersonaId };
        if (parsed.personaId && PERSONA_PROFILES[parsed.personaId]) {
          const recId = PERSONA_PROFILES[parsed.personaId].recommendedScenarioId;
          setActiveId(recId);
        }
      } catch {
        // 忽略
      }
    };

    syncScenarioFromPersona();
    window.addEventListener(PERSONA_CHANGE_EVENT, syncScenarioFromPersona);
    return () => window.removeEventListener(PERSONA_CHANGE_EVENT, syncScenarioFromPersona);
  }, []);

  useEffect(() => {
    startTypewriter(activeScenario);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeScenario.id]);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(activeScenario.prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // 忽略
    }
  };

  const handleCopyStarterOpening = async () => {
    try {
      await navigator.clipboard.writeText(STARTER_OPENING_PROMPT);
      setCopiedStarter(true);
      window.setTimeout(() => setCopiedStarter(false), 1800);
    } catch {
      // 忽略
    }
  };

  return (
    <div className="space-y-5">
      {/* 雙程式型態情境切換（無固定介面放在前面、固定介面放在後面） */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-slate-200/75 gap-1">
          <button
            type="button"
            onClick={() => setUiMode('intent')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border-0 cursor-pointer transition-all"
            style={{
              backgroundColor: uiMode === 'intent' ? '#009E73' : 'transparent',
              color: uiMode === 'intent' ? '#FFFFFF' : '#475569',
            }}
          >
            <Sparkles className="w-4 h-4" />
            1. 無固定介面（AI 解析意圖操作）
          </button>
          <button
            type="button"
            onClick={() => setUiMode('fixed')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border-0 cursor-pointer transition-all"
            style={{
              backgroundColor: uiMode === 'fixed' ? '#F37021' : 'transparent',
              color: uiMode === 'fixed' ? '#FFFFFF' : '#475569',
            }}
          >
            <LayoutGrid className="w-4 h-4" />
            2. 固定介面（按鍵依循固定功能作業）
          </button>
        </div>
      </div>

      {uiMode === 'fixed' ? (
        <FixedUiPanel />
      ) : (
        <>
          {/* 場景切換頁籤與懶人包下載列 */}
          <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {DEMO_SCENARIOS.map((item) => {
            const isActive = item.id === activeScenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className="px-4 py-2 rounded-[8px] text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
                style={{
                  backgroundColor: isActive ? '#009E73' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#22252A',
                  borderColor: isActive ? '#009E73' : '#CBD5E1',
                }}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-[#22252A] cursor-pointer hover:bg-[#F0F9F6]"
          >
            <Film className="w-4 h-4 text-[#009E73]" />
            觀看教學短片
          </button>

          <a
            href={withBase('/esun-ai-starter-pack.zip')}
            download="esun-ai-starter-pack.zip"
            onClick={() => setDownloadedPack(true)}
            className="esun-btn-cta inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold no-underline"
          >
            <Download className="w-4 h-4" />
            下載 AI 懶人包 (.zip)
          </a>
        </div>
      </div>

      {/* 下載懶人包後的「開局第一句話」引導提示框 */}
      <div
        className="esun-card px-4 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 transition-all"
        style={{
          backgroundColor: downloadedPack ? '#FFF5F2' : '#F0F9F6',
          borderColor: downloadedPack ? '#F37021' : '#A7F3D0',
        }}
      >
        <div className="space-y-0.5 text-xs sm:text-sm">
          <div className="font-bold" style={{ color: downloadedPack ? '#C2410C' : '#006B54' }}>
            {downloadedPack
              ? '已觸發下載！解壓縮放進專案資料夾後，對 AI 說出這句「開局第一句話」：'
              : '下載懶人包後，對 AI 說出這句「開局第一句話」即可自動檢查環境：'}
          </div>
          <div className="text-[#22252A]">「{STARTER_OPENING_PROMPT}」</div>
        </div>

        <button
          type="button"
          onClick={handleCopyStarterOpening}
          className="esun-btn-green shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold border-0 cursor-pointer"
        >
          {copiedStarter ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copiedStarter ? '已複製開局指令' : '複製開局第一句話'}
        </button>
      </div>

      {/* 雙欄主要演示區 */}
      <div className="esun-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* 左側：懶人包資料夾清單 ＋ AI 對話打字機 */}
          <div className="lg:col-span-5 p-5 sm:p-6 bg-[#F7F9FA] border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#006B54]">
                  <FolderOpen className="w-4 h-4 text-[#009E73]" />
                  資料夾已放入 4 份既有資產
                </span>
                <button
                  type="button"
                  onClick={() => startTypewriter(activeScenario)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#006B54] bg-white border border-slate-200 rounded-md px-2.5 py-1 cursor-pointer hover:bg-[#E6F5F0]"
                >
                  <Play className="w-3 h-3" />
                  重播
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {STARTER_PACK_FILES.map((f) => (
                  <a
                    key={f.name}
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-medium text-[#22252A] no-underline hover:border-[#009E73]"
                  >
                    <FileText className="w-3 h-3 text-[#009E73]" />
                    <span>{f.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* AI 對話輸入框 */}
            <div className="rounded-xl p-4 text-white space-y-3" style={{ backgroundColor: '#1E293B' }}>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  給 AI 的白話指令
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-[#5EEAD4] font-semibold">
                  {activeScenario.badge}
                </span>
              </div>

              <div className="min-h-[64px] text-sm sm:text-base leading-relaxed">
                「{typedText}
                {phase === 'typing' && (
                  <span className="inline-block w-0.5 h-4 bg-[#5EEAD4] ml-0.5 align-middle animate-pulse" />
                )}
                」
              </div>

              <div className="pt-2.5 border-t border-slate-700 flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs text-slate-400">
                  {phase === 'typing' && '正在輸入指令...'}
                  {phase === 'loading' && activeScenario.loadingText}
                  {phase === 'ready' && '已完成分析並產出結果'}
                </span>

                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white border-0 cursor-pointer"
                  style={{ backgroundColor: copied ? '#009E73' : '#334155' }}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? '已複製指令' : '一鍵複製指令'}
                </button>
              </div>
            </div>

            <div className="text-xs text-[#64748B] bg-white rounded-lg border border-slate-200 p-3">
              {activeScenario.refineHint}
            </div>
          </div>

          {/* 右側：視覺成果卡片彈出區 */}
          <div className="lg:col-span-7 p-5 sm:p-6 bg-white flex flex-col justify-between gap-4">
            <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-[#22252A]">
              {activeScenario.id === 'inventory-pnl' && <Wallet className="w-4 h-4 text-[#009E73]" />}
              {activeScenario.id === '0050-chart' && <TrendingUp className="w-4 h-4 text-[#009E73]" />}
              {activeScenario.id === 'telegram-monitor' && <Bot className="w-4 h-4 text-[#009E73]" />}
              {activeScenario.id === 'etf-lookthrough' && <Layers className="w-4 h-4 text-[#009E73]" />}
              {activeScenario.id === 'buying-power' && <Landmark className="w-4 h-4 text-[#009E73]" />}
              <span>AI 實際產出成果畫面</span>
            </div>

            <AnimatePresence mode="wait">
              {phase !== 'ready' ? (
                <motion.div
                  key="demo-wait"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="min-h-[240px] rounded-xl border border-dashed border-slate-300 bg-[#F7F9FA] flex items-center justify-center gap-2.5 p-6 text-sm text-[#64748B]"
                >
                  {phase === 'loading' && <Loader2 className="w-4 h-4 animate-spin text-[#009E73]" />}
                  <span>{phase === 'typing' ? '等待指令輸入完成...' : activeScenario.loadingText}</span>
                </motion.div>
              ) : (
                <motion.div
                  key={activeScenario.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <ScenarioVisualCard scenarioId={activeScenario.id} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
        </>
      )}

      {/* 彈性教學短片彈窗 */}
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={activeScenario.videoTitle}
        youtubeId={activeScenario.youtubeId}
      />
    </div>
  );
}

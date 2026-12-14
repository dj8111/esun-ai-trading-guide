/**
 * 第 4 屏：AI + 玉山 API 實戰場景演示資料（純對話與視覺成果，不含大塊程式碼）
 */

export type ScenarioId =
  | 'inventory-pnl'
  | '0050-chart'
  | 'telegram-monitor'
  | 'etf-lookthrough'
  | 'buying-power';

export interface DemoScenario {
  id: ScenarioId;
  tabLabel: string;
  badge: string;
  prompt: string;
  loadingText: string;
  refineHint: string;
  videoTitle: string;
  youtubeId: string; // 預留 YouTube 影片 ID 槽位，日後填入即可直接播放
}

/** 依 Astro BASE_URL 組合靜態資源路徑，確保本地與 GitHub Pages 子路徑皆可正常下載 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

/** 放置於 public/ 的 4 份既有核心懶人包檔案 */
export const STARTER_PACK_FILES = [
  { name: 'llms.txt', label: '語法索引', href: withBase('/llms.txt') },
  { name: 'SKILL.md', label: 'AI 技能包', href: withBase('/SKILL.md') },
  { name: 'README.md', label: '專案說明', href: withBase('/README.md') },
  { name: 'references/getting-started.md', label: '環境指南', href: withBase('/references/getting-started.md') },
];

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: '0050-chart',
    tabLabel: '場景一：0050 走勢圖標記高低點',
    badge: '預設展示',
    prompt: '幫我做出 0050 今天的走勢圖畫面，並幫我標出最高跟最低點。',
    loadingText: 'AI 正在讀取 SKILL.md 與玉山日內行情介面...',
    refineHint: '想換檔股票？可繼續對 AI 說：「請把標的換成 2330，並多加上開盤價水平虛線。」',
    videoTitle: '場景一教學短片：讓 AI 畫出 0050 高低點走勢圖',
    youtubeId: '',
  },
  {
    id: 'inventory-pnl',
    tabLabel: '場景二：庫存帳務與今日損益',
    badge: '帳務分析',
    prompt: '幫我讀取玉山證券目前的庫存帳務資料，並幫我分析計算今天的未實現損益與持股佔比。',
    loadingText: 'AI 正在讀取 SKILL.md 與玉山帳務介面...',
    refineHint: '想微調格式？可繼續對 AI 說：「請改用圓餅圖顯示持股佔比，並只列出損益超過 3% 的標的。」',
    videoTitle: '場景二教學短片：用 AI 一句話整理庫存損益',
    youtubeId: '',
  },
  {
    id: 'etf-lookthrough',
    tabLabel: '場景三：庫存 ETF 穿透與事件影響',
    badge: '進階風險透視',
    prompt: '幫我把庫存裡的 ETF 成分股全部拆開，合併計算每檔成分股的真實庫存占比，並模擬「台積電下跌 5%」對總損益的影響。',
    loadingText: 'AI 正在讀取庫存明細並拆解 ETF 成分股權重...',
    refineHint: '想試算其他事件？可繼續對 AI 說：「請改為試算聯電或金融股族群全面下跌 3% 時的總資產變動。」',
    videoTitle: '場景三教學短片：ETF 穿透分析與事件壓力測試',
    youtubeId: '',
  },
  {
    id: 'buying-power',
    tabLabel: '場景四：銀行餘額與真實購買力',
    badge: '交割防呆試算',
    prompt: '幫我讀取玉山銀行帳戶餘額與最近兩日的交割金額，扣除今天待交割款項後，算出我現在真正可以下單的購買力。',
    loadingText: 'AI 正在讀取銀行餘額與 T+1 / T+2 交割款明細...',
    refineHint: '想加上安全緩衝？可繼續對 AI 說：「請幫我預留 5 萬元備用金，超過可用購買力時自動鎖定下單。」',
    videoTitle: '場景四教學短片：銀行餘額＋交割款＝真實購買力',
    youtubeId: '',
  },
  {
    id: 'telegram-monitor',
    tabLabel: '場景五：Telegram 盤中即時監控',
    badge: '手機遠端控制',
    prompt: '當台積電跌破設定價格時，透過 Telegram 傳訊息通知我，並讓我能回覆指令查詢目前狀態。',
    loadingText: 'AI 正在讀取 WebSocket 即時報價與 Telegram 通知規範...',
    refineHint: '前提提醒：使用前需先進行 Telegram Bot 綁定（向 @BotFather 申請 Token 並綁定個人 Chat ID）；也可請 AI 加上「15 分鐘內只通知一次」防洗版。',
    videoTitle: '場景五教學短片：Telegram Bot 綁定與盤中遠端查詢',
    youtubeId: '',
  },
];

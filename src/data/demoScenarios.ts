/**
 * 第 4 屏：AI + 玉山 API 實戰場景演示資料（純對話與視覺成果，不含大塊程式碼）
 */

export type ScenarioId = 'inventory-pnl' | '0050-chart' | 'telegram-monitor';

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
    id: 'inventory-pnl',
    tabLabel: '場景一：庫存帳務與今日損益',
    badge: '預設展示',
    prompt: '幫我讀取玉山證券目前的庫存帳務資料，並幫我分析計算今天的未實現損益與持股佔比。',
    loadingText: 'AI 正在讀取 SKILL.md 與玉山帳務介面...',
    refineHint: '想微調格式？可繼續對 AI 說：「請改用圓餅圖顯示持股佔比，並只列出損益超過 3% 的標的。」',
    videoTitle: '場景一教學短片：用 AI 一句話整理庫存損益',
    youtubeId: '',
  },
  {
    id: '0050-chart',
    tabLabel: '場景二：0050 走勢圖標記高低點',
    badge: '行情視覺化',
    prompt: '幫我做出 0050 今天的走勢圖畫面，並幫我標出最高跟最低點。',
    loadingText: 'AI 正在讀取 SKILL.md 與玉山日內行情介面...',
    refineHint: '想換檔股票？可繼續對 AI 說：「請把標的換成 2330，並多加上開盤價水平虛線。」',
    videoTitle: '場景二教學短片：讓 AI 畫出 0050 高低點走勢圖',
    youtubeId: '',
  },
  {
    id: 'telegram-monitor',
    tabLabel: '場景三：Telegram 盤中即時監控',
    badge: '手機遠端控制',
    prompt: '當台積電跌破設定價格時，透過 Telegram 傳訊息通知我，並讓我能回覆指令查詢目前狀態。',
    loadingText: 'AI 正在讀取 WebSocket 即時報價與 Telegram 通知規範...',
    refineHint: '想防洗版？可繼續對 AI 說：「請加上 15 分鐘內只通知一次的冷卻時間，並只允許我的帳號 ID 回覆。」',
    videoTitle: '場景三教學短片：手機 Telegram 監控與遠端查詢',
    youtubeId: '',
  },
];

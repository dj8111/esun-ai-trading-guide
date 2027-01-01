/**
 * 第 3 屏：互動式客群分流問卷設定（4 題白話邏輯與 6 大客群推薦文案）
 */

export type PersonaId =
  | 'understand-concept'
  | 'code-no-idea'
  | 'nocode-has-idea'
  | 'code-has-idea'
  | 'nocode-no-idea'
  | 'just-browsing';

export interface QuizOption {
  id: string;
  label: string;
  value: string;
}

export interface QuizQuestion {
  id: 'q1' | 'q2' | 'q3' | 'q4';
  stepLabel: string;
  question: string;
  options: QuizOption[];
}

export interface PersonaProfile {
  id: PersonaId;
  shortLabel: string;
  title: string;
  recommendedPath: string;
  recommendation: string;
  nextStepLabel: string;
  nextStepTarget: string;
  nextUpgrade: string;
  recommendedScenarioId: 'inventory-pnl' | '0050-chart' | 'telegram-monitor';
}

/** 儲存於 localStorage 的問卷結果結構與跨元件溝通事件名稱 */
export const QUIZ_STORAGE_KEY = 'esun_onepage_persona_v1';
export const PERSONA_CHANGE_EVENT = 'esun-persona-updated';

/** 4 道簡潔白話問卷題目 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    stepLabel: '問題 1 / 4（來訪目的）',
    question: '你今天來到這裡的主要目的是？',
    options: [
      { id: 'q1-browse', label: '隨便逛逛，看看這個網頁有什麼內容', value: 'browse' },
      { id: 'q1-concept', label: '聽過程式交易但還不熟，想先了解基本概念', value: 'concept' },
      { id: 'q1-build', label: '想學習如何用 AI 搭配玉山證券 API，做出自己的輔助工具', value: 'build' },
    ],
  },
  {
    id: 'q2',
    stepLabel: '問題 2 / 4（程式經驗與設備）',
    question: '你目前的程式設計經驗與操作設備是？',
    options: [
      {
        id: 'q2-mobile',
        label: '平常只用手機看盤，還沒在電腦上寫過程式或開過終端機',
        value: 'nocode-mobile',
      },
      {
        id: 'q2-pc-nocode',
        label: '我有電腦，但完全沒有寫過程式的經驗',
        value: 'nocode',
      },
      {
        id: 'q2-pc-code',
        label: '我有電腦，看得懂一點語法或寫過小工具',
        value: 'has-code',
      },
    ],
  },
  {
    id: 'q3',
    stepLabel: '問題 3 / 4（交易或看盤想法）',
    question: '你目前有具體的交易或看盤想法嗎？',
    options: [
      {
        id: 'q3-has-idea',
        label: '有明確想法（例如：到價通知、均線提醒、自動查庫存）',
        value: 'has-idea',
      },
      {
        id: 'q3-no-idea',
        label: '暫時沒有想法，希望先看現成入門範例找靈感',
        value: 'no-idea',
      },
    ],
  },
  {
    id: 'q4',
    stepLabel: '問題 4 / 4（AI 使用習慣）',
    question: '你平常都怎麼使用 AI 工具？',
    options: [
      {
        id: 'q4-basic',
        label: '很少用 AI，或只拿免費版 AI 聊天查資料',
        value: 'AI 基礎入門',
      },
      {
        id: 'q4-mid',
        label: '常使用免費版 AI 整理資料或寫簡單程式',
        value: 'AI 熟練 / 免費版',
      },
      {
        id: 'q4-pro',
        label: '已付費訂閱 AI（Gemini / ChatGPT / Claude），或會用 Cursor / Antigravity',
        value: 'AI 進階 / 開發工具',
      },
    ],
  },
];

/** 6 大客群推薦路線對照（對齊 3 種開發路徑，並去除專業術語） */
export const PERSONA_PROFILES: Record<PersonaId, PersonaProfile> = {
  'understand-concept': {
    id: 'understand-concept',
    shortLabel: '1. 沒寫過程式、想先體驗',
    title: '1. 沒寫過程式、想先體驗看看',
    recommendedPath: 'AI 串接 MCP 開發（非官方範例演示）',
    recommendation: '建議先看上方「3 種開發路徑」的流程圖解，了解如何用白話互動安全體驗查報價與查帳；提醒 Local MCP 僅為範例演示，非官方提供。',
    nextStepLabel: '查看 3 種開發路徑流程圖解',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '熟悉後可轉向「AI 輔助 API 開發」，並請 AI 加上 GUI 按鈕介面',
    recommendedScenarioId: 'inventory-pnl',
  },
  'code-no-idea': {
    id: 'code-no-idea',
    shortLabel: '2. 有程式基礎、剛接觸 API',
    title: '2. 有程式基礎、剛接觸金融 API',
    recommendedPath: 'AI 輔助 API 開發',
    recommendation: '直接套用官方文件規則與模擬環境四步驗收（查報價 → 模擬下單 → 查成交庫存 → 刪單），也能請 AI 一併寫出 GUI 按鈕操作介面。',
    nextStepLabel: '查看 AI 輔助 API 開發步驟與 GUI 說明',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '進階可將個人查詢包裝進獨立腳本或 custom/ 擴充區',
    recommendedScenarioId: '0050-chart',
  },
  'nocode-has-idea': {
    id: 'nocode-has-idea',
    shortLabel: '3. 沒基礎、有明確想法',
    title: '3. 沒有程式基礎、但有明確策略想法',
    recommendedPath: 'AI 輔助 API 開發',
    recommendation: '不用自己手寫程式！先用白話把想買賣的商品、條件與風控上限寫清楚，交給 AI 產生獨立程式或有按鈕的 GUI 固定下單介面。',
    nextStepLabel: '查看 AI 協作與規格先行心法',
    nextStepTarget: '#safety-section',
    nextUpgrade: '想先對話測試也可參考「AI 串接 MCP 開發」（非官方範例）',
    recommendedScenarioId: '0050-chart',
  },
  'code-has-idea': {
    id: 'code-has-idea',
    shortLabel: '4. 有程式基礎、有明確策略',
    title: '4. 有程式基礎、也有明確策略',
    recommendedPath: '透過 API 自行開發程式',
    recommendation: '直接查看 API 開發步驟與查詢頻率、模擬乾跑風控清單，打造能獨立排程執行的穩定程式（速度快、無額外 AI 成本）。',
    nextStepLabel: '查看自行開發 API 步驟與安全注意重點',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '想加快開發或做介面，也可搭配「AI 輔助 API 開發」',
    recommendedScenarioId: 'telegram-monitor',
  },
  'nocode-no-idea': {
    id: 'nocode-no-idea',
    shortLabel: '5. 沒程式也沒想法',
    title: '5. 沒程式也沒想法、想先找方向',
    recommendedPath: 'AI 串接 MCP 開發（非官方範例演示）',
    recommendation: '從零開始可以先透過圖解認識「查報價 → 模擬提案」流程（提醒 MCP 僅為非官方範例），再看下方 3 大入門場景找靈感。',
    nextStepLabel: '從流程圖解認識入門方式',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '有明確想法後可改走「AI 輔助 API 開發」做出獨立工具或 GUI 介面',
    recommendedScenarioId: '0050-chart',
  },
  'just-browsing': {
    id: 'just-browsing',
    shortLabel: '6. 單純逛逛、搞懂概念',
    title: '6. 單純逛逛、想先搞懂概念',
    recommendedPath: 'AI 串接 MCP 開發（非官方範例演示）',
    recommendation: '不強迫填寫測驗！先看上方「超白話比喻」與三條開發路徑的流程圖解，30 秒搞懂三種做法差在哪裡。',
    nextStepLabel: '看超白話比喻與 3 種開發路徑圖解',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '決定要動手做工具時，推薦優先查看「AI 輔助 API 開發」',
    recommendedScenarioId: 'inventory-pnl',
  },
};

export const PERSONA_LIST: PersonaProfile[] = Object.values(PERSONA_PROFILES);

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

/** 6 大客群推薦路線對照（對齊 MCP / API 分流規劃） */
export const PERSONA_PROFILES: Record<PersonaId, PersonaProfile> = {
  'understand-concept': {
    id: 'understand-concept',
    shortLabel: '1. 沒寫過程式、想先體驗',
    title: '1. 沒寫過程式、想先體驗看看',
    recommendedPath: '本機 MCP 操作',
    recommendation: '建議先從「MCP 實驗室」看懂對話式助手的 5 步健檢流程，免寫程式也能安全體驗白話查報價與查帳。',
    nextStepLabel: '先走 MCP 5 步健檢，安全體驗白話查帳',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '熟悉後再轉向「AI 輔助寫 API」',
    recommendedScenarioId: 'inventory-pnl',
  },
  'code-no-idea': {
    id: 'code-no-idea',
    shortLabel: '2. 有程式基礎、剛接觸 API',
    title: '2. 有程式基礎、剛接觸金融 API',
    recommendedPath: 'AI 輔助寫 API（Skill / llms.txt）',
    recommendation: '直接套用官方文件規則與 Sandbox 四步驗證範本（查報價 → 模擬下單 → 查成交庫存 → 刪單），快速上手玉山 API。',
    nextStepLabel: '直接套用官方文件規則與 Sandbox 四步驗證範本',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '進階可將個人查詢包裝進 custom/ 擴充區',
    recommendedScenarioId: '0050-chart',
  },
  'nocode-has-idea': {
    id: 'nocode-has-idea',
    shortLabel: '3. 沒基礎、有明確想法',
    title: '3. 沒有程式基礎、但有明確策略想法',
    recommendedPath: 'AI 輔助寫 API（Skill / llms.txt）',
    recommendation: '不用手寫程式！先用 Spec-Driven 把商品、進出場條件與風控上限寫成規格，再交給 AI 搭配 Skill／llms.txt 產生程式。',
    nextStepLabel: '先用 Spec-Driven 把想法寫成規格，交給 AI 產生程式',
    nextStepTarget: '#safety-section',
    nextUpgrade: '可搭配 MCP 做日常環境健檢與帳務快查',
    recommendedScenarioId: '0050-chart',
  },
  'code-has-idea': {
    id: 'code-has-idea',
    shortLabel: '4. 有程式基礎、有明確策略',
    title: '4. 有程式基礎、也有明確策略',
    recommendedPath: '純 API 開發',
    recommendation: '直接查看 API 開發路徑與查詢頻率、DRY_RUN／SIMULATION 風控檢核清單，打造能獨立排程執行的程式。',
    nextStepLabel: '直接查看 API 開發路徑與頻率／風控檢核清單',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '需要對話快查時可另外掛接本機 MCP',
    recommendedScenarioId: 'telegram-monitor',
  },
  'nocode-no-idea': {
    id: 'nocode-no-idea',
    shortLabel: '5. 沒程式也沒想法',
    title: '5. 沒程式也沒想法、想先找方向',
    recommendedPath: '本機 MCP 操作',
    recommendation: '從零開始最推薦先用本機 MCP 體驗「查報價 → 模擬提案」流程，再看看下方 3 大入門實戰場景找靈感。',
    nextStepLabel: '從零開始體驗「查報價 → 模擬提案」流程',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '透過互動教學累積策略靈感後再學寫 API',
    recommendedScenarioId: '0050-chart',
  },
  'just-browsing': {
    id: 'just-browsing',
    shortLabel: '6. 單純逛逛、搞懂概念',
    title: '6. 單純逛逛、想先搞懂概念',
    recommendedPath: '本機 MCP 操作',
    recommendation: '不強迫填寫測驗！先看「MCP 實驗室」的費曼白話比喻與 MCP 優缺點比較，30 秒搞懂 API 跟 MCP 差在哪。',
    nextStepLabel: '看費曼比喻與 MCP 優缺點比較',
    nextStepTarget: '#mcp-lab',
    nextUpgrade: '決定要寫策略時再查看 API 教學',
    recommendedScenarioId: 'inventory-pnl',
  },
};

export const PERSONA_LIST: PersonaProfile[] = Object.values(PERSONA_PROFILES);

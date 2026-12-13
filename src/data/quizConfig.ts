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
  recommendation: string;
  nextStepLabel: string;
  nextStepTarget: string;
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

/** 6 大客群推薦路線對照 */
export const PERSONA_PROFILES: Record<PersonaId, PersonaProfile> = {
  'understand-concept': {
    id: 'understand-concept',
    shortLabel: '1. 想了解程式交易',
    title: '1. 想了解程式交易',
    recommendation: '建議先觀看第 4 屏的 AI 實戰演示與白話短片，輕鬆理解 AI 如何幫你接手看盤與查帳。',
    nextStepLabel: '觀看第 4 屏互動演示',
    nextStepTarget: '#demo-section',
    recommendedScenarioId: 'inventory-pnl',
  },
  'code-no-idea': {
    id: 'code-no-idea',
    shortLabel: '2. 有基礎，不知怎麼入門',
    title: '2. 有程式基礎，不知怎麼入門',
    recommendation: '直接下載第 4 屏的 llms.txt 懶人包，並前往第 5 屏向玉山官方申請模擬測試金鑰。',
    nextStepLabel: '前往第 5 屏申請模擬金鑰',
    nextStepTarget: '#apply-section',
    recommendedScenarioId: '0050-chart',
  },
  'nocode-has-idea': {
    id: 'nocode-has-idea',
    shortLabel: '3. 沒基礎，但有想法',
    title: '3. 沒程式基礎，但有想法',
    recommendation: '不用手寫程式！先透過對話把你的想法整理成規格書（見第 6 屏），再放入懶人包請 AI 執行。',
    nextStepLabel: '查看第 6 屏規格先行心法',
    nextStepTarget: '#safety-section',
    recommendedScenarioId: 'telegram-monitor',
  },
  'code-has-idea': {
    id: 'code-has-idea',
    shortLabel: '4. 有想法有程式基礎',
    title: '4. 有想法有程式基礎',
    recommendation: '建議下載完整 SKILL.md 技能包，重點關注模擬環境的全狀態驗證與下單風控保護。',
    nextStepLabel: '下載完整技能包並看示範',
    nextStepTarget: '#demo-section',
    recommendedScenarioId: 'telegram-monitor',
  },
  'nocode-no-idea': {
    id: 'nocode-no-idea',
    shortLabel: '5. 沒基礎沒想法',
    title: '5. 沒基礎沒想法',
    recommendation: '先從第 4 屏的 3 個現成入門場景（損益分析、0050 走勢圖、Telegram 通知）挑一個照著體驗。',
    nextStepLabel: '立即體驗 3 大現成場景',
    nextStepTarget: '#demo-section',
    recommendedScenarioId: '0050-chart',
  },
  'just-browsing': {
    id: 'just-browsing',
    shortLabel: '6. 路過看看',
    title: '6. 路過看看',
    recommendation: '不強迫填寫測驗！直接前往第 4 屏體驗 AI 打字機互動演示，30 秒看懂能做什麼。',
    nextStepLabel: '直接看第 4 屏打字機演示',
    nextStepTarget: '#demo-section',
    recommendedScenarioId: 'inventory-pnl',
  },
};

export const PERSONA_LIST: PersonaProfile[] = Object.values(PERSONA_PROFILES);

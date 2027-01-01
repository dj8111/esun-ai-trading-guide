/**
 * 免 API Key 純前端問答知識庫與意圖檢索引擎
 * 涵蓋 5 大主題：設備與手機限制、申請流程與三寶、懶人包與兩種 AI 型態、5 大場景與 Telegram 綁定、資安紅線與常見錯誤碼
 */

export interface FaqAction {
  type: 'scroll' | 'copy' | 'external';
  label: string;
  value: string;
}

export interface FaqKnowledgeEntry {
  id: string;
  category: '設備限制' | '申請流程' | 'AI開發' | '實戰場景' | '資安與排錯';
  question: string;
  keywords: string[];
  answer: string;
  actions?: FaqAction[];
}

/** 對話視窗頂部顯示的熱門快捷問題 */
export const QUICK_FAQ_QUESTIONS: string[] = [
  '三種開發路徑差在哪？能做按鈕介面嗎？',
  '只用手機可以跑嗎？',
  '申請 API 要幾天？需要準備什麼？',
  'Telegram 機器人怎麼綁定？',
  '下載懶人包後怎麼開始？',
  '為什麼不能交給 Muse / Grok Bot？',
  '遇到憑證或 AGA / AGR 錯誤怎麼辦？',
];

export const FAQ_KNOWLEDGE_BASE: FaqKnowledgeEntry[] = [
  {
    id: 'mcp-vs-api',
    category: 'AI開發',
    question: '三種開發路徑差在哪？AI 寫的程式能做 GUI 按鈕介面嗎？',
    keywords: [
      'mcp', 'api', '差別', '比較', '哪一個', '選路', '廚房', '助手', 'token',
      '額度', '成本', '提案', 'propose_order_dry_run', 'gui', '介面', '按鈕', '三種',
    ],
    answer:
      '共有三條路：1.「透過 API 自行開發程式」（適合有程式基礎）；2.「AI 輔助 API 開發」（用白話請 AI 產出獨立程式）；3.「AI 串接 MCP 開發」（注意：本站提及的 Local MCP 僅為範例演示，非官方提供）。重點是後面兩項一樣可以請 AI 做出有按鈕的操作介面（GUI）進行固定介面下單，使用前請務必在模擬環境自行驗證。',
    actions: [
      { type: 'scroll', label: '查看 3 種開發路徑流程圖解', value: '#mcp-lab' },
    ],
  },
  {
    id: 'mcp-install-repo',
    category: 'AI開發',
    question: 'esun-local-mcp-demo 範例專案在哪裡下載？怎麼安裝？',
    keywords: [
      'esun-local-mcp-demo', '下載', '安裝', 'github', 'uv', 'pip',
      'mcp_config', 'claude', 'pytest', 'repo', '專案', '怎麼裝',
    ],
    answer:
      '本機 MCP 範例專案已獨立放在 GitHub（dj8111/esun-local-mcp-demo，非玉山官方提供）。請確認電腦有 Python 3.10–3.13，下載後執行 uv sync --extra dev（或使用 pip 安裝）並跑 pytest -v 檢查，再把路徑填入 mcp_config.json 或 Claude Code 即可。完整白話步驟與名詞解釋請看頁面中的安裝教學區！',
    actions: [
      { type: 'scroll', label: '前往初學者安裝教學與名詞解釋', value: '#mcp-install' },
      {
        type: 'external',
        label: '前往 GitHub：esun-local-mcp-demo',
        value: 'https://github.com/dj8111/esun-local-mcp-demo',
      },
    ],
  },
  {
    id: 'mcp-update-and-custom',
    category: '資安與排錯',
    question: 'MCP 範例會自動連網檢查更新嗎？custom/ 資料夾怎麼用？',
    keywords: [
      'esun_check_update', '更新通知', '公告', 'custom', '客製化', '選股',
      '覆蓋', '官方核心', '連網', '更新',
    ],
    answer:
      '預設「不會自動連網檢查更新」（離線安靜、不主動傳送資料；設定名稱為 ESUN_CHECK_UPDATE=false）。只有你主動開啟時，才會單向匿名讀取公開公告。若要新增個人選股條件或濾網，請統一放進 custom/ 資料夾，避免日後更新覆蓋掉你的修改。',
    actions: [
      { type: 'scroll', label: '查看 MCP 安全檢核與 FAQ', value: '#mcp-lab' },
    ],
  },
  {
    id: 'mcp-password-pasted',
    category: '資安與排錯',
    question: '不小心把交易密碼貼進 AI 對話框怎麼辦？',
    keywords: [
      '不小心', '貼進', '對話框', '交易密碼', '外洩', '換密碼',
    ],
    answer:
      '請立即前往玉山證券更換密碼！之後所有帳密、金鑰與 .p12 憑證路徑都只填寫在你自己電腦的 .env 檔案裡，絕不貼進任何 AI 視窗。',
    actions: [
      { type: 'scroll', label: '查看資安紅線警告', value: '#safety-section' },
    ],
  },
  {
    id: 'device-mobile',
    category: '設備限制',
    question: '只用手機可以跑嗎？為什麼不能手機直連？',
    keywords: [
      '手機', 'iphone', 'ios', 'android', '安卓', '平板', 'ipad', '直連',
      '電腦', 'windows', 'mac', 'linux', '作業系統', '設備', '環境',
    ],
    answer:
      '不行喔！受限於券商金融級數位憑證（.p12）與官方 SDK 套件機制，程式必須在個人電腦（Windows / macOS / Linux）或雲端主機（VPS / Colab）運行。手機可透過「遠端桌面」或串接「Telegram 機器人」來接收通知與下達指令。',
    actions: [
      { type: 'scroll', label: '查看第 2 屏環境邊界圖解', value: '#capabilities-section' },
    ],
  },
  {
    id: 'apply-days',
    category: '申請流程',
    question: '申請玉山 API 要幾天？有哪些步驟？',
    keywords: [
      '申請', '開通', '幾天', '工作天', '審核', '多久', '流程', '開戶',
      '三寶', 'p12', '白名單', 'ip', 'config', 'simulation', '正式',
    ],
    answer:
      '共有 4 個階段：1. 至玉山 API 金鑰網站申請憑證與簽署同意書（審核約 1～3 個工作天）；2. 通過後下載「模擬測試三寶」（.p12 憑證、config.simulation.ini.example、設定模擬 IP 白名單）；3. 放進電腦資料夾交給 AI 做模擬測試；4. 確認無誤後再回官網開通正式環境。',
    actions: [
      { type: 'scroll', label: '查看第 5 屏 4 階段路線', value: '#apply-section' },
      {
        type: 'external',
        label: '前往玉山 API 申請頁',
        value: 'https://www.esunsec.com.tw/trading-platforms/api-trading/docs/prerequisites/',
      },
    ],
  },
  {
    id: 'starter-pack-open',
    category: 'AI開發',
    question: '下載懶人包後要怎麼開始？開局第一句話是什麼？',
    keywords: [
      '懶人包', 'zip', '下載', '開局', '第一句話', '怎麼開始', '新手',
      'llms', 'skill', 'readme', 'getting-started', '資料夾',
    ],
    answer:
      '請將下載的壓縮檔解壓縮到你的專案資料夾，並把玉山官網下載的 .p12 憑證與設定檔放進同一個資料夾。接著打開 AI 工具（如 Cursor 或 Antigravity），貼上「開局第一句話」就能自動檢查環境並建置模擬專案！',
    actions: [
      {
        type: 'copy',
        label: '一鍵複製開局第一句話',
        value:
          '請先閱讀資料夾裡的 README.md 與 references/getting-started.md，幫我檢查電腦環境並自動建好玉山證券 API 模擬測試專案。',
      },
      { type: 'scroll', label: '前往第 4 屏下載懶人包', value: '#demo-section' },
    ],
  },
  {
    id: 'ai-types-evolution',
    category: 'AI開發',
    question: '聊天式 AI 跟開發式 AI 差在哪？該用哪一種？',
    keywords: [
      '聊天', '對話式', '開發式', 'cursor', 'antigravity', 'chatgpt', 'gemini',
      'claude', '演進', '工具', '推薦', '寫程式', '語法',
    ],
    answer:
      '對話式 AI（如網頁版 ChatGPT / Gemini）適合討論架構，但程式需自行建置且修正時要來回複製貼上；我們最推薦「開發式 AI（Cursor / Antigravity）」，只要設定好專案資料夾與懶人包，AI 就能自動建置系統並自行排查修正錯誤！',
    actions: [
      { type: 'scroll', label: '查看 3 種開發方式對照', value: '#capabilities-section' },
    ],
  },
  {
    id: 'two-program-modes',
    category: 'AI開發',
    question: '「無固定介面」跟「固定介面」兩種程式型態有什麼差別？',
    keywords: [
      '無固定介面', '固定介面', '兩種', '型態', '意圖', '按鈕', '下單系統',
      '按鍵', '操作介面', '差別',
    ],
    answer:
      '「無固定介面」是透過 AI 解析你的自然語言意圖，動態判斷要查庫存、畫圖或試算購買力，彈性最高；「固定介面」則是請 AI 預先設計好固定面板與功能按鈕（例如下單確認按鍵），每次點擊都依循固定流程作業，適合日常重複且要求零歧義的操作。',
    actions: [
      { type: 'scroll', label: '前往第 4 屏切換體驗兩種型態', value: '#demo-section' },
    ],
  },
  {
    id: 'telegram-binding',
    category: '實戰場景',
    question: 'Telegram 盤中即時監控要怎麼設定？需要綁定嗎？',
    keywords: [
      'telegram', 'tg', 'bot', 'botfather', 'chat id', '綁定', '通知',
      '推播', '遠端', '控制', '盤中', '監控', '台積電', 'line',
    ],
    answer:
      '需要！若要透過 Telegram 接收推播或回覆 /status 指令控制電腦程式，必須先在 Telegram 搜尋官方 @BotFather 建立機器人取得 Bot Token，並完成個人 Chat ID 綁定（建議只允許自己的 Chat ID 操作）。設定完成後，程式需在開機連線的電腦或雲端主機常駐運行。',
    actions: [
      {
        type: 'copy',
        label: '複製 Telegram 綁定引導指令',
        value:
          '請一步一步教我向 @BotFather 申請 Telegram Bot Token 並取得我的 Chat ID，然後幫我寫進本機 .env 檔接上玉山到價通知。',
      },
      { type: 'scroll', label: '查看第 4 屏場景五演示', value: '#demo-section' },
    ],
  },
  {
    id: 'scenario-etf-lookthrough',
    category: '實戰場景',
    question: '什麼是「庫存 ETF 穿透與事件影響」分析？',
    keywords: [
      'etf', '穿透', '成分股', '占比', '權重', '事件', '壓力測試', '0050', '00878',
    ],
    answer:
      '如果你同時持有 0050、00878 與台積電個股，透過「ETF 穿透分析」可由 AI 把各檔 ETF 的成分股權重拆開加總，算出你真正的個股曝險占比（例如發現台積電總占比其實高達 42%），並模擬特定事件（如台積電 -5%）對總損益的影響。',
    actions: [
      { type: 'scroll', label: '體驗第 4 屏場景三穿透分析', value: '#demo-section' },
    ],
  },
  {
    id: 'scenario-buying-power',
    category: '實戰場景',
    question: '銀行金額購買力是怎麼計算的？',
    keywords: [
      '銀行', '餘額', '購買力', '交割', '違約', '扣除今天', 't+1', 't+2', '資金',
    ],
    answer:
      '真實可用購買力 ＝「銀行帳戶餘額 ＋ 明日交割應收（T+1）− 今日待交割應付金額」。透過 AI 自動抓取銀行餘額與近兩日交割明細並扣除今天待扣款項，能避免誤判可用資金而發生違約交割風險。',
    actions: [
      { type: 'scroll', label: '體驗第 4 屏場景四購買力試算', value: '#demo-section' },
    ],
  },
  {
    id: 'ai-fixed-program-privacy',
    category: '資安與排錯',
    question: '為什麼要透過 AI 開發成固定程式？帳務或下單會被 AI 知道嗎？',
    keywords: [
      '固定程式', '帳務', '下單', '知道', '隱私', '幻覺', '資料來源',
      '為什麼', '好處', '取用', '金鑰', '帳密',
    ],
    answer:
      '開發時帳密、金鑰與 .p12 憑證僅存本機，不會被 AI 取用；但若直接透過 AI 進行下單或帳務分析，交易資料會上傳至 AI 雲端主機。若不想資料上傳，可改由 AI 開發成「固定程式」於本機獨立運行，交易隱私完全不經過 AI；同時記得搭配官方 SKILL.md / llms.txt 確認資料來源，避免 AI 幻覺。',
    actions: [
      { type: 'scroll', label: '查看第 6 屏協作與資安說明', value: '#safety-section' },
    ],
  },
  {
    id: 'security-redline',
    category: '資安與排錯',
    question: '為什麼不能把設定檔或憑證交給 Muse、Grok Bot 等第三方機器人？',
    keywords: [
      'muse', 'grok', '第三方', '雲端機器人', '資安', '紅線', '安全', '外洩',
      '密碼', '帳號', '上傳', '託管',
    ],
    answer:
      '因為設定檔（config.ini / .env）、帳號密碼與 .p12 數位憑證相當於你的交易印章！若上傳託管到第三方雲端對話機器人，可能導致憑證外洩與未授權交易風險。請務必只保存在自己受控的本機電腦或私人主機中。',
    actions: [
      { type: 'scroll', label: '查看第 6 屏資安紅線警告', value: '#safety-section' },
    ],
  },
  {
    id: 'error-troubleshoot',
    category: '資安與排錯',
    question: '遇到憑證失敗（C00001）、AGA 驗證或 AGR 限流錯誤怎麼辦？',
    keywords: [
      '錯誤', '報錯', '失敗', 'error', 'c00001', 'c00000', 'aga', 'awa', 'agr',
      'o00001', '校時', '時間', '限流', '除錯', '修不好', '不如預期',
    ],
    answer:
      '常見三大原因：1. C* 憑證錯誤：檢查 config.ini 路徑與密碼；2. AGA* / AWA*：確認 IP 已加入白名單並開啟電腦「自動校時」；3. AGR* 限流：查詢太頻繁，請改用 WebSocket 推播。遇到報錯直接把終端機紅字貼給開發式 AI，請它對照 llms.txt 修正單一函式即可！',
    actions: [
      {
        type: 'copy',
        label: '複製萬用除錯 Prompt',
        value:
          '我執行時出現以下報錯訊息：【貼上終端機紅字】。請先對照 references/llms.txt 檢查問題原因，不要整份重寫，只修正有問題的函式。',
      },
    ],
  },
  {
    id: 'sandbox-verification',
    category: '資安與排錯',
    question: 'AI 寫完程式可以直接用真錢下單嗎？',
    keywords: [
      '實盤', '真錢', '模擬', '沙盒', 'sandbox', '驗證', '風險', '模型差異',
    ],
    answer:
      '絕對不要直接實盤！不同 AI 模型產出的程式碼可能存在差異，每項交易功能都必須先使用 config.simulation.ini 在模擬環境中逐一確認「委託、成交、庫存」三項狀態皆正確，確認無誤後再評估小額切換正式環境。',
    actions: [
      { type: 'scroll', label: '查看第 6 屏協作與模擬驗證', value: '#safety-section' },
    ],
  },
];

export interface SearchFaqResult {
  matched: boolean;
  entry: FaqKnowledgeEntry | null;
  suggestions: FaqKnowledgeEntry[];
}

/** 正規化查詢字串：轉小寫並移除空白與標點 */
function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[\s？?！!。，,、：:「」()（）/]/g, '');
}

/**
 * 純前端意圖與同義詞計分檢索（無須任何 API Key）
 */
export function searchFaqKnowledge(rawQuery: string): SearchFaqResult {
  const query = rawQuery.trim();
  if (!query) {
    return {
      matched: false,
      entry: null,
      suggestions: FAQ_KNOWLEDGE_BASE.slice(0, 3),
    };
  }

  const normQuery = normalizeText(query);

  const scored = FAQ_KNOWLEDGE_BASE.map((entry) => {
    let score = 0;

    // 1. 若完整點選預設問題
    if (normalizeText(entry.question) === normQuery) {
      score += 100;
    }

    // 2. 關鍵字權重比對（支援英文關鍵字與中文詞組）
    for (const kw of entry.keywords) {
      const normKw = normalizeText(kw);
      if (!normKw) continue;
      if (normQuery.includes(normKw)) {
        // 長度越長的關鍵字精準度越高，權重越高
        score += 10 + normKw.length * 2;
      } else if (normKw.includes(normQuery) && normQuery.length >= 2) {
        score += 8;
      }
    }

    // 3. 題目文字重疊字元加權（處理口語變體）
    const normTitle = normalizeText(entry.question);
    let overlap = 0;
    for (const ch of new Set(normQuery)) {
      if (normTitle.includes(ch)) overlap += 1;
    }
    score += overlap * 1.2;

    return { entry, score };
  }).sort((a, b) => b.score - a.score);

  const best = scored[0];
  // 分數門檻：至少命中一個實質關鍵字或高度重疊
  if (best && best.score >= 10) {
    return {
      matched: true,
      entry: best.entry,
      suggestions: scored.slice(1, 4).map((s) => s.entry),
    };
  }

  return {
    matched: false,
    entry: null,
    suggestions: scored.slice(0, 3).map((s) => s.entry),
  };
}

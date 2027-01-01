import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  Bot,
  Check,
  Copy,
  ExternalLink,
  MessageCircleQuestion,
  Send,
  X,
} from 'lucide-react';
import {
  QUICK_FAQ_QUESTIONS,
  searchFaqKnowledge,
  type FaqAction,
  type FaqKnowledgeEntry,
} from '../data/faqBotKnowledge';

interface ChatMessage {
  id: number;
  role: 'user' | 'bot';
  text: string;
  category?: string;
  actions?: FaqAction[];
  suggestions?: FaqKnowledgeEntry[];
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    role: 'bot',
    text: '你好！點選下方快捷問題，或直接輸入關鍵字（如：手機、憑證、購買力、Telegram、Muse）即可查詢。',
  },
];

import { withBase } from '../utils/paths';

interface FaqChatWidgetProps {
  baseUrl?: string;
}

/**
 * 右下角圓形浮動問答機器人（純前端檢索，免 API Key）
 */
export function FaqChatWidget({ baseUrl = '/' }: FaqChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const askQuestion = (rawText: string) => {
    const query = rawText.trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      role: 'user',
      text: query,
    };

    const result = searchFaqKnowledge(query);
    const botMsg: ChatMessage = result.matched && result.entry
      ? {
          id: Date.now() + 1,
          role: 'bot',
          category: result.entry.category,
          text: result.entry.answer,
          actions: result.entry.actions,
        }
      : {
          id: Date.now() + 1,
          role: 'bot',
          category: '建議主題',
          text: '我在本頁問答庫中沒有找到完全相符的項目，你可以試試以下最相關的主題，或直接查看玉山官方文件：',
          suggestions: result.suggestions,
          actions: [
            {
              type: 'external',
              label: '前往玉山官方 API 文件',
              value: 'https://www.esunsec.com.tw/trading-platforms/api-trading/',
            },
          ],
        };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleAction = async (action: FaqAction) => {
    if (action.type === 'scroll') {
      if (action.value.startsWith('#')) {
        const target = document.querySelector(action.value);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.location.href = withBase(baseUrl, action.value);
      }
      return;
    }

    if (action.type === 'copy') {
      try {
        await navigator.clipboard.writeText(action.value);
        setCopiedValue(action.value);
        window.setTimeout(() => setCopiedValue(null), 1800);
      } catch {
        // 忽略剪貼簿錯誤
      }
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* 展開後的對話視窗 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="rounded-[14px] bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
            style={{
              width: 'min(380px, calc(100vw - 2rem))',
              height: 'min(540px, calc(100vh - 6.5rem))',
            }}
            role="dialog"
            aria-label="網頁功能問答機器人"
          >
            {/* 頂部標題列：玉山深森林綠 */}
            <div
              className="px-4 py-3 text-white flex items-center justify-between gap-2 shrink-0"
              style={{ backgroundColor: '#006B54' }}
            >
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </span>
                <div className="font-bold text-sm leading-tight">玉山 AI+API 小幫手</div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="關閉問答視窗"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15 bg-transparent border-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 熱門快捷問題列 */}
            <div className="px-3.5 py-2.5 bg-[#F7F9FA] border-b border-slate-200 shrink-0">
              <div className="text-[11px] font-bold text-[#64748B] mb-1.5">熱門快捷提問：</div>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_FAQ_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => askQuestion(q)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white border border-slate-200 text-[#006B54] hover:border-[#009E73] hover:bg-[#F0F9F6] cursor-pointer transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* 對話歷史區 */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-white">
              {messages.map((msg) => {
                if (msg.role === 'user') {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div
                        className="max-w-[82%] px-3.5 py-2 rounded-2xl rounded-tr-sm text-xs sm:text-sm text-white"
                        style={{ backgroundColor: '#009E73' }}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[#F7F9FA] border border-slate-200 p-3 space-y-2.5">
                      {msg.category && (
                        <span
                          className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: '#E6F5F0', color: '#006B54' }}
                        >
                          {msg.category}
                        </span>
                      )}

                      <p className="m-0 text-xs sm:text-sm text-[#22252A] leading-relaxed">
                        {msg.text}
                      </p>

                      {/* 查無答案時的建議問題按鈕 */}
                      {msg.suggestions && msg.suggestions.length > 0 && (
                        <div className="flex flex-col gap-1.5 pt-0.5">
                          {msg.suggestions.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => askQuestion(s.question)}
                              className="text-left px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#006B54] hover:border-[#009E73] cursor-pointer"
                            >
                              → {s.question}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* 行動按鈕（跳轉區塊 / 複製 Prompt / 外連官方文件） */}
                      {msg.actions && msg.actions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {msg.actions.map((act) => {
                            if (act.type === 'external') {
                              return (
                                <a
                                  key={act.label}
                                  href={act.value}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-white no-underline"
                                  style={{ backgroundColor: '#F37021' }}
                                >
                                  {act.label}
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              );
                            }

                            const isCopied = act.type === 'copy' && copiedValue === act.value;
                            return (
                              <button
                                key={act.label}
                                type="button"
                                onClick={() => handleAction(act)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border border-[#009E73] bg-white text-[#006B54] hover:bg-[#F0F9F6] cursor-pointer"
                              >
                                {act.type === 'scroll' && <ArrowDown className="w-3 h-3" />}
                                {act.type === 'copy' &&
                                  (isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />)}
                                <span>{isCopied ? '已複製指令' : act.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={listEndRef} />
            </div>

            {/* 底部輸入列 */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                askQuestion(input);
              }}
              className="p-2.5 border-t border-slate-200 bg-[#F7F9FA] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="輸入問題（如：手機、購買力、綁定）..."
                aria-label="輸入問題"
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-[#22252A] focus:outline-none focus:border-[#009E73]"
              />
              <button
                type="submit"
                aria-label="送出問題"
                className="esun-btn-green px-3 py-2 border-0 cursor-pointer inline-flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 免打擾小提示氣泡 + 右下角圓形按鈕 */}
      <div className="flex items-center gap-2.5">
        {!isOpen && showBubble && (
          <div className="hidden sm:flex items-center gap-2 bg-white border border-slate-200 shadow-lg rounded-full pl-3.5 pr-2 py-1.5 text-xs font-semibold text-[#22252A]">
            <span>有問題？點我快速問答</span>
            <button
              type="button"
              onClick={() => setShowBubble(false)}
              aria-label="關閉提示氣泡"
              className="p-0.5 rounded-full text-slate-400 hover:text-slate-600 bg-transparent border-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setShowBubble(false);
          }}
          aria-label={isOpen ? '收合問答機器人' : '開啟問答機器人'}
          className="w-14 h-14 rounded-full text-white shadow-xl border-0 cursor-pointer flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundColor: '#009E73' }}
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageCircleQuestion className="w-7 h-7" />
          )}
        </button>
      </div>
    </div>
  );
}

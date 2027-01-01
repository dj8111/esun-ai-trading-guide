import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowDown,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  PERSONA_CHANGE_EVENT,
  PERSONA_LIST,
  PERSONA_PROFILES,
  QUIZ_QUESTIONS,
  QUIZ_STORAGE_KEY,
  type PersonaId,
} from '../data/quizConfig';

import { withBase } from '../utils/paths';

interface StoredPersonaState {
  personaId: PersonaId;
  mobileReminder: boolean;
  aiTag: string;
}

interface ScrollQuizProps {
  baseUrl?: string;
}

/**
 * 依 4 題問卷答案計算對應客群
 */
function resolvePersona(answers: Record<string, string>): StoredPersonaState {
  const q1 = answers.q1;
  const q2 = answers.q2;
  const q3 = answers.q3;
  const q4 = answers.q4 || 'AI 基礎入門';

  const mobileReminder = q2 === 'nocode-mobile';
  const hasCode = q2 === 'has-code';
  const hasIdea = q3 === 'has-idea';

  let personaId: PersonaId = 'just-browsing';
  if (q1 === 'browse') {
    personaId = 'just-browsing';
  } else if (q1 === 'concept') {
    personaId = 'understand-concept';
  } else if (hasCode && hasIdea) {
    personaId = 'code-has-idea';
  } else if (hasCode && !hasIdea) {
    personaId = 'code-no-idea';
  } else if (!hasCode && hasIdea) {
    personaId = 'nocode-has-idea';
  } else {
    personaId = 'nocode-no-idea';
  }

  return { personaId, mobileReminder, aiTag: q4 };
}

/**
 * 互動式客群分流問卷（橫向滑動 4 題 ＋ 通關煙火 ＋ 6 種身分標籤直接切換）
 */
export function ScrollQuiz({ baseUrl = '/' }: ScrollQuizProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<StoredPersonaState | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredPersonaState;
        if (parsed.personaId && PERSONA_PROFILES[parsed.personaId]) {
          setResult(parsed);
        }
      }
    } catch {
      // 忽略 localStorage 讀取異常
    }
  }, []);

  /** 施放玉山綠與暖陽橘雙色通關煙火 */
  const fireEsunConfetti = () => {
    confetti({
      particleCount: 85,
      spread: 72,
      origin: { y: 0.65 },
      colors: ['#009E73', '#F37021', '#34D399', '#FDBA74'],
    });
  };

  /** 儲存結果並通知導覽列與演示區同步更新 */
  const saveAndBroadcast = (nextResult: StoredPersonaState, withFireworks = true) => {
    setResult(nextResult);
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(nextResult));
      window.dispatchEvent(new CustomEvent(PERSONA_CHANGE_EVENT, { detail: nextResult }));
    } catch {
      // 忽略 localStorage 寫入異常
    }
    if (withFireworks) fireEsunConfetti();
  };

  const handleSelectOption = (questionId: string, value: string) => {
    const nextAnswers = { ...answers, [questionId]: value };
    setAnswers(nextAnswers);

    // 第 1 題選「隨便逛逛」或「了解概念」可直接歸類，亦讓選「動手實作」繼續答完
    if (questionId === 'q1' && value === 'browse') {
      saveAndBroadcast(resolvePersona(nextAnswers), true);
      return;
    }

    if (stepIndex < QUIZ_QUESTIONS.length - 1) {
      setDirection(1);
      setStepIndex((prev) => prev + 1);
    } else {
      saveAndBroadcast(resolvePersona(nextAnswers), true);
    }
  };

  /** 免測驗直接點擊 6 種身分標籤切換 */
  const handleQuickSwitchPersona = (personaId: PersonaId) => {
    saveAndBroadcast(
      {
        personaId,
        mobileReminder: result?.mobileReminder ?? false,
        aiTag: result?.aiTag ?? '快速切換檢視',
      },
      false
    );
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setDirection(-1);
    setResult(null);
    try {
      localStorage.removeItem(QUIZ_STORAGE_KEY);
      window.dispatchEvent(new CustomEvent(PERSONA_CHANGE_EVENT));
    } catch {
      // 忽略
    }
  };

  const currentQuestion = QUIZ_QUESTIONS[stepIndex];
  const progress = ((stepIndex + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="space-y-5">
      {/* 免測驗快速身分標籤切換列 */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-semibold text-[#64748B] mr-1">
          免測驗快速切換角色：
        </span>
        {PERSONA_LIST.map((p) => {
          const isActive = result?.personaId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleQuickSwitchPersona(p.id)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer"
              style={{
                backgroundColor: isActive ? '#009E73' : '#FFFFFF',
                color: isActive ? '#FFFFFF' : '#22252A',
                borderColor: isActive ? '#009E73' : '#CBD5E1',
              }}
            >
              {p.shortLabel}
            </button>
          );
        })}
      </div>

      {/* 測驗結果卡 或 4 題橫向滑動問卷 */}
      {result ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="esun-card overflow-hidden max-w-3xl mx-auto"
        >
          {/* 角色卡頂部橫幅：玉山深森林綠 */}
          <div
            className="px-6 py-4 text-white flex flex-wrap items-center justify-between gap-3"
            style={{ backgroundColor: '#006B54' }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span className="font-bold text-base sm:text-lg">
                你的專屬推薦起點：{PERSONA_PROFILES[result.personaId].title}
              </span>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/20">
              {result.aiTag}
            </span>
          </div>

          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold"
                style={{ backgroundColor: '#E6F5F0', color: '#006B54' }}
              >
                推薦路徑：{PERSONA_PROFILES[result.personaId].recommendedPath}
              </span>
            </div>

            <p className="text-base text-[#22252A] m-0 leading-relaxed">
              {PERSONA_PROFILES[result.personaId].recommendation}
            </p>

            <div
              className="rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#006B54] font-medium"
              style={{ backgroundColor: '#F0F9F6', border: '1px solid #A7F3D0' }}
            >
              <strong>進階升級方向：</strong>
              {PERSONA_PROFILES[result.personaId].nextUpgrade}
            </div>

            {result.mobileReminder && (
              <div
                className="flex items-start gap-3 p-4 rounded-xl text-sm"
                style={{
                  backgroundColor: '#FFF5F2',
                  border: '1px solid #FDBA74',
                  color: '#9A3412',
                }}
              >
                <Smartphone className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <strong>純手機看盤提醒：</strong>
                  玉山 API 需在個人電腦或雲端主機執行，手機可透過遠端桌面或串接 Telegram 機器人接收通知與控制。
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href={withBase(baseUrl, PERSONA_PROFILES[result.personaId].nextStepTarget)}
                className="esun-btn-cta inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold no-underline"
              >
                {PERSONA_PROFILES[result.personaId].nextStepLabel}
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-[#64748B] hover:text-[#22252A] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重新測驗
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="esun-card p-6 sm:p-7 max-w-3xl mx-auto overflow-hidden">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span
              className="text-xs font-bold px-3 py-1 rounded-full"
              style={{ backgroundColor: '#E6F5F0', color: '#006B54' }}
            >
              {currentQuestion.stepLabel}
            </span>

            {stepIndex > 0 && (
              <button
                type="button"
                onClick={() => {
                  setDirection(-1);
                  setStepIndex((prev) => prev - 1);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#22252A] bg-transparent border-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                上一題
              </button>
            )}
          </div>

          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-5">
            <div
              className="h-full transition-all duration-300"
              style={{ width: `${progress}%`, backgroundColor: '#009E73' }}
            />
          </div>

          <div className="relative overflow-hidden min-h-[235px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentQuestion.id}
                custom={direction}
                initial={{ x: direction > 0 ? 52 : -52, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: direction > 0 ? -52 : 52, opacity: 0 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#22252A] m-0 mb-4">
                  {currentQuestion.question}
                </h3>

                <div className="grid gap-3">
                  {currentQuestion.options.map((opt) => {
                    const selected = answers[currentQuestion.id] === opt.value;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(currentQuestion.id, opt.value)}
                        className="w-full text-left px-4 py-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3"
                        style={{
                          backgroundColor: selected ? '#E6F5F0' : '#FFFFFF',
                          borderColor: selected ? '#009E73' : '#E2E8F0',
                        }}
                      >
                        <span className="text-sm sm:text-base font-medium text-[#22252A]">
                          {opt.label}
                        </span>
                        <CheckCircle2
                          className="w-5 h-5 shrink-0"
                          style={{ color: selected ? '#009E73' : '#CBD5E1' }}
                        />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}

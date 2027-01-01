import { useEffect, useState } from 'react';
import { ExternalLink, Menu, TrendingUp, UserCheck, X } from 'lucide-react';
import {
  PERSONA_CHANGE_EVENT,
  PERSONA_PROFILES,
  QUIZ_STORAGE_KEY,
  type PersonaId,
} from '../data/quizConfig';

/**
 * 頂部浮動導覽列（Sticky Navbar）
 * 提供 7 大區塊錨點快速跳轉、即時顯示訪客身分標籤，以及玉山官網 API 申請外連按鈕
 */
export function Navbar() {
  const [activePersonaTitle, setActivePersonaTitle] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const updateViewport = () => setIsDesktop(mq.matches);
    updateViewport();
    mq.addEventListener('change', updateViewport);
    return () => mq.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    const syncPersona = () => {
      try {
        const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { personaId?: PersonaId };
          if (parsed.personaId && PERSONA_PROFILES[parsed.personaId]) {
            setActivePersonaTitle(PERSONA_PROFILES[parsed.personaId].shortLabel);
            return;
          }
        }
        setActivePersonaTitle(null);
      } catch {
        setActivePersonaTitle(null);
      }
    };

    syncPersona();
    window.addEventListener(PERSONA_CHANGE_EVENT, syncPersona);
    return () => window.removeEventListener(PERSONA_CHANGE_EVENT, syncPersona);
  }, []);

  const navLinks = [
    { label: '能力與環境', href: '#capabilities-section' },
    { label: 'MCP 實驗室', href: '#mcp-lab' },
    { label: '客群分流', href: '#quiz-section' },
    { label: 'AI 實戰演示', href: '#demo-section' },
    { label: '申請通關路線', href: '#apply-section' },
    { label: '協作與資安', href: '#safety-section' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* 品牌標誌 */}
        <a
          href="#hero-section"
          className="flex items-center gap-2.5 font-bold text-base sm:text-lg text-[#22252A] no-underline shrink-0"
        >
          <span
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white"
            style={{ background: 'linear-gradient(135deg, #009E73, #006B54)' }}
          >
            <TrendingUp className="w-5 h-5" />
          </span>
          <span>玉山證券 AI + API 新手村 (個人專案)</span>
        </a>

        {/* 桌機版錨點導覽 */}
        <nav className="hidden lg:flex items-center gap-5" aria-label="頁面區塊導覽">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#64748B] hover:text-[#009E73] no-underline transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 右側狀態標籤與官網申請按鈕 */}
        <div className="flex items-center gap-2.5">
          {activePersonaTitle && (
            <a
              href="#quiz-section"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold no-underline"
              style={{ backgroundColor: '#E6F5F0', color: '#006B54' }}
              title="點擊修改或查看你的推薦路線"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{activePersonaTitle}</span>
            </a>
          )}

          <a
            href="https://www.esunsec.com.tw/trading-platforms/api-trading/"
            target="_blank"
            rel="noopener noreferrer"
            className="esun-btn-cta inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold no-underline"
          >
            <span>{isDesktop ? '前往玉山官網申請 API' : '申請 API'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            aria-label="切換手機導覽選單"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 bg-white text-[#22252A] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* 手機版展開選單 */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#22252A] hover:bg-[#F0F9F6] no-underline"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

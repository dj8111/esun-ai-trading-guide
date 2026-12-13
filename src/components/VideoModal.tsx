import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  youtubeId?: string;
}

/**
 * 彈性影音教學彈窗（VideoModal）
 * 預留 YouTube ID 槽位：填入 ID 後自動顯示播放器，空白時顯示錄製中預覽卡
 */
export function VideoModal({ isOpen, onClose, title, youtubeId = '' }: VideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const cleanId = youtubeId.trim();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl rounded-[14px] bg-white border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 彈窗頂部標題列 */}
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-[#F7F9FA]">
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-[#22252A]">
                <Film className="w-4 h-4 text-[#009E73]" />
                <span>{title}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="關閉影片視窗"
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#22252A] hover:bg-slate-200/70 bg-transparent border-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 影片內容區 */}
            <div className="p-5">
              {cleanId ? (
                <div className="relative w-full rounded-xl overflow-hidden" style={{ paddingTop: '56.25%' }}>
                  <iframe
                    className="absolute inset-0 w-full h-full border-0"
                    src={`https://www.youtube-nocookie.com/embed/${cleanId}?autoplay=1`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div
                  className="rounded-xl border border-emerald-200 p-8 text-center space-y-3"
                  style={{ backgroundColor: '#F0F9F6' }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center text-white"
                    style={{ backgroundColor: '#009E73' }}
                  >
                    <Film className="w-6 h-6" />
                  </div>
                  <div className="text-base sm:text-lg font-bold text-[#006B54]">
                    教學短片錄製中，敬請期待
                  </div>
                  <p className="text-sm text-[#64748B] max-w-md mx-auto m-0">
                    此處已預留 YouTube 教學短片槽位。在影片上線前，您可以先使用「一鍵複製指令」與下載懶人包檔案直接於電腦上操作。
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

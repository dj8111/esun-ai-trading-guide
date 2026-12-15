import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  ExternalLink,
  Globe,
  ShieldCheck,
} from 'lucide-react';

interface TimelineStep {
  step: number;
  zone: 'official' | 'local';
  zoneLabel: string;
  title: string;
  summary: string;
  details: string[];
  actionLabel?: string;
  actionHref?: string;
}

const APPLY_STEPS: TimelineStep[] = [
  {
    step: 1,
    zone: 'official',
    zoneLabel: '前往玉山官網',
    title: '1. 申請 API 服務',
    summary: '線上簽署並申請數位憑證，等待審核開通。',
    details: [
      '登入玉山交易 API 金鑰網站',
      '申請數位憑證（記住憑證密碼）',
      '簽署同意書，等待約 1～3 個工作天',
    ],
    actionLabel: '前往玉山 API 金鑰網站申請',
    actionHref: 'https://www.esunsec.com.tw/trading-platforms/api-trading/docs/prerequisites/',
  },
  {
    step: 2,
    zone: 'official',
    zoneLabel: '前往玉山官網',
    title: '2. 下載測試三寶',
    summary: '審核通過後取得憑證、模擬金鑰與設定白名單。',
    details: [
      '匯出 .p12 憑證檔案',
      '下載模擬設定檔 config.simulation.ini',
      '設定執行電腦的模擬 IP 白名單',
    ],
    actionLabel: '前往玉山 SDK 與文件中心',
    actionHref: 'https://www.esunsec.com.tw/trading-platforms/api-trading/docs/download/download-sdk/',
  },
  {
    step: 3,
    zone: 'local',
    zoneLabel: '電腦 ＋ AI 執行',
    title: '3. 模擬環境實測',
    summary: '檔案與懶人包放同資料夾，交給 AI 建置測試。',
    details: [
      '放入 .p12、設定檔與本站懶人包',
      '由 AI 工具自動完成環境建置',
      '逐一確認模擬委託、成交與庫存',
    ],
  },
  {
    step: 4,
    zone: 'official',
    zoneLabel: '模擬無誤後解鎖',
    title: '4. 開通正式交易',
    summary: '模擬測試正常後，再申請正式金鑰與白名單。',
    details: [
      '回玉山官網申請正式金鑰',
      '設定正式環境 IP 白名單',
      '以最小單位驗證無誤後再放大部位',
    ],
  },
];

/**
 * 第 5 屏：玉山證券 API 申請與模擬測試通關路線（4 階段互動步驟卡）
 */
export function ApplyTimeline() {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <div className="space-y-6">
      {/* 步驟進度切換列 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {APPLY_STEPS.map((item) => {
          const isActive = activeStep === item.step;
          const isOfficial = item.zone === 'official';
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(item.step)}
              className="text-left p-4 rounded-[14px] border transition-all cursor-pointer bg-white"
              style={{
                borderColor: isActive ? '#009E73' : '#E2E8F0',
                backgroundColor: isActive ? '#F0F9F6' : '#FFFFFF',
                boxShadow: isActive ? '0 8px 20px -4px rgba(0, 158, 115, 0.16)' : undefined,
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isOfficial ? '#FFF4ED' : '#E6F5F0',
                    color: isOfficial ? '#C2410C' : '#006B54',
                  }}
                >
                  {item.zoneLabel}
                </span>
                <span className="text-xs font-bold text-[#64748B]">0{item.step}</span>
              </div>
              <div className="font-bold text-sm text-[#22252A]">{item.title}</div>
            </button>
          );
        })}
      </div>

      {/* 4 階段卡片並列四排詳細呈現 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {APPLY_STEPS.map((item) => {
          const isActive = activeStep === item.step;
          const isOfficial = item.zone === 'official';
          return (
            <div
              key={item.step}
              onClick={() => setActiveStep(item.step)}
              className="esun-card p-5 flex flex-col justify-between gap-4 cursor-pointer transition-all"
              style={{
                borderColor: isActive ? '#009E73' : '#E2E8F0',
                borderWidth: isActive ? '2px' : '1px',
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: isOfficial ? '#FFF4ED' : '#E6F5F0',
                      color: isOfficial ? '#C2410C' : '#006B54',
                    }}
                  >
                    {isOfficial ? <Globe className="w-3.5 h-3.5" /> : <Cpu className="w-3.5 h-3.5" />}
                    {item.zoneLabel}
                  </span>

                  {item.step === 1 && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C]">
                      <Clock className="w-3.5 h-3.5" />
                      審核約 1～3 個工作天
                    </span>
                  )}
                  {item.step === 2 && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006B54]">
                      <Download className="w-3.5 h-3.5" />
                      含 .p12 憑證與模擬 IP 白名單
                    </span>
                  )}
                  {item.step === 3 && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006B54]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      模擬狀態逐一確認
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-[#22252A] m-0">{item.title}</h3>
                <p className="text-sm text-[#64748B] m-0">{item.summary}</p>

                <ul className="m-0 p-0 list-none space-y-2 pt-1">
                  {item.details.map((line) => (
                    <li key={line} className="flex items-start gap-2 text-sm text-[#22252A]">
                      <CheckCircle2 className="w-4 h-4 text-[#009E73] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.actionHref && item.actionLabel && (
                <div className="pt-2">
                  <a
                    href={item.actionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="esun-btn-cta inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold no-underline"
                  >
                    {item.actionLabel}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

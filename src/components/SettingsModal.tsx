import React from 'react';
import { Language } from '../types';
import { I18N_DATA } from '../data/i18n';
import { Settings, X, Globe, Type, Check } from 'lucide-react';

interface SettingsModalProps {
  lang: Language;
  fontScale: number;
  onClose: () => void;
  onLanguageChange: (lang: Language) => void;
  onFontScaleChange: (scale: number) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  lang,
  fontScale,
  onClose,
  onLanguageChange,
  onFontScaleChange,
}) => {
  const t = I18N_DATA[lang];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3.5 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-amber-100 p-5 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              ⚙️
            </div>
            <h3 className="font-extrabold text-base text-amber-950">
              {t.settingsModalTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Selection */}
        <div className="space-y-2">
          <label className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-amber-600" />
            <span>{t.langSettingTitle}</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { code: 'zh' as Language, label: '繁體中文' },
              { code: 'en' as Language, label: 'English' },
              { code: 'ja' as Language, label: '日本語' },
            ].map((item) => (
              <button
                key={item.code}
                onClick={() => onLanguageChange(item.code)}
                className={`py-2 px-1 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                  lang === item.code
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-stone-50 hover:bg-amber-50 text-stone-700 border border-stone-200'
                }`}
              >
                {lang === item.code && <Check className="w-3 h-3 stroke-[3]" />}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Font Scale Slider */}
        <div className="space-y-2 bg-stone-50 p-3.5 rounded-2xl border border-stone-200">
          <div className="flex items-center justify-between">
            <label className="text-xs font-extrabold text-stone-800 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-amber-600" />
              <span>{t.fontSizeTitle}</span>
            </label>
            <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
              {Math.round(fontScale * 100)}%
            </span>
          </div>

          <input
            type="range"
            min="0.85"
            max="1.35"
            step="0.05"
            value={fontScale}
            onChange={(e) => onFontScaleChange(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-2 bg-stone-200 rounded-lg"
          />

          <div className="flex justify-between text-[10px] text-stone-400 font-bold px-1">
            <span>縮小 (85%)</span>
            <span>標準 (100%)</span>
            <span>特大 (135%)</span>
          </div>
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-2.5 rounded-xl text-xs sm:text-sm shadow-md active:scale-98 transition-all"
        >
          儲存並關閉
        </button>
      </div>
    </div>
  );
};

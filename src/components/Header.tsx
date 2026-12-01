import React from 'react';
import { Users, Settings, Wifi, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { I18N_DATA } from '../data/i18n';

interface HeaderProps {
  lang: Language;
  onOpenSync: () => void;
  onOpenSettings: () => void;
  connectedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onOpenSync,
  onOpenSettings,
  connectedCount,
}) => {
  const t = I18N_DATA[lang];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-xs px-3.5 py-2.5 transition-all">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Left: App Logo & Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-sm text-white font-black text-xl shadow-amber-200">
            🧊
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-base sm:text-lg tracking-tight text-amber-950 leading-none">
                {t.appTitle}
              </h1>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                18格
              </span>
            </div>
            <p className="text-[11px] text-amber-700/80 font-medium leading-tight mt-0.5">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        {/* Right: Family Sync & Settings Buttons */}
        <div className="flex items-center gap-2">
          <button
            id="header-sync-btn"
            onClick={onOpenSync}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs shadow-xs transition-all active:scale-95 ${
              connectedCount > 0
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
                : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{t.navSync}</span>
            {connectedCount > 0 ? (
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            ) : (
              <span className="inline-flex rounded-full h-1.5 w-1.5 bg-amber-400"></span>
            )}
          </button>

          <button
            id="header-settings-btn"
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-stone-100 text-stone-700 hover:bg-stone-200 transition-all active:scale-95 shadow-xs"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import { LayoutGrid, UtensilsCrossed, BarChart3 } from 'lucide-react';
import { Language } from '../types';
import { I18N_DATA } from '../data/i18n';

export type MainTab = 'fridge' | 'recipes' | 'stats';

interface NavigationProps {
  activeTab: MainTab;
  onTabChange: (tab: MainTab) => void;
  lang: Language;
  expiringBadgeCount?: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  lang,
  expiringBadgeCount = 0,
}) => {
  const t = I18N_DATA[lang];

  return (
    <nav className="max-w-md mx-auto px-3.5 pt-2.5 pb-1">
      <div className="flex bg-amber-100/80 p-1 rounded-2xl border border-amber-200/90 shadow-inner">
        <button
          id="nav-tab-fridge"
          onClick={() => onTabChange('fridge')}
          className={`flex-1 py-2 px-1 text-center font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 active:scale-98 ${
            activeTab === 'fridge'
              ? 'bg-white shadow-xs text-amber-950 font-black'
              : 'text-stone-600 hover:text-stone-900 font-semibold'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5 text-amber-600" />
          <span>{t.tabFridge}</span>
        </button>

        <button
          id="nav-tab-recipes"
          onClick={() => onTabChange('recipes')}
          className={`flex-1 py-2 px-1 text-center font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 active:scale-98 ${
            activeTab === 'recipes'
              ? 'bg-white shadow-xs text-amber-950 font-black'
              : 'text-stone-600 hover:text-stone-900 font-semibold'
          }`}
        >
          <UtensilsCrossed className="w-3.5 h-3.5 text-amber-600" />
          <span>{t.tabRecipes}</span>
        </button>

        <button
          id="nav-tab-stats"
          onClick={() => onTabChange('stats')}
          className={`flex-1 py-2 px-1 text-center font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-1.5 relative active:scale-98 ${
            activeTab === 'stats'
              ? 'bg-white shadow-xs text-amber-950 font-black'
              : 'text-stone-600 hover:text-stone-900 font-semibold'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5 text-amber-600" />
          <span>{t.tabStats}</span>
          {expiringBadgeCount > 0 && (
            <span className="bg-rose-500 text-white font-black text-[9px] px-1.5 py-0.2 rounded-full shadow-xs">
              {expiringBadgeCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

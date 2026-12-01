import React, { useState, useMemo } from 'react';
import { FoodItem, Language } from '../types';
import { FRIDGE_ZONES } from '../data/zones';
import { I18N_DATA } from '../data/i18n';
import {
  Search,
  AlertCircle,
  Clock,
  TrendingDown,
  Sparkles,
  DollarSign,
  ChevronRight,
  ShieldAlert,
  Trash2,
  Filter,
} from 'lucide-react';

interface StatsViewProps {
  items: FoodItem[];
  lang: Language;
  onOpenSafetyModal: (foodName: string) => void;
  onDeleteItem: (id: string) => void;
  onSelectZone: (zoneId: number) => void;
  getDaysDiff: (dateStr: string) => number;
}

export const StatsView: React.FC<StatsViewProps> = ({
  items,
  lang,
  onOpenSafetyModal,
  onDeleteItem,
  onSelectZone,
  getDaysDiff,
}) => {
  const t = I18N_DATA[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLight, setFilterLight] = useState<'all' | 'red' | 'yellow' | 'blue'>('all');

  // Calculate Total Value and Expired Items Total Value
  const totalValue = useMemo(() => {
    return items.reduce((acc, item) => acc + (Number(item.price) || 0), 0);
  }, [items]);

  const expiredTotalValue = useMemo(() => {
    return items
      .filter((item) => getDaysDiff(item.expiry) < 0)
      .reduce((acc, item) => acc + (Number(item.price) || 0), 0);
  }, [items, getDaysDiff]);

  // Sort ALL items by remaining days ASCENDING (from least to most)
  const sortedAndFilteredItems = useMemo(() => {
    // 1. Sort by days diff ascending
    const sorted = [...items].sort((a, b) => {
      const diffA = getDaysDiff(a.expiry);
      const diffB = getDaysDiff(b.expiry);
      return diffA - diffB;
    });

    // 2. Filter by search query
    const q = searchQuery.trim().toLowerCase();
    return sorted.filter((item) => {
      const zone = FRIDGE_ZONES.find((z) => z.id === item.zone);
      const zoneName = zone ? zone.name[lang].toLowerCase() : '';
      const tagsMatch = item.tags?.some((tag) => tag.toLowerCase().includes(q)) ?? false;
      const nameMatch = item.name.toLowerCase().includes(q);

      const matchesSearch = !q || nameMatch || tagsMatch || zoneName.includes(q);

      if (!matchesSearch) return false;

      // Filter by light
      if (filterLight === 'all') return true;
      const days = getDaysDiff(item.expiry);
      if (filterLight === 'red') return days <= 7;
      if (filterLight === 'yellow') return days > 7 && days <= 15;
      if (filterLight === 'blue') return days > 15 && days <= 30;
      return true;
    });
  }, [items, searchQuery, filterLight, getDaysDiff, lang]);

  // Helper to determine LED Light color & badge
  const getLightStatus = (days: number) => {
    if (days <= 7) {
      return {
        type: 'red' as const,
        dotClass: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)] animate-pulse',
        badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
        text: days < 0 ? `已過期 ${Math.abs(days)} 天` : `剩 ${days} 天 (7日內紅燈)`,
        isExpired: days < 0,
      };
    } else if (days <= 15) {
      return {
        type: 'yellow' as const,
        dotClass: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
        badgeBg: 'bg-amber-50 text-amber-900 border-amber-200',
        text: `剩 ${days} 天 (15日內黃燈)`,
        isExpired: false,
      };
    } else if (days <= 30) {
      return {
        type: 'blue' as const,
        dotClass: 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]',
        badgeBg: 'bg-blue-50 text-blue-900 border-blue-200',
        text: `剩 ${days} 天 (30日內藍燈)`,
        isExpired: false,
      };
    } else {
      return {
        type: 'green' as const,
        dotClass: 'bg-emerald-500',
        badgeBg: 'bg-emerald-50 text-emerald-900 border-emerald-200',
        text: `剩 ${days} 天 (充裕)`,
        isExpired: false,
      };
    }
  };

  return (
    <div className="space-y-4 max-w-md mx-auto">
      {/* =========================================================================
          1. 頂部搜尋某種食材的搜尋欄 (Top Search Input Bar)
         ========================================================================= */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-amber-600">
          <Search className="w-4 h-4" />
        </div>
        <input
          id="stats-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full pl-10 pr-10 py-2.5 bg-white border-2 border-amber-300 rounded-2xl text-xs sm:text-sm font-semibold text-amber-950 focus:ring-2 focus:ring-amber-400 focus:border-amber-500 outline-none shadow-xs transition-all placeholder:text-stone-400"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-400 hover:text-stone-600 text-xs font-bold"
          >
            ✕
          </button>
        )}
      </div>

      {/* =========================================================================
          2. 兩大統計卡片：食材總金額 & 過期的總金額
         ========================================================================= */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* 冰箱食材總金額 */}
        <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-xs flex flex-col justify-between">
          <div className="text-[11px] text-stone-500 font-bold flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5 text-amber-600" />
            <span>{t.statCostTitle}</span>
          </div>
          <div className="text-xl sm:text-2xl font-black text-amber-600 mt-1 tracking-tight">
            ${totalValue.toLocaleString()}
          </div>
          <div className="text-[10px] text-stone-400 font-medium mt-0.5">
            共 {items.length} 項食材
          </div>
        </div>

        {/* 過期的總金額 (Modified per user requirement) */}
        <div className="bg-white p-3.5 rounded-2xl border border-rose-200 shadow-xs flex flex-col justify-between bg-gradient-to-br from-white to-rose-50/50">
          <div className="text-[11px] text-rose-800 font-bold flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5 text-rose-600" />
            <span>{t.statExpTitle}</span>
          </div>
          <div className="text-xl sm:text-2xl font-black text-rose-600 mt-1 tracking-tight">
            ${expiredTotalValue.toLocaleString()}
          </div>
          <div className="text-[10px] text-rose-700/80 font-medium mt-0.5">
            {items.filter((i) => getDaysDiff(i.expiry) < 0).length} 項已過期
          </div>
        </div>
      </div>

      {/* =========================================================================
          3. 燈號圖例與快捷過濾 (紅燈 ≤7天 / 黃燈 ≤15天 / 藍燈 ≤30天)
         ========================================================================= */}
      <div className="bg-amber-100/50 p-2.5 rounded-2xl border border-amber-200/80 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-amber-950 px-1">
          <span>效期燈號警示：</span>
          <span className="text-[10px] text-amber-700 font-medium">
            依剩餘天數由少至多排序
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5 text-[10px] font-bold">
          <button
            onClick={() => setFilterLight('all')}
            className={`py-1 px-1 rounded-xl text-center transition-all ${
              filterLight === 'all'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-white/80 text-stone-700 hover:bg-white'
            }`}
          >
            全部 ({items.length})
          </button>
          <button
            onClick={() => setFilterLight('red')}
            className={`py-1 px-1 rounded-xl text-center flex items-center justify-center gap-1 transition-all ${
              filterLight === 'red'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-white/80 text-rose-700 hover:bg-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-500 inline-block shadow-[0_0_5px_red]"></span>
            <span>≤7天 (紅)</span>
          </button>
          <button
            onClick={() => setFilterLight('yellow')}
            className={`py-1 px-1 rounded-xl text-center flex items-center justify-center gap-1 transition-all ${
              filterLight === 'yellow'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'bg-white/80 text-amber-800 hover:bg-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block shadow-[0_0_5px_gold]"></span>
            <span>≤15天 (黃)</span>
          </button>
          <button
            onClick={() => setFilterLight('blue')}
            className={`py-1 px-1 rounded-xl text-center flex items-center justify-center gap-1 transition-all ${
              filterLight === 'blue'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white/80 text-blue-800 hover:bg-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block shadow-[0_0_5px_blue]"></span>
            <span>≤30天 (藍)</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          4. 依剩餘天數多寡由少到多排序的食材列表
         ========================================================================= */}
      <div className="bg-white rounded-2xl border border-amber-200 p-3.5 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-xs sm:text-sm text-amber-950 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>{t.statListTitle}</span>
          </h3>
          <span className="text-[11px] text-stone-500 font-semibold">
            顯示 {sortedAndFilteredItems.length} 項
          </span>
        </div>

        {sortedAndFilteredItems.length === 0 ? (
          <div className="text-center py-8 text-stone-400 text-xs bg-stone-50 rounded-xl border border-dashed border-stone-200 space-y-1">
            <p>🔍 {t.searchEmpty}</p>
            <p className="text-[10px] text-stone-400">可嘗試更換搜尋關鍵字或切換燈號篩選</p>
          </div>
        ) : (
          <div className="space-y-2 divide-y divide-stone-100">
            {sortedAndFilteredItems.map((item) => {
              const days = getDaysDiff(item.expiry);
              const light = getLightStatus(days);
              const zone = FRIDGE_ZONES.find((z) => z.id === item.zone);

              return (
                <div
                  key={item.id}
                  className="pt-2.5 first:pt-0 flex items-center justify-between gap-2 group"
                >
                  {/* Left: Indicator Light + Image + Info */}
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    {/* LED Indicator Light */}
                    <div className="relative shrink-0 flex items-center justify-center pl-1">
                      <span className={`w-3 h-3 rounded-full ${light.dotClass}`} />
                    </div>

                    {/* Image / Icon */}
                    {item.images && item.images.length > 0 ? (
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-11 h-11 object-cover rounded-xl border border-amber-200 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 bg-amber-100/90 rounded-xl flex items-center justify-center text-lg shrink-0 border border-amber-200">
                        {zone?.icon || '🍲'}
                      </div>
                    )}

                    {/* Text Details */}
                    <div className="truncate">
                      <div className="font-extrabold text-stone-900 text-xs sm:text-sm flex items-center gap-1.5">
                        <span className="truncate">{item.name}</span>
                        <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded-md font-black shrink-0">
                          x{item.quantity || 1}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        {/* Zone tag */}
                        <button
                          onClick={() => onSelectZone(item.zone)}
                          className="text-[10px] font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 px-1.5 py-0.2 rounded border border-amber-200 flex items-center gap-0.5"
                        >
                          <span>{zone?.name[lang] || '冰箱分區'}</span>
                          <ChevronRight className="w-2.5 h-2.5" />
                        </button>

                        {/* Light status badge */}
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.2 rounded-md border ${light.badgeBg}`}
                        >
                          {light.text}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Price & Safety Guide / Delete */}
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <div className="font-black text-amber-700 text-xs sm:text-sm">
                      ${item.price || 0}
                    </div>

                    <div className="flex items-center gap-1">
                      {light.isExpired && (
                        <button
                          onClick={() => onOpenSafetyModal(item.name)}
                          className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-2 py-0.5 rounded-lg text-[10px] shadow-xs active:scale-95 transition-all flex items-center gap-0.5"
                        >
                          <ShieldAlert className="w-2.5 h-2.5" />
                          <span>鑑別</span>
                        </button>
                      )}

                      <button
                        onClick={() => onDeleteItem(item.id)}
                        className="p-1 text-stone-400 hover:text-rose-600 rounded-lg transition-colors"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

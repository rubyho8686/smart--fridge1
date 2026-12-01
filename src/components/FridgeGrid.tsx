import React from 'react';
import { FoodItem, Language } from '../types';
import { FRIDGE_ZONES } from '../data/zones';
import { I18N_DATA, FOOD_RULES } from '../data/i18n';
import { AlertTriangle } from 'lucide-react';
import { ClayAnimalIllustration } from './ClayAnimalIllustration';

interface FridgeGridProps {
  items: FoodItem[];
  lang: Language;
  onSelectZone: (zoneId: number) => void;
  getDaysDiff: (dateStr: string) => number;
}

export const FridgeGrid: React.FC<FridgeGridProps> = ({
  items,
  lang,
  onSelectZone,
  getDaysDiff,
}) => {
  const t = I18N_DATA[lang];

  // Check food conflicts
  const currentNames = items.map((i) => i.name);
  const conflictWarnings: string[] = [];
  FOOD_RULES.forEach((rule) => {
    const isMatched = rule.trigger.every((keyword) =>
      currentNames.some((name) => name.includes(keyword))
    );
    if (isMatched) {
      conflictWarnings.push(rule.msg);
    }
  });

  return (
    <div className="space-y-4 max-w-md mx-auto">
      {/* 3 * 6 = 18 Clay Animal Buttons Grid (Only showing count badge) */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {FRIDGE_ZONES.map((zone) => {
          const zoneItems = items.filter((item) => item.zone === zone.id);
          const totalCount = zoneItems.reduce(
            (sum, item) => sum + (item.quantity > 0 ? item.quantity : 1),
            0
          );
          const hasExpired = zoneItems.some((i) => getDaysDiff(i.expiry) < 0);
          const hasExpiringSoon = zoneItems.some(
            (i) => getDaysDiff(i.expiry) >= 0 && getDaysDiff(i.expiry) <= 3
          );

          return (
            <button
              key={zone.id}
              id={`fridge-zone-btn-${zone.id}`}
              onClick={() => onSelectZone(zone.id)}
              className={`group relative aspect-square w-full rounded-2xl overflow-hidden border-2 transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md focus:outline-none ${
                hasExpired
                  ? 'border-rose-400 ring-2 ring-rose-400/50 shadow-rose-100'
                  : hasExpiringSoon
                  ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-amber-100'
                  : 'border-amber-200/90 hover:border-amber-400 bg-white shadow-amber-900/5'
              }`}
            >
              {/* Japanese Warm Clay 3D Pet Animal Background */}
              <div className="absolute inset-0 z-0 transition-transform duration-300 group-hover:scale-105">
                <ClayAnimalIllustration id={zone.id} className="w-full h-full object-cover" />
              </div>

              {/* ONLY Count Badge (No other icons or texts) */}
              <div className="absolute top-2 right-2 z-10">
                <span
                  className={`inline-flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-full font-black text-xs shadow-md border backdrop-blur-xs transition-transform group-hover:scale-110 ${
                    hasExpired
                      ? 'bg-rose-600 text-white border-white/80 ring-1 ring-rose-300'
                      : hasExpiringSoon
                      ? 'bg-amber-500 text-white border-white/80 ring-1 ring-amber-300'
                      : totalCount > 0
                      ? 'bg-amber-900/85 text-white border-white/70 shadow-amber-950/20'
                      : 'bg-white/85 text-stone-600 border-stone-200/80 shadow-stone-900/10'
                  }`}
                >
                  {totalCount}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Dietary Conflict & Food Pairing Alert Banner */}
      {conflictWarnings.length > 0 && (
        <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-3 text-rose-900 shadow-xs">
          <div className="font-black flex items-center gap-1.5 text-xs sm:text-sm text-rose-800 mb-1.5">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{t.conflictTitle}</span>
          </div>
          <ul className="text-xs list-disc list-inside space-y-1 text-rose-700 leading-relaxed">
            {conflictWarnings.map((msg, idx) => (
              <li key={idx}>{msg}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

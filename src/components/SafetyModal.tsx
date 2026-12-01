import React from 'react';
import { Language } from '../types';
import { I18N_DATA } from '../data/i18n';
import { ShieldAlert, X, Eye, Hand, Sparkles } from 'lucide-react';

interface SafetyModalProps {
  foodName: string | null;
  lang: Language;
  onClose: () => void;
}

export const SafetyModal: React.FC<SafetyModalProps> = ({
  foodName,
  lang,
  onClose,
}) => {
  const t = I18N_DATA[lang];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3.5 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-rose-100 p-5 space-y-4">
        {/* Header */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto text-2xl shadow-xs">
            🔍
          </div>
          <h3 className="font-extrabold text-base sm:text-lg text-amber-950">
            {t.safetyGuideTitle}
          </h3>
          {foodName && (
            <div className="inline-block bg-rose-50 text-rose-800 text-xs font-extrabold px-3 py-1 rounded-full border border-rose-200">
              針對食材品項：{foodName}
            </div>
          )}
        </div>

        {/* 3 Steps: Smell, Touch, Appearance */}
        <div className="space-y-2.5 bg-amber-50/60 p-4 rounded-2xl border border-amber-200/90 text-xs">
          <div className="flex items-start gap-2.5">
            <span className="text-2xl">👃</span>
            <div>
              <span className="font-extrabold text-stone-900 block text-xs sm:text-sm">
                1. 氣味辨別 (Smell)
              </span>
              <p className="text-stone-600 mt-0.5 leading-relaxed">
                若有酸腐味、刺鼻氨味、油耗味或非食材原有的腐臭味，代表微生物已大量繁殖，請立即丟棄切勿食用。
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-2 border-t border-amber-200/60">
            <span className="text-2xl">✋</span>
            <div>
              <span className="font-extrabold text-stone-900 block text-xs sm:text-sm">
                2. 觸感辨別 (Touch)
              </span>
              <p className="text-stone-600 mt-0.5 leading-relaxed">
                表面若有滑膩感、發黏拉絲、軟爛失去彈性、或產生異常粘稠液體，表示細菌菌落已分解蛋白質結構。
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-2 border-t border-amber-200/60">
            <span className="text-2xl">👀</span>
            <div>
              <span className="font-extrabold text-stone-900 block text-xs sm:text-sm">
                3. 外觀色澤 (Appearance)
              </span>
              <p className="text-stone-600 mt-0.5 leading-relaxed">
                肉品發灰發綠、蔬果出現黑斑滲水、發霉（即使只有一小角菌絲亦已深入內部），請整份丟棄切勿只切除表面。
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-2.5 rounded-xl text-xs sm:text-sm shadow-md active:scale-98 transition-all"
        >
          我已了解安全辨識準則
        </button>
      </div>
    </div>
  );
};

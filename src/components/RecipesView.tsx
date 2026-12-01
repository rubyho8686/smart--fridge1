import React from 'react';
import { FoodItem, Language } from '../types';
import { I18N_DATA } from '../data/i18n';
import { ChefHat, Flame, Clock, Sparkles, AlertCircle } from 'lucide-react';

interface RecipesViewProps {
  items: FoodItem[];
  lang: Language;
  getDaysDiff: (dateStr: string) => number;
  onOpenSafetyModal: (foodName: string) => void;
}

export const RecipesView: React.FC<RecipesViewProps> = ({
  items,
  lang,
  getDaysDiff,
}) => {
  const t = I18N_DATA[lang];

  // Sort items by urgency (fewest days left first)
  const sortedItems = [...items].sort(
    (a, b) => getDaysDiff(a.expiry) - getDaysDiff(b.expiry)
  );

  const nearExpiringItems = sortedItems.filter((i) => getDaysDiff(i.expiry) <= 5);
  const urgentNames = (nearExpiringItems.length > 0 ? nearExpiringItems : sortedItems)
    .slice(0, 4)
    .map((i) => i.name);

  // Dynamic recipe templates
  const recipes = [
    {
      id: 'r1',
      title:
        urgentNames.length > 0
          ? `黃金即期消滅快炒：${urgentNames.slice(0, 2).join(' 炒 ')}`
          : '主廚清冰箱時蔬快炒',
      priority: nearExpiringItems.length > 0 ? '即期優先消耗' : '家常快手',
      priorityColor: 'bg-rose-100 text-rose-800 border-rose-200',
      time: '12 分鐘',
      calories: '320 kcal',
      ingredients: urgentNames.length > 0 ? urgentNames : ['綜合時蔬', '蛋', '蒜頭'],
      steps:
        '熱鍋下少許橄欖油爆香蒜末，將耐炒與即期食材依序下鍋大火快炒2分鐘，加入少許米酒、黑胡椒及醬油提味，起鍋前撒上蔥花即可。',
    },
    {
      id: 'r2',
      title: '暖心元氣濃醇煲湯',
      priority: '溫潤暖胃',
      priorityColor: 'bg-amber-100 text-amber-900 border-amber-200',
      time: '20 分鐘',
      calories: '240 kcal',
      ingredients:
        sortedItems.slice(0, 3).map((i) => i.name).length > 0
          ? sortedItems.slice(0, 3).map((i) => i.name)
          : ['豆腐', '時蔬', '高湯'],
      steps:
        '將食材切塊備用。湯鍋中加入800ml清水與昆布柴魚高湯包煮沸，投入食材轉小火慢燉15分鐘，起鍋前加入少許海鹽與香油調味。',
    },
    {
      id: 'r3',
      title: '日式和風七彩烘蛋',
      priority: '高蛋白質',
      priorityColor: 'bg-emerald-100 text-emerald-900 border-emerald-200',
      time: '10 分鐘',
      calories: '280 kcal',
      ingredients: [
        ...(sortedItems.slice(0, 2).map((i) => i.name)),
        '雞蛋 2 顆',
      ],
      steps:
        '打散雞蛋加入少許鮮奶與淡醬油。平底鍋抹油微熱，將切碎的冰箱食材炒至軟化，倒入蛋液後蓋上鍋蓋微火烘烤4分鐘至兩面金黃。',
    },
  ];

  return (
    <div className="space-y-3.5 max-w-md mx-auto">
      {/* Banner */}
      <div className="bg-amber-100/70 p-3 rounded-2xl border border-amber-200 text-xs text-amber-950 flex items-start gap-2 shadow-2xs">
        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-extrabold">智慧食材搭配：</span>
          <p className="text-stone-600 mt-0.5">
            系統已自動比對冰箱庫存，優先推薦能快速消耗即期食材的美味料理！
          </p>
        </div>
      </div>

      {/* Recipe Cards */}
      <div className="space-y-3">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-2xl border border-amber-200 p-4 shadow-xs space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-extrabold text-sm sm:text-base text-amber-950 leading-snug">
                  {recipe.title}
                </h4>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-stone-500 font-semibold">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-600" />
                    {recipe.time}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Flame className="w-3 h-3 text-amber-600" />
                    {recipe.calories}
                  </span>
                </div>
              </div>
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 ${recipe.priorityColor}`}
              >
                {recipe.priority}
              </span>
            </div>

            {/* Ingredients */}
            <div className="text-xs text-amber-900 bg-amber-50/60 p-2 rounded-xl border border-amber-100/80">
              <span className="font-bold text-amber-950">使用庫存食材：</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {recipe.ingredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="bg-white text-stone-800 px-2 py-0.5 rounded-lg text-[11px] font-semibold border border-amber-200 shadow-2xs"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Steps */}
            <div>
              <span className="text-[11px] font-bold text-stone-600 block mb-0.5">
                料理步驟：
              </span>
              <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                {recipe.steps}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

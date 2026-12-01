import { ZoneConfig } from '../types';

export const FRIDGE_ZONES: ZoneConfig[] = [
  // 1. 冷凍上段 1
  {
    id: 0,
    name: { zh: '急速冷凍區', en: 'Fast Freeze', ja: '急速冷凍室' },
    desc: { zh: '深冷保鮮 • 冰晶微凍', en: 'Deep Chill Preservation', ja: '急速微凍保存' },
    icon: '❄️',
    imageUrl: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=600&q=80', // Frosted ice crystal texture
    temp: '-24°C',
  },
  // 2. 冷凍上段 2
  {
    id: 1,
    name: { zh: '冷凍備料室', en: 'Meal Prep Freezer', ja: '冷凍作り置き室' },
    desc: { zh: '分裝調理 • 保鮮密封', en: 'Airtight Portioning', ja: '小分け保存' },
    icon: '🧊',
    imageUrl: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80', // Sleek kitchen glass jars and containers
    temp: '-18°C',
  },
  // 3. 冷凍上段 3
  {
    id: 2,
    name: { zh: '冰塊冰品盒', en: 'Ice & Dessert', ja: '製氷・アイス室' },
    desc: { zh: '晶瑩純淨 • 甜點冰磚', en: 'Crystal Clear Ice Box', ja: '透明氷・スイーツ' },
    icon: '🍦',
    imageUrl: 'https://images.unsplash.com/photo-1491555103944-7c647fd857e6?auto=format&fit=crop&w=600&q=80', // Minimalist clear ice/crystal aesthetics
    temp: '-20°C',
  },
  // 4. 冷凍中段 1
  {
    id: 3,
    name: { zh: '肉品低溫室', en: 'Meat Deep Freeze', ja: '肉類冷凍室' },
    desc: { zh: '嚴選肉品 • 鎖水保鮮', en: 'Frozen Steaks & Cuts', ja: '精肉冷凍保存' },
    icon: '🥩',
    imageUrl: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80', // Cool minimalist marble/slate texture
    temp: '-18°C',
  },
  // 5. 冷凍中段 2
  {
    id: 4,
    name: { zh: '海鮮特凍層', en: 'Seafood Freezer', ja: '魚介冷凍室' },
    desc: { zh: '鮮美海味 • 低溫凝鮮', en: 'Ocean Fresh Cold Store', ja: '海鮮専用保管' },
    icon: '🦐',
    imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80', // Deep azure blue water texture
    temp: '-20°C',
  },
  // 6. 冷凍下段
  {
    id: 5,
    name: { zh: '深層冷凍庫', en: 'Deep Stock Freezer', ja: '大型冷凍ストック' },
    desc: { zh: '大容量常備 • 長期保鮮', en: 'Bulk Cold Storage', ja: 'まとめ買い冷凍' },
    icon: '📦',
    imageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80', // Organized wooden / steel pantry storage
    temp: '-18°C',
  },
  // 7. 冷藏上段 1
  {
    id: 6,
    name: { zh: '冷藏頂層架', en: 'Top Chill Rack', ja: '冷蔵最上段' },
    desc: { zh: '優雅收納 • 密封保鮮盒', en: 'Glass Containers Shelf', ja: '密閉ガラス容器' },
    icon: '🥛',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80', // Scandinavian kitchen shelf with ceramic & glass
    temp: '4°C',
  },
  // 8. 冷藏上段 2
  {
    id: 7,
    name: { zh: '熟食常備層', en: 'Prepared Dishes', ja: '常備菜・惣菜段' },
    desc: { zh: '當日料理 • 隨時加熱', en: 'Ready to Reheat', ja: '作り置き惣菜' },
    icon: '🍲',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80', // Clean ceramic dishes on wood table
    temp: '3°C',
  },
  // 9. 冷藏上段 3
  {
    id: 8,
    name: { zh: '特選低溫蛋乳', en: 'Dairy & Eggs Zone', ja: '卵・乳製品チルド' },
    desc: { zh: '恆溫冷藏 • 乳酪鮮蛋', en: 'Egg Caddy & Fresh Dairy', ja: '新鮮たまご・乳製品' },
    icon: '🥚',
    imageUrl: 'https://images.unsplash.com/photo-1516542076529-1ea3854896f2?auto=format&fit=crop&w=600&q=80', // Minimalist clean ceramic & wood table
    temp: '2°C',
  },
  // 10. 冷藏中段 1
  {
    id: 9,
    name: { zh: '即食小菜層', en: 'Deli & Sides', ja: 'おつまみ・小鉢段' },
    desc: { zh: '佐餐小食 • 輕巧取用', en: 'Quick Snack Containers', ja: '小鉢・ピクルス' },
    icon: '🍱',
    imageUrl: 'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=600&q=80', // Minimalist porcelain boxes
    temp: '4°C',
  },
  // 11. 冷藏中段 2
  {
    id: 10,
    name: { zh: '微凍解凍室', en: 'Gentle Thaw Drawer', ja: '微凍結・解凍室' },
    desc: { zh: '低溫慢解 • 鎖住原汁', en: 'Soft Thaw Plate', ja: '肉魚ソフト解凍' },
    icon: '✨',
    imageUrl: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80', // Brushed stainless steel texture
    temp: '-1°C',
  },
  // 12. 冷藏中段 3
  {
    id: 11,
    name: { zh: '舒活保鮮抽屜', en: 'Crisper Drawer A', ja: 'うるおいチルド室' },
    desc: { zh: '高濕度保鮮 • 鎖住脆甜', en: 'Moisture Control Box', ja: '高湿度チルド' },
    icon: '💧',
    imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80', // Fresh water drops on clean glass
    temp: '2°C',
  },
  // 13. 蔬果室 1
  {
    id: 12,
    name: { zh: '鮮摘綠葉室', en: 'Green Veggie Zone', ja: '葉物野菜室' },
    desc: { zh: '綠葉蔬菜 • 露水保濕', en: 'Leafy Greens Chamber', ja: '新鮮葉物野菜' },
    icon: '🥬',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80', // Botanic greenery aesthetic
    temp: '5°C',
  },
  // 14. 蔬果室 2
  {
    id: 13,
    name: { zh: '鮮甜根莖果室', en: 'Roots & Fruits', ja: '根菜・果物室' },
    desc: { zh: '多汁水果 • 根莖甘甜', en: 'Orchard Fresh Fruits', ja: '果物・根菜専用' },
    icon: '🍎',
    imageUrl: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=600&q=80', // Linen basket & natural earthy tones
    temp: '6°C',
  },
  // 15. 門側上層
  {
    id: 14,
    name: { zh: '側門調味料區', en: 'Door Sauce Caddy', ja: 'ドア調味料棚' },
    desc: { zh: '瓶罐調味 • 井然有序', en: 'Condiments & Jars', ja: '調味料ボトル' },
    icon: '🥫',
    imageUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80', // Amber bottles & modern apothecary spice jars
    temp: '6°C',
  },
  // 16. 門側中層
  {
    id: 15,
    name: { zh: '側門乳品飲料', en: 'Door Dairy Rack', ja: 'ドア飲料ラック' },
    desc: { zh: '鮮奶優酪 • 易取空間', en: 'Milk & Fresh Juice', ja: '牛乳・ジュース' },
    icon: '🧃',
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80', // Clean crystal glassware dispenser
    temp: '5°C',
  },
  // 17. 門側下層
  {
    id: 16,
    name: { zh: '側門大瓶架', en: 'Tall Bottles Door', ja: 'ドア大型ボトル' },
    desc: { zh: '高瓶冷飲 • 穩固放置', en: 'Large Jugs & CarStream', ja: '大容量ボトル' },
    icon: '🍾',
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80', // Scandinavian modern metal bottle rack
    temp: '6°C',
  },
  // 18. 門側專用盒
  {
    id: 17,
    name: { zh: '側門封口袋層', en: 'Door Pouch Caddy', ja: 'ドア小袋ポケット' },
    desc: { zh: '醬包點心 • 零散分類', en: 'Small Pouches & Snacks', ja: '小袋・チューブ' },
    icon: '🏷️',
    imageUrl: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=600&q=80', // Minimalist bamboo desktop organizer
    temp: '6°C',
  },
];

export const QUICK_TAGS = [
  '牛肉',
  '豬肉',
  '雞肉',
  '蝦子',
  '海鮮',
  '加熱',
  '早餐',
  '湯料',
  '小菜',
  '素食',
  '即食',
];

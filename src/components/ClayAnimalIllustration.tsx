import React from 'react';

interface ClayAnimalProps {
  id: number;
  className?: string;
}

export const CLAY_ANIMALS = [
  { id: 0, name: '柴犬', en: 'Shiba Inu', bgGradient: 'from-amber-100 via-orange-50 to-amber-100' },
  { id: 1, name: '三花貓', en: 'Calico Cat', bgGradient: 'from-rose-100 via-amber-50 to-orange-100' },
  { id: 2, name: '垂耳兔', en: 'Fluffy Bunny', bgGradient: 'from-pink-100 via-rose-50 to-pink-100' },
  { id: 3, name: '金黃倉鼠', en: 'Hamster', bgGradient: 'from-yellow-100 via-amber-50 to-orange-100' },
  { id: 4, name: '大熊貓', en: 'Giant Panda', bgGradient: 'from-emerald-100 via-stone-50 to-teal-100' },
  { id: 5, name: '無尾熊', en: 'Koala', bgGradient: 'from-sky-100 via-slate-50 to-blue-100' },
  { id: 6, name: '小熊貓', en: 'Red Panda', bgGradient: 'from-orange-100 via-amber-50 to-rose-100' },
  { id: 7, name: '水獺', en: 'Sea Otter', bgGradient: 'from-cyan-100 via-blue-50 to-sky-100' },
  { id: 8, name: '小企鵝', en: 'Baby Penguin', bgGradient: 'from-indigo-100 via-sky-50 to-blue-100' },
  { id: 9, name: '北極熊', en: 'Polar Bear', bgGradient: 'from-cyan-50 via-teal-50 to-sky-100' },
  { id: 10, name: '小刺蝟', en: 'Hedgehog', bgGradient: 'from-stone-100 via-amber-50 to-yellow-100' },
  { id: 11, name: '小黃鴨', en: 'Yellow Duckling', bgGradient: 'from-yellow-100 via-amber-50 to-lime-100' },
  { id: 12, name: '羊駝', en: 'Fluffy Alpaca', bgGradient: 'from-purple-100 via-pink-50 to-amber-100' },
  { id: 13, name: '柯基犬', en: 'Corgi', bgGradient: 'from-amber-100 via-yellow-50 to-orange-100' },
  { id: 14, name: '小鹿', en: 'Spotted Fawn', bgGradient: 'from-orange-100 via-amber-50 to-emerald-100' },
  { id: 15, name: '小白海豹', en: 'Baby Seal', bgGradient: 'from-blue-100 via-sky-50 to-cyan-100' },
  { id: 16, name: '赤狐', en: 'Cute Fox', bgGradient: 'from-rose-100 via-orange-50 to-amber-100' },
  { id: 17, name: '柚子水豚', en: 'Capybara', bgGradient: 'from-lime-100 via-yellow-50 to-amber-100' },
];

export const ClayAnimalIllustration: React.FC<ClayAnimalProps> = ({ id, className = 'w-full h-full' }) => {
  switch (id % 18) {
    case 0:
      // 1. Shiba Inu 柴犬
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="shiba-bg-0" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFF7ED" />
              <stop offset="100%" stopColor="#FED7AA" />
            </radialGradient>
            <radialGradient id="shiba-body-0" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="65%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </radialGradient>
            <radialGradient id="shiba-snout-0" cx="45%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#FFEDD5" />
              <stop offset="100%" stopColor="#FDBA74" />
            </radialGradient>
            <filter id="clay-shadow-0" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#7C2D12" floodOpacity="0.22" />
            </filter>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#shiba-bg-0)" />
          {/* Subtle clay background dots */}
          <circle cx="30" cy="35" r="5" fill="#FDBA74" opacity="0.3" />
          <circle cx="170" cy="40" r="7" fill="#FDBA74" opacity="0.3" />
          <circle cx="160" cy="165" r="4" fill="#FDBA74" opacity="0.3" />
          {/* Ears */}
          <g filter="url(#clay-shadow-0)">
            <path d="M55 75 L38 32 C36 28 41 24 45 26 L80 50 Z" fill="#EA580C" />
            <path d="M56 70 L44 36 C43 34 46 32 48 33 L75 52 Z" fill="#FED7AA" />
            <path d="M145 75 L162 32 C164 28 159 24 155 26 L120 50 Z" fill="#EA580C" />
            <path d="M144 70 L156 36 C157 34 154 32 152 33 L125 52 Z" fill="#FED7AA" />
            {/* Head */}
            <circle cx="100" cy="100" r="58" fill="url(#shiba-body-0)" />
            {/* White cheeks */}
            <ellipse cx="68" cy="115" rx="26" ry="22" fill="url(#shiba-snout-0)" />
            <ellipse cx="132" cy="115" rx="26" ry="22" fill="url(#shiba-snout-0)" />
            <ellipse cx="100" cy="120" rx="22" ry="18" fill="url(#shiba-snout-0)" />
            {/* Eyes */}
            <ellipse cx="74" cy="94" rx="6.5" ry="8" fill="#1C1917" />
            <circle cx="72" cy="91" r="2.5" fill="#FFFFFF" />
            <ellipse cx="126" cy="94" rx="6.5" ry="8" fill="#1C1917" />
            <circle cx="124" cy="91" r="2.5" fill="#FFFFFF" />
            {/* Eyebrows */}
            <ellipse cx="72" cy="80" rx="6" ry="4" fill="#FFF7ED" opacity="0.9" />
            <ellipse cx="128" cy="80" rx="6" ry="4" fill="#FFF7ED" opacity="0.9" />
            {/* Nose & Mouth */}
            <ellipse cx="100" cy="112" rx="7" ry="5.5" fill="#1C1917" />
            <ellipse cx="98.5" cy="110.5" rx="2" ry="1.2" fill="#78716C" />
            <path d="M100 117.5 Q95 125 90 123 M100 117.5 Q105 125 110 123" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />
            {/* Rosy blush */}
            <circle cx="56" cy="110" r="9" fill="#FB7185" opacity="0.45" />
            <circle cx="144" cy="110" r="9" fill="#FB7185" opacity="0.45" />
            {/* Clay gloss shine */}
            <ellipse cx="78" cy="65" rx="14" ry="7" transform="rotate(-20 78 65)" fill="#FFFFFF" opacity="0.35" />
          </g>
          {/* Paws */}
          <ellipse cx="75" cy="165" rx="18" ry="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" filter="url(#clay-shadow-0)" />
          <ellipse cx="125" cy="165" rx="18" ry="14" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" filter="url(#clay-shadow-0)" />
        </svg>
      );

    case 1:
      // 2. Calico Cat 三花貓
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="cat-bg-1" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFF1F2" />
              <stop offset="100%" stopColor="#FECDD3" />
            </radialGradient>
            <radialGradient id="cat-body-1" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#F5F5F4" />
              <stop offset="100%" stopColor="#E7E5E4" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#cat-bg-1)" />
          {/* Ears */}
          <path d="M52 75 L38 34 C36 29 42 26 46 29 L78 52 Z" fill="#F97316" />
          <path d="M53 70 L44 38 C43 36 46 34 48 36 L72 52 Z" fill="#FECDD3" />
          <path d="M148 75 L162 34 C164 29 158 26 154 29 L122 52 Z" fill="#44403C" />
          <path d="M147 70 L156 38 C157 36 154 34 152 36 L128 52 Z" fill="#FECDD3" />
          {/* Head */}
          <circle cx="100" cy="100" r="56" fill="url(#cat-body-1)" filter="drop-shadow(0 6px 8px rgba(0,0,0,0.12))" />
          {/* Calico patches on head */}
          <path d="M60 56 Q80 50 85 70 Q70 90 52 80 Z" fill="#F97316" opacity="0.9" />
          <path d="M140 56 Q120 50 115 70 Q130 90 148 80 Z" fill="#44403C" opacity="0.9" />
          {/* Sleeping happy eyes */}
          <path d="M68 96 Q76 104 84 96" stroke="#292524" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M116 96 Q124 104 132 96" stroke="#292524" strokeWidth="3.2" strokeLinecap="round" />
          {/* Nose & Mouth */}
          <polygon points="100,107 95,102 105,102" fill="#FB7185" />
          <path d="M100 107 Q94 115 88 112 M100 107 Q106 115 112 112" stroke="#292524" strokeWidth="2.5" strokeLinecap="round" />
          {/* Whiskers */}
          <line x1="42" y1="102" x2="62" y2="105" stroke="#78716C" strokeWidth="2" strokeLinecap="round" />
          <line x1="42" y1="112" x2="62" y2="112" stroke="#78716C" strokeWidth="2" strokeLinecap="round" />
          <line x1="158" y1="102" x2="138" y2="105" stroke="#78716C" strokeWidth="2" strokeLinecap="round" />
          <line x1="158" y1="112" x2="138" y2="112" stroke="#78716C" strokeWidth="2" strokeLinecap="round" />
          {/* Blush */}
          <circle cx="65" cy="112" r="9" fill="#FB7185" opacity="0.45" />
          <circle cx="135" cy="112" r="9" fill="#FB7185" opacity="0.45" />
          {/* Gloss */}
          <ellipse cx="98" cy="62" rx="16" ry="6" fill="#FFFFFF" opacity="0.5" />
        </svg>
      );

    case 2:
      // 3. Fluffy Bunny 垂耳兔
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="bunny-bg-2" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FDF2F8" />
              <stop offset="100%" stopColor="#FCE7F3" />
            </radialGradient>
            <radialGradient id="bunny-body-2" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="80%" stopColor="#FDF4FF" />
              <stop offset="100%" stopColor="#F5D0FE" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#bunny-bg-2)" />
          {/* Floppy Ears hanging down */}
          <g filter="drop-shadow(0 6px 8px rgba(244,114,182,0.25))">
            <path d="M58 80 C40 90 28 130 40 155 C48 170 65 155 64 125 Z" fill="#FFFFFF" />
            <path d="M56 95 C45 105 38 132 44 148 C48 156 58 145 58 125 Z" fill="#FCE7F3" />
            <path d="M142 80 C160 90 172 130 160 155 C152 170 135 155 136 125 Z" fill="#FFFFFF" />
            <path d="M144 95 C155 105 162 132 156 148 C152 156 142 145 142 125 Z" fill="#FCE7F3" />
            {/* Head */}
            <circle cx="100" cy="100" r="54" fill="url(#bunny-body-2)" />
            {/* Eyes */}
            <ellipse cx="76" cy="96" rx="6" ry="7.5" fill="#3B0764" />
            <circle cx="74" cy="93" r="2.2" fill="#FFFFFF" />
            <ellipse cx="124" cy="96" rx="6" ry="7.5" fill="#3B0764" />
            <circle cx="122" cy="93" r="2.2" fill="#FFFFFF" />
            {/* Nose & Mouth */}
            <ellipse cx="100" cy="106" rx="5" ry="4" fill="#F472B6" />
            <path d="M100 110 Q95 117 90 115 M100 110 Q105 117 110 115" stroke="#3B0764" strokeWidth="2.2" strokeLinecap="round" />
            {/* Rosy Blush */}
            <circle cx="64" cy="110" r="9" fill="#F43F5E" opacity="0.38" />
            <circle cx="136" cy="110" r="9" fill="#F43F5E" opacity="0.38" />
            {/* Cute Strawberry/Flower Pin */}
            <circle cx="135" cy="62" r="10" fill="#FB7185" />
            <circle cx="135" cy="62" r="4" fill="#FEF08A" />
            {/* Gloss */}
            <ellipse cx="80" cy="68" rx="14" ry="6" transform="rotate(-15 80 68)" fill="#FFFFFF" opacity="0.6" />
          </g>
        </svg>
      );

    case 3:
      // 4. Chubby Hamster 倉鼠
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="ham-bg-3" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FEFCE8" />
              <stop offset="100%" stopColor="#FEF08A" />
            </radialGradient>
            <radialGradient id="ham-body-3" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="70%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#CA8A04" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#ham-bg-3)" />
          {/* Round Ears */}
          <circle cx="56" cy="55" r="18" fill="#EAB308" />
          <circle cx="56" cy="55" r="10" fill="#FDA4AF" />
          <circle cx="144" cy="55" r="18" fill="#EAB308" />
          <circle cx="144" cy="55" r="10" fill="#FDA4AF" />
          {/* Chubby Head/Body */}
          <g filter="drop-shadow(0 6px 8px rgba(161,98,7,0.25))">
            <ellipse cx="100" cy="105" rx="60" ry="54" fill="url(#ham-body-3)" />
            {/* White belly & cheeks */}
            <ellipse cx="100" cy="120" rx="42" ry="34" fill="#FFFBEB" />
            {/* Big puffy cheeks */}
            <circle cx="58" cy="116" r="18" fill="#FFFBEB" />
            <circle cx="142" cy="116" r="18" fill="#FFFBEB" />
            {/* Eyes */}
            <circle cx="72" cy="94" r="6.5" fill="#1C1917" />
            <circle cx="70" cy="91" r="2.2" fill="#FFFFFF" />
            <circle cx="128" cy="94" r="6.5" fill="#1C1917" />
            <circle cx="126" cy="91" r="2.2" fill="#FFFFFF" />
            {/* Nose & Mouth */}
            <ellipse cx="100" cy="102" rx="4.5" ry="3.5" fill="#FB7185" />
            <path d="M100 106 Q95 113 90 110 M100 106 Q105 113 110 110" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
            {/* Big pink cheeks blush */}
            <circle cx="54" cy="116" r="9" fill="#F43F5E" opacity="0.4" />
            <circle cx="146" cy="116" r="9" fill="#F43F5E" opacity="0.4" />
            {/* Tiny Sunflower seed in paws */}
            <path d="M100 135 C92 145 94 158 100 162 C106 158 108 145 100 135 Z" fill="#78350F" stroke="#FDE047" strokeWidth="1.5" />
            <circle cx="86" cy="142" r="8" fill="#FEF08A" />
            <circle cx="114" cy="142" r="8" fill="#FEF08A" />
            {/* Gloss */}
            <ellipse cx="85" cy="72" rx="14" ry="6" fill="#FFFFFF" opacity="0.45" />
          </g>
        </svg>
      );

    case 4:
      // 5. Giant Panda 大熊貓
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="panda-bg-4" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#ECFDF5" />
              <stop offset="100%" stopColor="#A7F3D0" />
            </radialGradient>
            <radialGradient id="panda-body-4" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#F5F5F4" />
              <stop offset="100%" stopColor="#D6D3D1" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#panda-bg-4)" />
          {/* Black Ears */}
          <circle cx="50" cy="55" r="20" fill="#1C1917" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.2))" />
          <circle cx="150" cy="55" r="20" fill="#1C1917" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.2))" />
          {/* Head */}
          <g filter="drop-shadow(0 6px 8px rgba(0,0,0,0.15))">
            <circle cx="100" cy="104" r="56" fill="url(#panda-body-4)" />
            {/* Panda Black Eye Patches */}
            <ellipse cx="72" cy="96" rx="14" ry="18" transform="rotate(-15 72 96)" fill="#1C1917" />
            <circle cx="73" cy="94" r="5" fill="#FFFFFF" />
            <circle cx="74" cy="93" r="2.5" fill="#1C1917" />
            <circle cx="75" cy="92" r="1" fill="#FFFFFF" />
            <ellipse cx="128" cy="96" rx="14" ry="18" transform="rotate(15 128 96)" fill="#1C1917" />
            <circle cx="127" cy="94" r="5" fill="#FFFFFF" />
            <circle cx="126" cy="93" r="2.5" fill="#1C1917" />
            <circle cx="125" cy="92" r="1" fill="#FFFFFF" />
            {/* Nose & Smile */}
            <ellipse cx="100" cy="114" rx="8" ry="6" fill="#1C1917" />
            <path d="M100 120 Q93 128 86 124 M100 120 Q107 128 114 124" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="52" cy="116" r="9" fill="#FB7185" opacity="0.45" />
            <circle cx="148" cy="116" r="9" fill="#FB7185" opacity="0.45" />
            {/* Little Bamboo Leaf */}
            <path d="M140 145 Q160 140 170 155 Q150 160 140 145 Z" fill="#10B981" />
            {/* Gloss */}
            <ellipse cx="85" cy="65" rx="16" ry="6" fill="#FFFFFF" opacity="0.5" />
          </g>
        </svg>
      );

    case 5:
      // 6. Koala 無尾熊
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="koala-bg-5" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#F0F9FF" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </radialGradient>
            <radialGradient id="koala-body-5" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="70%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#64748B" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#koala-bg-5)" />
          {/* Big Fluffy Ears */}
          <circle cx="44" cy="65" r="26" fill="#94A3B8" />
          <circle cx="44" cy="65" r="16" fill="#FFFFFF" opacity="0.8" />
          <circle cx="156" cy="65" r="26" fill="#94A3B8" />
          <circle cx="156" cy="65" r="16" fill="#FFFFFF" opacity="0.8" />
          {/* Head */}
          <g filter="drop-shadow(0 6px 8px rgba(100,116,139,0.25))">
            <circle cx="100" cy="106" r="54" fill="url(#koala-body-5)" />
            {/* Eyes */}
            <circle cx="70" cy="95" r="6" fill="#0F172A" />
            <circle cx="68" cy="93" r="2.2" fill="#FFFFFF" />
            <circle cx="130" cy="95" r="6" fill="#0F172A" />
            <circle cx="128" cy="93" r="2.2" fill="#FFFFFF" />
            {/* Big Smooth Oval Koala Nose */}
            <ellipse cx="100" cy="108" rx="14" ry="20" fill="#1E293B" />
            <ellipse cx="96" cy="102" rx="4" ry="6" fill="#64748B" opacity="0.5" />
            {/* Blush */}
            <circle cx="56" cy="115" r="9" fill="#FB7185" opacity="0.4" />
            <circle cx="144" cy="115" r="9" fill="#FB7185" opacity="0.4" />
            {/* Gloss */}
            <ellipse cx="80" cy="70" rx="14" ry="6" fill="#FFFFFF" opacity="0.45" />
          </g>
        </svg>
      );

    case 6:
      // 7. Red Panda 小熊貓
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="redpanda-bg-6" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFF7ED" />
              <stop offset="100%" stopColor="#FDBA74" />
            </radialGradient>
            <radialGradient id="redpanda-body-6" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#F97316" />
              <stop offset="70%" stopColor="#C2410C" />
              <stop offset="100%" stopColor="#7C2D12" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#redpanda-bg-6)" />
          {/* Big Triangular Ears with white tufts */}
          <polygon points="40,80 30,35 75,55" fill="#C2410C" />
          <polygon points="43,75 35,42 70,57" fill="#FFF7ED" />
          <polygon points="160,80 170,35 125,55" fill="#C2410C" />
          <polygon points="157,75 165,42 130,57" fill="#FFF7ED" />
          {/* Head */}
          <g filter="drop-shadow(0 6px 8px rgba(124,45,18,0.25))">
            <circle cx="100" cy="105" r="54" fill="url(#redpanda-body-6)" />
            {/* White face markings */}
            <ellipse cx="64" cy="115" rx="18" ry="14" fill="#FFFBEB" />
            <ellipse cx="136" cy="115" rx="18" ry="14" fill="#FFFBEB" />
            <ellipse cx="100" cy="120" rx="16" ry="12" fill="#FFFBEB" />
            <ellipse cx="68" cy="78" rx="6" ry="8" fill="#FFFBEB" />
            <ellipse cx="132" cy="78" rx="6" ry="8" fill="#FFFBEB" />
            {/* Eyes */}
            <circle cx="74" cy="95" r="6" fill="#1C1917" />
            <circle cx="72" cy="92" r="2.2" fill="#FFFFFF" />
            <circle cx="126" cy="95" r="6" fill="#1C1917" />
            <circle cx="124" cy="92" r="2.2" fill="#FFFFFF" />
            {/* Dark tear marks */}
            <path d="M72 101 Q68 112 66 122" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
            <path d="M128 101 Q132 112 134 122" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
            {/* Nose & Smile */}
            <ellipse cx="100" cy="112" rx="5.5" ry="4" fill="#1C1917" />
            <path d="M100 116 Q95 122 90 119 M100 116 Q105 122 110 119" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
            {/* Gloss */}
            <ellipse cx="82" cy="68" rx="14" ry="6" fill="#FFFFFF" opacity="0.45" />
          </g>
        </svg>
      );

    case 7:
      // 8. Sea Otter 水獺
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="otter-bg-7" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#ECFEFF" />
              <stop offset="100%" stopColor="#A5F3FC" />
            </radialGradient>
            <radialGradient id="otter-body-7" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#A16207" />
              <stop offset="70%" stopColor="#713F12" />
              <stop offset="100%" stopColor="#451A03" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#otter-bg-7)" />
          {/* Round low ears */}
          <circle cx="50" cy="90" r="12" fill="#713F12" />
          <circle cx="50" cy="90" r="6" fill="#FEF08A" />
          <circle cx="150" cy="90" r="12" fill="#713F12" />
          <circle cx="150" cy="90" r="6" fill="#FEF08A" />
          {/* Head */}
          <g filter="drop-shadow(0 6px 8px rgba(69,26,3,0.25))">
            <circle cx="100" cy="100" r="54" fill="url(#otter-body-7)" />
            {/* Cream Snout & Cheeks */}
            <ellipse cx="100" cy="112" rx="32" ry="24" fill="#FEF3C7" />
            {/* Eyes */}
            <circle cx="75" cy="92" r="5.5" fill="#1C1917" />
            <circle cx="73" cy="89.5" r="2" fill="#FFFFFF" />
            <circle cx="125" cy="92" r="5.5" fill="#1C1917" />
            <circle cx="123" cy="89.5" r="2" fill="#FFFFFF" />
            {/* Big Triangular Nose */}
            <polygon points="100,108 92,99 108,99" fill="#1C1917" />
            <path d="M100 108 Q94 116 88 114 M100 108 Q106 116 112 114" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
            {/* Whiskers */}
            <circle cx="82" cy="112" r="1.5" fill="#78350F" />
            <circle cx="86" cy="115" r="1.5" fill="#78350F" />
            <circle cx="118" cy="112" r="1.5" fill="#78350F" />
            <circle cx="114" cy="115" r="1.5" fill="#78350F" />
            {/* Cute Clapped Paws */}
            <circle cx="85" cy="148" r="14" fill="#A16207" />
            <circle cx="115" cy="148" r="14" fill="#A16207" />
            <circle cx="100" cy="145" r="10" fill="#FDE047" opacity="0.8" />
            {/* Gloss */}
            <ellipse cx="82" cy="65" rx="14" ry="6" fill="#FFFFFF" opacity="0.45" />
          </g>
        </svg>
      );

    case 8:
      // 9. Baby Penguin 企鵝
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="pen-bg-8" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#EEF2FF" />
              <stop offset="100%" stopColor="#C7D2FE" />
            </radialGradient>
            <radialGradient id="pen-body-8" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="70%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#pen-bg-8)" />
          {/* Body */}
          <g filter="drop-shadow(0 6px 8px rgba(15,23,42,0.25))">
            <ellipse cx="100" cy="105" rx="54" ry="58" fill="url(#pen-body-8)" />
            {/* White face mask like baby emperor */}
            <ellipse cx="76" cy="105" rx="22" ry="24" fill="#FFFFFF" />
            <ellipse cx="124" cy="105" rx="22" ry="24" fill="#FFFFFF" />
            <ellipse cx="100" cy="120" rx="34" ry="32" fill="#FFFFFF" />
            {/* Eyes */}
            <circle cx="75" cy="96" r="6" fill="#0F172A" />
            <circle cx="73" cy="93" r="2.2" fill="#FFFFFF" />
            <circle cx="125" cy="96" r="6" fill="#0F172A" />
            <circle cx="123" cy="93" r="2.2" fill="#FFFFFF" />
            {/* Orange Beak */}
            <polygon points="100,112 91,102 109,102" fill="#F97316" />
            <circle cx="98" cy="104" r="1.5" fill="#FEF08A" />
            {/* Blush */}
            <circle cx="58" cy="112" r="8" fill="#FB7185" opacity="0.45" />
            <circle cx="142" cy="112" r="8" fill="#FB7185" opacity="0.45" />
            {/* Little flippers */}
            <ellipse cx="44" cy="120" rx="10" ry="22" transform="rotate(20 44 120)" fill="#1E293B" />
            <ellipse cx="156" cy="120" rx="10" ry="22" transform="rotate(-20 156 120)" fill="#1E293B" />
            {/* Gloss */}
            <ellipse cx="85" cy="62" rx="14" ry="5" fill="#FFFFFF" opacity="0.4" />
          </g>
        </svg>
      );

    case 9:
      // 10. Polar Bear 北極熊
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="polar-bg-9" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#F0FDFA" />
              <stop offset="100%" stopColor="#99F6E4" />
            </radialGradient>
            <radialGradient id="polar-body-9" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#F0FDFA" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#polar-bg-9)" />
          {/* Round ears */}
          <circle cx="52" cy="60" r="16" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2" />
          <circle cx="52" cy="60" r="8" fill="#CCFBF1" />
          <circle cx="148" cy="60" r="16" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2" />
          <circle cx="148" cy="60" r="8" fill="#CCFBF1" />
          {/* Head */}
          <g filter="drop-shadow(0 6px 8px rgba(15,118,110,0.18))">
            <circle cx="100" cy="105" r="54" fill="url(#polar-body-9)" />
            {/* Eyes */}
            <circle cx="74" cy="94" r="5.5" fill="#0F172A" />
            <circle cx="72" cy="91.5" r="2" fill="#FFFFFF" />
            <circle cx="126" cy="94" r="5.5" fill="#0F172A" />
            <circle cx="124" cy="91.5" r="2" fill="#FFFFFF" />
            {/* Snout */}
            <ellipse cx="100" cy="114" rx="20" ry="16" fill="#FFFFFF" />
            <ellipse cx="100" cy="108" rx="8" ry="6" fill="#0F172A" />
            <ellipse cx="98" cy="106.5" rx="2" ry="1.2" fill="#64748B" />
            <path d="M100 114 Q94 122 88 118 M100 114 Q106 122 112 118" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="58" cy="112" r="9" fill="#FB7185" opacity="0.4" />
            <circle cx="142" cy="112" r="9" fill="#FB7185" opacity="0.4" />
            {/* Cozy Knit Scarf */}
            <path d="M60 148 Q100 165 140 148 Q100 135 60 148 Z" fill="#0EA5E9" />
            <rect x="115" y="145" width="22" height="35" rx="6" fill="#0284C7" />
            {/* Gloss */}
            <ellipse cx="80" cy="70" rx="14" ry="6" fill="#FFFFFF" opacity="0.6" />
          </g>
        </svg>
      );

    case 10:
      // 11. Hedgehog 刺蝟
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="hedge-bg-10" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#FDE68A" />
            </radialGradient>
            <radialGradient id="hedge-spikes-10" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#451A03" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#hedge-bg-10)" />
          {/* Spiky hair back */}
          <g filter="drop-shadow(0 6px 8px rgba(69,26,3,0.25))">
            <ellipse cx="100" cy="98" rx="62" ry="58" fill="url(#hedge-spikes-10)" />
            {/* Cute spikes */}
            <polygon points="50,45 65,65 40,65" fill="#78350F" />
            <polygon points="80,32 92,58 70,55" fill="#78350F" />
            <polygon points="120,32 130,55 108,58" fill="#78350F" />
            <polygon points="150,45 160,65 135,65" fill="#78350F" />
            {/* Face */}
            <ellipse cx="100" cy="115" rx="46" ry="40" fill="#FEF3C7" />
            {/* Tiny ears */}
            <circle cx="56" cy="100" r="10" fill="#FDE68A" />
            <circle cx="56" cy="100" r="5" fill="#F472B6" />
            <circle cx="144" cy="100" r="10" fill="#FDE68A" />
            <circle cx="144" cy="100" r="5" fill="#F472B6" />
            {/* Eyes */}
            <circle cx="78" cy="108" r="5.5" fill="#1C1917" />
            <circle cx="76" cy="105.5" r="2" fill="#FFFFFF" />
            <circle cx="122" cy="108" r="5.5" fill="#1C1917" />
            <circle cx="120" cy="105.5" r="2" fill="#FFFFFF" />
            {/* Nose & Smile */}
            <ellipse cx="100" cy="120" rx="6" ry="4.5" fill="#1C1917" />
            <path d="M100 125 Q95 132 90 128 M100 125 Q105 132 110 128" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="66" cy="122" r="8" fill="#FB7185" opacity="0.45" />
            <circle cx="134" cy="122" r="8" fill="#FB7185" opacity="0.45" />
            {/* Apple accessory on back */}
            <circle cx="138" cy="60" r="12" fill="#EF4444" />
            <path d="M138 48 Q144 42 148 45" stroke="#15803D" strokeWidth="2" fill="none" />
          </g>
        </svg>
      );

    case 11:
      // 12. Yellow Duckling 小黃鴨
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="duck-bg-11" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="100%" stopColor="#FACC15" />
            </radialGradient>
            <radialGradient id="duck-body-11" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="70%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#duck-bg-11)" />
          <g filter="drop-shadow(0 6px 8px rgba(161,98,7,0.22))">
            {/* Head & Body */}
            <ellipse cx="100" cy="105" rx="56" ry="52" fill="url(#duck-body-11)" />
            {/* Little Tuft of feather on top */}
            <path d="M100 52 Q105 35 95 32 Q95 45 100 52 Z" fill="#FACC15" />
            {/* Wings */}
            <ellipse cx="44" cy="115" rx="14" ry="24" transform="rotate(20 44 115)" fill="#EAB308" />
            <ellipse cx="156" cy="115" rx="14" ry="24" transform="rotate(-20 156 115)" fill="#EAB308" />
            {/* Big Innocent Eyes */}
            <ellipse cx="74" cy="94" rx="6.5" ry="8" fill="#1C1917" />
            <circle cx="72" cy="90" r="2.5" fill="#FFFFFF" />
            <ellipse cx="126" cy="94" rx="6.5" ry="8" fill="#1C1917" />
            <circle cx="124" cy="90" r="2.5" fill="#FFFFFF" />
            {/* Big Orange Bill / Beak */}
            <ellipse cx="100" cy="114" rx="22" ry="12" fill="#F97316" />
            <ellipse cx="98" cy="110" rx="6" ry="3" fill="#FB923C" />
            {/* Blush */}
            <circle cx="56" cy="112" r="9" fill="#F43F5E" opacity="0.38" />
            <circle cx="144" cy="112" r="9" fill="#F43F5E" opacity="0.38" />
            {/* Gloss */}
            <ellipse cx="80" cy="68" rx="14" ry="6" fill="#FFFFFF" opacity="0.5" />
          </g>
        </svg>
      );

    case 12:
      // 13. Fluffy Alpaca 羊駝
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="alp-bg-12" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FAF5FF" />
              <stop offset="100%" stopColor="#E9D5FF" />
            </radialGradient>
            <radialGradient id="alp-body-12" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="80%" stopColor="#F5F3FF" />
              <stop offset="100%" stopColor="#DDD6FE" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#alp-bg-12)" />
          {/* Pointy Ears */}
          <ellipse cx="55" cy="50" rx="10" ry="24" transform="rotate(-20 55 50)" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
          <ellipse cx="55" cy="50" rx="5" ry="14" transform="rotate(-20 55 50)" fill="#FCE7F3" />
          <ellipse cx="145" cy="50" rx="10" ry="24" transform="rotate(20 145 50)" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
          <ellipse cx="145" cy="50" rx="5" ry="14" transform="rotate(20 145 50)" fill="#FCE7F3" />
          {/* Fluffy wool head top */}
          <g filter="drop-shadow(0 6px 8px rgba(147,51,234,0.18))">
            <circle cx="80" cy="55" r="16" fill="#FFFFFF" />
            <circle cx="100" cy="48" r="18" fill="#FFFFFF" />
            <circle cx="120" cy="55" r="16" fill="#FFFFFF" />
            {/* Head */}
            <ellipse cx="100" cy="110" rx="46" ry="50" fill="url(#alp-body-12)" />
            {/* Eyes with eyelashes */}
            <circle cx="76" cy="98" r="6" fill="#3B0764" />
            <circle cx="74" cy="95" r="2.2" fill="#FFFFFF" />
            <circle cx="124" cy="98" r="6" fill="#3B0764" />
            <circle cx="122" cy="95" r="2.2" fill="#FFFFFF" />
            {/* Snout */}
            <ellipse cx="100" cy="120" rx="18" ry="14" fill="#FFFFFF" />
            <polygon points="100,118 95,112 105,112" fill="#F472B6" />
            <path d="M100 118 Q95 125 90 122 M100 118 Q105 125 110 122" stroke="#3B0764" strokeWidth="2.2" strokeLinecap="round" />
            {/* Cheeks */}
            <circle cx="64" cy="118" r="9" fill="#FB7185" opacity="0.4" />
            <circle cx="136" cy="118" r="9" fill="#FB7185" opacity="0.4" />
            {/* Floral garland */}
            <circle cx="75" cy="62" r="7" fill="#F472B6" />
            <circle cx="100" cy="60" r="7" fill="#FBBF24" />
            <circle cx="125" cy="62" r="7" fill="#38BDF8" />
          </g>
        </svg>
      );

    case 13:
      // 14. Corgi 柯基
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="corgi-bg-13" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="100%" stopColor="#FDE68A" />
            </radialGradient>
            <radialGradient id="corgi-body-13" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="70%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#corgi-bg-13)" />
          {/* Big Upright Ears */}
          <path d="M50 75 L30 25 C28 20 36 16 42 20 L80 50 Z" fill="#D97706" />
          <path d="M52 70 L36 30 C35 28 39 26 42 28 L72 50 Z" fill="#FDE68A" />
          <path d="M150 75 L170 25 C172 20 164 16 158 20 L120 50 Z" fill="#D97706" />
          <path d="M148 70 L164 30 C165 28 161 26 158 28 L128 50 Z" fill="#FDE68A" />
          {/* Head */}
          <g filter="drop-shadow(0 6px 8px rgba(146,64,14,0.22))">
            <circle cx="100" cy="102" r="54" fill="url(#corgi-body-13)" />
            {/* White blaze & muzzle */}
            <path d="M92 65 Q100 60 108 65 L120 115 Q100 135 80 115 Z" fill="#FFFFFF" />
            <ellipse cx="100" cy="116" rx="28" ry="18" fill="#FFFFFF" />
            {/* Eyes */}
            <circle cx="72" cy="94" r="6.5" fill="#1C1917" />
            <circle cx="70" cy="91" r="2.2" fill="#FFFFFF" />
            <circle cx="128" cy="94" r="6.5" fill="#1C1917" />
            <circle cx="126" cy="91" r="2.2" fill="#FFFFFF" />
            {/* Nose & Open Smile with pink tongue */}
            <ellipse cx="100" cy="110" rx="7" ry="5.5" fill="#1C1917" />
            <path d="M100 115 Q95 125 90 120 M100 115 Q105 125 110 120" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
            {/* Cute pink tongue */}
            <path d="M96 122 Q100 132 104 122 Z" fill="#FB7185" />
            {/* Blush */}
            <circle cx="56" cy="112" r="9" fill="#F43F5E" opacity="0.4" />
            <circle cx="144" cy="112" r="9" fill="#F43F5E" opacity="0.4" />
            {/* Gloss */}
            <ellipse cx="78" cy="65" rx="14" ry="6" fill="#FFFFFF" opacity="0.4" />
          </g>
        </svg>
      );

    case 14:
      // 15. Spotted Fawn 小鹿
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="fawn-bg-14" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#F0FDF4" />
              <stop offset="100%" stopColor="#BBF7D0" />
            </radialGradient>
            <radialGradient id="fawn-body-14" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="70%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#fawn-bg-14)" />
          {/* Gentle Oval Ears */}
          <ellipse cx="48" cy="65" rx="12" ry="26" transform="rotate(-35 48 65)" fill="#EA580C" />
          <ellipse cx="48" cy="65" rx="6" ry="16" transform="rotate(-35 48 65)" fill="#FFF7ED" />
          <ellipse cx="152" cy="65" rx="12" ry="26" transform="rotate(35 152 65)" fill="#EA580C" />
          <ellipse cx="152" cy="65" rx="6" ry="16" transform="rotate(35 152 65)" fill="#FFF7ED" />
          {/* Head */}
          <g filter="drop-shadow(0 6px 8px rgba(154,52,18,0.2))">
            <ellipse cx="100" cy="106" rx="52" ry="56" fill="url(#fawn-body-14)" />
            {/* White spots on forehead */}
            <circle cx="90" cy="72" r="3.5" fill="#FFFFFF" />
            <circle cx="110" cy="72" r="3.5" fill="#FFFFFF" />
            <circle cx="100" cy="80" r="4" fill="#FFFFFF" />
            {/* Snout */}
            <ellipse cx="100" cy="120" rx="26" ry="20" fill="#FFF7ED" />
            {/* Big gentle eyes */}
            <ellipse cx="72" cy="96" rx="7" ry="8.5" fill="#292524" />
            <circle cx="70" cy="93" r="2.5" fill="#FFFFFF" />
            <circle cx="74" cy="98" r="1.2" fill="#FFFFFF" />
            <ellipse cx="128" cy="96" rx="7" ry="8.5" fill="#292524" />
            <circle cx="126" cy="93" r="2.5" fill="#FFFFFF" />
            <circle cx="130" cy="98" r="1.2" fill="#FFFFFF" />
            {/* Nose & Smile */}
            <ellipse cx="100" cy="116" rx="6.5" ry="5" fill="#292524" />
            <path d="M100 121 Q95 127 90 124 M100 121 Q105 127 110 124" stroke="#292524" strokeWidth="2.2" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="56" cy="114" r="9" fill="#FB7185" opacity="0.4" />
            <circle cx="144" cy="114" r="9" fill="#FB7185" opacity="0.4" />
            {/* Gloss */}
            <ellipse cx="80" cy="65" rx="14" ry="6" fill="#FFFFFF" opacity="0.4" />
          </g>
        </svg>
      );

    case 15:
      // 16. Baby Harp Seal 小海豹
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="seal-bg-15" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </radialGradient>
            <radialGradient id="seal-body-15" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="80%" stopColor="#F0F9FF" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#seal-bg-15)" />
          {/* Round Chubby Body */}
          <g filter="drop-shadow(0 6px 8px rgba(3,105,161,0.18))">
            <ellipse cx="100" cy="105" rx="62" ry="54" fill="url(#seal-body-15)" />
            {/* Side Flippers */}
            <ellipse cx="40" cy="130" rx="12" ry="18" transform="rotate(30 40 130)" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
            <ellipse cx="160" cy="130" rx="12" ry="18" transform="rotate(-30 160 130)" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
            {/* Big Glossy Black Eyes */}
            <circle cx="70" cy="96" r="8" fill="#0F172A" />
            <circle cx="67" cy="93" r="3" fill="#FFFFFF" />
            <circle cx="73" cy="98" r="1.5" fill="#FFFFFF" />
            <circle cx="130" cy="96" r="8" fill="#0F172A" />
            <circle cx="127" cy="93" r="3" fill="#FFFFFF" />
            <circle cx="133" cy="98" r="1.5" fill="#FFFFFF" />
            {/* Snout with Whiskers */}
            <ellipse cx="100" cy="115" rx="22" ry="16" fill="#FFFFFF" />
            <ellipse cx="100" cy="110" rx="7" ry="5" fill="#0F172A" />
            <path d="M100 115 Q94 122 88 120 M100 115 Q106 122 112 120" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
            {/* Whiskers */}
            <line x1="68" y1="116" x2="52" y2="114" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <line x1="68" y1="122" x2="54" y2="124" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <line x1="132" y1="116" x2="148" y2="114" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <line x1="132" y1="122" x2="146" y2="124" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="58" cy="112" r="9" fill="#FB7185" opacity="0.45" />
            <circle cx="142" cy="112" r="9" fill="#FB7185" opacity="0.45" />
            {/* Gloss */}
            <ellipse cx="80" cy="65" rx="16" ry="6" fill="#FFFFFF" opacity="0.65" />
          </g>
        </svg>
      );

    case 16:
      // 17. Cute Red Fox 萌狐狸
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="fox-bg-16" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFF1F2" />
              <stop offset="100%" stopColor="#FECDD3" />
            </radialGradient>
            <radialGradient id="fox-body-16" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="70%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#fox-bg-16)" />
          {/* Big Fox Ears with Dark Tips */}
          <path d="M45 75 L28 20 C25 15 35 12 40 18 L78 50 Z" fill="#EA580C" />
          <path d="M34 32 L28 20 C25 15 35 12 40 18 L46 26 Z" fill="#1C1917" />
          <path d="M48 68 L36 28 C35 26 38 24 40 26 L70 48 Z" fill="#FFF7ED" />
          <path d="M155 75 L172 20 C175 15 165 12 160 18 L122 50 Z" fill="#EA580C" />
          <path d="M166 32 L172 20 C175 15 165 12 160 18 L154 26 Z" fill="#1C1917" />
          <path d="M152 68 L164 28 C165 26 162 24 160 26 L130 48 Z" fill="#FFF7ED" />
          {/* Head */}
          <g filter="drop-shadow(0 6px 8px rgba(154,52,18,0.25))">
            <circle cx="100" cy="102" r="54" fill="url(#fox-body-16)" />
            {/* White Fox Cheeks */}
            <path d="M46 102 C46 128 80 135 100 135 C120 135 154 128 154 102 C140 102 120 90 100 105 C80 90 60 102 46 102 Z" fill="#FFF7ED" />
            {/* Eyes */}
            <ellipse cx="72" cy="94" rx="6.5" ry="8" fill="#1C1917" />
            <circle cx="70" cy="90" r="2.5" fill="#FFFFFF" />
            <ellipse cx="128" cy="94" rx="6.5" ry="8" fill="#1C1917" />
            <circle cx="126" cy="90" r="2.5" fill="#FFFFFF" />
            {/* Black button nose */}
            <ellipse cx="100" cy="114" rx="6" ry="4.5" fill="#1C1917" />
            <path d="M100 119 Q95 125 90 122 M100 119 Q105 125 110 122" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="56" cy="112" r="9" fill="#FB7185" opacity="0.45" />
            <circle cx="144" cy="112" r="9" fill="#FB7185" opacity="0.45" />
            {/* Gloss */}
            <ellipse cx="78" cy="65" rx="14" ry="6" fill="#FFFFFF" opacity="0.4" />
          </g>
        </svg>
      );

    case 17:
    default:
      // 18. Capybara with Yuzu 水豚君
      return (
        <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="capy-bg-17" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="100%" stopColor="#D9F99D" />
            </radialGradient>
            <radialGradient id="capy-body-17" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="70%" stopColor="#78350F" />
              <stop offset="100%" stopColor="#451A03" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" rx="32" fill="url(#capy-bg-17)" />
          {/* Small Round Low Ears */}
          <circle cx="46" cy="85" r="10" fill="#78350F" />
          <circle cx="46" cy="85" r="5" fill="#FEF08A" />
          <circle cx="154" cy="85" r="10" fill="#78350F" />
          <circle cx="154" cy="85" r="5" fill="#FEF08A" />
          {/* Head (Signature boxy-rounded capybara shape) */}
          <g filter="drop-shadow(0 6px 8px rgba(69,26,3,0.25))">
            <rect x="52" y="65" width="96" height="85" rx="42" fill="url(#capy-body-17)" />
            {/* Calm, Zen Slit Eyes (-_-) */}
            <path d="M68 96 L82 96" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M118 96 L132 96" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />
            {/* Cute Capybara Snout & Nostrils */}
            <ellipse cx="100" cy="120" rx="26" ry="18" fill="#451A03" />
            <ellipse cx="92" cy="116" rx="4" ry="5" fill="#1C1917" />
            <ellipse cx="108" cy="116" rx="4" ry="5" fill="#1C1917" />
            <path d="M100 122 L100 130" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
            {/* Blush */}
            <circle cx="62" cy="118" r="8" fill="#FB7185" opacity="0.4" />
            <circle cx="138" cy="118" r="8" fill="#FB7185" opacity="0.4" />
            {/* Yellow Yuzu Orange on head */}
            <circle cx="100" cy="50" r="15" fill="#FACC15" filter="drop-shadow(0 3px 4px rgba(0,0,0,0.15))" />
            <ellipse cx="98" cy="46" rx="4" ry="2" fill="#FEF08A" />
            {/* Yuzu little green leaf */}
            <path d="M100 35 Q108 30 112 36 Q106 40 100 35 Z" fill="#65A30D" />
            {/* Head Gloss */}
            <ellipse cx="80" cy="74" rx="14" ry="5" fill="#FFFFFF" opacity="0.35" />
          </g>
        </svg>
      );
  }
};

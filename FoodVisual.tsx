import React, { useState } from 'react';

interface FoodVisualProps {
  shape: string;
  accentColor: string;
  title: string;
  imageUrl?: string;
  className?: string;
}

export const FoodVisual: React.FC<FoodVisualProps> = ({
  shape,
  accentColor,
  title,
  imageUrl,
  className = 'w-full h-44',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-slate-100 ${className}`}>
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-200/80 flex items-center justify-center ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 25%, ${accentColor}18, ${accentColor}08 65%, #f8fafc 100%)`,
      }}
      role="img"
      aria-label={title}
    >
      <svg viewBox="0 0 120 100" className="w-28 h-24 drop-shadow-sm">
        {renderShape(shape, accentColor)}
      </svg>
    </div>
  );
};

function renderShape(shape: string, color: string) {
  switch (shape) {
    case 'tomato':
    case 'apple':
    case 'pomegranate':
      return (
        <g>
          <circle cx="60" cy="54" r="28" fill={color} opacity="0.92" />
          <ellipse cx="50" cy="44" rx="7" ry="12" fill="#ffffff" opacity="0.22" transform="rotate(-20 50 44)" />
          <path d="M58 26 C55 18, 63 14, 65 20 C68 15, 74 20, 62 27 Z" fill="#15803D" />
          <path d="M60 27 L60 17" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'carrot':
    case 'chili':
      return (
        <g>
          <path d="M40 34 C44 26, 56 26, 62 34 L82 76 C84 82, 78 85, 73 80 L40 42 Z" fill={color} />
          <path d="M44 30 C35 20, 32 25, 39 34 M48 28 C44 17, 49 16, 51 28 M54 28 C57 18, 63 20, 58 31" stroke="#15803D" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'potato':
    case 'sweetpotato':
    case 'ginger':
      return (
        <g>
          <ellipse cx="60" cy="54" rx="33" ry="22" fill={color} opacity="0.88" transform="rotate(-8 60 54)" />
          <circle cx="44" cy="48" r="2" fill="#451A03" opacity="0.35" />
          <circle cx="72" cy="58" r="2.2" fill="#451A03" opacity="0.35" />
          <circle cx="58" cy="63" r="1.5" fill="#451A03" opacity="0.3" />
          <ellipse cx="48" cy="44" rx="10" ry="4" fill="#ffffff" opacity="0.18" transform="rotate(-12 48 44)" />
        </g>
      );
    case 'onion':
    case 'beetroot':
    case 'turnip':
    case 'radish':
      return (
        <g>
          <path d="M60 26 C40 38, 34 64, 60 82 C86 64, 80 38, 60 26 Z" fill={color} opacity="0.9" />
          <path d="M60 26 C53 16, 48 16, 52 24 M60 26 C60 13, 64 13, 63 25 M60 26 C68 16, 73 18, 66 26" stroke="#16A34A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M60 82 L60 90" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'cucumber':
    case 'okra':
    case 'bittergourd':
    case 'beans':
      return (
        <g>
          <rect x="26" y="42" width="68" height="20" rx="10" fill={color} transform="rotate(-18 60 52)" />
          <line x1="40" y1="53" x2="80" y2="41" stroke="#ffffff" strokeWidth="2" opacity="0.25" strokeLinecap="round" />
          <circle cx="92" cy="41" r="2.5" fill="#14532D" />
        </g>
      );
    case 'leaf':
    case 'herb':
    case 'cabbage':
      return (
        <g>
          <path d="M36 74 C24 46, 46 22, 82 24 C86 58, 62 82, 36 74 Z" fill={color} opacity="0.9" />
          <path d="M32 78 L72 34 M50 58 L46 42 M58 49 L70 50" stroke="#ECFDF5" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
        </g>
      );
    case 'broccoli':
    case 'cauliflower':
      return (
        <g>
          <path d="M52 56 L68 56 L64 84 L56 84 Z" fill="#84CC16" opacity="0.85" />
          <circle cx="44" cy="46" r="14" fill={color} />
          <circle cx="60" cy="38" r="16" fill={color} />
          <circle cx="76" cy="46" r="14" fill={color} />
          <circle cx="60" cy="50" r="13" fill={color} opacity="0.95" />
        </g>
      );
    case 'eggplant':
    case 'avocado':
    case 'pear':
    case 'papaya':
    case 'mango':
      return (
        <g>
          <path d="M60 22 C74 22, 82 44, 80 62 C78 78, 68 84, 60 84 C52 84, 42 78, 40 62 C38 44, 46 22, 60 22 Z" fill={color} />
          <path d="M55 22 L60 14 L65 22 Z" fill="#15803D" />
          {shape === 'avocado' && <circle cx="60" cy="60" r="11" fill="#78350F" />}
        </g>
      );
    case 'pumpkin':
    case 'orange':
    case 'melon':
    case 'peach':
    case 'guava':
      return (
        <g>
          <circle cx="48" cy="54" r="20" fill={color} opacity="0.88" />
          <circle cx="72" cy="54" r="20" fill={color} opacity="0.88" />
          <ellipse cx="60" cy="54" rx="16" ry="23" fill={color} />
          <path d="M58 30 L60 20 L64 30" stroke="#15803D" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'banana':
      return (
        <g>
          <path d="M30 62 C44 80, 78 74, 88 34 C76 58, 48 64, 30 62 Z" fill={color} stroke="#CA8A04" strokeWidth="1.5" />
          <path d="M86 34 L90 28" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'watermelon':
      return (
        <g>
          <path d="M24 58 A36 32 0 0 0 96 58 Z" fill="#16A34A" />
          <path d="M29 58 A31 27 0 0 0 91 58 Z" fill="#E11D48" />
          <circle cx="48" cy="66" r="1.8" fill="#1E293B" />
          <circle cx="60" cy="72" r="1.8" fill="#1E293B" />
          <circle cx="72" cy="66" r="1.8" fill="#1E293B" />
        </g>
      );
    case 'grapes':
    case 'blueberry':
    case 'peas':
    case 'cherry':
      return (
        <g>
          <circle cx="48" cy="44" r="9" fill={color} />
          <circle cx="66" cy="44" r="9" fill={color} />
          <circle cx="57" cy="56" r="9" fill={color} />
          <circle cx="42" cy="58" r="8" fill={color} opacity="0.9" />
          <circle cx="72" cy="58" r="8" fill={color} opacity="0.9" />
          <circle cx="57" cy="70" r="8.5" fill={color} />
          <path d="M57 35 L57 22 L66 25" stroke="#15803D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'strawberry':
      return (
        <g>
          <path d="M40 40 C40 28, 80 28, 80 40 C80 60, 66 80, 60 82 C54 80, 40 60, 40 40 Z" fill={color} />
          <path d="M46 32 L60 22 L74 32 L60 36 Z" fill="#16A34A" />
          <circle cx="52" cy="48" r="1.4" fill="#FEF08A" />
          <circle cx="66" cy="48" r="1.4" fill="#FEF08A" />
          <circle cx="60" cy="60" r="1.4" fill="#FEF08A" />
        </g>
      );
    case 'kiwi':
    case 'lemon':
      return (
        <g>
          <ellipse cx="60" cy="52" rx="30" ry="22" fill={color} />
          <ellipse cx="60" cy="52" rx="22" ry="15" fill="#FEF9C3" opacity="0.45" />
          <circle cx="60" cy="52" r="5" fill="#FFFFFF" opacity="0.7" />
        </g>
      );
    case 'pineapple':
    case 'corn':
      return (
        <g>
          <ellipse cx="60" cy="60" rx="20" ry="24" fill={color} />
          <path d="M48 38 L42 18 L56 32 L60 14 L64 32 L78 18 L72 38 Z" fill="#15803D" />
          <line x1="45" y1="50" x2="75" y2="70" stroke="#92400E" strokeWidth="1" opacity="0.35" />
          <line x1="75" y1="50" x2="45" y2="70" stroke="#92400E" strokeWidth="1" opacity="0.35" />
        </g>
      );
    case 'garlic':
    case 'mushroom':
      return (
        <g>
          <path d="M32 58 C32 34, 88 34, 88 58 Z" fill="#E7E5E4" stroke={color} strokeWidth="2" />
          <rect x="52" y="58" width="16" height="22" rx="4" fill="#D6D3D1" />
        </g>
      );
    case 'egg':
      return (
        <g>
          <ellipse cx="60" cy="52" rx="22" ry="28" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <circle cx="60" cy="56" r="11" fill="#F59E0B" />
        </g>
      );
    case 'milk':
    case 'yogurt':
      return (
        <g>
          <rect x="42" y="26" width="36" height="52" rx="6" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
          <rect x="45" y="42" width="30" height="33" rx="3" fill={color} opacity="0.22" />
        </g>
      );
    case 'fish':
      return (
        <g>
          <path d="M26 52 C42 32, 74 32, 86 52 C74 72, 42 72, 26 52 Z" fill={color} opacity="0.88" />
          <path d="M84 52 L98 40 L98 64 Z" fill={color} />
          <circle cx="40" cy="48" r="2.5" fill="#FFFFFF" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="50" cy="54" r="18" fill={color} opacity="0.85" />
          <circle cx="70" cy="50" r="16" fill={color} opacity="0.65" />
          <circle cx="60" cy="64" r="14" fill={color} opacity="0.95" />
        </g>
      );
  }
}

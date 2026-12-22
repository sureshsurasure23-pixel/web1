interface BakeryCardArtProps {
  variant: 'aloo-bun' | 'garlic-bun' | 'dil-pasand' | 'cookies';
  label: string;
}

export function BakeryCardArt({ variant, label }: BakeryCardArtProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#EFE6DA] px-6 py-8 text-[#2C1B12] select-none">
      <div className="w-24 h-24 rounded-full bg-[#FAF6F0] border border-[#DFCEB9] flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-105">
        {variant === 'aloo-bun' && (
          <svg
            viewBox="0 0 64 64"
            className="w-14 h-14 text-[#8C5913]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 36c0-11 9-20 20-20s20 9 20 20v4a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6v-4Z" fill="#E8C996" fillOpacity="0.45" />
            <path d="M16 36h32" />
            <path d="M24 25c2 2 4 2 6 0" />
            <path d="M35 26c2 1.5 4 1.5 5 0" />
            <circle cx="28" cy="41" r="1.5" fill="currentColor" />
            <circle cx="36" cy="41" r="1.5" fill="currentColor" />
          </svg>
        )}
        {variant === 'garlic-bun' && (
          <svg
            viewBox="0 0 64 64"
            className="w-14 h-14 text-[#8C5913]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 35c0-11 9.5-19 21-19s21 8 21 19v5a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5v-5Z" fill="#E8C996" fillOpacity="0.45" />
            <path d="M23 19l5 16" />
            <path d="M32 16v20" />
            <path d="M41 19l-5 16" />
            <path d="M14 35h36" />
          </svg>
        )}
        {variant === 'dil-pasand' && (
          <svg
            viewBox="0 0 64 64"
            className="w-14 h-14 text-[#8C5913]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="32" cy="32" r="20" fill="#E8C996" fillOpacity="0.45" />
            <circle cx="32" cy="32" r="13" strokeDasharray="3 3" />
            <path d="M32 12v40" />
            <path d="M12 32h40" />
            <circle cx="25" cy="25" r="1.8" fill="currentColor" />
            <circle cx="39" cy="25" r="1.8" fill="currentColor" />
            <circle cx="25" cy="39" r="1.8" fill="currentColor" />
            <circle cx="39" cy="39" r="1.8" fill="currentColor" />
          </svg>
        )}
        {variant === 'cookies' && (
          <svg
            viewBox="0 0 64 64"
            className="w-14 h-14 text-[#8C5913]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="26" cy="34" r="15" fill="#E8C996" fillOpacity="0.5" />
            <circle cx="42" cy="25" r="11" fill="#E8C996" fillOpacity="0.35" />
            <circle cx="21" cy="30" r="1.8" fill="currentColor" />
            <circle cx="29" cy="27" r="1.5" fill="currentColor" />
            <circle cx="27" cy="39" r="2" fill="currentColor" />
            <circle cx="19" cy="39" r="1.4" fill="currentColor" />
            <circle cx="41" cy="22" r="1.5" fill="currentColor" />
            <circle cx="45" cy="27" r="1.5" fill="currentColor" />
          </svg>
        )}
      </div>
      <span className="font-display text-sm font-medium text-[#664D3E]">
        {label}
      </span>
    </div>
  );
}

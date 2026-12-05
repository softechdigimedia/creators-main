import React from 'react';
import { Mic, Sparkles, Users } from 'lucide-react';

export const Crea8orsLogo: React.FC<{ variant?: 'light' | 'dark'; showSubline?: boolean }> = ({
  variant = 'light',
  showSubline = true,
}) => {
  const textColor = variant === 'light' ? 'text-[#222225]' : 'text-white';
  const subColor = variant === 'light' ? 'text-[#55555B]' : 'text-neutral-400';

  return (
    <div className="inline-flex flex-col select-none shrink-0">
      <div className={`flex items-center font-display font-extrabold tracking-tight text-[26px] sm:text-[29px] leading-none ${textColor}`}>
        <span>crea</span>
        <span className="relative inline-flex items-center justify-center mx-[1px]" aria-label="8">
          <svg
            width="24"
            height="32"
            viewBox="0 0 28 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[20px] h-[27px] sm:w-[22px] sm:h-[30px]"
          >
            <defs>
              <linearGradient id="crea8Grad" x1="2" y1="2" x2="26" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFC700" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
            <path
              d="M14.2 3C9.2 3 5.8 6 5.8 10.2C5.8 13.7 8.4 16 12.6 17.9L16.2 19.5C19.5 21 21.5 22.8 21.5 25.8C21.5 29.8 18.2 32.5 13.8 32.5C9.2 32.5 6.2 29.8 6.2 25.8C6.2 22.7 8.3 20.6 11.4 19.2"
              stroke="url(#crea8Grad)"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M15.4 17.8C19.2 16.1 21.6 13.7 21.6 10.2C21.6 6 18.5 3 14.2 3"
              stroke="#FFB800"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span>ors</span>
      </div>
      {showSubline && (
        <span className={`text-[7.5px] sm:text-[8.5px] font-semibold tracking-[0.14em] uppercase mt-1 whitespace-nowrap ${subColor}`}>
          EVENTS &nbsp;|&nbsp; ACTIVATION &nbsp;|&nbsp; CONTENT &nbsp;|&nbsp; RETAIL &nbsp;|&nbsp; IP
        </span>
      )}
    </div>
  );
};

export const KeyaSethCardArt: React.FC = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-[#6B0F1A] via-[#A91D2D] to-[#E59838] overflow-hidden flex items-center justify-between p-4">
    <div
      className="absolute inset-0 opacity-25"
      style={{
        backgroundImage:
          'radial-gradient(circle at 25% 45%, #FFD166 0%, transparent 55%), radial-gradient(circle at 80% 70%, #4A040E 0%, transparent 60%)',
      }}
    />
    {/* Decorative conch / festive aura silhouette */}
    <div className="relative z-10 flex items-center gap-3 w-full">
      <div className="w-20 h-24 rounded-lg bg-gradient-to-t from-[#3B060D]/80 to-transparent border border-amber-300/30 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 64 64" className="w-14 h-14 text-amber-200" fill="none">
          <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          <path
            d="M32 14C36 20 42 24 42 32C42 39 37 45 32 48C27 45 22 39 22 32C22 24 28 20 32 14Z"
            fill="url(#shaktiGold)"
            opacity="0.9"
          />
          <circle cx="32" cy="24" r="3" fill="#FFF3C4" />
          <defs>
            <linearGradient id="shaktiGold" x1="22" y1="14" x2="42" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE68A" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="text-right ml-auto">
        <p className="text-[11px] font-bold tracking-[0.14em] text-amber-100 uppercase">KEYA SETH®</p>
        <p className="text-[15px] font-display font-bold text-white leading-tight mt-0.5">
          Shaktir
          <br />
          Aradhana
        </p>
        <span className="inline-block mt-1.5 w-8 h-0.5 bg-amber-300" />
      </div>
    </div>
  </div>
);

export const IpCardVisual: React.FC<{
  variant: 'platform' | 'tollywood' | 'pratishruti' | 'podcast';
  title: string;
  subtitle: string;
}> = ({ variant, title, subtitle }) => {
  if (variant === 'platform') {
    return (
      <div className="relative w-full h-full bg-gradient-to-b from-[#062447] via-[#0B3D75] to-[#041529] p-4 flex flex-col items-center justify-between text-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 20%, #38BDF8 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 pt-2">
          <p className="font-display font-extrabold text-white tracking-wider text-lg leading-none">
            PLATFORM
          </p>
          <p className="text-[10.5px] font-semibold text-[#F5B800] mt-1 tracking-wide">{subtitle}</p>
        </div>
        <div className="relative z-10 w-full pt-2 border-t border-white/15 flex items-center justify-center gap-2 text-[9px] font-semibold text-white/80 tracking-wider">
          <span>B2B FORUM</span>
          <span aria-hidden="true">·</span>
          <span>KEYNOTES</span>
          <span aria-hidden="true">·</span>
          <span>PARTNERS</span>
        </div>
      </div>
    );
  }

  if (variant === 'tollywood') {
    return (
      <div className="relative w-full h-full bg-gradient-to-b from-[#45060C] via-[#7F0D18] to-[#280205] p-4 flex flex-col items-center justify-between text-center overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/60 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/60 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 my-auto">
          <p className="font-display font-extrabold text-white tracking-wide text-[15px] leading-tight">
            TOLLYWOOD
          </p>
          <p className="font-display font-extrabold text-[#F5B800] tracking-wider text-[14px] leading-tight mt-0.5">
            e VACANCY
          </p>
        </div>
        <p className="relative z-10 text-[10px] font-medium text-white/90">{subtitle}</p>
      </div>
    );
  }

  if (variant === 'pratishruti') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#B45309] via-[#D97706] to-[#78350F] p-4 flex flex-col items-center justify-between text-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 30%, #FDE68A 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 pt-1 text-amber-100/90 flex items-center gap-1">
          <Users className="w-4 h-4" />
          <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
        </div>
        <div className="relative z-10">
          <p className="font-display font-extrabold text-white tracking-wider text-[16px] leading-tight">
            {title}
          </p>
        </div>
        <p className="relative z-10 text-[10px] font-medium text-white/95">{subtitle}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#121316] via-[#1E2024] to-[#0A0A0C] p-4 flex flex-col items-center justify-between text-center overflow-hidden">
      <div className="relative z-10 flex items-center gap-2.5 mt-2">
        <div className="w-9 h-9 rounded-full bg-[#F97316]/20 border border-[#F97316]/50 flex items-center justify-center text-[#F97316]">
          <Mic className="w-4 h-4" />
        </div>
        <div className="text-left">
          <p className="font-display font-extrabold text-white text-[13px] leading-none">PLATFORM</p>
          <p className="font-display font-bold text-[#F97316] text-[12px] leading-tight">PODCAST</p>
        </div>
      </div>
      <div className="relative z-10 w-full flex items-center justify-between text-[10px] text-white/85 pt-2 border-t border-white/10">
        <span>{subtitle}</span>
        <span className="text-[#F5B800] font-semibold">Soon</span>
      </div>
    </div>
  );
};

export const GoldTrophySvg: React.FC = () => (
  <svg width="46" height="58" viewBox="0 0 46 58" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
    <defs>
      <linearGradient id="goldCup" x1="8" y1="4" x2="38" y2="44" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFE58F" />
        <stop offset="0.45" stopColor="#F5B800" />
        <stop offset="1" stopColor="#B45309" />
      </linearGradient>
    </defs>
    <path d="M12 10H6C6 19 10 24 14 25" stroke="url(#goldCup)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M34 10H40C40 19 36 24 32 25" stroke="url(#goldCup)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M12 6H34V20C34 27 29 33 23 33C17 33 12 27 12 20V6Z" fill="url(#goldCup)" />
    <rect x="20" y="33" width="6" height="10" fill="url(#goldCup)" />
    <path d="M13 43H33L35 51H11L13 43Z" fill="#78350F" />
    <rect x="11" y="51" width="24" height="3" rx="1" fill="#F5B800" />
  </svg>
);

export const SilverTrophySvg: React.FC = () => (
  <svg width="46" height="58" viewBox="0 0 46 58" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
    <defs>
      <linearGradient id="silverCup" x1="8" y1="4" x2="38" y2="44" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F8FAFC" />
        <stop offset="0.5" stopColor="#CBD5E1" />
        <stop offset="1" stopColor="#64748B" />
      </linearGradient>
    </defs>
    <path d="M12 10H6C6 19 10 24 14 25" stroke="url(#silverCup)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M34 10H40C40 19 36 24 32 25" stroke="url(#silverCup)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M12 6H34V20C34 27 29 33 23 33C17 33 12 27 12 20V6Z" fill="url(#silverCup)" />
    <rect x="20" y="33" width="6" height="10" fill="url(#silverCup)" />
    <path d="M13 43H33L35 51H11L13 43Z" fill="#334155" />
    <rect x="11" y="51" width="24" height="3" rx="1" fill="#CBD5E1" />
  </svg>
);


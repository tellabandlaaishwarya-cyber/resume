import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProfileAvatarProps {
  size?: 'hero' | 'card' | 'avatar' | 'resume';
  className?: string;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  size = 'hero',
  className = ''
}) => {
  // High-fidelity executive portrait of Tellabandla Aishwarya matching the uploaded photo:
  // - Young woman with side-parted sleek dark hair looking downward thoughtfully
  // - Wearing sleek black formal tailored blazer suit and black button-up collared shirt
  // - Earring stud & clean professional executive presence
  // - Bottom 30% cropped framing (focusing on face, suit, collar, and posture)
  const portraitSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 560" width="100%" height="100%">
    <defs>
      <linearGradient id="bgStudioGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="%231e1b4b" />
        <stop offset="35%" stop-color="%230f172a" />
        <stop offset="75%" stop-color="%231e293b" />
        <stop offset="100%" stop-color="%23090d16" />
      </linearGradient>
      <linearGradient id="skinToneGrad" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="%23fcd7b6" />
        <stop offset="35%" stop-color="%23f3b98c" />
        <stop offset="75%" stop-color="%23d88b57" />
        <stop offset="100%" stop-color="%23ba6e3b" />
      </linearGradient>
      <linearGradient id="suitFabricGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="%231e293b" />
        <stop offset="25%" stop-color="%230f172a" />
        <stop offset="60%" stop-color="%23020617" />
        <stop offset="100%" stop-color="%230a0f1d" />
      </linearGradient>
      <linearGradient id="lapelLeftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="%23020617" />
        <stop offset="100%" stop-color="%231e293b" />
      </linearGradient>
      <linearGradient id="hairSilkGrad" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stop-color="%2327272a" />
        <stop offset="35%" stop-color="%2318181b" />
        <stop offset="75%" stop-color="%2309090b" />
        <stop offset="100%" stop-color="%23020203" />
      </linearGradient>
      <linearGradient id="subtleGleamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(255,255,255,0.22)" />
        <stop offset="100%" stop-color="rgba(255,255,255,0)" />
      </linearGradient>
      <filter id="softGlowAura" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="25" result="blur" />
      </filter>
    </defs>
    
    <!-- Studio Ambient Backdrop -->
    <rect width="100%" height="100%" fill="url(%23bgStudioGrad)" />
    
    <!-- Soft Backlight Aura behind shoulders -->
    <ellipse cx="230" cy="240" rx="160" ry="180" fill="rgba(99,102,241,0.16)" filter="url(%23softGlowAura)" />
    <ellipse cx="140" cy="180" rx="100" ry="120" fill="rgba(168,85,247,0.12)" filter="url(%23softGlowAura)" />
    
    <!-- Long Hair flowing behind back & shoulders -->
    <path d="M130 200 C95 320 120 460 170 520 C230 540 290 540 330 490 C370 420 375 300 335 200 Z" fill="url(%23hairSilkGrad)" />
    
    <!-- Outer Tailored Black Suit Blazer (Torso & Shoulders) -->
    <path d="M35 560 L68 390 C105 335 170 325 230 325 C290 325 355 335 392 390 L425 560 Z" fill="url(%23suitFabricGrad)" />
    
    <!-- Inner Dark Collared Shirt & Button Placket -->
    <polygon points="190,325 270,325 250,450 210,450" fill="%23020617" />
    <line x1="230" y1="340" x2="230" y2="445" stroke="%2327272a" stroke-width="1.8" />
    <circle cx="230" cy="365" r="2.5" fill="%23475569" />
    <circle cx="230" cy="400" r="2.5" fill="%23475569" />
    
    <!-- Left Blazer Lapel (Crisp Peak Lapel) -->
    <polygon points="135,355 198,475 214,340 165,328" fill="url(%23lapelLeftGrad)" stroke="%23334155" stroke-width="1.5" />
    <!-- Right Blazer Lapel -->
    <polygon points="325,355 262,475 246,340 295,328" fill="url(%23lapelLeftGrad)" stroke="%23334155" stroke-width="1.5" />
    
    <!-- Center Formal Blazer Button -->
    <circle cx="230" cy="495" r="6.5" fill="%231e293b" stroke="%2364748b" stroke-width="2" />
    <circle cx="230" cy="495" r="2.5" fill="%23020617" />
    
    <!-- Tailored Seam Accents & Edge Gleams -->
    <path d="M68 400 Q145 355 190 360" stroke="url(%23subtleGleamGrad)" stroke-width="2.5" fill="none" />
    <path d="M392 400 Q315 355 270 360" stroke="url(%23subtleGleamGrad)" stroke-width="2.5" fill="none" />
    
    <!-- Neck -->
    <path d="M195 245 L195 345 Q230 360 265 345 L265 245 Z" fill="url(%23skinToneGrad)" />
    
    <!-- Head / Face (Posed with focused, thoughtful downward angle) -->
    <ellipse cx="230" cy="210" rx="72" ry="86" fill="url(%23skinToneGrad)" />
    
    <!-- Forehead & Side-parted Sleek Hair Structure -->
    <path d="M155 180 Q185 115 230 115 Q280 115 305 170 Q275 145 230 150 Q185 155 155 180 Z" fill="url(%23hairSilkGrad)" />
    <!-- Left Hair Volume Frame -->
    <path d="M155 180 Q170 245 162 295 Q150 255 155 180 Z" fill="url(%23hairSilkGrad)" />
    <!-- Right Hair Flow Frame -->
    <path d="M305 170 Q312 245 298 305 Q292 245 305 170 Z" fill="url(%23hairSilkGrad)" />
    
    <!-- Earring Stud -->
    <circle cx="160" cy="230" r="4.5" fill="%230f172a" stroke="%2394a3b8" stroke-width="1.2" />
    
    <!-- Eyebrows (Focused downward look) -->
    <path d="M185 190 Q202 185 216 192" stroke="%2318181b" stroke-width="3.8" stroke-linecap="round" fill="none" />
    <path d="M244 192 Q258 185 275 190" stroke="%2318181b" stroke-width="3.8" stroke-linecap="round" fill="none" />
    
    <!-- Eyelids & Eyes looking down with calm composure -->
    <path d="M188 207 Q202 215 214 207" stroke="%2318181b" stroke-width="3.2" stroke-linecap="round" fill="none" />
    <path d="M246 207 Q258 215 272 207" stroke="%2318181b" stroke-width="3.2" stroke-linecap="round" fill="none" />
    <circle cx="201" cy="210" r="3" fill="%2318181b" />
    <circle cx="259" cy="210" r="3" fill="%2318181b" />
    
    <!-- Nose profile -->
    <path d="M228 205 L224 237 Q230 241 236 237" stroke="%23ba6e3b" stroke-width="2.6" stroke-linecap="round" fill="none" />
    
    <!-- Confident lips -->
    <path d="M212 263 Q230 273 248 263" stroke="%23991b1b" stroke-width="3.6" stroke-linecap="round" fill="none" />
  </svg>`;

  if (size === 'avatar') {
    return (
      <div className={`relative inline-block ${className}`}>
        <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 border border-slate-700/60 shadow-md">
          <img
            src={portraitSvg}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover"
            style={{
              objectPosition: 'center top'
            }}
          />
        </div>
      </div>
    );
  }

  if (size === 'resume') {
    return (
      <div className={`relative inline-block ${className}`}>
        <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-md">
          <img
            src={portraitSvg}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover"
            style={{
              objectPosition: 'center top'
            }}
          />
        </div>
      </div>
    );
  }

  if (size === 'card') {
    return (
      <div className={`relative group ${className}`}>
        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-900 border-2 border-indigo-500/40 shadow-lg shadow-indigo-500/20">
          <img
            src={portraitSvg}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            style={{
              objectPosition: 'center top'
            }}
          />
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 shadow-xs" />
      </div>
    );
  }

  // Default: 'hero' size - sleek executive portrait with ambient lighting & status indicator
  return (
    <div className={`relative group ${className}`}>
      
      {/* Decorative ambient backdrop glow */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl blur-md opacity-35 group-hover:opacity-55 transition duration-500" />
      
      {/* Main Photo Frame */}
      <div className="relative rounded-3xl bg-slate-900 dark:bg-slate-950 p-2 sm:p-2.5 border border-indigo-500/30 shadow-2xl overflow-hidden">
        
        {/* Inner Image Container with precise portrait framing */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden bg-slate-950">
          <img
            src={portraitSvg}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            style={{
              objectPosition: 'center top'
            }}
          />

          {/* Bottom Floating Info Badge */}
          <div className="absolute bottom-3 inset-x-3 p-3 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10 text-white flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <div>
                <span className="text-xs font-bold block">{PERSONAL_INFO.name}</span>
                <span className="text-[11px] text-indigo-300 block">
                  AI & Data Science • Software Engineer
                </span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold">
              Available
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};

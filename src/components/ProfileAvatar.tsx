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
import profilePic from '../../assets/profilepic.jpg';

  const portraitUrl = profilePic;

  if (size === 'avatar') {
    return (
      <div className={`relative inline-block ${className}`}>
        <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 border border-slate-700/60 shadow-md">
          <img
            src={portraitUrl}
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
            src={portraitUrl}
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
            src={portraitUrl}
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
            src={portraitUrl}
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

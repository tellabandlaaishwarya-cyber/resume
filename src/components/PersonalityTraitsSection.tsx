import React from 'react';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Sparkles, 
  HeartHandshake, 
  CheckCircle2 
} from 'lucide-react';
import { PERSONALITY_TRAITS } from '../data/portfolioData';

export const PersonalityTraitsSection: React.FC = () => {
  const getTraitIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-indigo-500" />;
      case 'Target': return <Target className="w-6 h-6 text-emerald-500" />;
      case 'Clock': return <Clock className="w-6 h-6 text-amber-500" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-purple-500" />;
      default: return <HeartHandshake className="w-6 h-6 text-indigo-500" />;
    }
  };

  return (
    <section id="traits" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200 dark:border-indigo-800">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Soft Skills & Professionalism</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Personality Traits & Strengths
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-base">
            Core attributes that foster effective collaboration, continuous growth, and high-impact engineering delivery.
          </p>
        </div>

        {/* Traits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PERSONALITY_TRAITS.map((item) => (
            <div
              key={item.id}
              id={`trait-card-${item.id}`}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all hover:border-indigo-300 dark:hover:border-indigo-700/60 space-y-4 group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 group-hover:scale-105 transition-transform">
                  {getTraitIcon(item.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {item.trait}
                  </h3>
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {item.tagline}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                {item.bulletPoints.map((bp, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{bp}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

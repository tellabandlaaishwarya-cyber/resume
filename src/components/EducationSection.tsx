import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-16 lg:py-20 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200 dark:border-indigo-800">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education & Qualifications
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-base">
            Academic achievements in Artificial Intelligence, Mathematics, and Computer Science foundations.
          </p>
        </div>

        {/* Timeline / Cards */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {EDUCATION_LIST.map((edu, index) => (
            <div
              key={edu.id}
              id={`education-card-${edu.id}`}
              className="relative p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all hover:border-indigo-300 dark:hover:border-indigo-700/60 group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                
                {/* Degree & College info */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                      Step 0{index + 1}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.period}</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {edu.degree}
                  </h3>

                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-sm text-slate-600 dark:text-slate-300 font-medium">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {edu.institution}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                </div>

                {/* Score Pill */}
                <div className="sm:self-start shrink-0">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/40 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
                    <Award className="w-4 h-4 text-emerald-500" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider">Score</div>
                      <div className="text-base font-black leading-none">{edu.percentage}</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Highlights */}
              <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-2">
                {edu.highlights.map((point, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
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

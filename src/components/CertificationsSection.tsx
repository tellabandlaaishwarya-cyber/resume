import React, { useState } from 'react';
import { 
  Award, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  FileCheck, 
  Code2, 
  BrainCircuit, 
  BookOpen
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Competitive Programming', 'Data Science', 'Languages', 'Academics'];

  const filteredCerts = activeFilter === 'All'
    ? CERTIFICATIONS
    : CERTIFICATIONS.filter(c => c.category === activeFilter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Competitive Programming': return <Code2 className="w-5 h-5 text-amber-500" />;
      case 'Data Science': return <BrainCircuit className="w-5 h-5 text-blue-500" />;
      case 'Languages': return <Sparkles className="w-5 h-5 text-rose-500" />;
      case 'Academics': return <BookOpen className="w-5 h-5 text-purple-500" />;
      default: return <Award className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <section id="certifications" className="py-16 lg:py-20 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200 dark:border-indigo-800">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Certifications & Industry Training
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-base">
            Formal recognition in Data Science, Algorithmic Problem Solving, Programming Languages, and Professional English.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeFilter === cat
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/25'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              id={`cert-card-${cert.id}`}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all hover:border-indigo-300 dark:hover:border-indigo-700/60 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                
                {/* Header with Icon and Category Tag */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    {getCategoryIcon(cert.category)}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {cert.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-1">
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>Issued by {cert.issuer}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cert.description}
                </p>

              </div>

              {/* Footer Verification Badge */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Verified Credential</span>
                </span>
                <span className="text-slate-400 text-[11px]">Academic & Online</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

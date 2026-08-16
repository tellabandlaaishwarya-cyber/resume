import React from 'react';
import { 
  Code2, 
  ExternalLink, 
  Terminal, 
  BrainCircuit, 
  CheckCircle2, 
  Sparkles,
  Trophy,
  Flame,
  Binary
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const CodingStatsSection: React.FC = () => {
  return (
    <section id="coding" className="py-16 lg:py-20 bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white relative overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-amber-500/30">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Problem Solving & Competitive Coding</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Algorithmic Prowess & Training
          </h2>
          <p className="mt-3 text-slate-300 text-base">
            Dedicated problem solver with over 1150+ verified algorithmic challenges solved across global coding platforms.
          </p>
        </div>

        {/* Big Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          
          {/* CodeChef Spotlight */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-800/80 border border-amber-500/30 backdrop-blur-md relative overflow-hidden flex flex-col justify-between group hover:border-amber-500/60 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">CodeChef</h3>
                    <p className="text-xs text-amber-300">Competitive Programming</p>
                  </div>
                </div>
                <Flame className="w-6 h-6 text-amber-400 animate-bounce" />
              </div>

              <div>
                <div className="text-4xl sm:text-5xl font-black text-amber-400 tracking-tight">
                  1000+
                </div>
                <p className="text-sm font-semibold text-slate-200 mt-1">
                  Problems Successfully Solved
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Certified in Practice Sorting, Strings, Prefix Sums, and Java/C++/Python problem solving.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700/60">
              <a
                href={PERSONAL_INFO.codechefUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold shadow-md transition-all group-hover:scale-[1.02]"
              >
                <span>View Live CodeChef Profile</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* LeetCode Spotlight */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-800/80 border border-indigo-500/30 backdrop-blur-md relative overflow-hidden flex flex-col justify-between group hover:border-indigo-500/60 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400">
                    <BrainCircuit className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">LeetCode</h3>
                    <p className="text-xs text-indigo-300">Data Structures & Algo</p>
                  </div>
                </div>
                <Code2 className="w-6 h-6 text-indigo-400" />
              </div>

              <div>
                <div className="text-4xl sm:text-5xl font-black text-indigo-400 tracking-tight">
                  150+
                </div>
                <p className="text-sm font-semibold text-slate-200 mt-1">
                  Problems Solved & Analyzed
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Deep focus on arrays, two pointers, hashing, binary search, recursion, and linked lists.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700/60">
              <div className="flex items-center gap-2 text-xs text-indigo-300 font-medium bg-indigo-950/50 p-2.5 rounded-xl border border-indigo-800/50">
                <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Consistent daily DSA problem practice</span>
              </div>
            </div>
          </div>

          {/* Smart Interviews Program */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-800/80 border border-purple-500/30 backdrop-blur-md relative overflow-hidden flex flex-col justify-between group hover:border-purple-500/60 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
                    <Binary className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">Smart Interviews</h3>
                    <p className="text-xs text-purple-300">Industry Training</p>
                  </div>
                </div>
                <Trophy className="w-6 h-6 text-purple-400" />
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-black text-purple-300 tracking-tight">
                  DSA Program
                </div>
                <p className="text-sm font-semibold text-slate-200 mt-1">
                  Intensive Coding Curriculum
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Rigorous hands-on coding drills covering tree traversals, graphs, dynamic programming, and complexity optimization.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700/60">
              <div className="flex items-center gap-2 text-xs text-purple-300 font-medium bg-purple-950/50 p-2.5 rounded-xl border border-purple-800/50">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Certified & Completed Program</span>
              </div>
            </div>
          </div>

        </div>

        {/* Mastered Problem Topics Pills */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-800/40 border border-slate-700/60 backdrop-blur-xs">
          <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Mastered Algorithmic Paradigms & Patterns</span>
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {[
              { name: 'Practice Sorting (Merge, Quick, Custom)', tag: 'Certified' },
              { name: 'Practice String Parsing & Matching', tag: 'Certified' },
              { name: 'Prefix Sum & 2D Range Queries', tag: 'Certified' },
              { name: 'Arrays & Two Pointers', tag: 'Expert' },
              { name: 'Hash Maps & Sliding Window', tag: 'Advanced' },
              { name: 'Binary Search & Monotonic Spaces', tag: 'Advanced' },
              { name: 'Recursion & Backtracking', tag: 'Proficient' },
              { name: 'Object-Oriented Design in JAVA', tag: 'Advanced' },
              { name: 'Relational SQL Joins & Aggregations', tag: 'Proficient' }
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs sm:text-sm text-slate-200"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{item.name}</span>
                <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Copy, 
  Check, 
  Code2, 
  Sparkles, 
  Award, 
  BrainCircuit, 
  ArrowRight,
  Download,
  Terminal,
  Crop
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="about" className="pt-8 pb-16 lg:pt-14 lg:pb-24 relative overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-violet-500/10 dark:bg-violet-500/15 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Intro & Details */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Chip */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/60 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Software Engineering & AI Roles</span>
            </div>

            {/* Main Header */}
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400">{PERSONAL_INFO.name}</span>
              </h1>
              <p className="mt-2 text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-300">
                {PERSONAL_INFO.title}
              </p>
              <p className="text-sm font-normal text-indigo-600 dark:text-indigo-400">
                {PERSONAL_INFO.role} • Ashoka Women's Engineering College (2023–2027)
              </p>
            </div>

            {/* Career Objective Box */}
            <div className="p-5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 backdrop-blur-xs shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Career Objective</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {PERSONAL_INFO.careerObjective}
              </p>
            </div>

            {/* Quick Contact & Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              
              {/* Email Pill */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`} 
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 truncate"
                  title="Send Email"
                >
                  <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                </a>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Phone Pill */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <a 
                  href={`tel:${PERSONAL_INFO.phone}`} 
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400"
                  title="Call Phone"
                >
                  <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{PERSONAL_INFO.formattedPhone}</span>
                </a>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="Copy phone"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* CodeChef Profile Link */}
              <a
                href={PERSONAL_INFO.codechefUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 dark:bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 hover:bg-amber-500/15 transition-colors group"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Code2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <div className="truncate">
                    <span className="text-xs font-bold block">CodeChef Profile</span>
                    <span className="text-[11px] text-amber-600 dark:text-amber-400 truncate block">
                      @{PERSONAL_INFO.codechefUsername}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Location Pill */}
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-slate-700 dark:text-slate-200">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span className="text-xs sm:text-sm font-medium">{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-md shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:-translate-y-0.5"
              >
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-all hover:-translate-y-0.5 shadow-xs"
              >
                <span>View Projects (Netflix Clone)</span>
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Download className="w-4 h-4 text-indigo-500" />
                <span>Resume View / Print</span>
              </button>
            </div>

          </div>

          {/* Right Column: Interactive Profile Photo & Achievements Card */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Featured Portrait with 30% Bottom Crop */}
            <ProfileAvatar size="hero" />

            {/* Key Metrics & Highlights Box */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Key Academic & Coding Highlights
                  </h3>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                  Active
                </span>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                
                {/* CodeChef Stats */}
                <div className="p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/20">
                  <div className="flex items-center justify-between text-amber-600 dark:text-amber-400 mb-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider">CodeChef</span>
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {PERSONAL_INFO.codechefProblemsCount}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Problems Solved
                  </p>
                </div>

                {/* LeetCode Stats */}
                <div className="p-3.5 rounded-2xl bg-indigo-500/10 dark:bg-indigo-950/30 border border-indigo-500/20">
                  <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400 mb-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider">LeetCode</span>
                    <BrainCircuit className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    {PERSONAL_INFO.leetcodeProblemsCount}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    DSA Challenges
                  </p>
                </div>

                {/* Academic CGPA */}
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/20">
                  <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 mb-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider">B.Tech CGPA</span>
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    8.39<span className="text-xs text-slate-500 font-normal">/10</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Top Tier Score
                  </p>
                </div>

                {/* Training Specialization */}
                <div className="p-3.5 rounded-2xl bg-purple-500/10 dark:bg-purple-950/30 border border-purple-500/20">
                  <div className="flex items-center justify-between text-purple-600 dark:text-purple-400 mb-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider">Training</span>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                    Smart Interviews
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    DSA Specialization
                  </p>
                </div>

              </div>

              {/* Core Focus Tech Tags */}
              <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {['JAVA', 'Data Structures', 'Algorithms', 'SQL', 'HTML & CSS', 'JavaScript', 'Tailwind', 'Git'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-200/60 dark:border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

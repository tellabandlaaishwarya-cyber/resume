import React, { useState } from 'react';
import { 
  Tv, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  Play, 
  Layers, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Database,
  Code2
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { NetflixPreviewModal } from './NetflixPreviewModal';

export const ProjectsSection: React.FC = () => {
  const [isNetflixModalOpen, setIsNetflixModalOpen] = useState(false);
  const netflixProject = PROJECTS[0];

  return (
    <section id="projects" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200 dark:border-indigo-800">
            <Tv className="w-3.5 h-3.5" />
            <span>Featured Software Engineering Project</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Key Development Projects
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-base">
            Hands-on implementation of responsive web architecture, REST API integration, and user-centric frontend experiences.
          </p>
        </div>

        {/* Netflix Project Feature Card */}
        <div className="relative rounded-3xl bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          
          {/* Top Banner Accent */}
          <div className="h-2 w-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500" />

          <div className="p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Project Info */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-red-600/10 text-red-600 dark:text-red-400 text-xs font-extrabold tracking-wide uppercase border border-red-600/20">
                  Featured Project
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-slate-700">
                  {netflixProject.category}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                  {netflixProject.title}
                </h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {netflixProject.description}
                </p>
              </div>

              {/* Problem & Purpose Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Objective & Technical Mastery</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  The main goal of this project is to improve frontend development skills, understand end-to-end REST API integration, and master responsive styling across multiple device form-factors.
                </p>
              </div>

              {/* Key Features Bullet Points */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Core Architectural Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {netflixProject.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies List */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {netflixProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  id="launch-netflix-demo-btn"
                  onClick={() => setIsNetflixModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold shadow-lg shadow-red-600/30 transition-all hover:scale-105"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Launch Live Interactive Simulation</span>
                </button>

                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <Monitor className="w-3.5 h-3.5" />
                  <Tablet className="w-3.5 h-3.5" />
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>100% Mobile & Desktop Responsive</span>
                </div>
              </div>

            </div>

            {/* Right Column: Visual Mockup / Interactive Trigger */}
            <div className="lg:col-span-5">
              <div 
                onClick={() => setIsNetflixModalOpen(true)}
                className="group relative rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-800 p-6 sm:p-8 cursor-pointer shadow-2xl transition-all duration-300 hover:border-red-500/80 hover:shadow-red-500/10"
              >
                {/* Mockup Header */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="font-mono text-zinc-400 text-[11px]">netflix-clone.app</span>
                </div>

                {/* Simulated Screen */}
                <div className="pt-4 space-y-4">
                  <div className="relative rounded-2xl overflow-hidden h-44 bg-zinc-900 flex items-end p-4">
                    <img 
                      src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop" 
                      alt="Netflix Clone Preview"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                      referrerPolicy="no-referrer"
                    />
                    <div className="relative z-10 space-y-1">
                      <span className="text-[10px] font-black text-red-500 uppercase tracking-widest block">Trending Now</span>
                      <h5 className="text-base font-black text-white">Interstellar: Beyond Dimensions</h5>
                      <div className="flex items-center gap-2 text-[10px] text-zinc-300">
                        <span>★ 8.7</span>
                        <span>•</span>
                        <span>2024</span>
                        <span>•</span>
                        <span>Sci-Fi</span>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal mini rows */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-zinc-400">Popular on Netflix</div>
                    <div className="grid grid-cols-3 gap-2">
                      {['Cyberpunk Syndicate', 'Shadow Velocity', 'Inception Protocol'].map((title, i) => (
                        <div key={i} className="h-16 rounded-xl bg-zinc-900 border border-zinc-800 p-2 flex flex-col justify-end">
                          <span className="text-[9px] font-bold text-zinc-300 truncate">{title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Overlay Prompt */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl shadow-red-600/50 mb-2 transform group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </div>
                  <span className="text-white text-sm font-bold">Click to Experience Live Demo</span>
                  <span className="text-zinc-300 text-xs mt-0.5">Explore TMDB API simulation</span>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Modal */}
      <NetflixPreviewModal
        isOpen={isNetflixModalOpen}
        onClose={() => setIsNetflixModalOpen(false)}
      />
    </section>
  );
};

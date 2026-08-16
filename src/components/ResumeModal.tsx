import React from 'react';
import { 
  X, 
  Printer, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  GraduationCap, 
  Code2, 
  Award, 
  Tv, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_LIST, SKILL_CATEGORIES, CERTIFICATIONS, PROJECTS, PERSONALITY_TRAITS } from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[94vh]">
        
        {/* Modal Top Bar (Hidden on print) */}
        <div className="no-print sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              Resume Document View
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">
              (Ready to Print / Save as PDF)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet Content */}
        <div className="overflow-y-auto flex-1 p-6 sm:p-10 lg:p-12 space-y-8 print-page bg-white dark:bg-slate-900 print:text-black">
          
          {/* Header with Photo & Details */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="shrink-0">
              <ProfileAvatar size="resume" showCustomizerButton={false} />
            </div>

            <div className="flex-1 text-center sm:text-left space-y-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase print:text-black">
                {PERSONAL_INFO.name}
              </h1>
              
              <p className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 print:text-indigo-800">
                {PERSONAL_INFO.title} • {PERSONAL_INFO.role}
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-y-1 gap-x-4 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 print:text-gray-800">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{PERSONAL_INFO.formattedPhone}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{PERSONAL_INFO.email}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>
                <span>•</span>
                <a 
                  href={PERSONAL_INFO.codechefUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-indigo-600 dark:text-indigo-400 font-bold underline"
                >
                  CodeChef Profile (1000+ Solved)
                </a>
              </div>
            </div>
          </div>

          {/* Career Objective */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-900 border-b border-indigo-100 dark:border-indigo-950 pb-1">
              Career Objective
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed print:text-gray-900">
              {PERSONAL_INFO.careerObjective}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-900 border-b border-indigo-100 dark:border-indigo-950 pb-1">
              Education
            </h2>
            <div className="space-y-3">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm gap-1">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white print:text-black">{edu.institution}</span>
                    <span className="block text-xs text-slate-600 dark:text-slate-400 print:text-gray-800">{edu.degree}</span>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 print:text-black">{edu.percentage}</span>
                    <span className="block text-xs text-slate-500 print:text-gray-600">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-900 border-b border-indigo-100 dark:border-indigo-950 pb-1">
              Technical Skills
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              <div>
                <strong className="text-slate-900 dark:text-white print:text-black">Programming Languages: </strong>
                <span className="text-slate-700 dark:text-slate-300 print:text-gray-800">JAVA, SQL, Python, C++</span>
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white print:text-black">Web Technologies: </strong>
                <span className="text-slate-700 dark:text-slate-300 print:text-gray-800">HTML5, CSS3, JavaScript (ES6+), Tailwind CSS, Responsive Design</span>
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white print:text-black">Core Skills: </strong>
                <span className="text-slate-700 dark:text-slate-300 print:text-gray-800">Data Structures & Algorithms, Problem Solving, Object Oriented Design, Relational Databases</span>
              </div>
              <div>
                <strong className="text-slate-900 dark:text-white print:text-black">Tools & Platforms: </strong>
                <span className="text-slate-700 dark:text-slate-300 print:text-gray-800">VS Code, GitHub, MS Excel, MS Word, MS PowerPoint</span>
              </div>
            </div>
          </div>

          {/* Training Attended & Coding Track Record */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-900 border-b border-indigo-100 dark:border-indigo-950 pb-1">
              Training & Competitive Coding Highlights
            </h2>
            <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-gray-800">
              <li><strong>SMART INTERVIEWS:</strong> Data Structures & Algorithms Training Program completed.</li>
              <li><strong>CodeChef:</strong> Solved <strong>1000+</strong> algorithmic challenges with verified certifications.</li>
              <li><strong>LeetCode:</strong> Solved <strong>150+</strong> coding problems spanning Arrays, Two Pointers, Trees, and DP.</li>
            </ul>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-900 border-b border-indigo-100 dark:border-indigo-950 pb-1">
              Projects
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex items-baseline justify-between">
                <span className="font-bold text-slate-900 dark:text-white print:text-black">Netflix Clone</span>
                <span className="text-xs text-slate-500">Frontend & REST API</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 print:text-gray-800 leading-relaxed">
                A movie streaming platform inspired by Netflix. Users can browse movies and TV shows in categories like Trending, Popular, and Top Rated. Integrated TMDB API to fetch real-time movie data with a fully responsive UI across mobile, tablet, and desktop viewports.
              </p>
              <div className="text-[11px] text-slate-500 font-mono">
                Tech Stack: HTML5, CSS3, JavaScript (ES6+), TMDB REST API, LocalStorage, Responsive Grid
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-900 border-b border-indigo-100 dark:border-indigo-950 pb-1">
              Certifications
            </h2>
            <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-gray-800">
              <li><strong>Data Science and Data Preparation</strong> — Mind Luster</li>
              <li><strong>CodeChef Certified:</strong> Practice Sorting, Practice String, Practice Prefix Sum Problems</li>
              <li><strong>CodeChef Certified:</strong> Python, C++, Java Programming Languages</li>
              <li><strong>English Language for Competitive Exams</strong> — NPTEL</li>
            </ul>
          </div>

          {/* Personality Traits */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-900 border-b border-indigo-100 dark:border-indigo-950 pb-1">
              Personality Traits & Core Strengths
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-gray-800">
              <div><strong>• Growth Mindset:</strong> Open to learning and improving through feedback.</div>
              <div><strong>• Problem Solving:</strong> Approaches challenges with structured solutions.</div>
              <div><strong>• Time Management:</strong> Ability to meet deadlines under pressure.</div>
              <div><strong>• Adaptability:</strong> Comfortable with rapid change and new frameworks.</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

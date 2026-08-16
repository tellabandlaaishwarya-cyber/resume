/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { CodingStatsSection } from './components/CodingStatsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { PersonalityTraitsSection } from './components/PersonalityTraitsSection';
import { ContactSection } from './components/ContactSection';
import { AdminPortalSection } from './components/AdminPortalSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';
import { ContactResponse } from './types';
import { getStoredResponses } from './utils/storage';

export default function App() {
  // Theme management with dark mode default or localStorage persistence
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem('portfolio_theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return true;
    }
  });

  // Contact responses state synced with Chrome localStorage
  const [responses, setResponses] = useState<ContactResponse[]>(() => getStoredResponses());
  
  // Resume modal visibility
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Sync theme changes to HTML element
  useEffect(() => {
    try {
      if (darkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('portfolio_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('portfolio_theme', 'light');
      }
    } catch (e) {
      console.error(e);
    }
  }, [darkMode]);

  const handleResponseAdded = (newResp: ContactResponse) => {
    setResponses((prev) => [newResp, ...prev.filter(r => r.id !== newResp.id)]);
  };

  const handleResponsesUpdate = (updated: ContactResponse[]) => {
    setResponses(updated);
  };

  const unreadCount = responses.filter((r) => !r.read).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      
      {/* Sticky Navigation Bar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenResume={() => setIsResumeOpen(true)}
        unreadCount={unreadCount}
      />

      {/* Main Content Sections with Proper HTML container tags */}
      <main className="flex-1">
        
        {/* Section: About & Hero */}
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* Section: Education */}
        <EducationSection />

        {/* Section: Technical & Core Skills */}
        <SkillsSection />

        {/* Section: Competitive Coding & Training Stats */}
        <CodingStatsSection />

        {/* Section: Key Projects (Netflix Clone) */}
        <ProjectsSection />

        {/* Section: Certifications */}
        <CertificationsSection />

        {/* Section: Personality Traits */}
        <PersonalityTraitsSection />

        {/* Section: Contact Me Form & Direct Info */}
        <ContactSection onResponseAdded={handleResponseAdded} />

        {/* Section: Admin Login / Responses Management Portal */}
        <AdminPortalSection
          responses={responses}
          onResponsesUpdate={handleResponsesUpdate}
        />

      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Printable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}

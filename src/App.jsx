import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('yr-theme') || 'light';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('yr-theme', theme);
  }, [theme]);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2600);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
    showToast(`Copied ${PORTFOLIO_DATA.profile.email} to clipboard`);
  }, [showToast]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        resumeUrl={PORTFOLIO_DATA.profile.resumeUrl}
      />

      <main>
        <Hero
          profile={PORTFOLIO_DATA.profile}
          onCopyEmail={handleCopyEmail}
        />
        <About about={PORTFOLIO_DATA.about} />
        <Experience experience={PORTFOLIO_DATA.experience} />
        <Skills skillCategories={PORTFOLIO_DATA.skillCategories} />
        <Projects projects={PORTFOLIO_DATA.projects} />
        <Certifications
          certifications={PORTFOLIO_DATA.certifications}
          coursework={PORTFOLIO_DATA.notableCoursework}
        />
        <Contact
          profile={PORTFOLIO_DATA.profile}
          onCopyEmail={handleCopyEmail}
          onNotify={showToast}
        />
      </main>

      <Footer name={PORTFOLIO_DATA.profile.name} />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        profile={PORTFOLIO_DATA.profile}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={handleCopyEmail}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-[var(--accent-border)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

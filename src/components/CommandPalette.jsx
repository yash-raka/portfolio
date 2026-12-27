import React, { useState, useEffect } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Sun,
  Moon,
} from 'lucide-react';

export default function CommandPalette({
  isOpen,
  onClose,
  profile,
  theme,
  onToggleTheme,
  onCopyEmail,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'home',
      label: 'Go to Hero / Overview',
      group: 'Navigate',
      icon: ArrowRight,
      run: () => {
        document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'about',
      label: 'Go to About & Education',
      group: 'Navigate',
      icon: ArrowRight,
      run: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'experience',
      label: 'Go to Experience & Highlights',
      group: 'Navigate',
      icon: ArrowRight,
      run: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'skills',
      label: 'Go to Technical Skills',
      group: 'Navigate',
      icon: ArrowRight,
      run: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'projects',
      label: 'Go to Featured Projects',
      group: 'Navigate',
      icon: ArrowRight,
      run: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'certifications',
      label: 'Go to Verified Certifications',
      group: 'Navigate',
      icon: ArrowRight,
      run: () => {
        document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'copy-email',
      label: `Copy Email (${profile.email})`,
      group: 'Quick Actions',
      icon: Copy,
      run: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      id: 'resume',
      label: 'Download Resume (PDF)',
      group: 'Quick Actions',
      icon: FileDown,
      run: () => {
        window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'github',
      label: 'Open GitHub Profile',
      group: 'External',
      icon: Github,
      run: () => {
        window.open(profile.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'linkedin',
      label: 'Open LinkedIn Profile',
      group: 'External',
      icon: Linkedin,
      run: () => {
        window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      group: 'Preferences',
      icon: theme === 'dark' ? Sun : Moon,
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
    >
      <div
        className="surface-card w-full max-w-lg overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or section..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-alt)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-xs text-[var(--text-muted)]">
              No matching commands found.
            </p>
          ) : (
            filtered.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={action.run}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent-primary)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[var(--accent-primary)]" />
                    {action.label}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {action.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

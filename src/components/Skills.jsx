import React, { useState } from 'react';
import { Cloud, Code2, Cpu, Database, Layers } from 'lucide-react';

const CATEGORY_ICONS = {
  'cloud-devops': Cloud,
  languages: Code2,
  fullstack: Layers,
  'core-cs': Cpu,
  databases: Database,
};

export default function Skills({ skillCategories }) {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="bg-[var(--bg-alt)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              03 // Tech Stack
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="mt-2 text-base text-[var(--text-secondary)]">
              Core languages, cloud platforms, DevOps tooling, and CS fundamentals.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedId === 'all'
                  ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              All Stacks
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedId === cat.id
                    ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {visibleCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            const isFullWidth = selectedId === 'all' && cat.id === 'cloud-devops';
            return (
              <div
                key={cat.id}
                className={`surface-card rounded-2xl p-6 sm:p-7 ${
                  isFullWidth ? 'md:col-span-2' : ''
                }`}
              >
                <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[var(--bg-alt)] px-2.5 py-1 text-xs font-semibold text-[var(--text-muted)]">
                    {cat.items.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-primary)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { GraduationCap, Cloud, Layers, Code2, Cpu } from 'lucide-react';

const PILLAR_ICONS = {
  cloud: Cloud,
  devops: Layers,
  fullstack: Code2,
  ai: Cpu,
};

export default function About({ about }) {
  return (
    <section id="about" className="bg-[var(--bg-alt)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            01 // Overview
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Academic foundation, cloud engineering mindset, and the systems I focus on building.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Bento: Narrative + Education */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-2xl border-l-4 border-l-[var(--accent-primary)] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    Education · {about.education.period}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
                    {about.education.degree}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {about.education.specialization}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {about.education.institution}
                  </p>
                  <div className="mt-3 inline-flex items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    CGPA: {about.education.cgpa}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bento: 3 Core Pillars */}
          <div className="grid gap-4 lg:col-span-7">
            {about.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Code2;
              return (
                <div
                  key={pillar.id}
                  className="surface-card flex items-start gap-4 rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

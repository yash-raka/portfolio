import React from 'react';
import {
  FileDown,
  ArrowRight,
  MapPin,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';

export default function Hero({ profile, onCopyEmail }) {

  return (
    <section
      id="home"
      className="bg-dot-matrix relative overflow-hidden border-b border-[var(--border-subtle)] py-16 sm:py-22 lg:py-28"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[var(--accent-primary)] opacity-[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[var(--accent-secondary)] opacity-[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7">
            {/* Status Pill */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-primary)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>{profile.statusText}</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="font-mono text-[11px]">{profile.graduationYear}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              Hi, I&apos;m <span className="gradient-text">{profile.name}</span>.
              <span className="mt-2 block text-2xl font-bold text-[var(--text-secondary)] sm:text-3xl">
                {profile.roleTitle}
              </span>
            </h1>

            <p className="mt-4 font-mono text-xs font-medium text-[var(--accent-primary)] sm:text-sm">
              {profile.roleSubtitle}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.summary}
            </p>

            {/* Primary CTA Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-primary-hover)]"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
                Copy Email
              </button>
            </div>

            {/* Social & Location Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {profile.location}
              </span>
              <span aria-hidden="true">·</span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>

            {/* Key Recruiter Metric */}
            <div className="mt-8 flex flex-wrap gap-4">
              {profile.keyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="surface-card flex items-center gap-4 rounded-xl px-5 py-3.5"
                >
                  <div className="font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="border-l border-[var(--border-subtle)] pl-4">
                    <div className="text-xs font-semibold text-[var(--accent-primary)]">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      {metric.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Circular Profile Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative">
              {/* Soft Ambient Accent Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-secondary)] opacity-20 blur-2xl"
              />
              {/* Circular Frame */}
              <div className="relative h-64 w-64 rounded-full bg-gradient-to-tr from-[var(--accent-primary)] via-[var(--accent-border)] to-[var(--accent-secondary)] p-1 shadow-[var(--shadow-hover)] sm:h-76 sm:w-76 lg:h-[340px] lg:w-[340px]">
                <div className="h-full w-full overflow-hidden rounded-full bg-[var(--bg-surface)] p-1">
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name} portrait`}
                    className="h-full w-full rounded-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

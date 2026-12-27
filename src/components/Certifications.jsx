import React from 'react';
import { Award, ExternalLink, BookOpen } from 'lucide-react';

export default function Certifications({ certifications, coursework }) {
  return (
    <section id="certifications" className="bg-[var(--bg-alt)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            05 // Credentials
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Verified <span className="gradient-text">Certifications</span>
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Industry-recognized cloud credentials and specialized technical coursework.
          </p>
        </div>

        {/* Cloud Certifications */}
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent-primary)]">
                    <Award className="h-3.5 w-3.5" />
                    {cert.badge}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {cert.validity}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{cert.issuer}</p>
              </div>

              <div className="mt-4 pt-3">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Verify Digital Badge
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Notable Coursework */}
        <div className="mt-10">
          <h3 className="font-display mb-4 flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
            <BookOpen className="h-4 w-4 text-[var(--accent-primary)]" />
            Notable Technical Coursework
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {coursework.map((course) => (
              <a
                key={course.name}
                href={course.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card group flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <h4 className="font-display text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                    {course.name}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {course.issuer}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)]">
                  View Certificate
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

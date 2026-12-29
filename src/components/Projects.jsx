import React, { useState } from 'react';
import { ExternalLink, Code2, Layers, X, CheckCircle2, ArrowUpRight, Image as ImageIcon } from 'lucide-react';

const CATEGORIES = ['All', 'Cloud & DevOps', 'Full-Stack', 'AI & Security'];

function VisualCard({ visual }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-3 py-2">
        <span className="text-xs font-semibold text-[var(--text-primary)]">{visual.title}</span>
        <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
          {visual.role}
        </span>
      </div>
      {!imgError ? (
        <img
          src={visual.src}
          alt={visual.title}
          onError={() => setImgError(true)}
          className="h-44 w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-44 flex-col items-center justify-center gap-1.5 px-4 text-center">
          <ImageIcon className="h-6 w-6 text-[var(--text-muted)]" />
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {visual.title}
          </span>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            Drop {visual.filename} in public/assets/projects/
          </span>
        </div>
      )}
    </div>
  );
}

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              04 // Engineering Work
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="mt-2 text-base text-[var(--text-secondary)]">
              Cloud-native deployments, automated DevSecOps pipelines, and full-stack platforms.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === cat
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid items-start gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const heroVisual = project.visuals?.[0];
            return (
              <article
                key={project.id}
                className="surface-card flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                <div>
                  {heroVisual && (
                    <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-alt)]">
                      <img
                        src={heroVisual.src}
                        alt={project.title}
                        className="h-48 w-full object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="rounded-md bg-[var(--accent-indigo-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--accent-primary)]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    {project.highlights?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.highlights.map((hl) => (
                          <span
                            key={hl}
                            className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                          >
                            <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                            {hl}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-[var(--border-subtle)] px-6 py-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-[var(--bg-alt)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 6 && (
                      <span className="rounded bg-[var(--bg-alt)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        +{project.technologies.length - 6}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Inspect Architecture
                    </button>

                    <div className="flex items-center gap-2">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live
                        </a>
                      )}
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          Code
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Architecture Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="surface-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-alt)] hover:text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
              {activeProject.category}
            </span>

            <h3
              id="modal-project-title"
              className="font-display mt-3 text-2xl font-extrabold text-[var(--text-primary)]"
            >
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[var(--accent-primary)]">
              {activeProject.subtitle}
            </p>

            <div className="mt-5 space-y-5">
              {/* About the Project */}
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  About the Project
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeProject.aboutProject || activeProject.description}
                </p>
              </div>

              {/* Architecture & What I Built */}
              {activeProject.architectureBreakdown ? (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4 sm:p-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    Architecture &amp; What I Built
                  </h4>
                  <ul className="mt-3 space-y-3">
                    {activeProject.architectureBreakdown.map((item) => (
                      <li key={item.label} className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        <strong className="font-semibold text-[var(--text-primary)]">
                          {item.label}:{' '}
                        </strong>
                        {item.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    Architecture &amp; Implementation
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeProject.architectureDetails}
                  </p>
                </div>
              )}

              {/* Key Engineering Highlights */}
              {activeProject.engineeringHighlights && (
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Key Engineering Highlights
                  </h4>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                    {activeProject.engineeringHighlights.map((hl) => (
                      <div
                        key={hl.label}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                      >
                        <div className="text-xs font-bold text-[var(--accent-primary)]">
                          {hl.label}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {hl.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Visuals Gallery */}
              {activeProject.visuals && (
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Pipeline &amp; System Visuals
                  </h4>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    {activeProject.visuals.map((v) => (
                      <VisualCard key={v.filename} visual={v} />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Tech Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-alt)]"
              >
                Close
              </button>
              {activeProject.demoUrl && (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {activeProject.codeUrl && (
                <a
                  href={activeProject.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
                >
                  View Repository
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

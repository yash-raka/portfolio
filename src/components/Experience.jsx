import React, { useState } from 'react';
import { Briefcase, Award, Server, ShieldCheck, CheckCircle2, Images, X } from 'lucide-react';

const HIGHLIGHT_ICONS = {
  hackathon: Award,
  elp: Server,
  certs: ShieldCheck,
};

export default function Experience({ experience }) {
  const { primary, highlights } = experience;
  const [galleryItem, setGalleryItem] = useState(null);

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            02 // Track Record
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Experience &amp; <span className="gradient-text">Highlights</span>
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Hands-on software engineering training, competitive hackathons, and cloud fieldwork.
          </p>
        </div>

        {/* Primary Experience Card */}
        <div className="surface-card relative rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {primary.role}
                  </h3>
                  <span className="rounded-full bg-[var(--accent-indigo-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                    {primary.type}
                  </span>
                </div>
                <p className="mt-1 text-base font-semibold text-[var(--accent-primary)]">
                  {primary.organization}
                </p>
              </div>
            </div>

            <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)]">
              {primary.period}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {primary.summary}
          </p>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {primary.contributions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {primary.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="mt-6 grid items-start gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.id] || Award;
            return (
              <div key={item.id} className="surface-card flex flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    {item.photos?.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setGalleryItem(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white"
                      >
                        <Images className="h-3.5 w-3.5" />
                        {item.photos.length} Photos
                      </button>
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
                    {item.meta}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                {item.photos?.length > 0 && (
                  <div
                    className={`mt-4 grid gap-2 border-t border-[var(--border-subtle)] pt-4 ${
                      item.photos.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                    }`}
                  >
                    {item.photos.map((photo) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setGalleryItem(item)}
                        className="group overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-alt)] p-1"
                        title={photo.caption}
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className={`h-16 w-full transition-transform duration-200 group-hover:scale-105 ${
                            item.photoFit === 'contain' ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Photo Gallery Modal */}
      {galleryItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setGalleryItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
        >
          <div
            className="surface-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setGalleryItem(null)}
              aria-label="Close gallery"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-alt)] hover:text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              {galleryItem.meta}
            </span>
            <h3
              id="gallery-modal-title"
              className="font-display mt-1 text-2xl font-extrabold text-[var(--text-primary)]"
            >
              {galleryItem.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {galleryItem.description}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {galleryItem.photos.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)]"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className={`h-56 w-full ${
                      galleryItem.photoFit === 'contain' ? 'object-contain p-4' : 'object-cover'
                    }`}
                  />
                  <figcaption className="px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

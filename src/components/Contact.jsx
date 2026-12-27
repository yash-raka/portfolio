import React, { useState } from 'react';
import { Mail, Copy, Linkedin, Github, FileDown, Send, MapPin } from 'lucide-react';

export default function Contact({ profile, onCopyEmail, onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    setError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email client with the message pre-filled.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            06 // Connect
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Open to Software Engineering, Cloud, and DevOps internships or full-time roles.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Direct Channels
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Fastest ways for recruiters and hiring teams to reach me.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span className="font-mono text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                      {profile.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)] shadow-xs hover:bg-[var(--accent-soft)]"
                  >
                    <Copy className="h-3 w-3" />
                    Copy
                  </button>
                </div>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-3 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {profile.linkedinDisplay}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">↗</span>
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-3 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {profile.githubDisplay}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">↗</span>
                </a>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  {profile.location}
                </span>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  Resume PDF
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="surface-card rounded-2xl p-6 sm:p-8" noValidate>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Have an opportunity or technical question? Drop a quick note below.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-primary)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-primary)]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share role details, interview availability, or project inquiry..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent-primary)]"
                />
              </div>

              {error && (
                <p className="mt-3 text-xs font-medium text-rose-500" role="alert">
                  {error}
                </p>
              )}

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-primary-hover)]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

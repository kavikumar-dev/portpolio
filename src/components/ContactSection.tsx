import { FormEvent, useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  onCopy: (value: string, label: string) => void;
  onShowToast: (msg: string) => void;
}

export function ContactSection({ onCopy, onShowToast }: ContactSectionProps) {
  const { personal } = portfolioData;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyItem = (key: string, value: string, label: string) => {
    onCopy(value, label);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill out your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onShowToast('Message received! You can also reach me directly via email.');
    setName('');
    setEmail('');
    setMessage('');
  };

  const quickChannels = [
    {
      key: 'email',
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      external: false,
      icon: <Mail className="h-4 w-4 text-cyan-500" />,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: personal.phone,
      icon: <Phone className="h-4 w-4 text-emerald-500" />,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: personal.linkedinUrl,
      href: personal.linkedinUrl,
      external: true,
      icon: <Linkedin className="h-4 w-4 text-indigo-500" />,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: personal.githubUrl,
      href: personal.githubUrl,
      external: true,
      icon: <Github className="h-4 w-4 text-zinc-400" />,
    },
  ];

  return (
    <>
      <section
        id="contact"
        className="scroll-mt-20 border-t border-zinc-200/80 py-20 dark:border-zinc-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Quick-Connect Channels */}
            <div className="min-w-0 lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                <Mail className="h-3.5 w-3.5" />
                <span>Recruiter Quick-Connect</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Let&apos;s Build Together
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Actively interviewing for Software Developer / Full-Stack Engineer roles (Class of 2027). Reach out directly via email, LinkedIn, GitHub, or send a note below.
              </p>

              <div className="mt-6 space-y-3">
                {quickChannels.map((ch) =>
                  ch.href ? (
                    <a
                      key={ch.key}
                      href={ch.href}
                      target={ch.external ? '_blank' : undefined}
                      rel={ch.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white/80 px-4 py-3 transition-colors hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-cyan-500/40"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                          {ch.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="font-mono text-[11px] text-zinc-500">{ch.label}</div>
                          <div className="truncate font-mono text-xs font-medium text-zinc-900 group-hover:text-cyan-600 dark:text-zinc-100 dark:group-hover:text-cyan-400">
                            {ch.value}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors group-hover:border-cyan-500/40 group-hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:group-hover:text-cyan-400">
                        Open
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>
                  ) : (
                    <div
                      key={ch.key}
                      className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white/80 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/50"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                          {ch.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="font-mono text-[11px] text-zinc-500">{ch.label}</div>
                          <div className="truncate font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                            {ch.value}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyItem(ch.key, ch.value, ch.label)}
                        aria-label={`Copy ${ch.label}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:text-cyan-400"
                      >
                        {copiedKey === ch.key ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="min-w-0 lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-zinc-200 bg-white/85 p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, interview availability, or project feedback..."
                    className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>

                {error && (
                  <p role="alert" className="mt-3 font-mono text-xs text-rose-500">
                    {error}
                  </p>
                )}

                {submitted && !error && (
                  <p className="mt-3 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    ✓ Message sent! Thank you for reaching out.
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${personal.email}?subject=Opportunity%20for%20${encodeURIComponent(personal.name)}`}
                    className="font-mono text-xs text-zinc-500 underline-offset-4 hover:text-cyan-500 hover:underline"
                  >
                    Prefer mail client? Open mailto ↗
                  </a>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm shadow-cyan-500/20 transition-all hover:bg-cyan-400"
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

      {/* Footer */}
      <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="font-mono">
            Built by <span className="font-semibold text-zinc-800 dark:text-zinc-200">{personal.name}</span> • React, TypeScript, Tailwind CSS &amp; Framer Motion
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-cyan-400"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}

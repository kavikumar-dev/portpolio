import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { InteractiveTerminal } from './InteractiveTerminal';

interface HeroProps {
  isDark: boolean;
}

export function Hero({ isDark }: HeroProps) {
  const { personal } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 35 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [personal.roles.length]);

  return (
    <section
      id="top"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePos({ x, y });
      }}
      className={`relative overflow-hidden border-b border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80 ${
        isDark ? 'bg-dot-grid-dark' : 'bg-dot-grid-light'
      }`}
    >
      {/* Cursor-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: isDark
            ? `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(6, 182, 212, 0.13), transparent 45%)`
            : `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(6, 182, 212, 0.10), transparent 45%)`,
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="min-w-0 lg:col-span-7"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono">{personal.statusBadge}</span>
          </div>

          {/* Name & Dynamic Role */}
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-zinc-50">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-base text-zinc-600 sm:text-lg dark:text-zinc-300">
            <span className="text-cyan-500">&gt;</span>
            <motion.span
              key={personal.roles[roleIndex]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {personal.roles[roleIndex]}
            </motion.span>
            <span className="inline-block h-5 w-0.5 animate-pulse bg-cyan-500" />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            {personal.pitch}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:bg-cyan-400"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/80 px-5 py-3 text-sm font-semibold text-zinc-900 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-zinc-600"
            >
              <Download className="h-4 w-4 text-cyan-500" />
              <span>Download Resume</span>
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100/80 px-4 py-3 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:text-cyan-400"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-500" />
              <span>{personal.email}</span>
            </a>
          </div>

          {/* Quick Socials & College Meta */}
          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <span aria-hidden="true">•</span>
            <span className="font-mono">
              {personal.college} • {personal.location}
            </span>
          </div>
        </motion.div>

        {/* Right Column: Interactive Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="min-w-0 lg:col-span-5"
        >
          <InteractiveTerminal />
        </motion.div>
      </div>
    </section>
  );
}

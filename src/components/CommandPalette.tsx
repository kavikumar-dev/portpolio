import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { portfolioData, ProjectCategory } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterProjects: (category: ProjectCategory) => void;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: 'Navigation' | 'Quick Actions' | 'Filter Projects';
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onFilterProjects,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (selector: string) => {
    onClose();
    setTimeout(() => {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-hero',
        label: 'Go to Top / Overview',
        hint: 'Hero & Terminal',
        group: 'Navigation',
        icon: <Sparkles className="h-4 w-4 text-cyan-400" />,
        action: () => jumpTo('#top'),
      },
      {
        id: 'nav-skills',
        label: 'Jump to Technical Skills Matrix',
        hint: 'Languages, MERN, Kotlin, Core CS',
        group: 'Navigation',
        icon: <Code2 className="h-4 w-4 text-emerald-400" />,
        action: () => jumpTo('#skills'),
      },
      {
        id: 'nav-projects',
        label: 'Jump to Featured Projects',
        hint: 'AlumniConnect, Shield Her & more',
        group: 'Navigation',
        icon: <FolderGit2 className="h-4 w-4 text-indigo-400" />,
        action: () => jumpTo('#projects'),
      },
      {
        id: 'nav-journey',
        label: 'Jump to Engineering Journey & DSA Stats',
        hint: 'Education & Coding Profiles',
        group: 'Navigation',
        icon: <GraduationCap className="h-4 w-4 text-amber-400" />,
        action: () => jumpTo('#journey'),
      },
      {
        id: 'nav-contact',
        label: 'Jump to Contact & Quick-Connect',
        hint: 'Message form & links',
        group: 'Navigation',
        icon: <Mail className="h-4 w-4 text-cyan-400" />,
        action: () => jumpTo('#contact'),
      },
      {
        id: 'act-send-email',
        label: 'Send Email',
        hint: portfolioData.personal.email,
        group: 'Quick Actions',
        icon: <Mail className="h-4 w-4 text-emerald-400" />,
        action: () => {
          window.location.href = `mailto:${portfolioData.personal.email}`;
          onClose();
        },
      },
      {
        id: 'act-resume',
        label: 'Download Resume (PDF)',
        hint: portfolioData.personal.resumeFileName,
        group: 'Quick Actions',
        icon: <Download className="h-4 w-4 text-cyan-400" />,
        action: () => {
          const a = document.createElement('a');
          a.href = portfolioData.personal.resumeUrl;
          a.download = portfolioData.personal.resumeFileName;
          a.click();
          onClose();
        },
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile',
        hint: portfolioData.personal.githubUrl,
        group: 'Quick Actions',
        icon: <ExternalLink className="h-4 w-4 text-zinc-400" />,
        action: () => {
          window.open(portfolioData.personal.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        hint: portfolioData.personal.linkedinUrl,
        group: 'Quick Actions',
        icon: <ExternalLink className="h-4 w-4 text-zinc-400" />,
        action: () => {
          window.open(portfolioData.personal.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      ...(['All', 'Full-Stack Web', 'Mobile / Android', 'Core Systems'] as ProjectCategory[]).map(
        (cat) => ({
          id: `filter-${cat}`,
          label: `Filter Projects: ${cat}`,
          hint: 'Scrolls to Projects',
          group: 'Filter Projects' as const,
          icon: <FolderGit2 className="h-4 w-4 text-cyan-400" />,
          action: () => {
            onFilterProjects(cat);
            jumpTo('#projects');
          },
        }),
      ),
    ],
    [onClose, onFilterProjects],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or project filter..."
                className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none dark:text-zinc-100"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Command Palette"
                className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-cyan-500/10 text-zinc-900 dark:bg-cyan-500/15 dark:text-zinc-100'
                          : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                          {item.icon}
                        </span>
                        <div>
                          <div className="text-sm font-medium">{item.label}</div>
                          <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                            {item.hint}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 transition-opacity ${
                          isActive ? 'text-cyan-500 opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/60">
              <span>Use ↑↓ to navigate, Enter to select</span>
              <span className="font-mono">ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

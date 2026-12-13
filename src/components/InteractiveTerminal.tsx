import { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface TerminalLine {
  text: string;
  href?: string;
}

interface HistoryEntry {
  id: number;
  command: string;
  output: TerminalLine[];
}

const QUICK_COMMANDS = ['whoami', 'skills', 'projects', 'contact', 'help', 'clear'];

export function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 1,
      command: 'whoami',
      output: [
        { text: `${portfolioData.personal.name} — ${portfolioData.personal.degree}` },
        { text: `${portfolioData.personal.college} • ${portfolioData.personal.location}` },
        { text: `Status: ${portfolioData.personal.statusBadge}` },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let output: TerminalLine[] = [];

    switch (cmd) {
      case 'help':
        output = [
          { text: 'Available commands:' },
          { text: '  whoami    — education, location & availability' },
          { text: '  skills    — core languages & tech stack' },
          { text: '  projects  — featured engineering builds' },
          { text: '  contact   — email, GitHub & LinkedIn' },
          { text: '  clear     — clear terminal output' },
        ];
        break;
      case 'whoami':
        output = [
          { text: `${portfolioData.personal.name} (${portfolioData.personal.handle})` },
          { text: `${portfolioData.personal.degree}` },
          { text: `${portfolioData.personal.college}, ${portfolioData.personal.location}` },
          { text: `Focus: ${portfolioData.personal.resumeHighlights.focus}` },
        ];
        break;
      case 'skills':
        output = portfolioData.skillCategories.map((cat) => ({
          text: `[${cat.label}] ${cat.skills.map((s) => s.name).join(', ')}`,
        }));
        break;
      case 'projects':
        output = portfolioData.projects.map((p, i) => ({
          text: `${i + 1}. ${p.title} (${p.category}) — ${p.tagline}`,
        }));
        break;
      case 'contact':
        output = [
          {
            text: `Email:    ${portfolioData.personal.email}`,
            href: `mailto:${portfolioData.personal.email}`,
          },
          {
            text: `GitHub:   ${portfolioData.personal.githubUrl}`,
            href: portfolioData.personal.githubUrl,
          },
          {
            text: `LinkedIn: ${portfolioData.personal.linkedinUrl}`,
            href: portfolioData.personal.linkedinUrl,
          },
        ];
        break;
      default:
        output = [{ text: `Command not found: "${cmd}". Type "help" for available commands.` }];
    }

    setHistory((prev) => [...prev, { id: Date.now() + Math.random(), command: cmd, output }]);
    setInput('');
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-zinc-100 shadow-2xl dark:border-zinc-800"
    >
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
            kavi@portfolio:~
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          interactive zsh
        </span>
      </div>

      {/* Quick Chips */}
      <div className="flex flex-wrap gap-1.5 border-b border-zinc-800/80 bg-zinc-900/40 px-4 py-2">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(cmd);
            }}
            className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Output Area */}
      <div
        ref={scrollRef}
        className="h-64 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
      >
        {history.length === 0 && (
          <p className="text-zinc-500">Terminal cleared. Type &ldquo;help&rdquo; or click a chip above.</p>
        )}
        {history.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400">➜</span>
              <span className="text-cyan-400">~</span>
              <span className="text-zinc-100">{entry.command}</span>
            </div>
            <div className="space-y-0.5 pl-4 text-zinc-400">
              {entry.output.map((line, idx) => (
                <div key={idx} className="break-words">
                  {line.href ? (
                    <a
                      href={line.href}
                      target={line.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={line.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      onClick={(e) => e.stopPropagation()}
                      className="text-cyan-400 underline decoration-cyan-500/40 underline-offset-2 hover:text-cyan-300"
                    >
                      {line.text}
                    </a>
                  ) : (
                    line.text
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Input Prompt */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(input);
        }}
        className="flex items-center gap-2 border-t border-zinc-800/80 bg-zinc-900/30 px-4 py-2.5 font-mono text-xs"
      >
        <span className="text-emerald-400">➜</span>
        <span className="text-cyan-400">~</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Terminal command input"
          placeholder="Type 'help', 'skills', 'projects'..."
          className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 focus:outline-none"
        />
      </form>
    </div>
  );
}

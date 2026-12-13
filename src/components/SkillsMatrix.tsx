import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function SkillsMatrix() {
  const { skillCategories } = portfolioData;
  const [activeId, setActiveId] = useState(skillCategories[0].id);

  const activeCategory =
    skillCategories.find((cat) => cat.id === activeId) ?? skillCategories[0];

  return (
    <section id="skills" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <Cpu className="h-3.5 w-3.5" />
              <span>Technical Skills Matrix</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
              Engineering Stack &amp; Core CS
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
            Filter by domain to inspect practical project context and problem-solving depth—no arbitrary percentage bars.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {skillCategories.map((cat) => {
            const isSelected = cat.id === activeId;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all ${
                  isSelected
                    ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-700 shadow-sm dark:text-cyan-300'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Card */}
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-2xl border border-zinc-200 bg-white/80 p-6 backdrop-blur-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/50"
        >
          <div className="mb-6 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <Layers className="h-4 w-4 shrink-0 text-cyan-500" />
            <span>{activeCategory.description}</span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {activeCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className={`group rounded-xl border p-4 transition-all hover:-translate-y-0.5 ${
                  skill.highlight
                    ? 'border-zinc-200 bg-zinc-50/90 hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-950/70 dark:hover:border-cyan-500/40'
                    : 'border-zinc-200/80 bg-white hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-950/40 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {skill.name}
                  </span>
                  {skill.highlight && (
                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                      Core
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {skill.context}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

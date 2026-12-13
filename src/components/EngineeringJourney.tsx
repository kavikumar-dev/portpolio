import { motion } from 'framer-motion';
import { Award, Code, ExternalLink, GraduationCap, Rocket, Trophy } from 'lucide-react';
import { portfolioData, TimelineItem } from '../data/portfolioData';

const iconByType: Record<TimelineItem['type'], React.ReactNode> = {
  education: <GraduationCap className="h-4 w-4 text-cyan-500" />,
  project: <Rocket className="h-4 w-4 text-emerald-500" />,
  hackathon: <Trophy className="h-4 w-4 text-indigo-500" />,
  certification: <Award className="h-4 w-4 text-amber-500" />,
};

const accentCardMap = {
  cyan: 'border-cyan-500/25 hover:border-cyan-500/50',
  emerald: 'border-emerald-500/25 hover:border-emerald-500/50',
  indigo: 'border-indigo-500/25 hover:border-indigo-500/50',
  amber: 'border-amber-500/25 hover:border-amber-500/50',
};

const accentTextMap = {
  cyan: 'text-cyan-600 dark:text-cyan-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
  indigo: 'text-indigo-600 dark:text-indigo-400',
  amber: 'text-amber-600 dark:text-amber-400',
};

export function EngineeringJourney() {
  const { timeline, codingProfiles, dsaTopics } = portfolioData;

  return (
    <section
      id="journey"
      className="scroll-mt-20 border-t border-zinc-200/80 py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Timeline */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Engineering Journey</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Education &amp; Milestones
            </h2>

            <div className="relative mt-8 space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2.5 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
              {timeline.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="relative rounded-2xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <span className="absolute -left-[25px] top-5 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950">
                    {iconByType[item.type]}
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: DSA & Coding Profile Widget */}
          <div className="min-w-0 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Code className="h-3.5 w-3.5" />
              <span>Problem Solving</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              DSA &amp; Coding Profiles
            </h2>

            <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {codingProfiles.map((profile) => (
                <a
                  key={profile.platform}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-3 rounded-2xl border bg-white/80 p-4 transition-all hover:-translate-y-0.5 dark:bg-zinc-900/50 ${accentCardMap[profile.accent]}`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {profile.platform}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">{profile.handle}</span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {profile.secondaryStat}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-right">
                    <div>
                      <div className={`font-mono text-xl font-bold ${accentTextMap[profile.accent]}`}>
                        {profile.primaryStat}
                      </div>
                      <div className="font-mono text-[10px] text-zinc-500">
                        {profile.primaryLabel}
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              ))}
            </div>

            {/* Core Topics Mastered */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Core DSA &amp; CS Topics Practiced
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {dsaTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

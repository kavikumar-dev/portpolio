import { useCallback, useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { EngineeringJourney } from './components/EngineeringJourney';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Toast, ToastMessage } from './components/Toast';
import { ProjectCategory } from './data/portfolioData';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = useCallback((text: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, text, type });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2800);
  }, []);

  const copyToClipboard = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied to clipboard!`);
      } catch {
        showToast(`Could not copy ${label}.`, 'info');
      }
    },
    [showToast],
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <main>
        <Hero isDark={isDark} />
        <SkillsMatrix />
        <ProjectsSection
          selectedCategory={projectCategory}
          onSelectCategory={setProjectCategory}
        />
        <EngineeringJourney />
        <ContactSection
          onCopy={copyToClipboard}
          onShowToast={(msg) => showToast(msg)}
        />
      </main>

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onFilterProjects={setProjectCategory}
      />

      <Toast toast={toast} />
    </div>
  );
}

export default App;

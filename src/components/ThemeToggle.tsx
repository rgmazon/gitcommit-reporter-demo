import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  // The initial class is set by the inline script in index.html, before first paint.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setDark(next);
  };
  const Icon = dark ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggle}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink-tertiary transition-colors duration-200 ease-out hover:bg-ivory-dark/60 hover:text-ink"
    >
      <Icon className="size-4" strokeWidth={1.75} aria-hidden />
      {dark ? 'Light mode' : 'Dark mode'}
    </button>
  );
}

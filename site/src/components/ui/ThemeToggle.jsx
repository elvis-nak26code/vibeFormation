import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'}
      aria-label={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-line/10 bg-line/5 px-3 py-2.5 text-sm font-medium text-text transition hover:border-cyan/40 hover:bg-line/10 focus:outline-none focus:ring-2 focus:ring-cyan/40"
    >
      {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-electric" />}
      {!compact && <span>{isDark ? 'Mode clair' : 'Mode sombre'}</span>}
    </button>
  );
}

import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="icon-btn">
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}

import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-16 h-8 rounded-full bg-espresso/10 dark:bg-white/10 border-2 border-espresso/20 dark:border-gold/30 flex items-center px-1 cursor-pointer transition-all duration-300 hover:border-gold group overflow-hidden"
      aria-label="Toggle theme"
    >
      {/* Background Icons for clarity */}
      <div className="absolute inset-0 flex items-center justify-between px-2 opacity-40">
        <Sun className="w-3.5 h-3.5 text-espresso dark:text-gold" />
        <Moon className="w-3.5 h-3.5 text-espresso dark:text-gold" />
      </div>

      {/* Sliding Indicator */}
      <motion.div
        animate={{ x: theme === 'dark' ? 32 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="relative z-10 w-6 h-6 rounded-full bg-gold dark:bg-gold flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300"
      >
        {theme === 'dark' ? (
          <Moon className="w-3.5 h-3.5 text-espresso" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-espresso" />
        )}
      </motion.div>
    </button>
  );
}

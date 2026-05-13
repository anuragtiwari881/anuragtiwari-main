import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const modes = ["light", "dark", "system"] as const;

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="h-10 w-10" />;

  const cycle = () => {
    const idx = modes.indexOf(theme as (typeof modes)[number]);
    setTheme(modes[(idx + 1) % modes.length]);
  };

  const Icon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  return (
    <button
      onClick={cycle}
      aria-label={`Current theme: ${theme}. Click to switch.`}
      className="relative h-10 w-10 rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:shadow-[0_0_15px_hsl(var(--primary)/0.3)] active:scale-95"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.3 }}
          className="text-foreground"
        >
          <Icon size={18} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

export default ThemeToggle;

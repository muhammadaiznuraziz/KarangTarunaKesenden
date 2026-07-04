import { ReactNode } from "react";
import { motion } from "motion/react";

interface InteractiveButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "glowing";
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function InteractiveButton({
  children,
  onClick,
  className = "",
  variant = "primary",
  type = "button",
  disabled = false,
}: InteractiveButtonProps) {
  const baseStyle = "relative overflow-hidden group rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none";
  
  const variants = {
    primary: "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border border-transparent shadow-sm hover:shadow-md",
    secondary: "bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800/80",
    glowing: "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/10 hover:shadow-indigo-500/25 hover:brightness-105",
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.975 }}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {/* Sliding glossy shine layer (GPU-accelerated translation) */}
      <motion.div
        initial={{ x: "-150%" }}
        whileHover={{ x: "150%" }}
        transition={{ duration: 0.75, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-white/10 to-transparent pointer-events-none z-0"
      />

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

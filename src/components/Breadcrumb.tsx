import { motion } from "motion/react";
import { ChevronRight, Home } from "lucide-react";
import { useRouter } from "../hooks/useRouter";

interface BreadcrumbProps {
  items: { label: string; path?: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const { navigate } = useRouter();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex items-center space-x-2 text-xs md:text-sm font-mono tracking-wide mb-6"
      aria-label="Breadcrumb"
    >
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-1.5 text-slate-500 hover:text-sky-500 transition-colors duration-200 cursor-pointer"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Beranda</span>
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={index} className="flex items-center space-x-2">
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600" />
            {isLast || !item.path ? (
              <span className="text-slate-800 dark:text-slate-200 font-medium font-sans">
                {item.label}
              </span>
            ) : (
              <button
                onClick={() => navigate(item.path!)}
                className="text-slate-500 hover:text-sky-500 transition-colors duration-200 cursor-pointer font-sans"
              >
                {item.label}
              </button>
            )}
          </div>
        );
      })}
    </motion.nav>
  );
}

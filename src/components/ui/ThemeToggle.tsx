"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { motion } from "framer-motion";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed right-6 bottom-1/2 translate-y-1/2 z-[100] flex flex-col items-center">
      <div 
        onClick={toggleTheme}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleTheme();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        className="relative w-12 h-28 backdrop-blur-xl bg-white/60 dark:bg-slate-950/60 rounded-full p-2 flex flex-col items-center justify-between cursor-pointer border border-white/40 dark:border-slate-800/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-[1.03] active:scale-95 group focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      >
        {/* The Track Line / Thumb Path */}
        <div className="absolute inset-y-4 left-1/2 -translate-x-1/2 w-[2px] bg-slate-200/50 dark:bg-slate-800/50 rounded-full" />

        {/* Floating Thumb */}
        <motion.div
           layout
           transition={{ type: "spring", stiffness: 500, damping: 30 }}
           className={`absolute inset-x-2 h-8 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 z-20 ${
             theme === "light" 
               ? "top-2 bg-gradient-to-br from-amber-300 to-amber-500 shadow-amber-500/40" 
               : "bottom-2 bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-indigo-900/60"
           }`}
        >
          {theme === "light" ? (
            <Sun size={18} fill="white" className="text-white drop-shadow-sm" strokeWidth={2.5} />
          ) : (
            <Moon size={18} fill="white" className="text-white drop-shadow-sm" strokeWidth={2.5} />
          )}
        </motion.div>

        {/* Stationary Hint Icons (Dimmed) */}
        <div className="flex flex-col items-center justify-between h-full py-2 z-10 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
           <div className={`p-1.5 ${theme === "light" ? "invisible" : "text-slate-400"}`}>
              <Sun size={14} />
           </div>
           <div className={`p-1.5 ${theme === "dark" ? "invisible" : "text-slate-400"}`}>
              <Moon size={14} />
           </div>
        </div>

        {/* Glow Effect */}
        <div className={`absolute inset-0 rounded-full transition-opacity duration-1000 ${
           theme === "light" ? "bg-amber-400/5 opacity-10" : "bg-indigo-600/5 opacity-10"
        }`} />
      </div>
    </div>
  );
};

export default ThemeToggle;

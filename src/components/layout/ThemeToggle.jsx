"use client";

import { useTheme } from "next-themes";
import { FaSun, FaMoon, FaDesktop } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  // useEffect only runs on the client, so we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder or null on the server to avoid hydration mismatch
    return <div className="w-8 h-8" />;
  }

  const cycleTheme = () => {
    if (theme === "system") {
      setTheme("light");
    } else if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("system");
    }
  };

  const getIcon = () => {
    if (theme === "system") {
      return resolvedTheme === "dark" ? 
        <FaDesktop className="h-5 w-5" title="System (Dark)" /> : 
        <FaDesktop className="h-5 w-5" title="System (Light)" />;
    }
    if (theme === "dark") {
      return <FaMoon className="h-5 w-5" title="Dark Mode" />;
    }
    return <FaSun className="h-5 w-5" title="Light Mode" />;
  };

  return (
    <button
      onClick={cycleTheme}
      className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      aria-label="Toggle theme"
    >
      {getIcon()}
    </button>
  );
}
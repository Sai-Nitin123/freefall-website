"use client";

import { useEffect, useState } from "react";
import { Contrast } from "lucide-react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("freefall-nb-theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("freefall-nb-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("freefall-nb-theme", "light");
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="nb-btn inline-flex h-9 items-center gap-1.5 bg-[var(--bg-surface)] px-3 font-mono text-xs font-bold uppercase text-[var(--text-primary)]"
      title={isDark ? "Switch to White mode" : "Invert to Black mode"}
      aria-label="Invert Black and White theme"
    >
      <Contrast className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">{isDark ? "WHITE" : "BLACK"}</span>
    </button>
  );
}

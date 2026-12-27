"use client";

import { Moon, Sun } from "lucide-react";

function switchTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // The current page can still switch when storage is disabled.
  }
}

export default function ThemeToggle() {
  return (
    <button type="button" className="theme-toggle" onClick={switchTheme}>
      <span className="to-light" title="Switch to light mode">
        <Sun aria-hidden />
        <span className="sr-only">Switch to light mode</span>
      </span>
      <span className="to-dark" title="Switch to dark mode">
        <Moon aria-hidden />
        <span className="sr-only">Switch to dark mode</span>
      </span>
    </button>
  );
}

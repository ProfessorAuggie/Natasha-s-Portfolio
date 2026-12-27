"use client";

import { Moon, Sun } from "lucide-react";

function switchTheme(event: React.MouseEvent<HTMLButtonElement>) {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    root.dataset.theme = next;
  };
  if (
    document.startViewTransition &&
    !root.classList.contains("paused") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const box = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--theme-x", box.left + box.width / 2 + "px");
    root.style.setProperty("--theme-y", box.top + box.height / 2 + "px");
    document.startViewTransition(apply);
  } else {
    apply();
  }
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

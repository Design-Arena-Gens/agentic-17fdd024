"use client";

import { useEffect } from "react";

type ThemePreference = "light" | "dark";

function applyTheme(prefersDark: boolean) {
  const root = document.documentElement;
  const theme: ThemePreference = prefersDark ? "dark" : "light";
  root.dataset.theme = theme;
}

export default function ThemeInitializer() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    applyTheme(mq.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      applyTheme(event.matches);
    };

    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return null;
}

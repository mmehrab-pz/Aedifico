"use client";

import { useEffect, useState } from "react";
import { useTheme as useNextTheme } from "next-themes";
import { themes } from "@/lib/themes";
import { ThemeContext } from "./ThemeContext";

export default function DashboardThemeProvider({ children }) {
  const [preset, setPreset] = useState("default");
  const { resolvedTheme, setTheme } = useNextTheme();

  useEffect(() => {
    const saved = localStorage.getItem("dashboard-preset");
    if (saved && themes[saved]) setPreset(saved);
  }, []);

  useEffect(() => {
    if (!resolvedTheme) return;
    const variables = themes[preset][resolvedTheme] || themes[preset].light;
    const root = document.documentElement;
    const previous = Object.fromEntries(Object.keys(variables).map((key) => [key, root.style.getPropertyValue(key)]));
    Object.entries(variables).forEach(([key, value]) => root.style.setProperty(key, value));
    return () => {
      Object.entries(previous).forEach(([key, value]) => value ? root.style.setProperty(key, value) : root.style.removeProperty(key));
    };
  }, [preset, resolvedTheme]);

  function changePreset(value) {
    if (!themes[value]) return;
    setPreset(value);
    localStorage.setItem("dashboard-preset", value);
  }

  return <ThemeContext.Provider value={{ preset, changePreset, theme: resolvedTheme, setTheme }}>{children}</ThemeContext.Provider>;
}

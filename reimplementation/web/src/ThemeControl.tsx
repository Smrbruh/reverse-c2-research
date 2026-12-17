import { useState } from "react";

type Theme = "system" | "light" | "dark";

function currentTheme(): Theme {
  const theme = document.documentElement.dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "system";
}

export function ThemeControl() {
  const [theme, setTheme] = useState<Theme>(currentTheme);

  function applyTheme(next: Theme) {
    const root = document.documentElement;
    if (next === "system") delete root.dataset.theme;
    else root.dataset.theme = next;

    try {
      if (next === "system") localStorage.removeItem("core-c2.theme");
      else localStorage.setItem("core-c2.theme", next);
    } catch {
      // The choice still applies to this page when storage is unavailable.
    }
    setTheme(next);
  }


  return (
    <div className="theme-control" role="group" aria-label="Color theme">
      {themeOptions.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={theme === value}
          title={label}
          onClick={() => applyTheme(value)}
        >
          <ThemeIcon theme={value} />
        </button>
      ))}
    </div>
  );
}

const themeOptions = [
  { value: "system", label: "System theme" },
  { value: "light", label: "Light theme" },
  { value: "dark", label: "Dark theme" },
] as const;

function ThemeIcon({ theme }: { theme: Theme }) {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {theme === "system" && <>
        <rect x="3" y="4.5" width="18" height="13" rx="2" />
        <path d="M12 17.5V21m-3.5 0h7" />
      </>}
      {theme === "light" && <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>}
      {theme === "dark" && <path d="M20.8 14.4a8.8 8.8 0 0 1-11.2-11.2 9 9 0 1 0 11.2 11.2Z" />}
    </svg>
  );
}

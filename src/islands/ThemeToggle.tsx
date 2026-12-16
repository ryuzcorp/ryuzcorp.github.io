import { atom, watch } from "ilha";

interface ThemeToggleProps {
  class: string;
  lightClass: string;
  darkClass: string;
}

export function ThemeToggle({ class: className, lightClass, darkClass }: ThemeToggleProps) {
  const dark = atom(false);

  watch.once(({ ssr }) => {
    if (ssr) return;
    dark.set(document.documentElement.dataset.theme === "dark");
  });

  const toggle = () => {
    const next = !dark();
    const mode = next ? "dark" : "light";
    const root = document.documentElement;
    root.className = next ? darkClass : lightClass;
    if (next) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    localStorage.setItem("theme", mode);
    dark.set(next);
  };

  return (
    <button
      id="theme"
      type="button"
      class={className}
      aria-label="Toggle dark mode"
      aria-pressed={dark() ? "true" : "false"}
      onclick={toggle}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
      </svg>
    </button>
  );
}

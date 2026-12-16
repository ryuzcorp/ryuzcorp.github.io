import { atom, watch } from "ilha";

interface CopyCommandProps {
  class: string;
  command: string;
  codeId: string;
  label: string;
}

export function CopyCommand({ class: className, command, codeId, label }: CopyCommandProps) {
  const text = atom("Copy");
  const timer = atom<ReturnType<typeof setTimeout> | undefined>(undefined, { snapshot: false });

  watch.once(({ ssr }) => {
    if (ssr) return;
    return () => clearTimeout(timer());
  });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      text.set("Copied");
    } catch {
      const code = document.getElementById(codeId)!;
      window.getSelection()?.selectAllChildren(code);
      text.set(document.execCommand("copy") ? "Copied" : "Selected");
    }
    clearTimeout(timer());
    timer.set(
      window.setTimeout(() => {
        text.set("Copy");
      }, 1600),
    );
  };

  return (
    <button type="button" class={className} aria-label={label} onclick={copy}>
      {text}
    </button>
  );
}

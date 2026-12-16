import { atom, watch } from "ilha";
import { badge } from "coatx/badge";
import { button } from "coatx/button";
import { checkbox, checkboxGroup, checkboxIndicator } from "coatx/checkbox";
import { field, fieldDescription } from "coatx/field";
import { input } from "coatx/input";
import { label } from "coatx/label";
import { nativeSelect, nativeSelectIcon, nativeSelectWrapper } from "coatx/native-select";
import { radio, radioIndicator } from "coatx/radio";
import { builderClasses as c, cx, darkThemeClasses, lightThemeClasses } from "../builderStyles";

export interface ExampleMeta {
  name: string;
  title: string;
  summary: string;
  template: "app" | "website";
  requires?: string[];
}

interface BuilderProps {
  examples: ExampleMeta[];
}

type Pm = "bun" | "npm" | "pnpm";
type TemplateId = "app" | "website" | "game";

const CREATE: Record<Pm, string> = {
  bun: "bun create",
  npm: "npm create",
  pnpm: "pnpm create",
};

const TEMPLATES: ReadonlyArray<{ id: TemplateId; hint: string }> = [
  { id: "app", hint: "interactive · Void + Ilha + D1" },
  { id: "website", hint: "content · Astro + Ilha" },
  { id: "game", hint: "canvas · Vite + Ritmo 60 Hz" },
];

export function Builder({ examples }: BuilderProps) {
  const dir = atom("my-app");
  const template = atom<TemplateId>("app");
  const picked = atom<string[]>([]);
  const pm = atom<Pm>("bun");
  const install = atom(true);
  const git = atom(true);
  const yes = atom(false);
  const copied = atom("");
  const mode = atom<"light" | "dark">("light");

  const byName = (name: string) => examples.find((e) => e.name === name);

  const setTemplate = (t: TemplateId) => {
    template.set(t);
    picked.set(picked().filter((n) => byName(n)?.template === t));
  };

  watch.once(() => {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    const root = document.documentElement;
    const sync = () => mode.set(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    const requested = new URLSearchParams(window.location.search).get("template");
    if (requested === "app" || requested === "website" || requested === "game") {
      setTemplate(requested);
    }

    return () => obs.disconnect();
  });

  const toggle = (name: string) => {
    const meta = byName(name);
    if (!meta || meta.template !== template()) return;
    const cur = new Set(picked());
    if (cur.has(name)) {
      cur.delete(name);
      let changed = true;
      while (changed) {
        changed = false;
        for (const e of examples) {
          if (cur.has(e.name) && (e.requires ?? []).some((r) => !cur.has(r))) {
            cur.delete(e.name);
            changed = true;
          }
        }
      }
    } else {
      cur.add(name);
      for (const r of meta.requires ?? []) cur.add(r);
    }
    picked.set(examples.filter((e) => cur.has(e.name)).map((e) => e.name));
  };

  const quote = (s: string) => (/^[A-Za-z0-9_./-]+$/.test(s) ? s : `'${s.replace(/'/g, `'\\''`)}'`);

  const command = () => {
    const parts = [
      `${CREATE[pm()]} vice`,
      quote(dir().trim() || "my-app"),
      `--template ${template()}`,
    ];
    const sel = picked();
    if (sel.length > 0) parts.push(`--examples ${sel.join(",")}`);
    if (pm() !== "bun") parts.push(`--pm ${pm()}`);
    if (!install()) parts.push("--no-install");
    if (!git()) parts.push("--no-git");
    if (yes()) parts.push("--yes");
    return parts.join(" ");
  };

  const jsonCommand = () => {
    const payload = JSON.stringify({
      dir: dir().trim() || "my-app",
      template: template(),
      examples: picked(),
      pm: pm(),
      install: install(),
      git: git(),
      yes: yes(),
    });

    return `vice create-json --json ${quote(payload)}`;
  };

  const copy = async (which: string, text: string, targetId: string) => {
    let ok = false;
    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      const target = document.getElementById(targetId);
      if (target) {
        window.getSelection()?.selectAllChildren(target);
        ok = document.execCommand("copy");
      }
    }
    copied.set(ok ? which : `${which}-selected`);
    setTimeout(() => copied.set(""), 1600);
  };

  const examplesNote = () => {
    const t = template();
    if (t === "game") {
      return "The game includes a playable demo and needs no additional examples.";
    }
    if (t === "website") {
      return "Choose the pages and forms to include in your site.";
    }
    return "Choose the features to include. Photos automatically adds passkeys.";
  };

  return (
    <div class={cx(mode() === "dark" ? darkThemeClasses : lightThemeClasses, c.root)}>
      <div class={c.layout}>
        <div class={c.controls}>
          <section class={c.section} aria-labelledby="vice-project-heading">
            <h2 id="vice-project-heading" class={c.sectionHeading}>
              Project
            </h2>
            <p class={c.sectionNote}>Name the folder, pick a template and a package manager.</p>
            <div class={c.sectionBody}>
              <div class={c.fields}>
                <div class={field()}>
                  <label class={label()} for="vice-dir">
                    Directory
                  </label>
                  <input
                    id="vice-dir"
                    class={input()}
                    value={dir()}
                    placeholder="my-app"
                    autocomplete="off"
                    spellcheck={false}
                    oninput={(e) => dir.set((e.target as HTMLInputElement).value)}
                  />
                  <p class={fieldDescription()}>Folder created in the current directory.</p>
                </div>

                <div class={field()}>
                  <span class={label()} id="vice-template-label">
                    Template
                  </span>
                  <div
                    class={c.templateGrid}
                    role="radiogroup"
                    aria-labelledby="vice-template-label"
                  >
                    {TEMPLATES.map((t) => {
                      const active = () => template() === t.id;
                      return (
                        <label class={cx(c.templateCard, active() && c.templateCardActive)}>
                          <span class={c.templateRow}>
                            <span class={c.radioControl}>
                              <input
                                type="radio"
                                name="vice-template"
                                class={radio({ checked: active() })}
                                checked={active()}
                                onchange={() => setTemplate(t.id)}
                              />
                              <span
                                class={radioIndicator({ checked: active(), class: c.radioDot })}
                                aria-hidden="true"
                              />
                            </span>
                            <span class={c.templateText}>
                              <span class={c.templateTitle}>{t.id}</span>
                              <span class={c.templateHint}>{t.hint}</span>
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div class={field()}>
                  <label class={label()} for="vice-pm">
                    Package manager
                  </label>
                  <div class={nativeSelectWrapper({ class: c.selectWrap })}>
                    <select
                      id="vice-pm"
                      class={nativeSelect()}
                      value={pm()}
                      onchange={(e) => pm.set((e.target as HTMLSelectElement).value as Pm)}
                    >
                      <option value="bun">bun</option>
                      <option value="npm">npm</option>
                      <option value="pnpm">pnpm</option>
                    </select>
                    <span class={nativeSelectIcon()} aria-hidden="true">
                      ⌄
                    </span>
                  </div>
                </div>

                <div class={checkboxGroup({ orientation: "horizontal", class: c.checks })}>
                  <label class={c.checkRow}>
                    <span class={c.checkControl}>
                      <input
                        type="checkbox"
                        class={checkbox()}
                        checked={install()}
                        onchange={() => install.set(!install())}
                      />
                      <span
                        class={checkboxIndicator({ checked: install(), class: c.checkMark })}
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                    </span>
                    <span>Install dependencies</span>
                  </label>
                  <label class={c.checkRow}>
                    <span class={c.checkControl}>
                      <input
                        type="checkbox"
                        class={checkbox()}
                        checked={git()}
                        onchange={() => git.set(!git())}
                      />
                      <span
                        class={checkboxIndicator({ checked: git(), class: c.checkMark })}
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                    </span>
                    <span>Initialize git</span>
                  </label>
                  <label class={c.checkRow}>
                    <span class={c.checkControl}>
                      <input
                        type="checkbox"
                        class={checkbox()}
                        checked={yes()}
                        onchange={() => yes.set(!yes())}
                      />
                      <span
                        class={checkboxIndicator({ checked: yes(), class: c.checkMark })}
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                    </span>
                    <span>Non-interactive (--yes)</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          <section class={cx(c.section, c.sectionDivided)} aria-labelledby="vice-examples-heading">
            <h2 id="vice-examples-heading" class={c.sectionHeading}>
              Examples
            </h2>
            <p class={c.sectionNote}>{examplesNote()}</p>
            <div class={c.sectionBody}>
              <ul class={c.exampleList}>
                {examples
                  .filter((e) => e.template === template())
                  .map((e) => {
                    const selected = picked().includes(e.name);
                    return (
                      <li class={c.exampleRow}>
                        <label class={c.exampleLabel}>
                          <span class={cx(c.checkControl, c.checkControlOffset)}>
                            <input
                              type="checkbox"
                              class={checkbox()}
                              checked={selected}
                              onchange={() => toggle(e.name)}
                            />
                            <span
                              class={checkboxIndicator({ checked: selected, class: c.checkMark })}
                              aria-hidden="true"
                            >
                              ✓
                            </span>
                          </span>
                          <span class={c.exampleText}>
                            <span class={c.exampleTitle}>
                              <span>{e.title}</span>
                              {(e.requires ?? []).length > 0 ? (
                                <span class={badge({ variant: "secondary" })}>
                                  needs {(e.requires ?? []).join(", ")}
                                </span>
                              ) : null}
                            </span>
                            <span class={c.exampleSummary}>{e.summary}</span>
                          </span>
                        </label>
                      </li>
                    );
                  })}
              </ul>
            </div>
          </section>
        </div>

        <aside class={c.commandPanel} aria-labelledby="vice-command-heading">
          <div class={c.commandIntro}>
            <h2 id="vice-command-heading" class={c.commandHeading}>
              Your command
            </h2>
            <div class={c.commandMeta}>
              <span class={badge({ variant: "secondary" })}>{template()}</span>
              <span class={badge({ variant: "outline" })}>{pm()}</span>
              {picked().length > 0 ? (
                <span class={badge({ variant: "outline" })}>
                  {picked().length} {picked().length === 1 ? "example" : "examples"}
                </span>
              ) : null}
            </div>
          </div>

          <div class={c.commandGroup}>
            <pre id="vice-command" class={c.commandCode}>
              {command()}
            </pre>
            <button
              type="button"
              class={button({ size: "lg", class: c.blockButton })}
              onclick={() => copy("cmd", command(), "vice-command")}
            >
              {copied() === "cmd"
                ? "Copied"
                : copied() === "cmd-selected"
                  ? "Selected — copy manually"
                  : "Copy command"}
            </button>
          </div>

          <div class={cx(c.commandGroup, c.jsonBlock)}>
            <div class={c.jsonHeader}>
              <span class={c.commandLabel}>JSON payload</span>
              <span class={c.jsonHint}>For agents and scripts</span>
            </div>
            <pre id="vice-json" class={c.commandCodeSecondary}>
              {jsonCommand()}
            </pre>
            <button
              type="button"
              class={button({ variant: "outline", size: "lg", class: c.blockButton })}
              onclick={() => copy("json", jsonCommand(), "vice-json")}
            >
              {copied() === "json"
                ? "Copied"
                : copied() === "json-selected"
                  ? "Selected — copy manually"
                  : "Copy JSON command"}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

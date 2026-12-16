import * as stylex from "@stylexjs/stylex";

export const tokens = stylex.defineVars({
  bg: "#fff6e8",
  bgSubtle: "#f7e9dd",
  logoFilter: "brightness(.18)",
  surface: "#ffffff",
  surfaceHover: "#f6f8ff",
  codeBg: "#101423",
  codeInk: "#e8edff",
  codeMuted: "#8d99be",

  ink: "#221630",
  inkSecondary: "#66546a",
  inkMuted: "#616c8c",

  border: "#e2e7f4",
  borderStrong: "#d6bfba",

  accent: "#a53a21",
  accentHover: "#1e269c",
  accentSoft: "#e6edff",
  accentSoftBorder: "#c5d4ff",
  accentInk: "#ffffff",

  ilhaAccent: "#1f4fe0",
  ilhaSoft: "#e6f0ff",

  shadowSm: "0 1px 2px rgba(14, 19, 38, 0.04)",
  shadowMd: "0 10px 28px rgba(18, 28, 72, 0.06)",

  fontSans: '"Geist Variable", "Geist", ui-sans-serif, system-ui, -apple-system, sans-serif',
  fontMono: '"Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',

  radiusSm: "8px",
  radiusMd: "12px",
  radiusLg: "16px",
  radiusFull: "9999px",
});

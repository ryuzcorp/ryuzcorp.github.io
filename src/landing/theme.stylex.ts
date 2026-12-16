import * as stylex from "@stylexjs/stylex";
import { theme } from "coatx/themes.stylex";
import { colors, fonts, radii } from "coatx/tokens.stylex";
import { tokens } from "./tokens.stylex";

const SANS =
  '"Geist Variable", "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO =
  '"Geist Mono Variable", "Geist Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace';

const lightCoatx = stylex.createTheme(colors, {
  accent: "#f7e9dd",
  accentForeground: "#221630",
  background: "#fff6e8",
  border: "#d6bfba",
  card: "#ffffff",
  cardForeground: "#0e1326",
  chart1: "#2832c2",
  chart2: "#0e1326",
  chart3: "#1f4fe0",
  chart4: "#616c8c",
  chart5: "#e2e7f4",
  destructive: "#c62828",
  destructiveForeground: "#ffffff",
  foreground: "#221630",
  info: "#2832c2",
  infoForeground: "#ffffff",
  input: "#e2e7f4",
  inputBackground: "#ffffff",
  muted: "#f1f4fc",
  mutedForeground: "#4c5570",
  popover: "#ffffff",
  popoverForeground: "#0e1326",
  primary: "#a53a21",
  primaryForeground: "#ffffff",
  ring: "#2832c2",
  secondary: "#eef2ff",
  secondaryForeground: "#1e269c",
  success: "#15803d",
  successForeground: "#ffffff",
  warning: "#9a5b0c",
  warningForeground: "#ffffff",
});

const darkCoatx = stylex.createTheme(colors, {
  accent: "#302440",
  accentForeground: "#fff1dc",
  background: "#100e23",
  border: "#38304b",
  card: "#121728",
  cardForeground: "#f2f5ff",
  chart1: "#7b8cff",
  chart2: "#f2f5ff",
  chart3: "#67a4ff",
  chart4: "#8f9bbd",
  chart5: "#1e253d",
  destructive: "#f87171",
  destructiveForeground: "#090b12",
  foreground: "#fff1dc",
  info: "#7b8cff",
  infoForeground: "#090b12",
  input: "#1e253d",
  inputBackground: "#121728",
  muted: "#141a2e",
  mutedForeground: "#9da7c4",
  popover: "#121728",
  popoverForeground: "#f2f5ff",
  primary: "#ffab87",
  primaryForeground: "#090b12",
  ring: "#7b8cff",
  secondary: "#1a213a",
  secondaryForeground: "#dbe6ff",
  success: "#4ade80",
  successForeground: "#090b12",
  warning: "#fbbf24",
  warningForeground: "#090b12",
});

const darkRyuz = stylex.createTheme(tokens, {
  bg: "#100e23",
  bgSubtle: "#1c1834",
  logoFilter: "none",
  surface: "#121728",
  surfaceHover: "#171d33",
  codeBg: "#0b0e18",
  codeInk: "#e8edff",
  codeMuted: "#7f8cb3",

  ink: "#fff1dc",
  inkSecondary: "#c2b6ce",
  inkMuted: "#8f9bbd",

  border: "#1e253d",
  borderStrong: "#38304b",

  accent: "#ffab87",
  accentHover: "#98a6ff",
  accentSoft: "rgba(104, 123, 255, 0.16)",
  accentSoftBorder: "rgba(123, 140, 255, 0.34)",
  accentInk: "#090b12",

  ilhaAccent: "#67a4ff",
  ilhaSoft: "rgba(63, 134, 255, 0.15)",

  shadowSm: "0 1px 2px rgba(0, 0, 0, 0.32)",
  shadowMd: "0 14px 34px rgba(0, 0, 0, 0.42)",
});

const ryuzFonts = stylex.createTheme(fonts, {
  sans: SANS,
  mono: MONO,
});

const ryuzRadii = stylex.createTheme(radii, {
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  full: "9999px",
});

export const lightThemeClasses = [
  theme("light"),
  stylex.props(lightCoatx, ryuzFonts, ryuzRadii).className ?? "",
]
  .filter(Boolean)
  .join(" ");

export const darkThemeClasses = [
  theme("dark"),
  stylex.props(darkCoatx, darkRyuz, ryuzFonts, ryuzRadii).className ?? "",
]
  .filter(Boolean)
  .join(" ");

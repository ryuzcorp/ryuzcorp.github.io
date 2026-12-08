import * as stylex from "@stylexjs/stylex";
import { theme } from "coatx/themes.stylex";
import { colors, fonts, radii } from "coatx/tokens.stylex";
import { tokens } from "./tokens.stylex";

const SANS =
  '"Geist Variable", "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO =
  '"Geist Mono Variable", "Geist Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace';

const lightCoatx = stylex.createTheme(colors, {
  accent: "#e6edff",
  accentForeground: "#1e269c",
  background: "#fafbff",
  border: "#e2e7f4",
  card: "#ffffff",
  cardForeground: "#0e1326",
  chart1: "#2832c2",
  chart2: "#0e1326",
  chart3: "#1f4fe0",
  chart4: "#616c8c",
  chart5: "#e2e7f4",
  destructive: "#c62828",
  destructiveForeground: "#ffffff",
  foreground: "#0e1326",
  info: "#2832c2",
  infoForeground: "#ffffff",
  input: "#e2e7f4",
  inputBackground: "#ffffff",
  muted: "#f1f4fc",
  mutedForeground: "#4c5570",
  popover: "#ffffff",
  popoverForeground: "#0e1326",
  primary: "#2832c2",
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
  accent: "#1b2340",
  accentForeground: "#dbe6ff",
  background: "#090b12",
  border: "#1e253d",
  card: "#121728",
  cardForeground: "#f2f5ff",
  chart1: "#7b8cff",
  chart2: "#f2f5ff",
  chart3: "#67a4ff",
  chart4: "#8f9bbd",
  chart5: "#1e253d",
  destructive: "#f87171",
  destructiveForeground: "#090b12",
  foreground: "#f2f5ff",
  info: "#7b8cff",
  infoForeground: "#090b12",
  input: "#1e253d",
  inputBackground: "#121728",
  muted: "#141a2e",
  mutedForeground: "#9da7c4",
  popover: "#121728",
  popoverForeground: "#f2f5ff",
  primary: "#6a7cff",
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
  bg: "#090b12",
  bgSubtle: "#0f1320",
  surface: "#121728",
  surfaceHover: "#171d33",
  codeBg: "#0b0e18",
  codeInk: "#e8edff",
  codeMuted: "#7f8cb3",

  ink: "#f2f5ff",
  inkSecondary: "#bec8e2",
  inkMuted: "#8f9bbd",

  border: "#1e253d",
  borderStrong: "#2d375a",

  accent: "#7b8cff",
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

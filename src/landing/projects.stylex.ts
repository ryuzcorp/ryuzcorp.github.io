import * as stylex from "@stylexjs/stylex";
import { tokens } from "./tokens.stylex";

const narrow = "@media (max-width: 760px)";

export const projectStyles = stylex.create({
  stack: { paddingTop: "clamp(72px, 9vw, 144px)" },
  group: {
    display: "grid",
    gridTemplateColumns: { default: "34% minmax(0, 1fr)", [narrow]: "minmax(0, 1fr)" },
    columnGap: "10%",
    rowGap: "48px",
    alignItems: "start",
    paddingBlock: "clamp(56px, 7vw, 106px)",
    borderTop: `1px solid ${tokens.borderStrong}`,
  },
  intro: { position: { default: "sticky", [narrow]: "static" }, top: "64px" },
  title: {
    fontSize: "clamp(36px, 4vw, 54px)",
    letterSpacing: "-.055em",
    lineHeight: 1.06,
    fontWeight: 510,
    margin: 0,
    textWrap: "balance",
  },
  summary: {
    color: tokens.inkSecondary,
    fontSize: "17px",
    lineHeight: 1.6,
    margin: "22px 0 0",
    maxWidth: "38ch",
  },
  items: { display: "grid", gap: "clamp(52px, 6vw, 84px)", gridTemplateColumns: "minmax(0, 1fr)" },
  product: { scrollMarginTop: "48px" },
  name: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
    fontSize: "28px",
    letterSpacing: "-.04em",
    fontWeight: 540,
    lineHeight: 1.3,
    margin: 0,
  },
  description: {
    margin: "18px 0 14px",
    fontSize: "17px",
    lineHeight: 1.65,
    color: tokens.inkSecondary,
  },
  links: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    columnGap: "24px",
    rowGap: "6px",
  },
  link: { paddingInline: 0, color: tokens.accent },
  details: { width: { default: "auto", ":is([open])": "100%" } },
  summaryButton: { cursor: "pointer", fontSize: "14px", fontWeight: 500, lineHeight: "32px" },
  command: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    marginTop: "12px",
    padding: "14px",
    borderRadius: tokens.radiusSm,
    backgroundColor: tokens.bgSubtle,
  },
  code: {
    fontFamily: tokens.fontMono,
    fontSize: "13px",
    overflowWrap: "anywhere",
    userSelect: "all",
  },
});

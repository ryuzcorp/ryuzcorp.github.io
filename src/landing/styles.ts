import * as stylex from "@stylexjs/stylex";
import { tokens } from "./tokens.stylex";

export const sx = (...styles: ReadonlyArray<stylex.StyleXStyles>): string =>
  stylex.props(...styles).className ?? "";

const MOBILE = "@media (max-width: 800px)";
const NARROW = "@media (max-width: 600px)";

export const s = stylex.create({
  page: {
    backgroundColor: tokens.bg,
    color: tokens.ink,
    fontFamily: tokens.fontSans,
    margin: 0,
    WebkitFontSmoothing: "antialiased",
  },
  container: {
    width: "min(1060px, 88%)",
    marginInline: "auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: { default: "84px", [MOBILE]: "72px" },
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    paddingTop: "clamp(32px, 5vh, 64px)",
    paddingBottom: "clamp(18px, 3vh, 40px)",
  },
  heading: {
    margin: 0,
    fontSize: "clamp(34px, 8.8vw, 76px)",
    fontWeight: 480,
    lineHeight: 1.04,
    letterSpacing: "-0.066em",
  },
  heroLink: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "14px",
    marginTop: "clamp(20px, 3vh, 36px)",
    padding: "10px",
    color: { default: tokens.accent, ":hover": tokens.ink },
    textDecoration: { default: "none", ":hover": "none" },
    fontSize: "16px",
    fontWeight: 500,
  },
  heroArrow: {
    fontSize: "21px",
  },
  sky: {
    display: "block",
    position: "relative",
    overflow: "hidden",
    width: "100%",
    height: "clamp(260px, 28vw, 510px)",
    backgroundImage: 'url("/dusk.png")',
    backgroundPosition: "68% 52%",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    maskImage: "linear-gradient(transparent, black 28%, black 76%, transparent)",
    [NARROW]: {
      backgroundPositionX: "78%",
      height: "270px",
    },
  },
  skyCanvas: {
    position: "absolute",
    left: "-20px",
    top: "-10px",
    width: "calc(100% + 40px)",
    height: "calc(100% + 20px)",
    pointerEvents: "none",
    willChange: "transform",
    display: "block",
    objectFit: "cover",
    objectPosition: "68% 52%",
    imageRendering: "pixelated",
    [NARROW]: {
      objectPosition: "78% 52%",
    },
  },
  skip: {
    position: "absolute",
    top: { default: "-100px", ":focus": "0px" },
    backgroundColor: tokens.bg,
    padding: "1rem",
    zIndex: 2,
  },
  brandImage: {
    display: "block",
    filter: tokens.logoFilter,
    width: { default: "76px", [NARROW]: "62px" },
    height: "auto",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(20px, 3.5vw, 46px)",
  },
  headerNav: {
    fontSize: "15px",
    fontWeight: 480,
    [NARROW]: {
      fontSize: "14px",
    },
  },
  footerNav: {
    [NARROW]: {
      width: "100%",
    },
  },
  footer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "space-between",
    paddingBlock: "72px",
    color: tokens.inkSecondary,
    fontSize: "14px",
  },
  link: {
    color: { default: "inherit", ":hover": tokens.accent },
    textDecoration: { default: "none", ":hover": "none" },
  },
  focusRing: {
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineWidth: { default: null, ":focus-visible": "2px" },
    outlineColor: { default: null, ":focus-visible": "currentColor" },
    outlineOffset: { default: null, ":focus-visible": "5px" },
  },
  control: {
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    lineHeight: "inherit",
    borderStyle: "none",
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: { default: "transparent", ":hover": "transparent" },
    boxShadow: { default: "none", ":focus-visible": "none" },
    transform: { default: "none", ":active": "none" },
    transitionProperty: "none",
  },
  themeToggle: {
    display: "grid",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    marginRight: "-10px",
    padding: 0,
    color: { default: "inherit", ":hover": tokens.accent },
    backgroundColor: { default: "transparent", ":hover": "transparent" },
    borderStyle: "none",
    borderWidth: 0,
    cursor: "pointer",
    transform: {
      default: "none",
      ':is([aria-pressed="true"])': "rotate(180deg)",
    },
  },
});

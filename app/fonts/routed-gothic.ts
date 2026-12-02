import localFont from "next/font/local";

export const routedGothic = localFont({
  src: [
    { path: "./routed-gothic.ttf", weight: "400", style: "normal" },
    { path: "./routed-gothic-italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-routed-gothic",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

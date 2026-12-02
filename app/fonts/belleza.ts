import localFont from "next/font/local";

export const belleza = localFont({
  src: "./Belleza-Regular.ttf",
  weight: "400",
  variable: "--font-belleza",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

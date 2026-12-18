import localFont from "next/font/local";

export const telegraf = localFont({
  src: [
    { path: "./PPTelegraf-Ultralight.otf", weight: "200", style: "normal" },
    { path: "./PPTelegraf-Regular.otf", weight: "400", style: "normal" },
    { path: "./PPTelegraf-Ultrabold.otf", weight: "800", style: "normal" },
  ],
  variable: "--font-telegraf",
  display: "swap",
});

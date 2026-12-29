import localFont from "next/font/local";

export const titulo = localFont({
  src: "./_fonts/bricolage-grotesque-600.woff2",
  weight: "600",
  display: "swap",
  variable: "--fonte-titulo",
});

export const texto = localFont({
  src: "./_fonts/instrument-sans-400-600.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--fonte-texto",
});

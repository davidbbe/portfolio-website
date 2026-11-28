import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";

/** Variable width + weight: the hero letters animate both axes. */
export const displayFont = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["wdth"],
});

export const serifFont = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
});

export const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

import localFont from "next/font/local";

/**
 * Anek Latin (SIL Open Font License), the condensed face from the approved layout.
 * The typeface for all English text.
 */
export const anek = localFont({
  src: "./anek-latin.woff2",
  variable: "--font-anek-latin",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  display: "swap",
});

import localFont from "next/font/local";
import { Bebas_Neue, Instrument_Serif, Inter, Space_Grotesk } from "next/font/google";

export const fontHeading = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

export const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

export const fontBase = Inter({
  subsets: ["latin"],
  variable: "--font-base",
});

export const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const general = localFont({
  src: [
    {
      path: "../../public/fonts/GeneralSans-Light.woff2",
      weight: "300",
    },
    {
      path: "../../public/fonts/GeneralSans-Regular.woff2",
      weight: "400",
    },
    {
      path: "../../public/fonts/GeneralSans-Medium.woff2",
      weight: "500",
    },
    {
      path: "../../public/fonts/GeneralSans-Semibold.woff2",
      weight: "600",
    },
    {
      path: "../../public/fonts/GeneralSans-Bold.woff2",
      weight: "700",
    },
    {
      path: "../../public/fonts/GeneralSans-Variable.woff2",
      weight: "100 900",
    },
  ],
  variable: "--font-general",
})
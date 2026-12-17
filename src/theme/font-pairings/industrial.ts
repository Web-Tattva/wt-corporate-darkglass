import { Archivo, IBM_Plex_Sans } from "next/font/google";

/** "industrial": Archivo headings + IBM Plex Sans body. Manufacturers, engineering, construction. */
const body = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--wt-font-body",
});

const heading = Archivo({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
  variable: "--wt-font-heading",
});

export const pairing = { name: "industrial", body, heading } as const;

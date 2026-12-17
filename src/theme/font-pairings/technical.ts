import { Inter, Space_Grotesk } from "next/font/google";

/** "technical": Space Grotesk headings + Inter body. IT, cloud, software, renewables, logistics tech. */
const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--wt-font-body",
});

const heading = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--wt-font-heading",
});

export const pairing = { name: "technical", body, heading } as const;

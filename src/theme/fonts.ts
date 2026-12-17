/**
 * Active font pairing. To switch, change the import below to another file in ./font-pairings/:
 *
 *   technical  -> Space Grotesk + Inter       (IT, cloud, software, renewables, logistics)  [default]
 *   industrial -> Archivo + IBM Plex Sans     (manufacturers, engineering, construction)
 *
 * Why an import and not a site.json value: next/font preloads every font a module imports.
 * Importing only the active pairing means only its two fonts are preloaded and downloaded.
 *
 * To add a pairing: copy a file in ./font-pairings/, keep the two `variable` names
 * (--wt-font-body, --wt-font-heading), which src/app/globals.css maps to font-sans / font-heading.
 */
import { pairing } from "./font-pairings/technical";

export const FONT_PAIRING = pairing.name;

/** className for <html> that defines --wt-font-body and --wt-font-heading. */
export const fontVariables = `${pairing.body.variable} ${pairing.heading.variable}`;

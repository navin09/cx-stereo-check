// Builds the cut-down Geist and Geist Mono fonts in public/fonts/.
// Run with `npm run fonts` after changing any text shown in the popup.
//
// Geist is licensed under the SIL Open Font License 1.1, which allows
// subsetting. The licence must ship with the fonts, so it is copied to
// public/fonts/OFL.txt.

import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public/fonts");
const localesDir = join(root, "public/_locales");

const range = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join("");

// Messages shown in Geist Mono: the tile labels and the LIVE tag.
const MONO_KEYS = ["leftButton", "rightButton", "live"];

const messages = [];
for (const locale of await readdir(localesDir)) {
  const file = JSON.parse(await readFile(join(localesDir, locale, "messages.json"), "utf8"));
  messages.push(file);
}
const allText = messages.flatMap((m) => Object.values(m).map((v) => v.message)).join("");
const monoText = messages.flatMap((m) => MONO_KEYS.map((k) => m[k]?.message ?? "")).join("");

// Characters the fonts cannot draw (Japanese, Korean) fall back to the
// system font, so they are left out here.
const latinOnly = (text) => [...new Set(text)].filter((c) => c.codePointAt(0) < 0x0250).join("");

const fonts = [
  {
    name: "Geist",
    source: "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
    out: "geist.woff2",
    weights: { min: 400, max: 600 },
    text:
      range(0x20, 0x7e) +
      range(0xa0, 0xff) +
      "–—‘’“”…·×←→" +
      latinOnly(allText),
  },
  {
    name: "Geist Mono",
    source: "@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
    out: "geist-mono.woff2",
    weights: { min: 400, max: 500 },
    text: range(0x30, 0x39) + range(0x41, 0x5a) + range(0xc0, 0xde) + " Hz%.,:·–-" + latinOnly(monoText),
  },
];

await mkdir(outDir, { recursive: true });

for (const font of fonts) {
  const source = await readFile(join(root, "node_modules", font.source));
  const subset = await subsetFont(source, font.text, {
    targetFormat: "woff2",
    variationAxes: { wght: font.weights },
    preserveNameIds: [0, 13, 14],
    notdefOutline: true,
  });
  await writeFile(join(outDir, font.out), subset);
  console.log(
    `${font.name}: ${(source.length / 1024).toFixed(1)} KB -> ${(subset.length / 1024).toFixed(1)} KB (${[...new Set(font.text)].length} characters)`,
  );
}

const licences = await Promise.all(
  ["@fontsource-variable/geist/LICENSE", "@fontsource-variable/geist-mono/LICENSE"].map((p) =>
    readFile(join(root, "node_modules", p), "utf8"),
  ),
);
await writeFile(
  join(outDir, "OFL.txt"),
  `Geist and Geist Mono (subset for Stereo Check)\n\n${licences.join("\n\n-----------------------------------------------------------\n\n")}`,
);
console.log("Wrote public/fonts/OFL.txt");

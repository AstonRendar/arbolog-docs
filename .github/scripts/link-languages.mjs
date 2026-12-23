// Joins the sites Quartz builds, one per language: adds to every page the language switcher and
// the hreflang links to its translations.
// Usage: node link-languages.mjs <vault> <site>, where the site has the original language at its
// root and each translation in the folder of its language.
import fs from "node:fs";
import path from "node:path";
import { LANGUAGES, readVault } from "./vault.mjs";

const SITE_URL = "https://astonrendar.github.io";
const BASE_PATH = "/arbolog-docs/";
const PAGE_TITLE_END = "</h2>";

const [vaultFolder, site] = process.argv.slice(2);
const vault = readVault(vaultFolder);
const slugs = new Map(LANGUAGES.map((language) => [language.code, slugsOf(language)]));
const translationsOf = new Map(
  vault.versions.flatMap((version) => {
    const pages = Object.entries(version).map(([code, note]) => [code, addressOf(code, note)]);
    return pages.map(([, address]) => [address, Object.fromEntries(pages)]);
  }),
);

let count = 0;
for (const language of LANGUAGES) {
  const others = LANGUAGES.map(({ folder }) => folder).filter((folder) => folder && !language.folder);
  for (const file of pagesIn(path.join(site, language.folder), others)) {
    const address = addressOfFile(path.posix.join(language.folder, file));
    const html = fs.readFileSync(path.join(site, language.folder, file), "utf8");
    if (!html.includes(PAGE_TITLE_END)) continue;
    const translations = translationsOf.get(address);
    fs.writeFileSync(
      path.join(site, language.folder, file),
      html
        .replace("</head>", () => `${alternates(translations)}</head>`)
        .replace(PAGE_TITLE_END, () => PAGE_TITLE_END + switcher(language, translations)),
    );
    count += 1;
  }
}
const missing = [...translationsOf.keys()].filter(
  (address) => !fs.existsSync(path.join(site, fileOf(address))),
);
if (missing.length) throw new Error(`Pages not found in the site: ${missing.join(", ")}`);
console.log(`${count} pages linked to their translations`);

/** Quartz decides the address of each note; its index tells which one it chose. */
function slugsOf({ folder }) {
  const index = JSON.parse(
    fs.readFileSync(path.join(site, folder, "static/contentIndex.json"), "utf8"),
  );
  return new Map(
    Object.values(index.content ?? index).map(({ filePath, slug }) => [filePath.normalize(), slug]),
  );
}

function addressOf(code, note) {
  const { folder } = LANGUAGES.find((language) => language.code === code);
  const slug = slugs.get(code).get(note.file.normalize());
  if (!slug) throw new Error(`${note.path} is not in the site`);
  return path.posix.join(folder, slug).replace(/(^|\/)index$/, "$1");
}

function addressOfFile(file) {
  return file.replace(/\.html$/, "").replace(/(^|\/)index$/, "$1");
}

function fileOf(address) {
  return address === "" || address.endsWith("/") ? `${address}index.html` : `${address}.html`;
}

function* pagesIn(folder, excluded) {
  for (const file of fs.readdirSync(folder, { recursive: true })) {
    if (file.endsWith(".html") && !excluded.includes(file.split(path.sep)[0])) yield file;
  }
}

function alternates(translations) {
  if (!translations) return "";
  const links = Object.entries(translations).map(([code, address]) => alternate(code, address));
  return [...links, alternate("x-default", translations.en)].join("");
}

function alternate(code, address) {
  return `<link rel="alternate" hreflang="${code}" href="${SITE_URL}${pathOf(address)}"/>`;
}

function switcher(current, translations) {
  const links = LANGUAGES.map(({ code, folder, name }) => {
    const address = translations?.[code] ?? (folder && `${folder}/`);
    const state = code === current.code ? ' aria-current="true"' : "";
    return `<a href="${pathOf(address)}" hreflang="${code}" lang="${code}" data-router-ignore${state}>${name}</a>`;
  });
  return `<nav class="languages" aria-label="${current.label}">${links.join("")}</nav>`;
}

function pathOf(address) {
  return BASE_PATH + encodeURI(address);
}

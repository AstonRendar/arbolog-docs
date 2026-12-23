import fs from "node:fs";
import path from "node:path";

/** The first language is the original; the others live in a folder named after their code. */
export const LANGUAGES = [
  { code: "en", folder: "", name: "English", label: "Language" },
  { code: "es", folder: "es", name: "Español", label: "Idioma" },
  { code: "ca", folder: "ca", name: "Català", label: "Idioma" },
];

const IGNORED = new Set(["quartz", "node_modules"]);

export function readVault(root) {
  const folders = new Set(LANGUAGES.map(({ folder }) => folder).filter(Boolean));
  const languages = LANGUAGES.map((language) => ({
    ...language,
    notes: notesIn(root, language.folder, language.folder ? new Set() : folders),
  }));
  const [original, ...translations] = languages;
  const versions = new Map(original.notes.map((note) => [note.id, { en: note }]));
  const translationProblems = [];

  for (const { code, notes } of translations) {
    for (const note of notes) {
      const version = versions.get(note.translationOf);
      if (!version)
        translationProblems.push(
          `${note.path}: translation-of is ${note.translationOf ?? "missing"}, which is not an English note`,
        );
      else if (version[code])
        translationProblems.push(`${note.path}: ${version[code].path} translates the same note`);
      else version[code] = note;
    }
  }

  return {
    languages,
    notes: languages.flatMap(({ notes }) => notes),
    versions: [...versions.values()],
    translationProblems,
    untranslated: [...versions.values()].flatMap((version) =>
      translations
        .filter(({ code }) => !version[code])
        .map(({ code }) => `${version.en.path} has no "${code}" version`),
    ),
  };
}

function notesIn(root, folder, excluded) {
  const notes = [];
  const visit = (relative) => {
    for (const entry of fs.readdirSync(path.join(root, folder, relative), { withFileTypes: true })) {
      const inside = path.posix.join(relative, entry.name);
      if (entry.name.startsWith(".") || IGNORED.has(entry.name) || excluded.has(inside)) continue;
      if (entry.isDirectory()) visit(inside);
      else if (entry.name.endsWith(".md")) notes.push(readNote(root, folder, inside));
    }
  };
  visit("");
  return notes;
}

function readNote(root, folder, file) {
  const text = fs.readFileSync(path.join(root, folder, file), "utf8");
  const frontmatter = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? "";
  return {
    id: file.replace(/\.md$/, ""),
    file,
    path: path.posix.join(folder, file),
    name: path.posix.basename(file, ".md"),
    translationOf: /^translation-of:\s*(.+?)\s*$/m.exec(frontmatter)?.[1],
    text,
  };
}

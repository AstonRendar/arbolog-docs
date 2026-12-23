// Checks the vault before it is published: every wikilink reaches a note (and a heading) of its
// own language, note names are unique across languages, and every translation says which English
// note it translates.
import { readVault } from "./vault.mjs";

const HEADING = /^#{1,6}\s+(.+?)\s*$/gm;
const WIKILINK = /!?\[\[([^\]|#\\]*)(?:#([^\]|\\]+))?(?:\\?\|[^\]]*)?\]\]/g;

const vault = readVault(process.argv[2] ?? ".");
const problems = [];

const owners = new Map();
for (const note of vault.notes) {
  if (note.name === "index") continue;
  const other = owners.get(note.name);
  if (other) problems.push(`${note.path}: ${other} has the same name`);
  owners.set(note.name, note.path);
}

for (const language of vault.languages) {
  const notes = new Map(language.notes.map((note) => [note.name, note]));
  for (const note of language.notes) {
    for (const [link, name, heading] of withoutCode(note.text).matchAll(WIKILINK)) {
      const target = name ? notes.get(name) : note;
      if (!target) problems.push(`${note.path}: ${link} does not exist in "${language.code}"`);
      else if (heading && !headingsOf(target).has(heading))
        problems.push(`${note.path}: ${link} names a missing heading`);
    }
  }
}

problems.push(...vault.translationProblems);
for (const path of vault.untranslated)
  console.log(`::warning title=Not translated::${path}`);
for (const problem of problems) console.log(`::error title=Vault::${problem}`);
console.log(`${vault.notes.length} notes, ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;

function withoutCode(text) {
  return text
    .replace(/^```[\s\S]*?^```/gm, "")
    .replace(/^ {4}.*$/gm, "")
    .replace(/(`+)(?!`)[\s\S]*?[^`]\1(?!`)/g, "");
}

function headingsOf(note) {
  return new Set(
    [...note.text.replace(/^```[\s\S]*?^```/gm, "").matchAll(HEADING)].map(([, heading]) => heading),
  );
}

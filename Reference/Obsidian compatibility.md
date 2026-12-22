---
title: Obsidian compatibility
aliases: [Obsidian, .obsidian folder]
---

A vault opens in both Arbolog and Obsidian. Arbolog uses the same file formats and the same
settings files, so you can switch between the two apps, or use both on different devices.

## Same formats

- Notes: Markdown with Obsidian's extensions ([[Markdown syntax]]).
- Links: `[[wikilinks]]`, aliases, headings, block references and embeds
  ([[Links and embeds]]).
- Properties: YAML frontmatter, with types in `.obsidian/types.json` ([[Properties]]).
- Bases: `.base` files ([[Bases]]).
- Canvases: `.canvas` files in JSON Canvas ([[Canvas]]).

## The `.obsidian` folder

Arbolog reads Obsidian's settings and writes only these, in the format Obsidian writes,
keeping every other key as it is:

| File | What Arbolog writes |
|---|---|
| `app.json` | properties display, spellcheck, Vim mode, live preview, and the *Files and links* settings |
| `appearance.json` | font size, accent colour, fonts, enabled CSS snippets |
| `types.json` | property types |
| `bookmarks.json` | bookmarks |
| `workspaces.json` | workspaces |
| `hotkeys.json` | hotkeys |
| `command-palette.json` | pinned commands |

Arbolog only reads:

| File | Used for |
|---|---|
| `templates.json` | the templates folder and date and time formats ([[Templates]]) |
| `daily-notes.json` | daily notes' folder, format and template ([[Daily notes and unique notes]]) |
| `zk-prefixer.json` | unique notes' folder, format and template |
| `snippets/*.css` | CSS snippets ([[Settings#CSS snippets]]) |

Whether to sync `.obsidian/` is up to you: it is part of the repository unless your
`.gitignore` leaves it out. Syncing it shares these settings between devices; ignoring
parts of it (such as `workspace.json`, which Obsidian rewrites constantly) avoids
needless commits.

## Core plugins

Arbolog has its own version of most of Obsidian's core plugins: backlinks, outgoing links,
bookmarks, canvas, command palette, daily notes, file recovery, graph view, note composer,
outline, page preview, properties view, random note, search, slash commands, slides, tags
view, templates, unique note creator, word count, workspaces, audio recorder, Bases and
footnotes view.

## Not supported

- **Community plugins** and themes. Their files are left untouched, but Arbolog does not run
  them.
- **Obsidian Sync** and **Obsidian Publish**: Arbolog syncs with Git instead.
- **Web viewer**: web links open in your browser.

---
title: The editor
aliases: [Editor, Live preview, Source mode, Reading view]
---

Notes are plain Markdown. The editor shows them in one of three ways:

- **Live preview** (default): formatting is shown as you write. Markdown syntax such as
  `**`, `[[ ]]` or `#` appears only on the line you are editing.
- **Source mode**: the raw Markdown, with syntax highlighting. Turn live preview off in
  [[Settings]], or run *Toggle live preview and source mode* from the
  [[Command palette and hotkeys|command palette]].
- **Preview**: the rendered note, read-only. Switch between **Edit** and **Preview** with
  the buttons at the top of the note.

The word and character count of the note is shown at the bottom.

Arbolog saves automatically 600 ms after you stop typing. There is no save button;
`Cmd/Ctrl+S` synchronises instead ([[How sync works]]).

## Commands inside a note

Type `/` at the start of a word to open the list of commands and pick one: insert a
template, an image, a table, start a recording… It is the same list as the
[[Command palette and hotkeys|command palette]]. The `/` is removed when the command runs.

Right-click in a note for **Cut**, **Copy**, **Paste**, **Insert image**
and **Insert template**. On an image, the menu also opens, renames, deletes or reveals it,
or copies its link.

## Find and replace

| Action | Shortcut |
|---|---|
| Find in note | `Cmd/Ctrl+F` |
| Find and replace | `Cmd/Ctrl+Alt+F` |
| Go to line | `Cmd/Ctrl+Alt+G` |

The search panel can match case, whole words or a regular expression, and replace one
match or all of them. To search every note, use [[Search]].

## Links

- Type `[[` to link to a note, `![[` to embed any file, `[[Note#` for one of its headings and `[[Note#^` for a block.
- `Cmd/Ctrl+click` a link to follow it. Add `Shift` to open it in a new tab, or `Alt` to
  open it in a split pane. In **Preview**, a plain click follows it.
- Hold `Cmd/Ctrl` while pointing at a link to see the linked note in a pop-up.
- Type `#` to get suggestions from the vault's tags. `Cmd/Ctrl+click` a `#tag` (or click it
  in Preview) to search for it.

See [[Links and embeds]].

## Lists and tasks

- `Cmd/Ctrl+L` turns the line into a task (`- [ ]`) and toggles it between to do and done.
- Click a task's checkbox in live preview or preview to tick it.
- Pressing Enter in a list continues it; Tab and Shift+Tab indent and outdent.

## Tables

Run *Insert table* to start one. Inside a table, `Tab` and `Shift+Tab` move between cells
and tidy the table's columns; `Tab` in the last cell adds a row. With the cursor in a table, the command palette has
commands to add a row or column after the current one, delete them, and align a column
left, centre or right. See [[Markdown syntax#Tables]].

## Folding

Headings and lists can be folded with the chevron next to them in the gutter. The commands *Toggle fold*,
*Fold all* and *Unfold all* do the same from the keyboard. Arbolog remembers folds per note.
Headings can also be folded from the [[Outline]].

## Spellcheck and Vim

In [[Settings]]:

- **Spellcheck** (on by default) underlines misspelt words using the system dictionary.
- **Vim key bindings** (off by default) turns on Vim's modes and motions.

Text in right-to-left scripts (Arabic, Hebrew…) is laid out right to left, line by line.

Both settings are stored in the vault's `.obsidian/app.json`, so Obsidian and Arbolog share them.

## Properties

The YAML block at the top of a note is edited in the side panel ([[Properties]]). It can also
be left as text in the note, depending on *Properties in document* in [[Settings]].

---
title: Your first notes
---

## The window

- **Sidebar** (left): the vault name, buttons for search, today's note, new note, new
  folder and settings, the file tree, and the sync status at the bottom.
- **Main area**: the notes you have open, in [[Tabs, panes and windows|tabs and panes]].
- **Side panel** (right): information about the open note: properties, backlinks,
  outgoing links, local graph, outline, footnotes, tags, bookmarks and history.

On a phone the sidebar slides in from the ☰ button: see [[Arbolog on Android]].

## Create a note

Choose **New note** in the sidebar, or right-click a folder in the file tree and choose
*New note*. Type a name and press Enter. The name is the note's title and its file name:
`Meeting notes` becomes `Meeting notes.md`. Where new notes go is set in
[[Files and folders#Where new notes go|Files and links]].

Write. There is no save button: Arbolog saves to disk a fraction of a second after you stop
typing, and commits and pushes on the next sync.

## Link notes

Type `[[` and start typing the name of another note. Arbolog suggests matching notes; press
Enter to insert the link. In live preview, the link shows as its title:

```markdown
We agreed on the plan in [[Meeting notes]].
```

Click a link to open it. Linking to a note that does not exist yet is fine: following the
link creates it. See [[Links and embeds]] for headings, aliases and embeds.

## Find things

- `Cmd/Ctrl+O` opens a note by name.
- `Cmd/Ctrl+Shift+F` searches the text of every note ([[Search]]).
- `Cmd/Ctrl+P` opens the [[Command palette and hotkeys|command palette]]: every action of
  Arbolog by name.
- Typing `/` at the start of a word in a note opens the same commands inline.

## Synchronise

The sync status at the bottom of the sidebar shows how many changes are pending and the
current branch. Arbolog synchronises on its own every five minutes; choose **Sync now** or
press `Cmd/Ctrl+S` to do it at once. See [[How sync works]].

## Next steps

- Add metadata to notes with [[Properties]] and list them in a [[Bases|base]].
- Use [[Templates]] and [[Daily notes and unique notes|daily notes]].
- Look at your notes as a [[Graph view|graph]].

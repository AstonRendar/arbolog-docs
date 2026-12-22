---
title: Note composer
aliases: [Merge notes, Extract selection, Split note]
---

Two commands, as in Obsidian's *Note composer* core plugin, reshape notes without losing
links.

## Merge a note into another

Run **Merge current file with another file…** and pick the note to merge into. Arbolog:

1. appends the open note's text to the other note,
2. joins their [[Properties]] (lists are combined),
3. points every link to the open note at the other one,
4. deletes the open note.

## Extract a selection

Select part of a note, run **Extract current selection…** and give the new note a title.
The selected text moves to the new note, and a link to it takes its place, so nothing is
lost and the two notes stay connected.

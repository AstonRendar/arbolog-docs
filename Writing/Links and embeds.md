---
title: Links and embeds
aliases: [Wikilinks, Internal links, Embeds, Block references]
---

Links turn a folder of notes into a web of ideas. Arbolog understands both Obsidian's
wikilinks and ordinary Markdown links, and keeps them working when you rename or move
notes.

## Wikilinks

| You type | Links to |
|---|---|
| `[[Plan]]` | the note *Plan* |
| `[[Plan\|the plan]]` | *Plan*, shown as "the plan" |
| `[[Plan#Budget]]` | the *Budget* heading of *Plan* |
| `[[Plan#^a1b2c3]]` | one block (paragraph, list item…) of *Plan* |
| `[[#Budget]]` | a heading of the current note |
| `[[Projects/Plan]]` | *Plan* in the *Projects* folder, when the name alone is ambiguous |

Type `[[` and Arbolog suggests notes as you type (`![[` suggests every file). The link is
written in the format set in Files and links. After the name, type `#` to pick a heading,
or `#^` to pick a block: when the block has no id yet, Arbolog adds one (`^a1b2c3`) at the end
of it.

A link needs only the note's name, not its folder. When several notes share a name, Arbolog
picks the one with the shortest path; add part of the folder to choose another.

## Markdown links

```markdown
[the plan](Projects/Plan.md)
[budget](Projects/Plan.md#Budget)
[sibling](./Other%20note.md)
[web page](https://example.com)
```

Paths can be relative to the note (`./`, `../`). Spaces are written as `%20`.

Whether Arbolog writes new links as wikilinks or Markdown links, and with the shortest,
relative or absolute path, is set in [[Files and folders#Files and links settings|Files and links]].

## Following links

- In the editor, `Cmd/Ctrl+click` a link. `Cmd/Ctrl+Shift+click` opens it in a new tab and
  `Cmd/Ctrl+Alt+click` in a split pane.
- In **Preview**, click it. `Cmd/Ctrl+click` or a middle click opens it in a new tab.
- Hold `Cmd/Ctrl` and point at a link to preview the note in a pop-up. `Escape` closes it.

Following a link to a note that does not exist creates it, where new notes go (or in the
folder the link names).

## Embeds

Put `!` before a link to show the target inside the note:

| You type | Shows |
|---|---|
| `![[Plan]]` | the whole note |
| `![[Plan#Budget]]` | one section |
| `![[Plan#^a1b2c3]]` | one block |
| `![[photo.png]]` | an image |
| `![[talk.mp3]]`, `![[demo.mp4]]`, `![[paper.pdf]]` | an audio player, a video player, a PDF |
| `![[Projects.base]]` | a [[Bases\|base]] |

Embedded notes can embed other notes, up to three levels deep. To open a PDF at a page, add
`#page=N`: `![[paper.pdf#page=3]]`. See [[Images, media and attachments]] for sizes and file
types. When the target cannot be found, the embed says so.

## Renaming keeps links working

When you rename or move a note, folder or attachment in Arbolog, every link to it in the
vault is updated: wikilinks and Markdown links, headings, aliases and embeds included. See
[[Files and folders#Rename and move]].

## Where links show up

- [[Backlinks and outgoing links]]: what links to the note and what it links to, plus
  mentions of its title that are not links yet.
- [[Graph view]]: every note and link as a map.

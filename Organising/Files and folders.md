---
title: Files and folders
aliases: [File tree, Files and links, Excluded files, Trash]
---

The sidebar's file tree shows every file and folder of the vault, except hidden ones
(names starting with a dot, such as `.obsidian` or `.git`). Notes are shown without their
`.md` extension.

## The file tree

- Click a file to open it in the current tab. `Cmd/Ctrl+click` or a middle click opens it
  in a new tab, and `Cmd/Ctrl+Alt+click` in a new pane.
- Click a folder to open or close it. Guides show the depth of open folders.
- Right-click a file or folder for its menu: **Open in new tab**, **New note**, **New
  folder**, **New base**, **New canvas**, **Bookmark**, **Rename** and **Delete**.
- The buttons at the top of the sidebar create a note or folder at the vault's root.

The tree follows changes made outside Arbolog, such as files added by a sync, another app or
your file manager.

## Rename and move

Choose **Rename**, type the new name and press Enter. Arbolog updates **every link** to the
renamed note, folder or attachment across the vault: wikilinks and Markdown links,
headings, aliases and embeds, relative paths included. Renaming a folder moves everything
inside it and updates the links to all of it.

A name that contains `/` moves the file into that subfolder: renaming *Plan* to
`Archive/Plan` moves it into the *Archive* folder next to it.

> [!warning] Rename inside Arbolog
> Links are only updated when the rename happens in Arbolog (or Obsidian). If you rename or
> move notes with your file manager, links to them break.

## Delete

**Delete** asks for confirmation. Where the file goes depends on the *Deleted files*
setting below. A deleted file can also be recovered from the repository's history once
the deletion has been synchronised ([[Note history]]).

## Files and links settings

[[Settings]] → **Files and links** holds the vault's file settings. They are stored in
`.obsidian/app.json`, so Obsidian uses the same ones.

### Where new notes go

*Default location for new notes*:

- **Vault folder**: the vault's root.
- **Same folder as current file**: next to the note you are in.
- **In the folder specified below**: the folder you type in *Folder for new notes*.

This applies to the *New note* button, to [[Links and embeds|links to notes that do not
exist yet]] and to new notes created from a [[Bases|base]] (unless the base requires a
folder).

### New link format

How Arbolog writes the links it inserts (autocomplete, attachments, [[Note composer]]…):

- **Shortest path when possible**: just the name, `[[Plan]]`, unless another file has the
  same name.
- **Relative path to file**: `[[../Projects/Plan]]`.
- **Absolute path in vault**: `[[Projects/Plan]]`.

The **Use `[[Wikilinks]]`** switch on: links like `[[Plan]]`. Off: Markdown links like
`[Plan](Projects/Plan.md)`.

### Attachment folder

Where pasted and dropped files go ([[Images, media and attachments]]): `/` for the vault's
root, `./` for the note's folder, `./name` for a subfolder of it, or any folder of the
vault.

### Excluded files

One filter per line: a path prefix (`Archive/`) or a regular expression between slashes
(`/\.draft\.md$/`). Excluded files are left out of [[Search]], unlinked mentions and the
[[Graph view]]. They are still in the file tree and are still synchronised.

### Deleted files

- **Move to system trash** (default): the desktop's trash. On Android, which has none,
  Arbolog uses the `.trash` folder instead.
- **Move to Obsidian trash (.trash folder)**: a hidden `.trash` folder in the vault, which
  is synchronised like the rest.
- **Permanently delete**.

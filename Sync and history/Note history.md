---
title: Note history
aliases: [History, Version history, File recovery]
---

Arbolog keeps two kinds of history for every note.

## History (from Git)

Every sync commits your changes, so every synced version of a note is in the repository.
Open the **History** tab of the side panel to list the versions of the open note, newest
first. Each shows its description (yours, or one such as `Update Home and Glossary`: see
[[How sync works#Automatically or by hand]]), its date and its author.

- Select a version to read it.
- Choose **Restore this version** to bring it back. The restored text becomes a new edit,
  so the version you replaced stays in the history too.

The history appears after the first sync, and only in versioned vaults. It is the same on
every device, since it lives in the repository.

### Deleted notes

A deleted note stays in the repository's history once its deletion has been synchronised.
To get it back, use *File recovery* below while its snapshots last, or recover it with Git
or on GitHub.

## File recovery (snapshots on this device)

Like Obsidian's *File recovery* core plugin, Arbolog takes a local snapshot of a note each
time you save it, at most one every five minutes per note, and keeps snapshots for seven
days. This covers edits made between syncs and in vaults that are not versioned.

Run **Open file recovery** from the [[Command palette and hotkeys|command palette]]:

1. Filter and pick a note. Notes that no longer exist are marked *deleted*.
2. Choose a snapshot to read it.
3. Choose **Restore** to write it back.

Snapshots are stored in Arbolog's own data folder, outside the vault. They are never
synchronised and never committed.

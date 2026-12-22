---
title: Conflicts
aliases: [Conflict copy, Merge conflicts]
---

A conflict happens when two devices change the same note between syncs. Arbolog never loses
either version and never writes Git's `<<<<<<<` markers into your notes.

## What Arbolog does

| On this device | On the other device | Result |
|---|---|---|
| edited | edited | Your version stays in place. The other one is saved next to it as `Note (conflict 2026-11-21 2245).md`. |
| edited | deleted | Your version is kept. |
| deleted | edited | The other device's version comes back. |
| deleted | deleted | The note is deleted. |

The date and time in the copy's name are those of the sync. If that name is taken, Arbolog
adds a number: `Note (conflict 2026-11-21 2245 2).md`.

After a sync that created a copy, Arbolog tells you which note was affected and where the
other version went.

## Merge the two versions

Open the conflict copy. A banner says which note it is a copy of; choose **Compare and
merge**.

Arbolog shows each difference between *This note* and the *Conflict copy*. For each change,
pick **This note**, **Copy** or **Both**. Then choose **Save and delete the copy**: the
note gets the merged text and the copy is deleted.

You can also merge by hand: copy what you need from the copy into the note and delete the
copy.

## Avoiding conflicts

- Keep automatic sync on, with a short interval, on every device.
- Press `Cmd/Ctrl+S` before you close the laptop or put the phone away.
- Bases, canvases, bookmarks and other files are handled the same way: a conflict leaves a
  `(conflict …)` copy next to them.

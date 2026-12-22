---
title: Vaults
aliases: [Vault, Open a vault, Clone a repository]
---

A **vault** is a folder of Markdown notes, usually a Git repository. Everything inside it
(notes, folders, images, bases, canvases) is an ordinary file you can also open with
Obsidian or any text editor. Arbolog adds no database: what you see in the file tree is what
is on disk.

When Arbolog starts without a vault open, it shows the welcome screen with three ways in and
your **recent vaults**.

## Clone a repository

Use this when your notes are already in a repository on GitHub or another Git host, or to
start on a new device.

1. Choose **Clone repository**.
2. If you are [[Sign in with GitHub|signed in with GitHub]], pick one of your repositories
   from the list. Otherwise type its HTTPS address, such as
   `https://github.com/me/notes.git`.
3. On desktop, choose **Choose folder and clone** and pick the folder that will hold the
   vault. On Android the vault is kept inside the app ([[Arbolog on Android]]).

Cloning can take a moment, depending on the size of the repository. Once it finishes, the
vault opens and synchronises every few minutes ([[How sync works]]).

A private repository on a host other than GitHub needs a token: see
[[Other Git hosts and tokens]].

## Open a folder

*Desktop only.* **Open folder** opens any folder on your computer as a vault: an existing
Obsidian vault, a clone you made with Git, or a folder of Markdown files.

- If the folder is a Git repository, Arbolog synchronises it with its `origin` remote.
- If it is not, the sync status says **Not versioned**. Arbolog works with it as with any
  other vault, without history or sync until you version it (below).

## Create a vault

**Create vault** asks for a name and, on desktop, where to put it. Arbolog creates an empty
folder and opens it. To give it history and sync:

1. Open [[Settings]] and choose **Version this folder**. Arbolog turns the folder into a Git
   repository, and from then on every sync commits your changes locally.
2. Create an empty repository on GitHub (or another host), and paste its address into
   **Remote repository** in [[Settings]]. The next sync pushes your notes to it.

A vault without a remote is still versioned: you get the [[Note history]] on this device,
and you can connect it to a remote later.

## Switch vaults

Click or tap the vault name at the top of the sidebar, or run *Open another vault* from
the [[Command palette and hotkeys|command palette]], to jump to another vault. Pending
edits are saved first.

- On desktop, the list shows your recent vaults (up to eight).
- On Android, it shows every vault kept in the app.
- **Manage vaults…** goes back to the welcome screen to open, create, clone or delete
  vaults.

On desktop, a vault is just a folder: to remove it, delete the folder from your file
manager.

The ⏏ button at the top of the sidebar closes the vault and returns to the welcome screen.

## Delete a vault from this device

*Android only.* On the welcome screen, each vault has a delete button. It removes
the vault's files from this device to free space. **Changes that were not synchronised are
lost.** The remote repository is not touched, so you can clone the vault again at any
time.

## What a vault contains

- **Notes**: `.md` files. The note's title is its file name.
- **Attachments**: images, audio, video, PDFs and any other file ([[Images, media and attachments]]).
- **Bases** (`.base`) and **canvases** (`.canvas`): see [[Bases]] and [[Canvas]].
- **`.obsidian/`**: Obsidian's settings folder. Arbolog reads it and writes a few of its
  files, in Obsidian's format ([[Obsidian compatibility]]).

Files and folders whose name starts with a dot are hidden from the file tree.

---
title: Vaults
aliases: [Vault, Open a vault, Clone a repository, Save to GitHub, My vaults]
---

A **vault** is a folder of Markdown notes, usually a Git repository. Everything inside it
(notes, folders, images, bases, canvases) is an ordinary file you can also open with
Obsidian or any text editor. Arbolog adds no database: what you see in the file tree is what
is on disk.

When Arbolog starts without a vault open, it shows the welcome screen with three ways in and
your **recent vaults**: the five you used last. The first time, it offers to connect your GitHub
account ([[Sign in with GitHub]]); you can also continue without it.

## Clone a repository

Use this when your notes are already in a repository on GitHub or another Git host, or to
start on a new device.

1. Choose **Clone repository**.
2. If you are [[Sign in with GitHub|signed in with GitHub]], pick one of your repositories
   from the list. Otherwise type its HTTPS address, such as
   `https://github.com/me/notes.git`.
3. On desktop, choose **Choose folder and clone**; on Android, **Clone**.
4. If the repository has several branches, pick the one you work on. The default branch
   comes first, but it may not be the one with your latest notes ([[Branches]]).
5. On desktop, pick the folder that will hold the vault. On Android the vault is kept
   inside the app ([[Arbolog on Android]]).

Cloning can take a moment, depending on the size of the repository. Once it finishes, the
vault opens and synchronises every few minutes ([[How sync works]]).

A private repository on a host other than GitHub needs a token: see
[[Other Git hosts and tokens]].

## Open a folder

*Desktop only.* **Open folder** opens any folder on your computer as a vault: an existing
Obsidian vault, a clone you made with Git, or a folder of Markdown files.

- If the folder is a Git repository, Arbolog synchronises it with its `origin` remote.
- If it is not, the sync status says **Not versioned**. Arbolog works with it as with any
  other vault, without history or sync, until you save it to GitHub (below).

## Create a vault

**Create vault** asks for a name and, on desktop, where to put it. Arbolog creates an empty
folder and opens it. Turn on **Save it to GitHub too** to go on to the next section at once.

## Save a vault to GitHub

A vault that is only on this device shows **Save to GitHub** at the bottom of the sidebar. It
works for a vault you have just created and for a folder you already had, such as an Obsidian
vault. You need to be [[Sign in with GitHub|signed in with GitHub]].

1. Choose **Save to GitHub**. Arbolog says how many files it will upload.
2. Choose the name of the repository. It is **private** unless you change it.
3. Confirm. Arbolog creates the repository in your account and uploads the vault.

From then on the vault synchronises like any other. If the folder holds a file larger than
100 MB, Arbolog names it and creates nothing: GitHub does not accept it, so move it out of the
vault or add it to `.gitignore` first.

The repository is created under your own account. To use an organisation, or a host other than
GitHub, create an empty repository there, choose **Version this folder** in [[Settings]] and
paste its address into **Remote repository**.

A vault without a remote can still be versioned with **Version this folder**: you get the
[[Note history]] on this device, and you can save it to GitHub later.

## My vaults

Every vault you open on a device is added to **My vaults**. To see the list, click or tap the
vault name at the top of the sidebar, or run *My vaults* from the
[[Command palette and hotkeys|command palette]]. Each vault shows where it is saved: its
repository, or only this device.

- Pick a vault to switch to it. Pending edits are saved first.
- **Add a vault…** goes back to the welcome screen to open, create or clone another one.
- On desktop, you can take a vault off the list. Its folder and its notes stay where they are;
  to delete them, use your file manager.

The ⏏ button at the top of the sidebar closes the vault and returns to the welcome screen.

## Delete a vault from this device

*Android only.* In **My vaults**, each vault has a delete button. It removes the vault's files
from this device to free space. **Changes that were not synchronised are lost.** The remote
repository is not touched, so you can clone the vault again at any time.

## What a vault contains

- **Notes**: `.md` files. The note's title is its file name.
- **Attachments**: images, audio, video, PDFs and any other file ([[Images, media and attachments]]).
- **Bases** (`.base`) and **canvases** (`.canvas`): see [[Bases]] and [[Canvas]].
- **`.obsidian/`**: Obsidian's settings folder. Arbolog reads it and writes a few of its
  files, in Obsidian's format ([[Obsidian compatibility]]).

Files and folders whose name starts with a dot are hidden from the file tree.

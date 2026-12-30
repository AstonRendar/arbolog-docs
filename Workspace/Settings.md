---
title: Settings
aliases: [Preferences, Appearance, Theme, Language, CSS snippets]
---

Open **Settings** with the ⚙ button at the top of the sidebar, with `Cmd/Ctrl+,` or from the
[[Command palette and hotkeys|command palette]]. Everything is in one window: choose a section
on the left, or among the icons at the top on a phone.

Changes apply as you make them; there is no Save button. What you type applies when you press
Enter, leave the field or close the window.

The language, the theme and when to sync belong to the app on this device. The rest belongs to
the vault and is stored in its `.obsidian/` folder, so it follows the vault to every device and
to Obsidian. **Editor**, **Files and links** and **Hotkeys** only appear with a vault open.

## General

- **Language**: English, Español, 简体中文 or Català, or *Same as the system*.
- The version of Arbolog you have.

## Editor

- **Properties in document**: *Hidden* or *Source* ([[Properties]]).
- **Spellcheck**, **Vim key bindings** and **Live preview** ([[The editor]]).

## Files and links

Where new notes and attachments go, link format, excluded files and deleted files
([[Files and folders#Files and links settings]]).

## GitHub

- **GitHub**: [[Sign in with GitHub]], sign out, or paste a token instead
  ([[Other Git hosts and tokens]]).
- **Upload changes**: *Automatically* or *When I press the button*
  ([[How sync works#Automatically or by hand]]).
- **Sync every (minutes, 0 = off)**: the automatic sync interval, 5 by default
  ([[How sync works]]).
- **Remote repository**: the address the vault syncs with. Change it and choose **Connect**
  to connect the vault to another repository. If the vault is not versioned yet, **Version this
  folder** appears ([[Vaults#Save a vault to GitHub]]).

## Hotkeys

The keys of every command ([[Command palette and hotkeys#Hotkeys]]).

## Appearance

- **Theme**: *Light*, *Dark* or *Same as the system*.

With a vault open, **Appearance** also sets how its notes look, stored in
`.obsidian/appearance.json` as in Obsidian:

- **Font size** of the note text, from 10 to 30 px (16 by default).
- **Accent colour**: turn on *Custom accent colour* and pick one.
- **Text font**, **Interface font** and **Monospace font**: the name of any font installed
  on the system, or *Default*.
- **CSS snippets**: turn on the snippets of the vault.

### CSS snippets

A snippet is a `.css` file in the vault's `.obsidian/snippets/` folder. Put files there
(with your file manager, or in Obsidian) and turn them on in **Appearance**. They apply to
Arbolog's whole window, so you can restyle headings, callouts or anything else. Snippets
written for Obsidian may target Obsidian's own class names, which Arbolog does not always
share.

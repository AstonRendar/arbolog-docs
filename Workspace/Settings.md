---
title: Settings
aliases: [Preferences, Appearance, Theme, Language, CSS snippets]
---

Open **Settings** with the ⚙ button at the top of the sidebar, or from the
[[Command palette and hotkeys|command palette]]. Choose **Save** to apply the changes.
The last line, below the buttons, is the version of Arbolog you have.

Some settings belong to the app on this device; others belong to the vault and are stored
in its `.obsidian/` folder, so they follow the vault to every device and to Obsidian.

## App settings (this device)

- **Language**: English, Español, 简体中文 or Català, or *Same as the system*.
- **Theme**: *Light*, *Dark* or *Same as the system*.
- **Upload changes**: *Automatically* or *When I press the button*
  ([[How sync works#Automatically or by hand]]).
- **Sync every (minutes, 0 = off)**: the automatic sync interval, 5 by default
  ([[How sync works]]).
- **GitHub**: [[Sign in with GitHub]], sign out, or paste a token instead
  ([[Other Git hosts and tokens]]).

## Vault settings

With a vault open:

- **Properties in document**: *Hidden* or *Source* ([[Properties]]).
- **Spellcheck**, **Vim key bindings** and **Live preview** ([[The editor]]).
- **Hotkeys** ([[Command palette and hotkeys]]).
- **Files and links**: where new notes and attachments go, link format, excluded files and
  deleted files ([[Files and folders#Files and links settings]]).
- **Appearance** (below).
- **Remote repository**: the address the vault syncs with. Changing it connects the vault
  to another repository. If the vault is not versioned yet, **Version this folder** appears
  ([[Vaults#Save a vault to GitHub]]).

## Appearance

**Appearance** sets how notes look, stored in `.obsidian/appearance.json` as in Obsidian:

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

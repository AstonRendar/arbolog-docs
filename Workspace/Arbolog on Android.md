---
title: Arbolog on Android
aliases: [Android, Mobile, Phone]
---

Arbolog on Android is the same app as on desktop, laid out for a phone. Install it from the
`.apk` of the [latest release](https://github.com/AstonRendar/arbolog/releases/latest)
([[Install Arbolog]]).

## Vaults live inside the app

Android does not let apps work freely in any folder, so Arbolog keeps its vaults in its own
storage:

- **Clone repository** and **Create vault** put the vault inside the app. There is no
  *Open folder*.
- **My vaults** lists every vault kept in the app.
- **Delete** in **My vaults** removes a vault from the phone to free space. Changes
  not yet synchronised are lost; the remote repository is not touched.

The usual way to start is to [[Sign in with GitHub]] and clone the repository you already
use on your computer.

## The layout

- The ☰ button shows the sidebar: file tree, search and sync status. Tap outside it to
  close it.
- The **+** button next to the tabs opens a note in a new tab ([[Tabs, panes and windows]]).
- The button at the end of the tabs shows the side panel: [[Properties]], backlinks, outline,
  history… Tap outside it to close it.
- The vault name at the top opens **My vaults**.
- Android's **Back** button or gesture closes what is open over the note, starting with the last
  thing you opened: a menu, a window, the search in a note, the side panel or the sidebar. With
  nothing left to close, it leaves Arbolog.
- Only the active pane is shown, even if the vault was split on desktop.
- Selecting text uses the system's menu (copy, paste…) instead of Arbolog's right-click menu.

## What is different

- **Versions** name the phone's model below their description: `Sync from Pixel 8`.
- **Deleted files** go to the vault's `.trash` folder when the setting says *system trash*,
  since Android has none.
- **Export to PDF** and **pop-out windows** are not available.
- **Recording audio** asks for microphone permission the first time.

Everything else (editor, links, properties, bases, canvas, graph, search, history,
conflicts, branches) works as on desktop.

## Tips

- Keep automatic sync on, and tap **Sync now** before you put the phone away, so your
  edits reach your other devices quickly ([[Conflicts]]).

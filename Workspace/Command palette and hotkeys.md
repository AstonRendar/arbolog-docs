---
title: Command palette and hotkeys
aliases: [Command palette, Hotkeys, Slash commands, Commands]
---

## Command palette

Press `Cmd/Ctrl+P`, or choose the palette button in the sidebar, to see every command of
Arbolog. Type part of a command's name to filter the list; letters only need to appear in
order. Press Enter to run the highlighted command.

With nothing typed, the palette lists **pinned** commands first, then the ones you used
most recently, then the rest by name. **Pin** and **Unpin** keep a command at the top. Pins
are stored in `.obsidian/command-palette.json`, as in Obsidian.

Each command shows its hotkey, if it has one. Commands that act on a note (find, tables,
folding, templates, slides…) only appear when a note is open.

### Slash commands

In a note, type `/` at the start of a word to get the same commands in a menu at the
cursor. Keep typing to filter, then press Enter.

## Hotkeys

Open [[Settings]] → **Hotkeys**, or run *Hotkeys* from the palette, to see and change the
key of every command.

- **Filter commands** to find one.
- **+** (*Add a hotkey*) and press the keys you want.
- **×** next to a hotkey removes it.
- **Restore** (↺) brings back a command's default hotkeys.
- A hotkey used by two commands is marked *Another command uses this hotkey*.

Hotkeys are stored in the vault's `.obsidian/hotkeys.json`, with Obsidian's command ids
where Obsidian has the same command, so hotkeys you set in Obsidian work in Arbolog and the
other way round. `Mod` means `Cmd` on macOS and `Ctrl` elsewhere.

See [[Keyboard shortcuts]] for the defaults.

## All commands

| Command | Default hotkey |
|---|---|
| Open note | `Mod+O` |
| Open command palette | `Mod+P` |
| Search in all files | `Mod+Shift+F` |
| Sync now | `Mod+S` |
| Close current tab | `Mod+W` |
| Go to next tab / previous tab | `Ctrl+Tab` / `Ctrl+Shift+Tab` |
| New note, New folder, New base, New canvas | |
| Open today's note | |
| Create new unique note | |
| Open random note | |
| Split right, Split down | |
| Choose branch | |
| Open graph view | |
| Manage workspaces | |
| Open file recovery | |
| Settings, Hotkeys | |
| My vaults | |
| Save to GitHub | |
| Name this version | |
| Find in note | `Mod+F` |
| Find and replace | `Mod+Alt+F` |
| Toggle checkbox status | `Mod+L` |
| Insert table; add row or column after; delete row or column; align column left, centre or right | |
| Toggle live preview and source mode | |
| Toggle fold, Fold all, Unfold all | |
| Merge current file with another file…, Extract current selection… | |
| Insert template | |
| Insert image | |
| Start presentation | |
| Start or stop recording audio | |
| Move to new window (desktop) | |
| Export to PDF (desktop) | |

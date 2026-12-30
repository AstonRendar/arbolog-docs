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
key of every command. The most common commands already have one.

- **Filter commands** to find one.
- Press a hotkey, or **Blank** on a command without one, and then the keys you want.
- **+** gives a command another hotkey.
- **×** next to a hotkey removes it.
- **Restore** (↺) brings back a command's default hotkeys.
- If another command has the same hotkey, Arbolog says which one.

A hotkey needs `Ctrl`, `Alt` or `Cmd`, because a letter on its own is text. Function keys (`F1`,
`F2`…) work on their own.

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
| New note | `Mod+N` |
| New folder | `Mod+Shift+N` |
| New base, New canvas |  |
| Open today's note | `Mod+Shift+D` |
| Create new unique note |  |
| Open random note |  |
| Split right, Split down |  |
| Choose branch | `Mod+Shift+B` |
| Open graph view | `Mod+G` |
| Manage workspaces |  |
| Open file recovery |  |
| Settings | `Mod+,` |
| Hotkeys |  |
| My vaults | `Mod+Shift+O` |
| Save to GitHub |  |
| Name this version | `Mod+Shift+S` |
| Find in note | `Mod+F` |
| Find and replace | `Mod+Alt+F` |
| Toggle checkbox status | `Mod+L` |
| Bold | `Mod+B` |
| Italic | `Mod+I` |
| Strikethrough | `Mod+Shift+X` |
| Highlight | `Mod+Shift+H` |
| Inline code | `Mod+Shift+C` |
| Insert link | `Mod+K` |
| Plain text; Heading 1 to 6 | `Mod+Alt+0`; `Mod+Alt+1` to `Mod+Alt+6` |
| Numbered list | `Mod+Shift+7` |
| Bullet list | `Mod+Shift+8` |
| Quote | `Mod+Shift+9` |
| Insert table, Delete table |  |
| Add, move, duplicate or delete a row or a column of a table; sort by a column; align it |  |
| Switch between editing and preview | `Mod+E` |
| Toggle live preview and source mode | `Mod+Shift+E` |
| Toggle fold, Fold all, Unfold all |  |
| Merge current file with another file…, Extract current selection… |  |
| Insert template | `Mod+Alt+T` |
| Insert image | `Mod+Alt+I` |
| Start presentation |  |
| Start or stop recording audio | `Mod+Shift+R` |
| Move to new window (desktop) |  |
| Export to PDF (desktop) | `Mod+Shift+P` |

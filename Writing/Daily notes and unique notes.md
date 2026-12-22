---
title: Daily notes and unique notes
aliases: [Daily notes, Journal, Unique note, Zettelkasten]
---

## Daily notes

**Open today's note** (the calendar button in the sidebar, or the command of the same name)
opens the note for today, creating it the first time. Use it as a journal, a log or an
inbox.

Arbolog reads Obsidian's *Daily notes* settings from `.obsidian/daily-notes.json`:

```json
{
  "folder": "Journal",
  "format": "YYYY-MM-DD",
  "template": "Templates/Daily"
}
```

- **`folder`**: where daily notes go. Default: the vault's root.
- **`format`**: the note's name, with the date tokens of [[Templates#Variables]]. Default:
  `YYYY-MM-DD`, such as `2026-12-21`. Slashes make folders: `YYYY/MM/YYYY-MM-DD` files each
  day under its year and month.
- **`template`**: a note whose content starts each new daily note, with its
  [[Templates#Variables|variables]] filled in.

## Unique notes

**Create new unique note** creates a note named after the current minute, such as
`202612212245`: one note per idea, as in a Zettelkasten. Its settings come from Obsidian's
*Unique note creator*, in `.obsidian/zk-prefixer.json`, with the same `folder`, `format`
(default `YYYYMMDDHHmm`) and `template` keys.

Running it again in the same minute opens the note created then.

## Random note

**Open random note** opens a note picked at random, to resurface old ideas.

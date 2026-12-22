---
title: Templates
---

A template is a note whose content you insert into other notes: a meeting skeleton, a
book review, a weekly plan. Arbolog uses the same templates folder and settings as
Obsidian's *Templates* core plugin.

## Set up the templates folder

Arbolog reads the settings from `.obsidian/templates.json`. If you have set up templates in
Obsidian, Arbolog already uses them. Otherwise, create a folder for your templates (say
`Templates`) and the file `.obsidian/templates.json`:

```json
{
  "folder": "Templates",
  "dateFormat": "YYYY-MM-DD",
  "timeFormat": "HH:mm"
}
```

`dateFormat` and `timeFormat` are optional; the values above are the defaults.

## Insert a template

Run **Insert template** from the [[Command palette and hotkeys|command palette]], the `/`
menu or the right-click menu, and pick one. Its text is inserted at the cursor. If the
template has [[Properties]], they are added to the note's: lists are joined, and the
note's own values win for the rest.

## Variables

| Variable | Becomes |
|---|---|
| `{{title}}` | the note's title |
| `{{date}}` | today's date, in `dateFormat` |
| `{{time}}` | the current time, in `timeFormat` |
| `{{date:dddd D MMMM}}` | today's date in the format you give |
| `{{time:HH}}` | the current time in the format you give |

Formats use Moment.js tokens:

| Token | Meaning | Example |
|---|---|---|
| `YYYY` / `YY` | year | `2026` / `26` |
| `MMMM` / `MMM` / `MM` / `M` | month | `December` / `Dec` / `12` / `12` |
| `DD` / `D` | day of the month | `05` / `5` |
| `dddd` / `ddd` | weekday | `Monday` / `Mon` |
| `HH` / `H` | hour (24 h) | `09` / `9` |
| `mm` / `m` | minutes | `05` / `5` |

Templates are also used by [[Daily notes and unique notes]].

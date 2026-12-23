---
title: Properties
aliases: [Frontmatter, Metadata, YAML]
---

Properties are typed fields of a note: a status, a date, a list of people. They are stored as
a YAML block at the top of its file, exactly as Obsidian writes it, and they power [[Bases]]
and [[Search#Operators|property searches]].

```markdown
---
status: draft
due: 2026-12-31
reviewed: false
people:
  - Ana
  - Joan
tags:
  - project
aliases:
  - The plan
---

The note's text starts here.
```

## Edit properties

The **Properties** tab of the side panel shows the block as a small form, so the note itself
keeps all the room for its text. On a phone or in a narrow window, open the side panel with the
button at the end of the tabs.

- **Add property** adds a field: type its name, then its value.
- Click a value to change it. Lists take one value at a time; Arbolog suggests values used
  elsewhere in the vault.
- **Remove** (×) deletes a property or a single value of a list.

In **Preview** the fields are only for reading, and their links can be followed.

If the YAML is not valid, Arbolog says so and leaves the block as text for you to fix.

## Types

Each property name has one type in the whole vault. Click the icon next to a property to
change it:

| Type | Example |
|---|---|
| Text | `status: draft` |
| List | `people: [Ana, Joan]` |
| Number | `pages: 120` |
| Checkbox | `reviewed: true` |
| Date | `due: 2026-12-31` |
| Date & time | `meeting: 2026-12-31T10:30` |
| Tags | `tags: [project, urgent]` |
| Aliases | `aliases: [The plan]` |

Types are stored in `.obsidian/types.json`, shared with Obsidian. A property without a
stored type gets one from its value.

## Special properties

- **`tags`**: the note's tags, which count like `#tags` in the text ([[Tags]]).
- **`aliases`**: other names for the note, kept for Obsidian, which offers them when linking.

## Rename a property everywhere

Under **All properties**, in the same tab, double-click a property's name to rename it in every note that has it (except notes that
already have a property with the new name).

## Edit them as text

*Properties in document* in [[Settings]] chooses whether the block also appears in the note:

- **Hidden**: only in the side panel (default).
- **Source**: as plain YAML at the top of the note while you edit it.

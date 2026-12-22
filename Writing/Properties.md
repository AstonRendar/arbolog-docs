---
title: Properties
aliases: [Frontmatter, Metadata, YAML]
---

Properties are typed fields at the top of a note: a status, a date, a list of people. They
are stored as a YAML block, exactly as Obsidian writes it, and they power [[Bases]] and
[[Search#Operators|property searches]].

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

In live preview the block is shown as a small form:

- **Add property** adds a field: type its name, then its value.
- Click a value to change it. Lists take one value at a time; Arbolog suggests values used
  elsewhere in the vault.
- **Remove** (×) deletes a property or a single value of a list.

The **Properties** tab of the side panel shows the same form, which is handy when the
properties are hidden in the note.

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

Double-click a property's name to rename it in every note that has it (except notes that
already have a property with the new name).

## Show, hide or keep as text

*Properties in document* in [[Settings]] chooses how the block appears in notes:

- **Visible**: as a form (default).
- **Hidden**: not shown in the note; use the side panel's **Properties** tab.
- **Source**: as plain YAML.

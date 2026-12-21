---
title: Tags
---

Tags group notes across folders. Write them anywhere in a note's text or in its `tags`
[[Properties|property]]:

```markdown
---
tags: [project, meeting]
---

Discussed the #budget for #project/alpha.
```

- A tag starts with `#` and is followed by letters, digits, `_`, `-` or `/`. A tag cannot
  be only a number (`#2026` is not a tag). Text in code is never a tag.
- `/` makes **nested tags**: `#project/alpha` is also found under `#project`.
- Tags ignore case: `#Project` and `#project` are the same tag.
- Typing `#` in the editor suggests the vault's tags.

## The Tags tab

The **Tags** tab of the side panel lists every tag of the vault as a tree, with how many
notes use each. Click a tag to [[Search|search]] for it.

In a note, `Cmd/Ctrl+click` a tag in the editor, or click it in Preview, to search for it.

## Find notes by tag

- In [[Search]]: `tag:#project` or simply `#project`.
- In a [[Bases|base]]: the filter `file.hasTag("project")`.

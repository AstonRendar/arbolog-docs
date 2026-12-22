---
title: Arbolog links
aliases: [arbolog://, URI, Deep links]
---

Other apps can open Arbolog with `arbolog://` links, like Obsidian's `obsidian://` links. Use
them in a launcher, a shortcut, a task manager or a web page.

## Open a note

```
arbolog://open?vault=Notes&file=Projects/Plan
```

- **`vault`**: the name of the vault's folder. It must be the open vault or one in
  [[Vaults#My vaults|My vaults]].
- **`path`**: instead of `vault`, the full path to the vault's folder:
  `arbolog://open?path=/Users/me/Notes&file=Plan`.
- **`file`**: the note, by name or path, with or without `.md`. Without it, the vault opens
  on its own.

## Search

```
arbolog://search?vault=Notes&query=tag:%23todo
```

Opens the vault and runs the [[Search|search]] in `query`.

## Encoding

Values must be URL-encoded: a space is `%20`, `#` is `%23`, `/` can stay as it is.
`Projects/Meeting notes` becomes `file=Projects/Meeting%20notes`.

On Linux and Windows, Arbolog registers the `arbolog://` scheme when it starts; open Arbolog once
after installing it.

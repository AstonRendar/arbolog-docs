---
title: Search
aliases: [Search operators, Find in all notes]
---

Press `Cmd/Ctrl+Shift+F`, or choose ⌕ at the top of the sidebar, to search the vault. The
sidebar shows two groups of results:

- **Files**: files whose name matches, as you type. Letters only need to appear in order,
  so `mtnt` finds *Meeting notes*. Include a `/` to match folders too: `proj/plan`.
- **In notes**: notes whose text matches, grouped by note, with each matching line.

Matching words are highlighted in the results. Click a result to open the note
(`Cmd/Ctrl+click` for a new tab). **Sort results** orders them by file name,
modified time or created time. **Bookmark this search** saves it in [[Bookmarks]].

To open a note by name without searching its text, use `Cmd/Ctrl+O`.

## Search syntax

Arbolog understands Obsidian's search syntax. Searches ignore case unless you use
`match-case:`.

| Query | Finds notes that contain |
|---|---|
| `budget meeting` | both words, anywhere |
| `"budget meeting"` | the exact phrase |
| `budget OR meeting` | either word |
| `budget -draft` | *budget* but not *draft* |
| `(budget OR cost) 2026` | groups with parentheses |
| `/\d{4}-\d{2}/` | a regular expression |

## Operators

| Operator | Matches |
|---|---|
| `file:plan` | the file name |
| `path:projects/` | the file's path |
| `content:budget` | the text only, not the name |
| `line:(budget cost)` | both terms on the same line |
| `block:(budget cost)` | both terms in the same block |
| `section:(budget cost)` | both terms under the same heading |
| `tag:#project` or `#project` | the tag, nested tags included (`#project/alpha`) |
| `task:call` | a task, done or not, containing *call* |
| `task-todo:call` | a task still to do |
| `task-done:call` | a done task |
| `match-case:Budget` | *Budget* with that exact case |
| `[status]` | notes that have the property *status* |
| `[status:draft]` | notes whose *status* is *draft* |

Operators combine with everything above: `path:projects/ [status:draft] -tag:#archived`.

Files listed as [[Files and folders#Excluded files|excluded]] are left out of the results.

## Search from elsewhere

- `Cmd/Ctrl+click` a `#tag` in a note, or click it in [[Tags]], to search for it.
- An `arbolog://search` link opens a search from another app ([[Arbolog links]]).

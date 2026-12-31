---
title: Bases
aliases: [Base, Database views, Kanban, Board]
---

A **base** turns your notes into a database: it lists the notes that match its filters,
with their [[Properties]] as columns, and lets you edit those properties in place. Bases
are `.base` files in Obsidian's format, so they open in Obsidian too.

## Create a base

Right-click a folder in the file tree and choose **New base**, or run *New base* from the
[[Command palette and hotkeys|command palette]]. A new base has one table view listing
every file in the vault. Configure it to narrow it down.

## Views

A base has one or more **views**, shown as tabs at the top. Each view has its own layout,
columns, filters, sorting and grouping.

| Layout | Shows |
|---|---|
| **Table** | one row per note, one column per property |
| **Cards** | a grid of cards, optionally with an image from a property |
| **List** | a compact list |
| **Board** | a kanban board: one column per value of the property the view is grouped by |

The number of results is shown next to the views. **New view** adds one;
**Configure view** changes the current one, where you can also **Duplicate** or
**Delete view** (a base always keeps at least one view).

## Configure a view

**Configure view** opens the view's settings:

- **Name** and **Type** (layout).
- **Columns**: the properties to show, in order. Add, move up or down, or remove them.
  Besides note properties you can show file information: *File name*, *Name*, *Path*,
  *Folder*, *Extension*, *Size*, *Created*, *Modified*, *Tags* and *Links*, and any
  formula of the base.
- **Sort**: one or more properties, each ascending or descending. Empty values go last.
- **Group by**: a property and a direction. Rows are shown in groups, one per value.
  A **Board** needs it.
- **Filters**: conditions on properties, matching **all conditions** or **any
  condition**. Nested filters (groups of *and*, *or* and *not*) cannot be changed here:
  use **Edit file**, below.
- **Result limit**: show at most this many rows.

Choose **Save** to write the changes to the `.base` file.

## Edit notes from a base

In a table, cells of note properties are editable:

- Click a cell, or move with the arrow keys; `Home` and `End` jump along the row.
- `Enter`, `F2` or just typing edits the cell; `Delete` clears it.
- Copy, cut and paste work on the selected cell.
- `Cmd/Ctrl+Z` undoes and `Cmd/Ctrl+Shift+Z` (or `Ctrl+Y`) redoes your edits in the view.

The change is written into that note's properties. File information and formulas are
computed and cannot be edited.

On a **Board**, drag a card to another column to change its property to that column's
value.

**New note** creates a note that belongs in the view: in the folder its filters require
(or next to the base), with the properties and tags its filters ask for already set.

## Summaries

A table can show a summary of a column's values below it: *Average*, *Min*, *Max*, *Sum*,
*Range*, *Median*, *Std. deviation*, *Earliest*, *Latest*, *Checked*, *Unchecked*, *Empty*,
*Filled* or *Unique*. Set them per column in the view's `summaries` key, as Obsidian
writes it:

```yaml
views:
  - type: table
    summaries:
      price: Sum
      rating: Average
```

A base can also define its own summaries as formulas over `values`, the column's values.

## Bases inside notes

Embed a base file in a note:

```markdown
![[Projects.base]]
```

Or write a base directly in a note with a `base` code block, using the same YAML as a
`.base` file:

    ```base
    filters:
      and:
        - file.hasTag("book")
    views:
      - type: table
        name: Reading list
        order: [file.name, author, rating]
    ```

Inside a note, `this` refers to that note, so a base can list, for example, the notes that
link to the note it is in: `file.hasLink(this.file)`.

## The `.base` file

A base is YAML. Arbolog keeps every key it does not manage, so settings made in Obsidian are
never lost.

**Edit file** opens that text in Arbolog, for what **Configure view** does not cover: formulas,
filters of the whole base, nested filters or summaries. It is saved as you type, like a note, and
**Show results** goes back to the view.

A base with an error can be edited too. Instead of the results it says what is wrong; choose
**Edit file** to correct it. The message stays above the text until the base is valid.

```yaml
filters:
  and:
    - file.inFolder("Projects")
    - status != "done"
formulas:
  overdue: due < today() && status != "done"
properties:
  status:
    displayName: Status
views:
  - type: table
    name: Open projects
    order: [file.name, status, due, formula.overdue]
    sort:
      - property: due
        direction: ASC
    groupBy:
      property: status
      direction: ASC
    limit: 50
  - type: cards
    name: Gallery
    image: cover
```

- **`filters`**: which files the whole base includes (each view can add its own).
- **`formulas`**: computed properties, used as `formula.name` ([[Base formulas and filters]]).
- **`properties`**: display names for columns.
- **`views`**: each view's `type` (`table`, `cards`, `list`, or `kanban` for a board),
  `name`, column `order`, `sort`, `groupBy`, `limit`, `filters` and `summaries`. Cards also
  take `image`, `imageFit`, `imageAspectRatio` and `cardSize`.

In `order`, `sort`, `groupBy` and `image`, write the name of a property or formula as it is, even
with spaces: `due date` or `formula.days left`.

See [[Base formulas and filters]] for the expression language.

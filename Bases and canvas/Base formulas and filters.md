---
title: Base formulas and filters
aliases: [Bases syntax, Expressions, Formulas]
---

[[Bases]] use Obsidian's expression language for filters and formulas. An expression is
a small piece of code that is worked out for each file:

```yaml
filters:
  and:
    - file.hasTag("book")
    - rating >= 4
    - 'author.contains("Le Guin")'
formulas:
  label: if(read, "✔ " + file.name, file.name)
  pages_per_star: (pages / rating).round(1)
```

Quote an expression in YAML when it contains `:`, `#`, quotes or starts with a symbol.

## Filters

A filter is an expression that is true or false, or a group of them:

```yaml
filters:
  or:
    - status == "draft"
    - and:
        - status == "review"
        - not:
            - file.hasTag("blocked")
```

`and` needs every condition, `or` any of them, and `not` none. The base's `filters` apply
to every view; a view's own `filters` narrow it further. Simple filters can be edited in
**Configure view**; nested groups, in the file.

## Values

| You write | Means |
|---|---|
| `status`, `note.status` | the note's property *status* |
| `file.name`, `file.path`… | information about the file (below) |
| `formula.label` | a formula of the base |
| `this` | the base itself, or the note a base is embedded in |
| `"text"`, `42`, `true` | literals |
| `[1, 2, 3]` | a list |
| `/draft/i` | a regular expression |

### File information

`file.name` (with extension), `file.basename` (without), `file.path`, `file.folder`,
`file.ext`, `file.size` (bytes), `file.ctime` (created), `file.mtime` (modified),
`file.tags`, `file.links`, `file.properties` and `file.file` (the file itself, as a link).

## Operators

| Kind | Operators |
|---|---|
| Comparison | `==`, `!=`, `>`, `<`, `>=`, `<=` |
| Logic | `&&`, `\|\|`, `!` |
| Arithmetic | `+`, `-`, `*`, `/`, `%` |
| Grouping | `( )` |

`+` joins text and lists. A date plus or minus a duration gives a date:
`file.mtime > now() - "1 week"`. Durations are written as text: `"3 days"`, `"2 hours"`,
`"1 year"`. Two dates subtracted give the difference in milliseconds.

## Global functions

| Function | Returns |
|---|---|
| `if(condition, then, else)` | `then` when the condition holds, else `else` |
| `now()` / `today()` | the current date and time / today at midnight |
| `date("2026-12-31")` | a date from text |
| `duration("1 week")` | a duration |
| `number(value)` | a number from text, a boolean or a date |
| `list(value)` | the value as a list (unchanged if it already is one) |
| `link("Note", "text")` | a link to a note |
| `min(…)` / `max(…)` | the smallest / largest of the arguments |

## Methods

Called on a value with a dot: `title.lower()`, `tags.contains("x")`.

### Any value

`isEmpty()`, `isTruthy()`, `isType("string")`, `toString()`.

### Text

`lower()`, `upper()`, `trim()`, `contains(text)`, `containsAll(…)`,
`containsAny(…)`, `startsWith(text)`, `endsWith(text)`, `replace(pattern, text)`,
`split(separator)`, `slice(start, end)`, `repeat(count)`, `reverse()`, `length`.
A regular expression can be the pattern: `title.replace(/\s+/g, "-")`, and
`/^\d+$/.matches(code)` tests text against it.

### Numbers

`abs()`, `ceil()`, `floor()`, `round(digits)`, `toFixed(digits)`.

### Dates

`year`, `month`, `day`, `hour`, `minute`, `second`, `millisecond`; `date()` (the day
without the time), `time()`, `format("YYYY-MM-DD")` with the
[[Templates#Variables|date tokens]], and `relative()` ("3 days ago").

### Durations

`years`, `months`, `weeks`, `days`, `hours`, `minutes`, `seconds`, `milliseconds`: the
duration in that unit.

### Lists

`contains(value)`, `containsAll(…)`, `containsAny(…)`, `join(separator)`, `sort()`,
`unique()`, `reverse()`, `flat()`, `slice(start, end)`, `length`, and to summarise:
`sum()`, `mean()`, `median()`, `stddev()`, `min()`, `max()`.

`filter`, `map` and `reduce` take an expression that uses `value` (the item), `index` and,
for `reduce`, `acc`:

```yaml
formulas:
  good_scores: scores.filter(value >= 4).length
  total: prices.reduce(acc + value, 0)
```

### Files and links

`file.hasTag("tag")` (nested tags included), `file.inFolder("Folder")`,
`file.hasProperty("name")`, `file.hasLink(other)`, `file.linksTo(other)`, `asLink()`,
`path`, `name`, `basename`, `ext`, `folder`.

### Objects

`keys()` and `values()`.

For anything this page does not cover, Arbolog follows
[Obsidian's Bases syntax](https://help.obsidian.md/bases/syntax), so expressions written
for Obsidian should work in Arbolog. If one does not, please
[open an issue](https://github.com/AstonRendar/arbolog/issues).

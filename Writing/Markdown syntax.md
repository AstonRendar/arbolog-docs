---
title: Markdown syntax
aliases: [Formatting, Callouts, Math, Mermaid, Footnotes]
---

Arbolog uses the same Markdown as Obsidian: CommonMark and GitHub Flavored Markdown, plus
Obsidian's extensions. A note written in Arbolog looks the same in Obsidian, and the other
way round.

## Text

| You type | You get |
|---|---|
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `~~strikethrough~~` | ~~strikethrough~~ |
| `==highlight==` | ==highlight== |
| `` `code` `` | `code` |
| `%%comment%%` | nothing: comments are only visible while editing |

Headings start with one to six `#`: `# Title`, `## Section`, `### Subsection`.

A comment can span several lines:

```markdown
%%
Only visible in the editor.
%%
```

## Lists and tasks

```markdown
- Bullet
  - Nested bullet
1. Numbered
- [ ] Task to do
- [x] Task done
```

Click a checkbox to tick it, or press `Cmd/Ctrl+L` on the line.

## Quotes, code and rules

```markdown
> A quotation.

    ```python
    print("Code blocks are highlighted by language")
    ```

---
```

## Tables

```markdown
| Name | Amount |
|:-----|-------:|
| Rent |    900 |
```

The colons set each column's alignment. Inside a cell, `<br>` breaks the line and `\|` is a `|`
that does not end the cell. In live preview you do not need to write any of this: tables are
edited as a grid ([[The editor#Tables]]).

## Callouts

```markdown
> [!tip] Optional title
> The callout's content.
```

Types: `note`, `abstract` (`summary`, `tldr`), `info`, `todo`, `tip` (`hint`,
`important`), `success` (`check`, `done`), `question` (`help`, `faq`), `warning`
(`caution`, `attention`), `failure` (`fail`, `missing`), `danger` (`error`), `bug`,
`example` and `quote` (`cite`). An unknown type is shown as a note.

Add `-` after the type to make the callout folded, or `+` to make it foldable but open:

```markdown
> [!faq]- Click to expand
> Hidden until opened.
```

## Maths

Arbolog renders LaTeX with KaTeX.

```markdown
Inline: $e^{i\pi} + 1 = 0$

$$
\int_0^1 x^2\,dx = \frac{1}{3}
$$
```

## Diagrams

Code blocks in the `mermaid` language are drawn as diagrams:

    ```mermaid
    graph LR
      Edit --> Commit --> Push
    ```

Flowcharts, sequence diagrams, Gantt charts, class and state diagrams, pie charts and every
other kind [Mermaid](https://mermaid.js.org) supports. Diagrams follow the light or dark
theme.

## Footnotes

```markdown
A claim that needs a source.[^1]
Or a footnote written in place.^[Like this one.]

[^1]: The source.
```

The **Footnotes** tab of the side panel lists the note's footnotes.

## Tags

Write `#tag` anywhere in the text, or `#area/subtopic` for nested tags. See [[Tags]].

## Links, embeds and properties

- `[[Note]]` and the other link forms: see [[Links and embeds]].
- `![[image.png]]` and other embeds: see [[Images, media and attachments]].
- The YAML block at the top of a note: see [[Properties]].
- A ` ```base ` code block shows a [[Bases|base]] inside a note.

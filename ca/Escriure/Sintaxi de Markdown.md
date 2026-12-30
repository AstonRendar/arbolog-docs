---
title: Sintaxi de Markdown
translation-of: Writing/Markdown syntax
aliases: [Format, Quadres destacats, Callouts, Matemàtiques, Mermaid, Notes al peu]
---

Arbolog fa servir el mateix Markdown que Obsidian: CommonMark i GitHub Flavored Markdown, més les
extensions d'Obsidian. Una nota escrita amb Arbolog es veu igual a Obsidian, i a l'inrevés.

## Text

| Escrius | Obtens |
|---|---|
| `**negreta**` | **negreta** |
| `*cursiva*` | *cursiva* |
| `~~ratllat~~` | ~~ratllat~~ |
| `==ressaltat==` | ==ressaltat== |
| `` `codi` `` | `codi` |
| `%%comentari%%` | res: els comentaris només es veuen mentre edites |

Els encapçalaments comencen amb entre un i sis `#`: `# Títol`, `## Secció`, `### Subsecció`.

Un comentari pot ocupar diverses línies:

```markdown
%%
Només es veu a l'editor.
%%
```

## Llistes i tasques

```markdown
- Element
  - Element imbricat
1. Numerat
- [ ] Tasca pendent
- [x] Tasca feta
```

Fes clic a una casella per marcar-la, o prem `Cmd/Ctrl+L` a la línia.

## Citacions, codi i línies divisòries

```markdown
> Una citació.

    ```python
    print("Els blocs de codi s'acoloreixen segons el llenguatge")
    ```

---
```

## Taules

```markdown
| Nom     | Import |
|:--------|-------:|
| Lloguer |    900 |
```

Els dos punts defineixen l'alineació de cada columna. Dins d'una cel·la, `<br>` canvia de línia i
`\|` és una `|` que no acaba la cel·la. A la vista en viu no cal escriure res d'això: les taules
s'editen com una quadrícula ([[Editor de notes#Taules]]).

## Quadres destacats

```markdown
> [!tip] Títol opcional
> El contingut del quadre.
```

Tipus: `note`, `abstract` (`summary`, `tldr`), `info`, `todo`, `tip` (`hint`,
`important`), `success` (`check`, `done`), `question` (`help`, `faq`), `warning`
(`caution`, `attention`), `failure` (`fail`, `missing`), `danger` (`error`), `bug`,
`example` i `quote` (`cite`). Un tipus desconegut es mostra com a nota.

Afegeix `-` després del tipus perquè el quadre surti plegat, o `+` perquè es pugui plegar però
surti obert:

```markdown
> [!faq]- Fes clic per desplegar-lo
> Amagat fins que s'obre.
```

## Matemàtiques

Arbolog compon el LaTeX amb KaTeX.

```markdown
En línia: $e^{i\pi} + 1 = 0$

$$
\int_0^1 x^2\,dx = \frac{1}{3}
$$
```

## Diagrames

Els blocs de codi en el llenguatge `mermaid` es dibuixen com a diagrames:

    ```mermaid
    graph LR
      Editar --> Commit --> Pujar
    ```

Diagrames de flux, de seqüència, de Gantt, de classes i d'estats, gràfics circulars i tots els
altres tipus que admet [Mermaid](https://mermaid.js.org). Els diagrames segueixen el tema clar o
fosc.

## Notes al peu

```markdown
Una afirmació que necessita una font.[^1]
O una nota al peu escrita allà mateix.^[Com aquesta.]

[^1]: La font.
```

La pestanya **Notes al peu** del panell lateral mostra la llista de notes al peu de la nota.

## Etiquetes

Escriu `#etiqueta` en qualsevol lloc del text, o `#area/subtema` per a etiquetes imbricades.
Consulta [[Etiquetes]].

## Enllaços, incrustacions i propietats

- `[[Nota]]` i les altres formes d'enllaç: consulta [[Enllaços i incrustacions]].
- `![[imatge.png]]` i altres incrustacions: consulta [[Imatges, multimèdia i adjunts]].
- El bloc YAML del començament d'una nota: consulta [[Propietats]].
- Un bloc de codi ` ```base ` mostra una [[Les bases|base]] dins d'una nota.

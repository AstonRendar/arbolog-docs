---
title: Fórmules i filtres de les bases
translation-of: Bases and canvas/Base formulas and filters
aliases: [Sintaxi de les bases, Expressions, Fórmules]
---

[[Les bases]] fan servir el llenguatge d'expressions d'Obsidian per als filtres i les fórmules. Una
expressió és un petit fragment de codi que es calcula per a cada fitxer:

```yaml
filters:
  and:
    - file.hasTag("llibre")
    - puntuacio >= 4
    - 'autor.contains("Le Guin")'
formulas:
  etiqueta: if(llegit, "✔ " + file.name, file.name)
  pagines_per_estrella: (pagines / puntuacio).round(1)
```

Posa una expressió entre cometes al YAML quan contingui `:`, `#` o cometes, o quan comenci amb un
símbol.

## Filtres

Un filtre és una expressió que és certa o falsa, o un grup d'expressions:

```yaml
filters:
  or:
    - estat == "esborrany"
    - and:
        - estat == "revisió"
        - not:
            - file.hasTag("bloquejat")
```

`and` exigeix totes les condicions, `or` qualsevol i `not` cap. Els `filters` de la base s'apliquen
a totes les vistes; els `filters` propis d'una vista l'acoten encara més. Els filtres senzills es
poden editar a **Configura la vista**; els grups niats, al fitxer.

## Valors

| Escrius | Vol dir |
|---|---|
| `estat`, `note.estat` | la propietat *estat* de la nota |
| `file.name`, `file.path`… | informació sobre el fitxer (més avall) |
| `formula.etiqueta` | una fórmula de la base |
| `this` | la mateixa base, o la nota on està incrustada |
| `"text"`, `42`, `true` | valors literals |
| `[1, 2, 3]` | una llista |
| `/esborrany/i` | una expressió regular |

### Informació del fitxer

`file.name` (amb extensió), `file.basename` (sense), `file.path`, `file.folder`,
`file.ext`, `file.size` (bytes), `file.ctime` (creació), `file.mtime` (modificació),
`file.tags`, `file.links`, `file.properties` i `file.file` (el fitxer mateix, com a enllaç).

## Operadors

| Tipus | Operadors |
|---|---|
| Comparació | `==`, `!=`, `>`, `<`, `>=`, `<=` |
| Lògica | `&&`, `\|\|`, `!` |
| Aritmètica | `+`, `-`, `*`, `/`, `%` |
| Agrupació | `( )` |

`+` uneix text i llistes. Una data més o menys una durada dona una data:
`file.mtime > now() - "1 week"`. Les durades s'escriuen com a text, en anglès: `"3 days"`,
`"2 hours"`, `"1 year"`. La resta de dues dates dona la diferència en mil·lisegons.

## Funcions globals

| Funció | Retorna |
|---|---|
| `if(condició, llavors, si_no)` | `llavors` quan es compleix la condició; si no, `si_no` |
| `now()` / `today()` | la data i l'hora actuals / avui a mitjanit |
| `date("2026-12-31")` | una data a partir d'un text |
| `duration("1 week")` | una durada |
| `number(valor)` | un nombre a partir d'un text, un booleà o una data |
| `list(valor)` | el valor com a llista (igual si ja ho és) |
| `link("Nota", "text")` | un enllaç a una nota |
| `min(…)` / `max(…)` | l'argument més petit / més gran |

## Mètodes

Es criden sobre un valor amb un punt: `titol.lower()`, `tags.contains("x")`.

### Qualsevol valor

`isEmpty()`, `isTruthy()`, `isType("string")`, `toString()`.

### Text

`lower()`, `upper()`, `trim()`, `contains(text)`, `containsAll(…)`,
`containsAny(…)`, `startsWith(text)`, `endsWith(text)`, `replace(patró, text)`,
`split(separador)`, `slice(inici, final)`, `repeat(vegades)`, `reverse()`, `length`.
El patró pot ser una expressió regular: `titol.replace(/\s+/g, "-")`, i
`/^\d+$/.matches(codi)` comprova si el text hi coincideix.

### Nombres

`abs()`, `ceil()`, `floor()`, `round(decimals)`, `toFixed(decimals)`.

### Dates

`year`, `month`, `day`, `hour`, `minute`, `second`, `millisecond`; `date()` (el dia sense
l'hora), `time()`, `format("YYYY-MM-DD")` amb els [[Plantilles#Variables|codis de data]], i
`relative()` («3 days ago», en anglès).

### Durades

`years`, `months`, `weeks`, `days`, `hours`, `minutes`, `seconds`, `milliseconds`: la durada en
aquesta unitat.

### Llistes

`contains(valor)`, `containsAll(…)`, `containsAny(…)`, `join(separador)`, `sort()`,
`unique()`, `reverse()`, `flat()`, `slice(inici, final)`, `length`, i per resumir:
`sum()`, `mean()`, `median()`, `stddev()`, `min()`, `max()`.

`filter`, `map` i `reduce` reben una expressió que fa servir `value` (l'element), `index` i, per a
`reduce`, `acc`:

```yaml
formulas:
  bones_notes: notes.filter(value >= 4).length
  total: preus.reduce(acc + value, 0)
```

### Fitxers i enllaços

`file.hasTag("etiqueta")` (incloses les etiquetes imbricades), `file.inFolder("Carpeta")`,
`file.hasProperty("nom")`, `file.hasLink(altre)`, `file.linksTo(altre)`, `asLink()`,
`path`, `name`, `basename`, `ext`, `folder`.

### Objectes

`keys()` i `values()`.

En tot el que aquesta pàgina no explica, Arbolog segueix la
[sintaxi de Bases d'Obsidian](https://help.obsidian.md/bases/syntax), així que les expressions
escrites per a Obsidian haurien de funcionar a Arbolog. Si n'hi ha cap que no, si us plau,
[obre una incidència](https://github.com/AstonRendar/arbolog/issues).

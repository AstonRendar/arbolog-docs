---
title: Fórmulas y filtros de las bases
translation-of: Bases and canvas/Base formulas and filters
aliases: [Sintaxis de las bases, Expresiones, Fórmulas]
---

[[Las bases]] usan el lenguaje de expresiones de Obsidian para los filtros y las fórmulas. Una expresión es un pequeño
fragmento de código que se calcula para cada archivo:

```yaml
filters:
  and:
    - file.hasTag("libro")
    - nota >= 4
    - 'autor.contains("Le Guin")'
formulas:
  rótulo: if(leído, "✔ " + file.name, file.name)
  páginas_por_punto: (páginas / nota).round(1)
```

Pon la expresión entre comillas en el YAML cuando contenga `:`, `#` o comillas, o cuando empiece por un símbolo.

## Filtros

Un filtro es una expresión que da verdadero o falso, o un grupo de ellas:

```yaml
filters:
  or:
    - estado == "borrador"
    - and:
        - estado == "revisión"
        - not:
            - file.hasTag("bloqueado")
```

`and` exige todas las condiciones, `or` cualquiera de ellas y `not` ninguna. Los `filters` de la base se aplican a todas
las vistas; los de una vista la acotan más. Los filtros sencillos se pueden editar en **Configurar vista**; los grupos
anidados, en el archivo.

## Valores

| Escribes | Significa |
|---|---|
| `estado`, `note.estado` | la propiedad *estado* de la nota |
| `file.name`, `file.path`… | información sobre el archivo (más abajo) |
| `formula.rótulo` | una fórmula de la base |
| `this` | la propia base, o la nota en la que está incrustada |
| `"texto"`, `42`, `true` | literales |
| `[1, 2, 3]` | una lista |
| `/borrador/i` | una expresión regular |

### Información del archivo

`file.name` (con extensión), `file.basename` (sin ella), `file.path`, `file.folder`, `file.ext`, `file.size` (en bytes),
`file.ctime` (creación), `file.mtime` (modificación), `file.tags`, `file.links`, `file.properties` y `file.file` (el
propio archivo, como enlace).

## Operadores

| Tipo | Operadores |
|---|---|
| Comparación | `==`, `!=`, `>`, `<`, `>=`, `<=` |
| Lógica | `&&`, `\|\|`, `!` |
| Aritmética | `+`, `-`, `*`, `/`, `%` |
| Agrupación | `( )` |

`+` une textos y listas. Una fecha más o menos una duración da una fecha: `file.mtime > now() - "1 week"`. Las duraciones
se escriben como texto, en inglés: `"3 days"`, `"2 hours"`, `"1 year"`. La resta de dos fechas da la diferencia en
milisegundos.

## Funciones globales

| Función | Devuelve |
|---|---|
| `if(condición, entonces, si_no)` | `entonces` cuando se cumple la condición; si no, `si_no` |
| `now()` / `today()` | la fecha y la hora actuales / hoy a medianoche |
| `date("2026-12-31")` | una fecha a partir de un texto |
| `duration("1 week")` | una duración |
| `number(valor)` | un número a partir de un texto, un booleano o una fecha |
| `list(valor)` | el valor como lista (sin cambios si ya lo es) |
| `link("Nota", "texto")` | un enlace a una nota |
| `min(…)` / `max(…)` | el menor / el mayor de los argumentos |

## Métodos

Se llaman sobre un valor con un punto: `título.lower()`, `tags.contains("x")`.

### Cualquier valor

`isEmpty()`, `isTruthy()`, `isType("string")`, `toString()`.

### Texto

`lower()`, `upper()`, `trim()`, `contains(texto)`, `containsAll(…)`, `containsAny(…)`, `startsWith(texto)`,
`endsWith(texto)`, `replace(patrón, texto)`, `split(separador)`, `slice(inicio, fin)`, `repeat(veces)`, `reverse()`,
`length`. El patrón puede ser una expresión regular: `título.replace(/\s+/g, "-")`, y `/^\d+$/.matches(código)` comprueba
si un texto la cumple.

### Números

`abs()`, `ceil()`, `floor()`, `round(decimales)`, `toFixed(decimales)`.

### Fechas

`year`, `month`, `day`, `hour`, `minute`, `second`, `millisecond`; `date()` (el día sin la hora), `time()`,
`format("YYYY-MM-DD")` con los [[Plantillas#Variables|códigos de fecha]], y `relative()` (`3 days ago`, siempre en
inglés).

### Duraciones

`years`, `months`, `weeks`, `days`, `hours`, `minutes`, `seconds`, `milliseconds`: la duración en esa unidad.

### Listas

`contains(valor)`, `containsAll(…)`, `containsAny(…)`, `join(separador)`, `sort()`, `unique()`, `reverse()`, `flat()`,
`slice(inicio, fin)`, `length`, y para resumir: `sum()`, `mean()`, `median()`, `stddev()`, `min()`, `max()`.

`filter`, `map` y `reduce` reciben una expresión que usa `value` (el elemento), `index` y, en `reduce`, `acc`:

```yaml
formulas:
  buenas_notas: notas.filter(value >= 4).length
  total: precios.reduce(acc + value, 0)
```

### Archivos y enlaces

`file.hasTag("etiqueta")` (incluidas las anidadas), `file.inFolder("Carpeta")`, `file.hasProperty("nombre")`,
`file.hasLink(otro)`, `file.linksTo(otro)`, `asLink()`, `path`, `name`, `basename`, `ext`, `folder`.

### Objetos

`keys()` y `values()`.

En todo lo que esta página no explica, Arbolog sigue la
[sintaxis de Bases de Obsidian](https://help.obsidian.md/bases/syntax), así que las expresiones escritas para Obsidian
deberían funcionar en Arbolog. Si alguna no funciona, [abre una issue](https://github.com/AstonRendar/arbolog/issues).

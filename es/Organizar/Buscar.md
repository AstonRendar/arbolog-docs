---
title: Buscar
translation-of: Organising/Search
aliases: [Operadores de búsqueda, Buscar en todas las notas]
---

Pulsa `Cmd/Ctrl+Shift+F`, o elige ⌕ en la parte superior de la barra lateral, para buscar en la bóveda. La barra
lateral muestra dos grupos de resultados:

- **Archivos**: los archivos cuyo nombre coincide, a medida que escribes. Basta con que las letras aparezcan en
  orden, así que `ntrn` encuentra *Notas de la reunión*. Incluye una `/` para buscar también por carpetas:
  `proy/plan`.
- **En las notas**: las notas cuyo texto coincide, agrupadas por nota, con cada línea en la que aparece.

Las palabras que coinciden se resaltan en los resultados. Haz clic en un resultado para abrir la nota
(`Cmd/Ctrl+clic` para una pestaña nueva). **Ordenar resultados** los ordena por nombre, por fecha de modificación
o por fecha de creación. **Guardar esta búsqueda en marcadores** la guarda en los [[Marcadores]].

Para abrir una nota por su nombre sin buscar en su texto, usa `Cmd/Ctrl+O`.

## Sintaxis de búsqueda

Arbolog entiende la sintaxis de búsqueda de Obsidian. Las búsquedas no distinguen mayúsculas, salvo que uses
`match-case:`.

| Búsqueda | Encuentra las notas que contienen |
|---|---|
| `presupuesto reunión` | las dos palabras, en cualquier sitio |
| `"presupuesto anual"` | la frase exacta |
| `presupuesto OR reunión` | una de las dos palabras |
| `presupuesto -borrador` | *presupuesto* pero no *borrador* |
| `(presupuesto OR coste) 2026` | grupos con paréntesis |
| `/\d{4}-\d{2}/` | una expresión regular |

## Operadores

| Operador | Coincide con |
|---|---|
| `file:plan` | el nombre del archivo |
| `path:proyectos/` | la ruta del archivo |
| `content:presupuesto` | solo el texto, no el nombre |
| `line:(presupuesto coste)` | los dos términos en la misma línea |
| `block:(presupuesto coste)` | los dos términos en el mismo bloque |
| `section:(presupuesto coste)` | los dos términos bajo el mismo encabezado |
| `tag:#proyecto` o `#proyecto` | la etiqueta, incluidas las anidadas (`#proyecto/alfa`) |
| `task:llamar` | una tarea, hecha o no, que contiene *llamar* |
| `task-todo:llamar` | una tarea pendiente |
| `task-done:llamar` | una tarea hecha |
| `match-case:Presupuesto` | *Presupuesto* con esas mayúsculas exactas |
| `[estado]` | las notas que tienen la propiedad *estado* |
| `[estado:borrador]` | las notas cuyo *estado* es *borrador* |

Los operadores se combinan con todo lo anterior: `path:proyectos/ [estado:borrador] -tag:#archivado`.

Los archivos [[Archivos y carpetas#Archivos excluidos|excluidos]] no aparecen en los resultados.

## Buscar desde otros sitios

- `Cmd/Ctrl+clic` en una `#etiqueta` de una nota, o un clic en ella en [[Etiquetas]], la busca.
- Un enlace `arbolog://search` abre una búsqueda desde otra aplicación ([[Enlaces de Arbolog]]).

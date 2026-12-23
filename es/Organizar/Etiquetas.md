---
title: Etiquetas
translation-of: Organising/Tags
---

Las etiquetas agrupan notas de distintas carpetas. Escríbelas en cualquier parte del texto de una nota o en su
[[Propiedades|propiedad]] `tags`:

```markdown
---
tags: [proyecto, reunión]
---

Hablamos del #presupuesto de #proyecto/alfa.
```

- Una etiqueta empieza por `#`, seguido de letras, cifras, `_`, `-` o `/`. No puede ser solo un número (`#2026`
  no es una etiqueta). El texto que hay dentro de código nunca es una etiqueta.
- `/` crea **etiquetas anidadas**: `#proyecto/alfa` también se encuentra en `#proyecto`.
- Las etiquetas no distinguen mayúsculas: `#Proyecto` y `#proyecto` son la misma.
- Al escribir `#` en el editor se sugieren las etiquetas de la bóveda.

## La pestaña Etiquetas

La pestaña **Etiquetas** del panel lateral muestra todas las etiquetas de la bóveda como un árbol, con el número de
notas que usa cada una. Haz clic en una etiqueta para [[Buscar|buscarla]].

En una nota, `Cmd/Ctrl+clic` en una etiqueta en el editor, o un clic en la vista previa, la busca.

## Encontrar notas por etiqueta

- En [[Buscar]]: `tag:#proyecto` o simplemente `#proyecto`.
- En una [[Las bases|base]]: el filtro `file.hasTag("proyecto")`.

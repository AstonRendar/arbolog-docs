---
title: Propiedades
translation-of: Writing/Properties
aliases: [Frontmatter, Metadatos, YAML]
---

Las propiedades son campos con tipo de una nota: un estado, una fecha, una lista de personas. Se guardan como
un bloque YAML al principio del archivo, tal como lo escribe Obsidian, y son lo que usan [[Las bases]] y las
[[Buscar#Operadores|búsquedas por propiedad]].

```markdown
---
estado: borrador
entrega: 2026-12-31
revisado: false
personas:
  - Ana
  - Joan
tags:
  - proyecto
aliases:
  - El plan
---

Aquí empieza el texto de la nota.
```

## Editar las propiedades

La pestaña **Propiedades** del panel lateral muestra el bloque como un pequeño formulario, para que la nota
conserve todo el espacio para su texto. En el móvil o en una ventana estrecha, abre el panel lateral con el
botón que hay al final de las pestañas.

- **Añadir propiedad** añade un campo: escribe su nombre y después su valor.
- Haz clic en un valor para cambiarlo. Las listas admiten los valores de uno en uno; Arbolog sugiere los que
  ya se usan en otras notas de la bóveda.
- **Eliminar** (×) borra una propiedad o un valor de una lista.

En la **Vista previa**, los campos son solo de lectura y sus enlaces se pueden seguir.

Si el YAML no es válido, Arbolog lo indica y deja el bloque como texto para que lo corrijas.

## Tipos

Cada nombre de propiedad tiene un único tipo en toda la bóveda. Haz clic en el icono que hay junto a una
propiedad para cambiarlo:

| Tipo | Ejemplo |
|---|---|
| Texto | `estado: borrador` |
| Lista | `personas: [Ana, Joan]` |
| Número | `páginas: 120` |
| Casilla | `revisado: true` |
| Fecha | `entrega: 2026-12-31` |
| Fecha y hora | `reunión: 2026-12-31T10:30` |
| Etiquetas | `tags: [proyecto, urgente]` |
| Alias | `aliases: [El plan]` |

Los tipos se guardan en `.obsidian/types.json`, compartido con Obsidian. Una propiedad sin tipo guardado lo
obtiene de su valor.

## Propiedades especiales

- **`tags`**: las etiquetas de la nota, que cuentan igual que las `#etiquetas` del texto ([[Etiquetas]]).
- **`aliases`**: otros nombres de la nota, que se conservan para Obsidian, que los ofrece al enlazar.

## Renombrar una propiedad en todas las notas

En **Todas las propiedades**, en la misma pestaña, haz doble clic en el nombre de una propiedad para
renombrarla en todas las notas que la tienen (salvo en las que ya tengan una propiedad con el nombre nuevo).

## Editarlas como texto

*Propiedades en el documento*, en los [[Ajustes]], decide si el bloque también aparece en la nota:

- **Ocultas**: solo en el panel lateral (por defecto).
- **Código fuente**: como YAML al principio de la nota mientras la editas.

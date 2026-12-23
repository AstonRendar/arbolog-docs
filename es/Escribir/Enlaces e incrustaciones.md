---
title: Enlaces e incrustaciones
translation-of: Writing/Links and embeds
aliases: [Wikilinks, Enlaces internos, Incrustaciones, Referencias a bloques]
---

Los enlaces convierten una carpeta de notas en una red de ideas. Arbolog entiende tanto los wikilinks de
Obsidian como los enlaces Markdown normales, y hace que sigan funcionando cuando renombras o mueves notas.

## Wikilinks

| Escribes | Enlaza a |
|---|---|
| `[[Plan]]` | la nota *Plan* |
| `[[Plan\|el plan]]` | *Plan*, mostrado como «el plan» |
| `[[Plan#Presupuesto]]` | el encabezado *Presupuesto* de *Plan* |
| `[[Plan#^a1b2c3]]` | un bloque (párrafo, elemento de lista…) de *Plan* |
| `[[#Presupuesto]]` | un encabezado de la nota actual |
| `[[Proyectos/Plan]]` | *Plan* en la carpeta *Proyectos*, cuando el nombre solo es ambiguo |

Escribe `[[` y Arbolog sugiere notas a medida que escribes (`![[` sugiere cualquier archivo). El enlace se
escribe en el formato elegido en Archivos y enlaces. Después del nombre, escribe `#` para elegir un
encabezado, o `#^` para elegir un bloque: si el bloque aún no tiene identificador, Arbolog le añade uno
(`^a1b2c3`) al final.

Un enlace solo necesita el nombre de la nota, no su carpeta. Cuando varias notas se llaman igual, Arbolog
elige la que tiene la ruta más corta; añade parte de la carpeta para elegir otra.

## Enlaces Markdown

```markdown
[el plan](Proyectos/Plan.md)
[presupuesto](Proyectos/Plan.md#Presupuesto)
[nota vecina](./Otra%20nota.md)
[página web](https://example.com)
```

Las rutas pueden ser relativas a la nota (`./`, `../`). Los espacios se escriben como `%20`.

Que Arbolog escriba los enlaces nuevos como wikilinks o como enlaces Markdown, y con la ruta más corta,
relativa o absoluta, se decide en
[[Archivos y carpetas#Ajustes de archivos y enlaces|Archivos y enlaces]].

## Seguir enlaces

- En el editor, `Cmd/Ctrl+clic` en un enlace. `Cmd/Ctrl+Shift+clic` lo abre en una pestaña nueva y
  `Cmd/Ctrl+Alt+clic`, en un panel dividido.
- En la **Vista previa**, haz clic. `Cmd/Ctrl+clic` o el botón central del ratón lo abren en una pestaña
  nueva.
- Mantén pulsado `Cmd/Ctrl` y apunta a un enlace para ver la nota en una ventana emergente. `Escape` la
  cierra.

Al seguir un enlace a una nota que no existe, se crea donde van las notas nuevas (o en la carpeta que indica
el enlace).

## Incrustaciones

Pon `!` delante de un enlace para mostrar su destino dentro de la nota:

| Escribes | Muestra |
|---|---|
| `![[Plan]]` | la nota entera |
| `![[Plan#Presupuesto]]` | una sección |
| `![[Plan#^a1b2c3]]` | un bloque |
| `![[foto.png]]` | una imagen |
| `![[charla.mp3]]`, `![[demo.mp4]]`, `![[artículo.pdf]]` | un reproductor de audio, uno de vídeo, un PDF |
| `![[Proyectos.base]]` | una [[Las bases\|base]] |

Las notas incrustadas pueden incrustar otras notas, hasta tres niveles. Para abrir un PDF por una página,
añade `#page=N`: `![[artículo.pdf#page=3]]`. Consulta los tamaños y los tipos de archivo en
[[Imágenes, multimedia y adjuntos]]. Cuando no se encuentra el destino, la incrustación lo indica.

## Los enlaces siguen funcionando al renombrar

Cuando renombras o mueves una nota, una carpeta o un adjunto en Arbolog, se actualizan todos los enlaces de
la bóveda que apuntan a él: wikilinks y enlaces Markdown, incluidos los encabezados, los alias y las
incrustaciones. Consulta [[Archivos y carpetas#Renombrar y mover]].

## Dónde se ven los enlaces

- [[Enlaces entrantes y salientes]]: qué enlaza a la nota y a qué enlaza ella, además de las menciones de su
  título que todavía no son enlaces.
- [[Vista de grafo]]: todas las notas y sus enlaces, como un mapa.

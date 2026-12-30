---
title: El editor
translation-of: Writing/The editor
aliases: [Vista en vivo, Modo fuente, Vista de lectura]
---

Las notas son Markdown puro. El editor las muestra de una de estas tres formas:

- **Vista en vivo** (por defecto): el formato se ve mientras escribes. La sintaxis de Markdown, como `**`,
  `[[ ]]` o `#`, solo aparece en la línea que estás editando.
- **Modo fuente**: el Markdown tal cual, con la sintaxis resaltada. Desactiva la vista en vivo en los
  [[Ajustes]], o ejecuta *Alternar vista en vivo y modo fuente* desde la
  [[Paleta de comandos y atajos|paleta de comandos]].
- **Vista previa**: la nota ya compuesta, solo para leer. Cambia entre **Editar** y **Vista previa** con
  los botones de la parte superior de la nota.

En un ordenador, arriba se muestra el número de palabras y de caracteres de la nota.

Arbolog guarda automáticamente 600 ms después de que dejes de teclear. No hay botón de guardar;
`Cmd/Ctrl+S` sincroniza ([[Cómo funciona la sincronización]]).

## Formato

Mientras editas, la barra que hay sobre la nota tiene títulos, **Negrita**, **Cursiva**, **Tachado**, **Resaltado**,
**Código**, **Insertar enlace**, listas, tareas, citas, tablas, imágenes, plantillas y grabación de audio. En un
móvil, deslízala hacia los lados para ver el resto.

- Selecciona texto y elige un formato; elígelo otra vez para quitarlo.
- Sin nada seleccionado, el formato se aplica a la palabra en la que está el cursor.
- Los mismos formatos están en el menú del clic derecho y en la paleta de comandos, y los más habituales tienen
  atajo: `Cmd/Ctrl+B`, `Cmd/Ctrl+I`, `Cmd/Ctrl+K`… ([[Atajos de teclado#Editor]]).

## Comandos dentro de una nota

Escribe `/` al principio de una palabra para abrir la lista de comandos y elige uno: insertar una
plantilla, una imagen o una tabla, empezar a grabar… Es la misma lista que la de la
[[Paleta de comandos y atajos|paleta de comandos]]. La `/` desaparece al ejecutar el comando.

Haz clic derecho en una nota para **Cortar**, **Copiar** y **Pegar**, y para los menús **Formato**, **Párrafo** e
**Insertar**. Sobre una imagen, el menú también permite abrirla, renombrarla, eliminarla, mostrarla en el
árbol o copiar su enlace.

## Buscar y reemplazar

| Acción | Atajo |
|---|---|
| Buscar en la nota | `Cmd/Ctrl+F` |
| Buscar y reemplazar | `Cmd/Ctrl+Alt+F` |
| Ir a la línea | `Cmd/Ctrl+Alt+G` |

El panel de búsqueda puede distinguir mayúsculas, buscar palabras completas o una expresión regular, y
reemplazar una coincidencia o todas. Para buscar en todas las notas, usa [[Buscar]].

## Enlaces

- Escribe `[[` para enlazar una nota, `![[` para incrustar cualquier archivo, `[[Nota#` para uno de sus
  encabezados y `[[Nota#^` para un bloque.
- `Cmd/Ctrl+clic` en un enlace lo sigue. Añade `Shift` para abrirlo en una pestaña nueva, o `Alt` para
  abrirlo en un panel dividido. En la **Vista previa** basta con un clic.
- Mantén pulsado `Cmd/Ctrl` y apunta a un enlace para ver la nota enlazada en una ventana emergente.
- Escribe `#` para que se sugieran las etiquetas de la bóveda. `Cmd/Ctrl+clic` en una `#etiqueta` (o un
  clic en la vista previa) la busca.

Consulta [[Enlaces e incrustaciones]].

## Listas y tareas

- `Cmd/Ctrl+L` convierte la línea en una tarea (`- [ ]`) y la alterna entre pendiente y hecha.
- Haz clic en la casilla de una tarea, en la vista en vivo o en la vista previa, para marcarla.
- Intro continúa la lista; `Tab` y `Shift+Tab` aumentan y reducen la sangría.

## Tablas

Elige **Insertar tabla** en la barra, o ejecútalo desde la paleta, para empezar una. En la vista en vivo una tabla
es una cuadrícula en la que escribes celda a celda, con los mismos formatos, enlaces y sugerencias que en el resto
de la nota.

- `Tab` pasa a la celda siguiente e Intro a la de debajo; al final de la tabla añaden una fila. `Shift+Intro`
  empieza una línea nueva dentro de la celda.
- Las flechas se mueven por las celdas y salen de la tabla.
- Apunta a la tabla y elige el **+** de sus bordes para añadir una fila o una columna.
- La barra que hay junto a una fila, o encima de una columna, la **arrastra** a otro sitio. Haz **clic** en la barra
  para abrir su menú: añadir, mover, duplicar o eliminar y, en una columna, también ordenar por ella y alinearla.
- Las mismas acciones están en **Fila** y **Columna** al hacer clic derecho en una celda, junto a **Eliminar
  tabla**, y en la [[Paleta de comandos y atajos|paleta de comandos]].
- **Pega celdas** copiadas de una hoja de cálculo: en una tabla la rellenan desde la celda en la que estás; fuera
  de una tabla, crean una nueva.

La nota guarda la tabla como Markdown puro, con las columnas alineadas, así que no hay celdas combinadas, colores ni
anchos de columna. En el modo fuente las tablas son texto, y `Tab` y `Shift+Tab` pasan de una celda a otra y ordenan
las columnas. Los atajos de Vim no funcionan dentro de una celda. Consulta [[Sintaxis de Markdown#Tablas]].

## Plegado

Los encabezados y las listas se pueden plegar con la flecha que tienen al lado, en el margen. Los comandos
*Plegar o desplegar*, *Plegar todo* y *Desplegar todo* hacen lo mismo desde el teclado. Arbolog recuerda lo
plegado en cada nota. Los encabezados también se pueden plegar desde el [[Esquema]].

## Corrector ortográfico y Vim

En los [[Ajustes]]:

- **Corrector ortográfico** (activado por defecto) subraya las palabras mal escritas según el diccionario
  del sistema.
- **Atajos de Vim** (desactivado por defecto) activa los modos y los movimientos de Vim.

El texto en escrituras de derecha a izquierda (árabe, hebreo…) se coloca de derecha a izquierda, línea a
línea.

Los dos ajustes se guardan en `.obsidian/app.json`, dentro de la bóveda, así que Obsidian y Arbolog los
comparten.

## Propiedades

El bloque YAML del principio de una nota se edita en el panel lateral ([[Propiedades]]). También se puede
dejar como texto en la nota, según *Propiedades en el documento* en los [[Ajustes]].

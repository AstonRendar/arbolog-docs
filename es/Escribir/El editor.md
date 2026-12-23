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

Al final se muestra el número de palabras y de caracteres de la nota.

Arbolog guarda automáticamente 600 ms después de que dejes de teclear. No hay botón de guardar;
`Cmd/Ctrl+S` sincroniza ([[Cómo funciona la sincronización]]).

## Comandos dentro de una nota

Escribe `/` al principio de una palabra para abrir la lista de comandos y elige uno: insertar una
plantilla, una imagen o una tabla, empezar a grabar… Es la misma lista que la de la
[[Paleta de comandos y atajos|paleta de comandos]]. La `/` desaparece al ejecutar el comando.

Haz clic derecho en una nota para **Cortar**, **Copiar**, **Pegar**, **Insertar imagen** e **Insertar
plantilla**. Sobre una imagen, el menú también permite abrirla, renombrarla, eliminarla, mostrarla en el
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

Ejecuta *Insertar tabla* para empezar una. Dentro de una tabla, `Tab` y `Shift+Tab` pasan de una celda a
otra y ordenan las columnas; `Tab` en la última celda añade una fila. Con el cursor en una tabla, la paleta
de comandos tiene comandos para añadir una fila o una columna después de la actual, eliminarlas y alinear
una columna a la izquierda, al centro o a la derecha. Consulta [[Sintaxis de Markdown#Tablas]].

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

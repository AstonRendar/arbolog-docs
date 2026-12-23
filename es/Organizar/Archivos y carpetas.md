---
title: Archivos y carpetas
translation-of: Organising/Files and folders
aliases: [Árbol de archivos, Archivos y enlaces, Archivos excluidos, Papelera]
---

El árbol de archivos de la barra lateral muestra todos los archivos y carpetas de la bóveda, excepto los
ocultos (los que empiezan por punto, como `.obsidian` o `.git`). Las notas se muestran sin su extensión `.md`.

## El árbol de archivos

- Haz clic en un archivo para abrirlo en la pestaña actual. `Cmd/Ctrl+clic` o el botón central del ratón lo
  abren en una pestaña nueva, y `Cmd/Ctrl+Alt+clic`, en un panel nuevo.
- Haz clic en una carpeta para abrirla o cerrarla. Unas guías muestran la profundidad de las carpetas abiertas.
- Haz clic derecho en un archivo o una carpeta para ver su menú: **Abrir en pestaña nueva**, **Nueva nota**,
  **Nueva carpeta**, **Nueva base**, **Nuevo lienzo**, **Añadir a marcadores**, **Renombrar** y **Eliminar**.
- Los botones de la parte superior de la barra lateral crean una nota o una carpeta en la raíz de la bóveda.

El árbol refleja los cambios hechos fuera de Arbolog, como los archivos que añade una sincronización, otra
aplicación o tu gestor de archivos.

## Renombrar y mover

Elige **Renombrar**, escribe el nombre nuevo y pulsa Intro. Arbolog actualiza **todos los enlaces** de la bóveda
que apuntan a la nota, la carpeta o el adjunto renombrado: wikilinks y enlaces Markdown, encabezados, alias e
incrustaciones, también con rutas relativas. Al renombrar una carpeta se mueve todo lo que contiene y se
actualizan todos sus enlaces.

Un nombre con `/` mueve el archivo a esa subcarpeta: renombrar *Plan* como `Archivo/Plan` lo mueve a la carpeta
*Archivo* que hay a su lado.

> [!warning] Renombra dentro de Arbolog
> Los enlaces solo se actualizan cuando renombras en Arbolog (o en Obsidian). Si renombras o mueves notas con
> tu gestor de archivos, sus enlaces se rompen.

## Eliminar

**Eliminar** pide confirmación. Dónde va el archivo depende del ajuste *Archivos eliminados*, más abajo. Un
archivo eliminado también se puede recuperar del historial del repositorio una vez sincronizada la eliminación
([[Historial de una nota]]).

## Ajustes de archivos y enlaces

[[Ajustes]] → **Archivos y enlaces** contiene los ajustes de archivos de la bóveda. Se guardan en
`.obsidian/app.json`, así que Obsidian usa los mismos.

### Dónde van las notas nuevas

*Ubicación predeterminada de las notas nuevas*:

- **Carpeta de la bóveda**: la raíz de la bóveda.
- **Misma carpeta que el archivo actual**: junto a la nota en la que estás.
- **En la carpeta indicada abajo**: la que escribas en *Carpeta de las notas nuevas*.

Se aplica al botón *Nueva nota*, a los [[Enlaces e incrustaciones|enlaces a notas que todavía no existen]] y a las
notas creadas desde una [[Las bases|base]] (salvo que la base exija una carpeta).

### Formato de los enlaces nuevos

Cómo escribe Arbolog los enlaces que inserta (autocompletado, adjuntos, [[Fusionar y extraer notas]]…):

- **Ruta más corta cuando sea posible**: solo el nombre, `[[Plan]]`, salvo que otro archivo se llame igual.
- **Ruta relativa al archivo**: `[[../Proyectos/Plan]]`.
- **Ruta absoluta en la bóveda**: `[[Proyectos/Plan]]`.

Con el interruptor **Usar `[[Wikilinks]]`** activado, los enlaces son como `[[Plan]]`. Desactivado, son enlaces
Markdown como `[Plan](Proyectos/Plan.md)`.

### Carpeta de adjuntos

Dónde van los archivos que pegas y arrastras ([[Imágenes, multimedia y adjuntos]]): `/` para la raíz de la
bóveda, `./` para la carpeta de la nota, `./nombre` para una subcarpeta de esta, o cualquier carpeta de la bóveda.

### Archivos excluidos

Un filtro por línea: el principio de una ruta (`Archivo/`) o una expresión regular entre barras
(`/\.borrador\.md$/`). Los archivos excluidos no aparecen en [[Buscar]], en las menciones sin enlazar ni en la
[[Vista de grafo]]. Siguen en el árbol de archivos y se siguen sincronizando.

### Archivos eliminados

- **Mover a la papelera del sistema** (por defecto): la papelera del escritorio. En Android, que no tiene,
  Arbolog usa la carpeta `.trash`.
- **Mover a la papelera de Obsidian (carpeta .trash)**: una carpeta oculta `.trash` dentro de la bóveda, que se
  sincroniza como el resto.
- **Eliminar definitivamente**.

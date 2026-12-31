---
title: Paleta de comandos y atajos
translation-of: Workspace/Command palette and hotkeys
aliases: [Paleta de comandos, Atajos, Comandos de barra, Comandos]
---

## Paleta de comandos

Pulsa `Cmd/Ctrl+P`, o elige el botón de la paleta en la barra lateral, para ver todos los comandos de Arbolog. Escribe
parte del nombre de un comando para filtrar la lista; basta con que las letras aparezcan en orden. Pulsa Intro para
ejecutar el comando resaltado.

Sin nada escrito, la paleta muestra primero los comandos **fijados**, después los que has usado hace menos y después el
resto por su nombre. **Fijar** y **Dejar de fijar** deciden qué comandos se quedan arriba. Los fijados se guardan en
`.obsidian/command-palette.json`, como en Obsidian.

Cada comando muestra su atajo, si lo tiene. Los comandos que actúan sobre una nota (buscar, tablas, plegado, plantillas,
diapositivas…) solo aparecen cuando hay una nota abierta.

### Comandos con barra

En una nota, escribe `/` al principio de una palabra para tener los mismos comandos en un menú junto al cursor. Sigue
escribiendo para filtrar y pulsa Intro.

## Atajos

Abre [[Ajustes]] → **Atajos de teclado**, o ejecuta *Atajos de teclado* desde la paleta, para ver y cambiar la tecla de
cada comando. Los comandos más habituales ya tienen uno.

- **Filtrar comandos** para encontrar uno.
- Pulsa un atajo, o **Sin atajo** en un comando que no tenga, y después las teclas que quieras.
- **+** añade otro atajo a un comando.
- La **×** que hay junto a un atajo lo quita.
- **Restaurar** (↺) recupera los atajos por defecto de un comando.
- Si otro comando tiene el mismo atajo, Arbolog te dice cuál.

Un atajo necesita `Ctrl`, `Alt` o `Cmd`, porque una letra sola es texto. Las teclas de función (`F1`, `F2`…) sirven solas.

Los atajos se guardan en `.obsidian/hotkeys.json`, dentro de la bóveda, con los identificadores de comando de Obsidian
cuando Obsidian tiene el mismo comando, así que los atajos que configures en Obsidian funcionan en Arbolog, y al revés.
`Mod` significa `Cmd` en macOS y `Ctrl` en los demás sistemas.

Los predeterminados están en [[Atajos de teclado]].

## Todos los comandos

| Comando | Atajo por defecto |
|---|---|
| Abrir nota | `Mod+O` |
| Abrir la paleta de comandos | `Mod+P` |
| Buscar en todos los archivos | `Mod+Shift+F` |
| Sincronizar ahora | `Mod+S` |
| Cerrar la pestaña actual | `Mod+W` |
| Ir a la pestaña siguiente / anterior | `Ctrl+Tab` / `Ctrl+Shift+Tab` |
| Nueva nota | `Mod+N` |
| Nueva carpeta | `Mod+Shift+N` |
| Nueva base, Nuevo lienzo |  |
| Abrir la nota de hoy | `Mod+Shift+D` |
| Crear nota única |  |
| Abrir nota aleatoria |  |
| Dividir a la derecha, Dividir hacia abajo |  |
| Elegir rama | `Mod+Shift+B` |
| Abrir vista de grafo | `Mod+G` |
| Gestionar espacios de trabajo |  |
| Abrir la recuperación de archivos |  |
| Ajustes | `Mod+,` |
| Atajos de teclado |  |
| Mis bóvedas | `Mod+Shift+O` |
| Guardar en GitHub |  |
| Poner nombre a esta versión | `Mod+Shift+S` |
| Buscar en la nota | `Mod+F` |
| Buscar y reemplazar | `Mod+Alt+F` |
| Marcar o desmarcar tarea | `Mod+L` |
| Negrita | `Mod+B` |
| Cursiva | `Mod+I` |
| Tachado | `Mod+Shift+X` |
| Resaltado | `Mod+Shift+H` |
| Código | `Mod+Shift+C` |
| Insertar enlace | `Mod+K` |
| Texto normal; Título 1 a 6 | `Mod+Alt+0`; `Mod+Alt+1` a `Mod+Alt+6` |
| Lista numerada | `Mod+Shift+7` |
| Lista con viñetas | `Mod+Shift+8` |
| Cita | `Mod+Shift+9` |
| Insertar tabla, Eliminar tabla |  |
| Añadir, mover, duplicar o eliminar una fila o una columna de una tabla; ordenar por una columna; alinearla |  |
| Cambiar entre editar y vista previa | `Mod+E` |
| Alternar vista en vivo y modo fuente | `Mod+Shift+E` |
| Plegar o desplegar, Plegar todo, Desplegar todo |  |
| Fusionar el archivo actual con otro…, Extraer la selección actual… |  |
| Insertar plantilla | `Mod+Alt+T` |
| Insertar imagen | `Mod+Alt+I` |
| Iniciar presentación |  |
| Empezar o detener la grabación de audio | `Mod+Shift+R` |
| Mover a una ventana nueva (ordenador) |  |
| Exportar a PDF (ordenador) | `Mod+Shift+P` |

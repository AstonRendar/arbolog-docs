---
title: Compatibilidad con Obsidian
translation-of: Reference/Obsidian compatibility
aliases: [Obsidian, Carpeta .obsidian]
---

Una bóveda se abre tanto en Arbolog como en Obsidian. Arbolog usa los mismos formatos de archivo y los mismos archivos de
ajustes, así que puedes cambiar de una aplicación a otra, o usar cada una en un dispositivo.

## Los mismos formatos

- Notas: Markdown con las extensiones de Obsidian ([[Sintaxis de Markdown]]).
- Enlaces: `[[wikilinks]]`, alias, encabezados, referencias a bloques e incrustaciones ([[Enlaces e incrustaciones]]).
- Propiedades: un bloque YAML al principio de la nota, con los tipos en `.obsidian/types.json` ([[Propiedades]]).
- Bases: archivos `.base` ([[Las bases]]).
- Lienzos: archivos `.canvas` en formato JSON Canvas ([[El lienzo]]).

## La carpeta `.obsidian`

Arbolog lee los ajustes de Obsidian y solo escribe estos, en el formato que escribe Obsidian y sin tocar las demás claves:

| Archivo | Qué escribe Arbolog |
|---|---|
| `app.json` | cómo se muestran las propiedades, corrector ortográfico, modo Vim, vista en vivo y los ajustes de *Archivos y enlaces* |
| `appearance.json` | tamaño de letra, color de acento, fuentes y fragmentos CSS activados |
| `types.json` | tipos de las propiedades |
| `bookmarks.json` | marcadores |
| `workspaces.json` | espacios de trabajo |
| `hotkeys.json` | atajos |
| `command-palette.json` | comandos fijados |

Estos solo los lee:

| Archivo | Para qué |
|---|---|
| `templates.json` | la carpeta de plantillas y los formatos de fecha y hora ([[Plantillas]]) |
| `daily-notes.json` | la carpeta, el formato y la plantilla de las notas diarias ([[Notas diarias y notas únicas]]) |
| `zk-prefixer.json` | la carpeta, el formato y la plantilla de las notas únicas |
| `snippets/*.css` | fragmentos CSS ([[Ajustes#Fragmentos CSS]]) |

Sincronizar o no `.obsidian/` es decisión tuya: forma parte del repositorio salvo que tu `.gitignore` la deje fuera. Si la
sincronizas, los dispositivos comparten estos ajustes; si ignoras algunas partes (como `workspace.json`, que Obsidian
reescribe constantemente), evitas *commits* innecesarios.

## Complementos principales

Arbolog tiene su propia versión de la mayoría de los complementos principales de Obsidian: enlaces entrantes, enlaces
salientes, marcadores, lienzo, paleta de comandos, notas diarias, recuperación de archivos, vista de grafo, compositor de
notas, esquema, vista previa de páginas, vista de propiedades, nota aleatoria, búsqueda, comandos con barra, diapositivas,
vista de etiquetas, plantillas, creador de notas únicas, contador de palabras, espacios de trabajo, grabadora de audio,
Bases y vista de notas al pie.

## Lo que no admite

- **Complementos de la comunidad** y temas. Sus archivos no se tocan, pero Arbolog no los ejecuta.
- **Obsidian Sync** y **Obsidian Publish**: Arbolog sincroniza con Git.
- **Visor web**: los enlaces web se abren en tu navegador.

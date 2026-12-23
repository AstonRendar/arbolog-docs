---
title: Imágenes, multimedia y adjuntos
translation-of: Writing/Images, media and attachments
aliases: [Adjuntos, Imágenes, Grabadora de audio, Incrustar archivos]
---

En una bóveda puede haber cualquier archivo junto a tus notas: imágenes, grabaciones, vídeos, PDF, hojas de
cálculo. Arbolog los sincroniza como las notas, hasta 100 MB por archivo (el límite de GitHub).

## Añadir una imagen o un archivo

- **Pega** una imagen o un archivo en una nota.
- **Arrastra** archivos desde tu ordenador hasta la nota.
- Ejecuta **Insertar imagen** (paleta de comandos, menú `/` o clic derecho) para elegir un archivo.

Arbolog copia el archivo en la carpeta de adjuntos e inserta una incrustación como
`![[Pasted image.png]]`. Si el nombre ya existe, añade ` 1`, ` 2`…

La **carpeta de adjuntos** se elige en
[[Archivos y carpetas#Ajustes de archivos y enlaces|Archivos y enlaces]]: la raíz de la bóveda (`/`), la
carpeta de la nota (`./`), una subcarpeta de esta (`./adjuntos`) o una carpeta fija (`Adjuntos`).

## Archivos incrustados

| Tipo | Extensiones | Se muestra como |
|---|---|---|
| Imágenes | `png`, `jpg`, `jpeg`, `gif`, `bmp`, `svg`, `webp`, `avif` | la imagen |
| Audio | `mp3`, `wav`, `m4a`, `ogg`, `3gp`, `flac` | un reproductor de audio |
| Vídeo | `mp4`, `webm`, `ogv`, `mov`, `mkv` | un reproductor de vídeo |
| PDF | `pdf` | el documento |

También funciona la sintaxis de imágenes de Markdown: `![texto alternativo](foto.png)`.

## Tamaño de las imágenes

Las imágenes se ven debajo de su línea en el editor. Arrastra la esquina del marco de una imagen para
cambiar su tamaño. Arbolog escribe la anchura en la incrustación, igual que Obsidian: `![[foto.png|300]]`.

## Trabajar con una imagen

Haz clic en una imagen para verla a tamaño completo. Haz clic derecho en ella para:

- **Abrir imagen** en su propia pestaña,
- **Mostrar en el árbol de archivos**,
- **Copiar enlace**,
- **Renombrar imagen** (se actualizan los enlaces que apuntan a ella),
- **Eliminar imagen**.

## Grabar audio

Elige el botón del micrófono mientras editas una nota, o ejecuta *Empezar o detener la grabación de audio*
desde la [[Paleta de comandos y atajos|paleta de comandos]] o el menú `/`. Hazlo otra vez para detenerla. La
grabación se guarda en la carpeta de adjuntos como `Recording <fecha y hora>.webm` (o `.m4a`, según el
sistema) y se incrusta donde está el cursor. La primera vez, el sistema pide permiso para usar el micrófono.

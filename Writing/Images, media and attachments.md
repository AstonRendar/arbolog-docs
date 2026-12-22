---
title: Images, media and attachments
aliases: [Attachments, Images, Audio recorder, Embed files]
---

Any file can live in a vault next to your notes: images, recordings, videos, PDFs,
spreadsheets. Arbolog syncs them like notes, up to 100 MB per file (GitHub's limit).

## Add an image or file

- **Paste** an image or a file into a note.
- **Drag** files from your computer onto the note.
- Run **Insert image** (command palette, `/` menu or right-click) to pick a file.

Arbolog copies the file into the attachment folder and inserts an embed such as
`![[Pasted image.png]]`. If the name is taken, it adds ` 1`, ` 2`…

The **attachment folder** is set in [[Files and folders#Files and links settings|Files and
links]]: the vault's root (`/`), the note's own folder (`./`), a subfolder of it
(`./attachments`) or a fixed folder (`Attachments`).

## Embedded files

| Kind | Extensions | Shown as |
|---|---|---|
| Images | `png`, `jpg`, `jpeg`, `gif`, `bmp`, `svg`, `webp`, `avif` | the image |
| Audio | `mp3`, `wav`, `m4a`, `ogg`, `3gp`, `flac` | an audio player |
| Video | `mp4`, `webm`, `ogv`, `mov`, `mkv` | a video player |
| PDF | `pdf` | the document |

Markdown image syntax works too: `![alt text](photo.png)`.

## Image size

Images show below their line in the editor. Drag the corner of an image's frame to resize it. Arbolog writes the width into the
embed, as Obsidian does: `![[photo.png|300]]`.

## Working with an image

Click an image to view it full size. Right-click it to:

- **Open image** in its own tab,
- **Show in file tree**,
- **Copy link**,
- **Rename image** (links to it are updated),
- **Delete image**.

## Record audio

Choose the microphone button while editing a note, or run *Start or stop recording audio*
from the [[Command palette and hotkeys|command palette]] or the `/` menu. Do it again to
stop. The recording is saved in the attachment folder as `Recording <date and time>.webm`
(or `.m4a`, depending on the system) and embedded at the cursor. The first time, the system asks for permission to use
the microphone.

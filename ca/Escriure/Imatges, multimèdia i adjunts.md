---
title: Imatges, multimèdia i adjunts
translation-of: Writing/Images, media and attachments
aliases: [Adjunts, Imatges, Enregistrador d'àudio, Incrustar fitxers]
---

Qualsevol fitxer pot viure en una caixa al costat de les notes: imatges, enregistraments, vídeos,
PDF, fulls de càlcul. Arbolog els sincronitza com les notes, fins a 100 MB per fitxer (el límit de
GitHub).

## Afegir una imatge o un fitxer

- **Enganxa** una imatge o un fitxer en una nota.
- **Arrossega** fitxers de l'ordinador a la nota.
- Executa **Insereix una imatge** (paleta d'ordres, menú `/` o clic amb el botó dret) per triar un
  fitxer.

Arbolog copia el fitxer a la carpeta d'adjunts i insereix una incrustació com ara
`![[Pasted image.png]]`. Si el nom ja existeix, hi afegeix ` 1`, ` 2`…

La **carpeta d'adjunts** es defineix a [[Fitxers i carpetes#Ajustos de fitxers i enllaços|Fitxers i
enllaços]]: l'arrel de la caixa (`/`), la carpeta de la nota (`./`), una subcarpeta seva
(`./adjunts`) o una carpeta fixa (`Adjunts`).

## Fitxers incrustats

| Tipus | Extensions | Es mostra com a |
|---|---|---|
| Imatges | `png`, `jpg`, `jpeg`, `gif`, `bmp`, `svg`, `webp`, `avif` | la imatge |
| Àudio | `mp3`, `wav`, `m4a`, `ogg`, `3gp`, `flac` | un reproductor d'àudio |
| Vídeo | `mp4`, `webm`, `ogv`, `mov`, `mkv` | un reproductor de vídeo |
| PDF | `pdf` | el document |

La sintaxi d'imatge de Markdown també funciona: `![text alternatiu](foto.png)`.

## Mida de la imatge

A l'editor, les imatges es mostren sota la seva línia. Arrossega la cantonada del marc d'una imatge
per canviar-ne la mida. Arbolog escriu l'amplada a la incrustació, com fa Obsidian:
`![[foto.png|300]]`.

## Treballar amb una imatge

Fes clic en una imatge per veure-la a mida completa. Fes-hi clic amb el botó dret per a:

- **Obre la imatge** en una pestanya pròpia,
- **Mostra a l'arbre de fitxers**,
- **Copia l'enllaç**,
- **Canvia el nom de la imatge** (s'actualitzen els enllaços que hi apunten),
- **Elimina la imatge**.

## Enregistrar àudio

Tria el botó del micròfon mentre edites una nota, o executa *Comença o atura l'enregistrament
d'àudio* des de la [[Ordres i dreceres|paleta d'ordres]] o el menú `/`. Torna-ho a fer per aturar
l'enregistrament. Es desa a la carpeta d'adjunts com a `Recording <data i hora>.webm` (o `.m4a`,
segons el sistema) i s'incrusta on hi ha el cursor. La primera vegada, el sistema demana permís
per fer servir el micròfon.

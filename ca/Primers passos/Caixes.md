---
title: Caixes
translation-of: Getting started/Vaults
aliases: [Caixa, Obrir una caixa, Clonar un repositori, Desar a GitHub, Les meves caixes]
---

Una **caixa** és una carpeta de notes Markdown, normalment un repositori Git. Tot el que hi ha a
dins (notes, carpetes, imatges, bases, llenços) són fitxers normals que també pots obrir amb
Obsidian o amb qualsevol editor de text. Arbolog no hi afegeix cap base de dades: el que veus a
l'arbre de fitxers és el que hi ha al disc.

Quan Arbolog s'obre sense cap caixa oberta, mostra la pantalla de benvinguda amb tres maneres
d'entrar-hi i les teves **caixes recents**: les cinc que has fet servir últimament. La primera
vegada t'ofereix connectar el teu compte de GitHub ([[Iniciar la sessió amb GitHub]]); també pots
continuar sense.

## Clonar un repositori

Fes-ho quan les teves notes ja siguin en un repositori de GitHub o d'un altre servidor Git, o per
començar en un dispositiu nou.

1. Tria **Clonar repositori**.
2. Si has [[Iniciar la sessió amb GitHub|iniciat la sessió amb GitHub]], tria un dels teus
   repositoris de la llista. Si no, escriu-ne l'adreça HTTPS, com ara
   `https://github.com/jo/notes.git`.
3. A l'ordinador, tria **Triar carpeta i clonar**; a Android, **Clonar**.
4. Si el repositori té diverses branques, tria la branca en què treballes. La predeterminada surt
   la primera, però potser no és la que té les teves últimes notes ([[Branques]]).
5. A l'ordinador, tria la carpeta que contindrà la caixa. A Android la caixa es guarda dins de
   l'aplicació ([[Arbolog a Android]]).

Clonar pot trigar una mica, segons la mida del repositori. Quan acaba, la caixa s'obre i se
sincronitza cada pocs minuts ([[Com funciona la sincronització]]).

Un repositori privat en un servidor que no sigui GitHub necessita un testimoni: consulta
[[Altres servidors Git i testimonis]].

## Obrir una carpeta

*Només a l'ordinador.* **Obrir carpeta** obre qualsevol carpeta de l'ordinador com a caixa: una
caixa d'Obsidian que ja tinguis, un clon que hagis fet amb Git o una carpeta de fitxers Markdown.

- Si la carpeta és un repositori Git, Arbolog la sincronitza amb el seu remot `origin`.
- Si no ho és, l'estat de la sincronització diu **Sense versionar**. Arbolog hi treballa com amb
  qualsevol altra caixa, sense historial ni sincronització, fins que la desis a GitHub (més avall).

## Crear una caixa

**Crear caixa** demana un nom i, a l'ordinador, on l'ha de posar. Arbolog crea una carpeta buida
i l'obre. Activa **Desar-la també a GitHub** per passar directament a la secció següent.

## Desar una caixa a GitHub

Una caixa que només és en aquest dispositiu mostra **Desar a GitHub** a la part de baix de la
barra lateral. Serveix per a una caixa que acabes de crear i per a una carpeta que ja tenies, com
ara una caixa d'Obsidian. Cal que hagis [[Iniciar la sessió amb GitHub|iniciat la sessió amb
GitHub]].

1. Tria **Desar a GitHub**. Arbolog diu quants fitxers pujarà.
2. Tria el nom del repositori. És **privat** si no ho canvies.
3. Confirma-ho. Arbolog crea el repositori al teu compte i hi puja la caixa.

A partir d'aquí la caixa se sincronitza com qualsevol altra. Si la carpeta conté un fitxer de més
de 100 MB, Arbolog diu quin és i no crea res: GitHub no l'accepta, així que abans treu-lo de la
caixa o afegeix-lo al `.gitignore`.

El repositori es crea al teu propi compte. Per fer servir una organització, o un servidor que no
sigui GitHub, crea-hi un repositori buit, tria **Versionar aquesta carpeta** a [[Ajustos]] i
enganxa'n l'adreça a **Repositori remot**.

Una caixa sense remot també es pot versionar amb **Versionar aquesta carpeta**: tens
l'[[Historial de la nota]] en aquest dispositiu, i la pots desar a GitHub més endavant.

## Les meves caixes

Cada caixa que obres en un dispositiu s'afegeix a **Les meves caixes**. Per veure la llista, fes
clic o toca el nom de la caixa a la part de dalt de la barra lateral, o executa *Les meves
caixes* des de la [[Ordres i dreceres|paleta d'ordres]]. Cada caixa mostra on està desada: el seu
repositori, o només aquest dispositiu.

- Tria una caixa per canviar-hi. Abans es desen els canvis pendents.
- **Afegeix una caixa…** torna a la pantalla de benvinguda per obrir-ne, crear-ne o clonar-ne una
  altra.
- A l'ordinador, pots treure una caixa de la llista. La carpeta i les notes es queden on són; per
  eliminar-les, fes servir el gestor de fitxers.

El botó ⏏ de la part de dalt de la barra lateral tanca la caixa i torna a la pantalla de
benvinguda.

## Eliminar una caixa d'aquest dispositiu

*Només a Android.* A **Les meves caixes**, cada caixa té un botó per eliminar-la. Esborra els
fitxers de la caixa d'aquest dispositiu per alliberar espai. **Els canvis que no s'havien
sincronitzat es perden.** El repositori remot no es toca, així que pots tornar a clonar la caixa
quan vulguis.

## Què conté una caixa

- **Notes**: fitxers `.md`. El títol de la nota és el nom del fitxer.
- **Adjunts**: imatges, àudio, vídeo, PDF i qualsevol altre fitxer
  ([[Imatges, multimèdia i adjunts]]).
- **Bases** (`.base`) i **llenços** (`.canvas`): consulta [[Les bases]] i [[El llenç]].
- **`.obsidian/`**: la carpeta de configuració d'Obsidian. Arbolog la llegeix i escriu alguns
  dels seus fitxers, en el format d'Obsidian ([[Compatibilitat amb Obsidian]]).

Els fitxers i les carpetes amb un nom que comença amb un punt no surten a l'arbre de fitxers.

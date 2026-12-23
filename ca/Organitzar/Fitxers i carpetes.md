---
title: Fitxers i carpetes
translation-of: Organising/Files and folders
aliases: [Arbre de fitxers, Fitxers i enllaços, Fitxers exclosos, Paperera]
---

L'arbre de fitxers de la barra lateral mostra tots els fitxers i carpetes de la caixa, excepte els
ocults (els que tenen un nom que comença amb un punt, com ara `.obsidian` o `.git`). Les notes es
mostren sense l'extensió `.md`.

## L'arbre de fitxers

- Fes clic en un fitxer per obrir-lo a la pestanya actual. `Cmd/Ctrl+clic` o un clic amb el botó
  del mig l'obre en una pestanya nova, i `Cmd/Ctrl+Alt+clic` en un panell nou.
- Fes clic en una carpeta per obrir-la o tancar-la. Unes guies mostren la profunditat de les
  carpetes obertes.
- Fes clic amb el botó dret en un fitxer o una carpeta per veure'n el menú: **Obre en una pestanya
  nova**, **Nota nova**, **Carpeta nova**, **Nova base**, **Nou llenç**, **Afegeix als marcadors**,
  **Canviar el nom** i **Eliminar**.
- Els botons de la part de dalt de la barra lateral creen una nota o una carpeta a l'arrel de la
  caixa.

L'arbre segueix els canvis fets fora d'Arbolog, com ara els fitxers que afegeix una sincronització,
una altra aplicació o el gestor de fitxers.

## Canviar el nom i moure

Tria **Canviar el nom**, escriu el nom nou i prem Retorn. Arbolog actualitza **tots els enllaços**
de la caixa a la nota, la carpeta o l'adjunt: wikilinks i enllaços Markdown, encapçalaments, àlies
i incrustacions, inclosos els camins relatius. Si canvies el nom d'una carpeta, es mou tot el que
hi ha a dins i se n'actualitzen tots els enllaços.

Un nom que conté `/` mou el fitxer a aquella subcarpeta: si canvies el nom de *Pla* a
`Arxiu/Pla`, es mou a la carpeta *Arxiu* que té al costat.

> [!warning] Canvia els noms dins d'Arbolog
> Els enllaços només s'actualitzen quan canvies el nom a Arbolog (o a Obsidian). Si canvies el nom
> de les notes o les mous amb el gestor de fitxers, els enllaços que hi apunten es trenquen.

## Eliminar

**Eliminar** demana confirmació. On va a parar el fitxer depèn de l'ajust *Fitxers eliminats*, més
avall. Un fitxer eliminat també es pot recuperar de l'historial del repositori un cop s'ha
sincronitzat l'eliminació ([[Historial de la nota]]).

## Ajustos de fitxers i enllaços

[[Ajustos]] → **Fitxers i enllaços** conté els ajustos de fitxers de la caixa. Es desen a
`.obsidian/app.json`, així que Obsidian fa servir els mateixos.

### On van les notes noves

*Ubicació predeterminada de les notes noves*:

- **Carpeta de la caixa**: l'arrel de la caixa.
- **Mateixa carpeta que el fitxer actual**: al costat de la nota on ets.
- **A la carpeta indicada a sota**: la carpeta que escriguis a *Carpeta de les notes noves*.

Això s'aplica al botó *Nota nova*, als [[Enllaços i incrustacions|enllaços a notes que encara no
existeixen]] i a les notes noves creades des d'una [[Les bases|base]] (si la base no exigeix una
carpeta).

### Format dels enllaços nous

Com escriu Arbolog els enllaços que insereix (compleció automàtica, adjunts,
[[Fusionar i extreure notes]]…):

- **Camí més curt quan sigui possible**: només el nom, `[[Pla]]`, si no és que un altre fitxer té
  el mateix nom.
- **Camí relatiu al fitxer**: `[[../Projectes/Pla]]`.
- **Camí absolut a la caixa**: `[[Projectes/Pla]]`.

Amb **Fes servir `[[Wikilinks]]`** activat: enllaços com `[[Pla]]`. Desactivat: enllaços Markdown
com `[Pla](Projectes/Pla.md)`.

### Carpeta d'adjunts

On van els fitxers que enganxes i arrossegues ([[Imatges, multimèdia i adjunts]]): `/` per a
l'arrel de la caixa, `./` per a la carpeta de la nota, `./nom` per a una subcarpeta seva, o
qualsevol carpeta de la caixa.

### Fitxers exclosos

Un filtre per línia: el començament d'un camí (`Arxiu/`) o una expressió regular entre barres
(`/\.esborrany\.md$/`). Els fitxers exclosos no surten a [[Cercar]], a les mencions sense enllaç ni
a la [[Vista de graf]]. Continuen sent a l'arbre de fitxers i se sincronitzen igualment.

### Fitxers eliminats

- **Mou a la paperera del sistema** (per defecte): la paperera de l'ordinador. A Android, que no en
  té, Arbolog fa servir la carpeta `.trash`.
- **Mou a la paperera d'Obsidian (carpeta .trash)**: una carpeta oculta `.trash` dins de la caixa,
  que se sincronitza com la resta.
- **Elimina definitivament**.

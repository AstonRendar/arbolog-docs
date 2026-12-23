---
title: Les teves primeres notes
translation-of: Getting started/Your first notes
---

## La finestra

- **Barra lateral** (esquerra): el nom de la caixa, els botons de cerca, nota d'avui, nota nova,
  carpeta nova i ajustos, l'arbre de fitxers i, a baix, l'estat de la sincronització.
- **Àrea principal**: les notes que tens obertes, en
  [[Pestanyes, panells i finestres|pestanyes i panells]].
- **Panell lateral** (dreta): informació sobre la nota oberta: propietats, enllaços entrants,
  enllaços sortints, graf local, esquema, notes al peu, etiquetes, marcadors i historial.

En un telèfon, la barra lateral surt amb el botó ☰: consulta [[Arbolog a Android]].

## Crear una nota

Tria **Nota nova** a la barra lateral, o fes clic amb el botó dret en una carpeta de l'arbre de
fitxers i tria *Nota nova*. Escriu un nom i prem Retorn. El nom és el títol de la nota i també el
del fitxer: `Notes de la reunió` es converteix en `Notes de la reunió.md`. On van les notes noves
es defineix a [[Fitxers i carpetes#On van les notes noves|Fitxers i enllaços]].

Escriu. No hi ha cap botó per desar: Arbolog desa al disc una fracció de segon després que deixis
d'escriure, i fa el commit i puja els canvis a la sincronització següent.

## Enllaçar notes

Escriu `[[` i comença a escriure el nom d'una altra nota. Arbolog suggereix les notes que
coincideixen; prem Retorn per inserir l'enllaç. A la vista en viu, l'enllaç es mostra amb el
títol:

```markdown
Vam acordar el pla a les [[Notes de la reunió]].
```

Fes clic en un enllaç per obrir-lo. Pots enllaçar una nota que encara no existeix: en seguir
l'enllaç, es crea. Consulta [[Enllaços i incrustacions]] per saber-ne més d'encapçalaments,
àlies i incrustacions.

## Trobar coses

- `Cmd/Ctrl+O` obre una nota pel nom.
- `Cmd/Ctrl+Maj+F` cerca en el text de totes les notes ([[Cercar]]).
- `Cmd/Ctrl+P` obre la [[Ordres i dreceres|paleta d'ordres]]: totes les accions d'Arbolog pel
  seu nom.
- Si escrius `/` al començament d'una paraula d'una nota, s'obren les mateixes ordres allà mateix.

## Sincronitzar

L'estat de la sincronització, a la part de baix de la barra lateral, mostra quants canvis hi ha
pendents i la branca actual. Arbolog sincronitza sol cada cinc minuts; tria **Sincronitzar** o
prem `Cmd/Ctrl+S` per fer-ho de seguida. Consulta [[Com funciona la sincronització]].

## Què més pots fer

- Afegeix metadades a les notes amb [[Propietats]] i fes-ne llistes en una
  [[Les bases|base]].
- Fes servir [[Plantilles]] i [[Notes diàries i notes úniques|notes diàries]].
- Mira les teves notes com un [[Vista de graf|graf]].

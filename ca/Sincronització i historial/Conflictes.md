---
title: Conflictes
translation-of: Sync and history/Conflicts
aliases: [Còpia en conflicte, Conflictes de fusió]
---

Hi ha un conflicte quan dos dispositius canvien la mateixa nota entre sincronitzacions. Arbolog no
perd mai cap de les dues versions ni escriu mai els marcadors `<<<<<<<` de Git a les teves notes.

## Què fa Arbolog

| En aquest dispositiu | A l'altre dispositiu | Resultat |
|---|---|---|
| editada | editada | La teva versió es queda al seu lloc. L'altra es desa al costat com a `Nota (conflict 2026-11-21 2245).md`. |
| editada | eliminada | Es conserva la teva versió. |
| eliminada | editada | Torna la versió de l'altre dispositiu. |
| eliminada | eliminada | La nota s'elimina. |

La data i l'hora del nom de la còpia són les de la sincronització. Si aquest nom ja existeix,
Arbolog hi afegeix un número: `Nota (conflict 2026-11-21 2245 2).md`.

Després d'una sincronització que ha creat una còpia, Arbolog et diu quina nota ha quedat afectada
i on ha anat l'altra versió.

## Fusionar les dues versions

Obre la còpia en conflicte. Un avís diu de quina nota és còpia; tria **Compara i fusiona**.

Arbolog mostra cada diferència entre *Aquesta nota* i la *Còpia en conflicte*. Per a cada canvi,
tria **Aquesta nota**, **Còpia** o **Totes dues**. Després tria **Desa i esborra la còpia**: la
nota rep el text fusionat i la còpia s'elimina.

També pots fusionar-les a mà: copia el que necessitis de la còpia a la nota i elimina la còpia.

## Evitar conflictes

- Tingues la sincronització automàtica activada, amb un interval curt, a tots els dispositius.
- Prem `Cmd/Ctrl+S` abans de tancar el portàtil o de guardar el telèfon.
- Les bases, els llenços, els marcadors i els altres fitxers es tracten igual: un conflicte deixa
  una còpia `(conflict …)` al costat.

---
title: Branques
translation-of: Sync and history/Branches
---

Una caixa sincronitza una branca del seu repositori. Quan [[Caixes|clones un repositori]] que en
té diverses, Arbolog et pregunta quina vols; si no, fa servir la predeterminada, normalment
`main`. Més endavant pots canviar a una altra branca, per exemple per tenir un conjunt de notes a
part o per provar una reorganització sense tocar les notes principals.

Si sembla que en un dispositiu falten notes o seccions senceres, mira primer en quina branca és:
potser és en una de més antiga.

## Canviar de branca

Fes clic al nom de la branca (**⎇ main**) a la part de baix de la barra lateral, o executa *Tria la
branca* des de la [[Ordres i dreceres|paleta d'ordres]]. La llista mostra les branques locals i
les remotes, actualitzades des del remot quan s'hi pot accedir. Tria'n una, o escriu un nom per
filtrar.

Quan canvies de branca:

1. Primer es desen els canvis pendents i se'n fa un commit a la branca actual.
2. Arbolog passa a l'altra branca. Una branca remota que no hagis fet servir mai en aquest
   dispositiu es crea en local i queda vinculada a la remota.

A partir d'aquí, les sincronitzacions fan els commits en aquesta branca, i en baixen i hi pugen
els canvis.

## Cal saber

- La branca es tria **per dispositiu** i no es desa a la caixa: el telèfon es pot quedar a `main`
  mentre el portàtil treballa en una altra branca.
- Arbolog no crea ni fusiona ni elimina branques. Fes-ho amb Git o a GitHub; Arbolog en veu el
  resultat a la sincronització següent.

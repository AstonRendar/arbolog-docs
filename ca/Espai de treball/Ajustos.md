---
title: Ajustos
translation-of: Workspace/Settings
aliases: [Preferències, Aparença, Tema, Idioma, Fragments CSS]
---

Obre **Ajustos** amb el botó ⚙ de la part de dalt de la barra lateral, amb `Cmd/Ctrl+,` o des de la
[[Ordres i dreceres|paleta d'ordres]]. Tot és en una sola finestra: tria una secció a l'esquerra o,
en un mòbil, entre les icones de dalt.

Els canvis s'apliquen a l'instant; no hi ha cap botó per desar. El que escrius s'aplica quan prems
Retorn, quan surts del camp o quan tanques la finestra.

L'idioma, el tema i quan se sincronitza són de l'aplicació en aquest dispositiu. La resta és de la
caixa i es desa a la seva carpeta `.obsidian/`, així que la segueix a tots els dispositius i a
Obsidian. **Editor**, **Fitxers i enllaços** i **Dreceres de teclat** només surten amb una caixa
oberta.

## General

- **Idioma**: English, Español, 简体中文 o Català, o *El del sistema*.
- La versió d'Arbolog que tens.

## Editor

- **Propietats al document**: *Amagades* o *Codi font* ([[Propietats]]).
- **Corrector ortogràfic**, **Dreceres de Vim** i **Vista en viu** ([[Editor de notes]]).

## Fitxers i enllaços

On van les notes noves i els adjunts, el format dels enllaços, els fitxers exclosos i els fitxers
eliminats ([[Fitxers i carpetes#Ajustos de fitxers i enllaços]]).

## GitHub

- **GitHub**: [[Iniciar la sessió amb GitHub]], tancar la sessió o enganxar un token
  ([[Altres servidors Git i tokens]]).
- **Pujar els canvis**: *Automàticament* o *Quan premi el botó*
  ([[Com funciona la sincronització#Automàticament o a mà]]).
- **Sincronitzar cada (minuts, 0 = mai)**: l'interval de sincronització automàtica, 5 per defecte
  ([[Com funciona la sincronització]]).
- **Repositori remot**: l'adreça amb què se sincronitza la caixa. Canvia-la i tria **Connecta** per
  connectar la caixa a un altre repositori. Si la caixa encara no està versionada, hi surt
  **Versionar aquesta carpeta** ([[Caixes#Desar una caixa a GitHub]]).

## Dreceres de teclat

Les tecles de cada ordre ([[Ordres i dreceres#Dreceres]]).

## Aparença

- **Tema**: *Clar*, *Fosc* o *El del sistema*.

Amb una caixa oberta, **Aparença** també defineix com es veuen les seves notes, i ho desa a
`.obsidian/appearance.json` com a Obsidian:

- **Mida de la lletra** del text de les notes, de 10 a 30 px (16 per defecte).
- **Color d'accent**: activa *Color d'accent personalitzat* i tria'n un.
- **Tipus de lletra del text**, **Tipus de lletra de la interfície** i **Tipus de lletra
  monoespaiat**: el nom de qualsevol tipus de lletra instal·lat al sistema, o *Predeterminat*.
- **Fragments CSS**: activa els fragments de la caixa.

### Fragments CSS

Un fragment és un fitxer `.css` a la carpeta `.obsidian/snippets/` de la caixa. Posa-hi fitxers
(amb el gestor de fitxers, o des d'Obsidian) i activa'ls a **Aparença**. S'apliquen a tota la
finestra d'Arbolog, així que pots canviar l'estil dels encapçalaments, dels quadres destacats o de
qualsevol altra cosa. Els fragments escrits per a Obsidian poden fer referència a noms de classe
propis d'Obsidian, que Arbolog no sempre comparteix.

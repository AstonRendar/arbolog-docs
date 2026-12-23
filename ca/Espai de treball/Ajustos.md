---
title: Ajustos
translation-of: Workspace/Settings
aliases: [Preferències, Aparença, Tema, Idioma, Fragments CSS]
---

Obre **Ajustos** amb el botó ⚙ de la part de dalt de la barra lateral, o des de la
[[Ordres i dreceres|paleta d'ordres]]. Tria **Desar** per aplicar els canvis. L'última línia, sota
els botons, és la versió d'Arbolog que tens.

Alguns ajustos són de l'aplicació en aquest dispositiu; d'altres són de la caixa i es desen a la
seva carpeta `.obsidian/`, així que segueixen la caixa a tots els dispositius i a Obsidian.

## Ajustos de l'aplicació (aquest dispositiu)

- **Idioma**: English, Español, 简体中文 o Català, o *El del sistema*.
- **Tema**: *Clar*, *Fosc* o *El del sistema*.
- **Pujar els canvis**: *Automàticament* o *Quan premi el botó*
  ([[Com funciona la sincronització#Automàticament o a mà]]).
- **Sincronitzar cada (minuts, 0 = mai)**: l'interval de sincronització automàtica, 5 per defecte
  ([[Com funciona la sincronització]]).
- **GitHub**: [[Iniciar la sessió amb GitHub]], tancar la sessió o enganxar un testimoni
  ([[Altres servidors Git i testimonis]]).

## Ajustos de la caixa

Amb una caixa oberta:

- **Propietats al document**: *Amagades* o *Codi font* ([[Propietats]]).
- **Corrector ortogràfic**, **Dreceres de Vim** i **Vista en viu** ([[Editor de notes]]).
- **Dreceres de teclat** ([[Ordres i dreceres]]).
- **Fitxers i enllaços**: on van les notes noves i els adjunts, el format dels enllaços, els
  fitxers exclosos i els fitxers eliminats ([[Fitxers i carpetes#Ajustos de fitxers i enllaços]]).
- **Aparença** (més avall).
- **Repositori remot**: l'adreça amb què se sincronitza la caixa. Si la canvies, la caixa es
  connecta a un altre repositori. Si la caixa encara no està versionada, hi surt **Versionar
  aquesta carpeta** ([[Caixes#Desar una caixa a GitHub]]).

## Aparença

**Aparença** defineix com es veuen les notes, i es desa a `.obsidian/appearance.json` com a
Obsidian:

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

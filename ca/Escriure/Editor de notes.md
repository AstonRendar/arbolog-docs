---
title: Editor de notes
translation-of: Writing/The editor
aliases: [Editor, Vista en viu, Mode font, Vista de lectura]
---

Les notes són Markdown pur. L'editor les mostra d'una d'aquestes tres maneres:

- **Vista en viu** (per defecte): el format es veu mentre escrius. La sintaxi de Markdown, com ara
  `**`, `[[ ]]` o `#`, només apareix a la línia que estàs editant.
- **Mode font**: el Markdown tal com és, amb la sintaxi acolorida. Desactiva la vista en viu a
  [[Ajustos]], o executa *Alterna la vista en viu i el mode font* des de la
  [[Ordres i dreceres|paleta d'ordres]].
- **Previsualització**: la nota ja formatada, només de lectura. Canvia entre **Editar** i
  **Previsualització** amb els botons de la part de dalt de la nota.

A la part de baix es mostra el nombre de paraules i de caràcters de la nota.

Arbolog desa automàticament 600 ms després que deixis d'escriure. No hi ha cap botó per desar; el
que fa `Cmd/Ctrl+S` és sincronitzar ([[Com funciona la sincronització]]).

## Ordres dins d'una nota

Escriu `/` al començament d'una paraula per obrir la llista d'ordres i triar-ne una: inserir una
plantilla, una imatge, una taula, començar un enregistrament… És la mateixa llista que la de la
[[Ordres i dreceres|paleta d'ordres]]. La `/` s'esborra quan s'executa l'ordre.

Fes clic amb el botó dret en una nota per a **Retalla**, **Copia**, **Enganxa**, **Insereix una
imatge** i **Insereix una plantilla**. En una imatge, el menú també l'obre, en canvia el nom,
l'elimina, la mostra a l'arbre o en copia l'enllaç.

## Cercar i substituir

| Acció | Drecera |
|---|---|
| Cerca a la nota | `Cmd/Ctrl+F` |
| Cerca i substitueix | `Cmd/Ctrl+Alt+F` |
| Vés a la línia | `Cmd/Ctrl+Alt+G` |

El tauler de cerca pot distingir majúscules, cercar paraules senceres o una expressió regular, i
substituir una coincidència o totes. Per cercar a totes les notes, fes servir [[Cercar]].

## Enllaços

- Escriu `[[` per enllaçar una nota, `![[` per incrustar qualsevol fitxer, `[[Nota#` per a un dels
  seus encapçalaments i `[[Nota#^` per a un bloc.
- `Cmd/Ctrl+clic` en un enllaç per seguir-lo. Afegeix-hi `Maj` per obrir-lo en una pestanya nova,
  o `Alt` per obrir-lo en un panell dividit. A **Previsualització**, se segueix amb un clic normal.
- Mantén premut `Cmd/Ctrl` mentre assenyales un enllaç per veure la nota enllaçada en una finestra
  emergent.
- Escriu `#` per rebre suggeriments de les etiquetes de la caixa. Fes `Cmd/Ctrl+clic` en una
  `#etiqueta` (o clic a Previsualització) per cercar-la.

Consulta [[Enllaços i incrustacions]].

## Llistes i tasques

- `Cmd/Ctrl+L` converteix la línia en una tasca (`- [ ]`) i l'alterna entre pendent i feta.
- Fes clic a la casella d'una tasca a la vista en viu o a la previsualització per marcar-la.
- Si prems Retorn en una llista, la continues; Tab i Maj+Tab augmenten i redueixen el sagnat.

## Taules

Executa *Insereix una taula* per començar-ne una. Dins d'una taula, `Tab` i `Maj+Tab` es mouen
entre les cel·les i n'endrecen les columnes; `Tab` a l'última cel·la afegeix una fila. Amb el
cursor en una taula, la paleta d'ordres té ordres per afegir una fila o una columna després de
l'actual, eliminar-les, i alinear una columna a l'esquerra, al centre o a la dreta. Consulta
[[Sintaxi de Markdown#Taules]].

## Plegar

Els encapçalaments i les llistes es poden plegar amb la fletxa que tenen al costat, al marge. Les
ordres *Plega o desplega*, *Plega-ho tot* i *Desplega-ho tot* fan el mateix des del teclat. Arbolog
recorda què has plegat a cada nota. Els encapçalaments també es poden plegar des de
l'[[Esquema de la nota]].

## Corrector ortogràfic i Vim

A [[Ajustos]]:

- **Corrector ortogràfic** (activat per defecte) subratlla les paraules mal escrites amb el
  diccionari del sistema.
- **Dreceres de Vim** (desactivat per defecte) activa els modes i els moviments de Vim.

El text en escriptures de dreta a esquerra (àrab, hebreu…) es compon de dreta a esquerra, línia per
línia.

Tots dos ajustos es desen al fitxer `.obsidian/app.json` de la caixa, així que Obsidian i Arbolog
els comparteixen.

## Propietats

El bloc YAML del començament d'una nota s'edita al panell lateral ([[Propietats]]). També es pot
deixar com a text dins de la nota, segons *Propietats al document* a [[Ajustos]].

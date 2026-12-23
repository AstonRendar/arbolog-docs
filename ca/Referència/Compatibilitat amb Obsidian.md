---
title: Compatibilitat amb Obsidian
translation-of: Reference/Obsidian compatibility
aliases: [Obsidian, Carpeta .obsidian]
---

Una caixa s'obre tant a Arbolog com a Obsidian. Arbolog fa servir els mateixos formats de fitxer i
els mateixos fitxers de configuració, així que pots canviar d'una aplicació a l'altra, o fer servir
totes dues en dispositius diferents.

## Els mateixos formats

- Notes: Markdown amb les extensions d'Obsidian ([[Sintaxi de Markdown]]).
- Enllaços: `[[wikilinks]]`, àlies, encapçalaments, referències a blocs i incrustacions
  ([[Enllaços i incrustacions]]).
- Propietats: frontmatter YAML, amb els tipus a `.obsidian/types.json` ([[Propietats]]).
- Bases: fitxers `.base` ([[Les bases]]).
- Llenços: fitxers `.canvas` en JSON Canvas ([[El llenç]]).

## La carpeta `.obsidian`

Arbolog llegeix la configuració d'Obsidian i només escriu aquests fitxers, en el format que escriu
Obsidian, conservant totes les altres claus tal com són:

| Fitxer | Què hi escriu Arbolog |
|---|---|
| `app.json` | com es mostren les propietats, el corrector ortogràfic, el mode Vim, la vista en viu i els ajustos de *Fitxers i enllaços* |
| `appearance.json` | la mida de la lletra, el color d'accent, els tipus de lletra, els fragments CSS activats |
| `types.json` | els tipus de les propietats |
| `bookmarks.json` | els marcadors |
| `workspaces.json` | els espais de treball |
| `hotkeys.json` | les dreceres |
| `command-palette.json` | les ordres fixades |

Arbolog només llegeix:

| Fitxer | Per a què serveix |
|---|---|
| `templates.json` | la carpeta de plantilles i els formats de data i hora ([[Plantilles]]) |
| `daily-notes.json` | la carpeta, el format i la plantilla de les notes diàries ([[Notes diàries i notes úniques]]) |
| `zk-prefixer.json` | la carpeta, el format i la plantilla de les notes úniques |
| `snippets/*.css` | els fragments CSS ([[Ajustos#Fragments CSS]]) |

Tu decideixes si `.obsidian/` se sincronitza: forma part del repositori si el teu `.gitignore` no la
deixa fora. Si la sincronitzes, els dispositius comparteixen aquests ajustos; si n'ignores algunes
parts (com ara `workspace.json`, que Obsidian reescriu constantment), evites commits innecessaris.

## Connectors principals

Arbolog té la seva pròpia versió de la majoria dels connectors principals d'Obsidian: enllaços
entrants, enllaços sortints, marcadors, llenç, paleta d'ordres, notes diàries, recuperació de
fitxers, vista de graf, fusió i extracció de notes, esquema, previsualització de pàgines, vista de
propietats, nota aleatòria, cerca, ordres amb barra, diapositives, vista d'etiquetes, plantilles,
creador de notes úniques, recompte de paraules, espais de treball, enregistrador d'àudio, Bases i
vista de notes al peu.

## Què no és compatible

- Els **connectors de la comunitat** i els temes. Els seus fitxers no es toquen, però Arbolog no els
  executa.
- **Obsidian Sync** i **Obsidian Publish**: Arbolog sincronitza amb Git.
- El **visor web**: els enllaços web s'obren al navegador.

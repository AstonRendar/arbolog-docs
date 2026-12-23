---
title: Cercar
translation-of: Organising/Search
aliases: [Cerca, Operadors de cerca, Cercar a totes les notes]
---

Prem `Cmd/Ctrl+Maj+F`, o tria ⌕ a la part de dalt de la barra lateral, per cercar a la caixa. La
barra lateral mostra dos grups de resultats:

- **Fitxers**: els fitxers amb un nom que coincideix, mentre escrius. Només cal que les lletres
  surtin en ordre, així que `ntsr` troba *Notes de la reunió*. Posa-hi una `/` per tenir en compte
  també les carpetes: `proj/pla`.
- **A les notes**: les notes amb un text que coincideix, agrupades per nota, amb cada línia
  trobada.

Les paraules que coincideixen es ressalten als resultats. Fes clic en un resultat per obrir la
nota (`Cmd/Ctrl+clic` per a una pestanya nova). **Ordena els resultats** els ordena pel nom del
fitxer, per la data de modificació o per la de creació. **Desa aquesta cerca als marcadors** la
desa a [[Marcadors]].

Per obrir una nota pel nom sense cercar-ne el text, fes servir `Cmd/Ctrl+O`.

## Sintaxi de cerca

Arbolog entén la sintaxi de cerca d'Obsidian. Les cerques no distingeixen majúscules i minúscules
si no fas servir `match-case:`.

| Cerca | Troba les notes que contenen |
|---|---|
| `pressupost reunió` | totes dues paraules, on sigui |
| `"pressupost reunió"` | la frase exacta |
| `pressupost OR reunió` | una de les dues paraules |
| `pressupost -esborrany` | *pressupost* però no *esborrany* |
| `(pressupost OR cost) 2026` | grups amb parèntesis |
| `/\d{4}-\d{2}/` | una expressió regular |

## Operadors

| Operador | Coincideix amb |
|---|---|
| `file:pla` | el nom del fitxer |
| `path:projectes/` | el camí del fitxer |
| `content:pressupost` | només el text, no el nom |
| `line:(pressupost cost)` | tots dos termes a la mateixa línia |
| `block:(pressupost cost)` | tots dos termes al mateix bloc |
| `section:(pressupost cost)` | tots dos termes sota el mateix encapçalament |
| `tag:#projecte` o `#projecte` | l'etiqueta, incloses les imbricades (`#projecte/alfa`) |
| `task:trucar` | una tasca, feta o no, que conté *trucar* |
| `task-todo:trucar` | una tasca pendent |
| `task-done:trucar` | una tasca feta |
| `match-case:Pressupost` | *Pressupost* amb aquestes mateixes majúscules |
| `[estat]` | les notes que tenen la propietat *estat* |
| `[estat:esborrany]` | les notes en què *estat* és *esborrany* |

Els operadors es combinen amb tot l'anterior: `path:projectes/ [estat:esborrany] -tag:#arxivat`.

Els fitxers [[Fitxers i carpetes#Fitxers exclosos|exclosos]] no surten als resultats.

## Cercar des d'altres llocs

- Fes `Cmd/Ctrl+clic` en una `#etiqueta` d'una nota, o fes-hi clic a [[Etiquetes]], per cercar-la.
- Un enllaç `arbolog://search` obre una cerca des d'una altra aplicació
  ([[Enllaços cap a Arbolog]]).

---
title: Etiquetes
translation-of: Organising/Tags
---

Les etiquetes agrupen notes de carpetes diferents. Escriu-les en qualsevol lloc del text d'una nota
o a la seva [[Propietats|propietat]] `tags`:

```markdown
---
tags: [projecte, reunió]
---

Hem parlat del #pressupost de #projecte/alfa.
```

- Una etiqueta comença amb `#` seguit de lletres, xifres, `_`, `-` o `/`. Una etiqueta no pot ser
  només un número (`#2026` no és una etiqueta). El text en codi no és mai una etiqueta.
- `/` fa **etiquetes imbricades**: `#projecte/alfa` també es troba amb `#projecte`.
- Les etiquetes no distingeixen majúscules i minúscules: `#Projecte` i `#projecte` són la mateixa.
- Si escrius `#` a l'editor, se suggereixen les etiquetes de la caixa.

## La pestanya Etiquetes

La pestanya **Etiquetes** del panell lateral mostra totes les etiquetes de la caixa en forma
d'arbre, amb quantes notes fan servir cadascuna. Fes clic en una etiqueta per
[[Cercar|cercar-la]].

En una nota, fes `Cmd/Ctrl+clic` en una etiqueta a l'editor, o clic a Previsualització, per
cercar-la.

## Trobar notes per etiqueta

- A [[Cercar]]: `tag:#projecte` o simplement `#projecte`.
- En una [[Les bases|base]]: el filtre `file.hasTag("projecte")`.

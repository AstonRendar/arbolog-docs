---
title: Propietats
translation-of: Writing/Properties
aliases: [Frontmatter, Metadades, YAML]
---

Les propietats són camps amb tipus d'una nota: un estat, una data, una llista de persones. Es desen
com un bloc YAML al començament del fitxer, exactament com l'escriu Obsidian, i fan possibles
[[Les bases]] i les [[Cercar#Operadors|cerques per propietat]].

```markdown
---
estat: esborrany
venciment: 2026-12-31
revisat: false
persones:
  - Anna
  - Joan
tags:
  - projecte
aliases:
  - El pla
---

Aquí comença el text de la nota.
```

## Editar les propietats

La pestanya **Propietats** del panell lateral mostra el bloc com un petit formulari, de manera que
la nota conserva tot l'espai per al text. En un telèfon o en una finestra estreta, obre el panell
lateral amb el botó del final de les pestanyes.

- **Afegeix una propietat** afegeix un camp: escriu-ne el nom i després el valor.
- Fes clic en un valor per canviar-lo. Les llistes reben els valors d'un en un; Arbolog suggereix
  valors que ja es fan servir a la caixa.
- **Elimina** (×) esborra una propietat, o un sol valor d'una llista.

A **Previsualització** els camps només es poden llegir, i se'n poden seguir els enllaços.

Si el YAML no és vàlid, Arbolog ho diu i deixa el bloc com a text perquè el corregeixis.

## Tipus

Cada nom de propietat té un sol tipus a tota la caixa. Fes clic a la icona del costat d'una
propietat per canviar-lo:

| Tipus | Exemple |
|---|---|
| Text | `estat: esborrany` |
| Llista | `persones: [Anna, Joan]` |
| Nombre | `pagines: 120` |
| Casella | `revisat: true` |
| Data | `venciment: 2026-12-31` |
| Data i hora | `reunio: 2026-12-31T10:30` |
| Etiquetes | `tags: [projecte, urgent]` |
| Àlies | `aliases: [El pla]` |

Els tipus es desen a `.obsidian/types.json`, compartit amb Obsidian. Una propietat sense tipus
desat el rep del seu valor.

## Propietats especials

- **`tags`**: les etiquetes de la nota, que compten igual que les `#etiquetes` del text
  ([[Etiquetes]]).
- **`aliases`**: altres noms de la nota, que es conserven per a Obsidian, que els ofereix en
  enllaçar.

## Canviar el nom d'una propietat a tot arreu

A **Totes les propietats**, a la mateixa pestanya, fes doble clic al nom d'una propietat per
canviar-lo a totes les notes que la tenen (excepte les que ja tenen una propietat amb el nom nou).

## Editar-les com a text

*Propietats al document*, a [[Ajustos]], tria si el bloc també surt a la nota:

- **Amagades**: només al panell lateral (per defecte).
- **Codi font**: com a YAML pur al començament de la nota mentre l'edites.

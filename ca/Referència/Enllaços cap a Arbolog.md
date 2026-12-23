---
title: Enllaços cap a Arbolog
translation-of: Reference/Arbolog links
aliases: [arbolog://, URI, Enllaços profunds]
---

Altres aplicacions poden obrir Arbolog amb enllaços `arbolog://`, com els enllaços `obsidian://`
d'Obsidian. Fes-los servir en un llançador, una drecera, un gestor de tasques o una pàgina web.

## Obrir una nota

```
arbolog://open?vault=Notes&file=Projectes/Pla
```

- **`vault`**: el nom de la carpeta de la caixa. Ha de ser la caixa oberta o una de
  [[Caixes#Les meves caixes|Les meves caixes]].
- **`path`**: en lloc de `vault`, el camí complet de la carpeta de la caixa:
  `arbolog://open?path=/Users/jo/Notes&file=Pla`.
- **`file`**: la nota, pel nom o pel camí, amb `.md` o sense. Si no hi és, només s'obre la caixa.

## Fer una cerca

```
arbolog://search?vault=Notes&query=tag:%23pendent
```

Obre la caixa i fa la [[Cercar|cerca]] de `query`.

## Codificació

Els valors han d'anar codificats com a URL: un espai és `%20`, `#` és `%23` i `/` es pot quedar com
està. `Projectes/Pla de viatge` es converteix en `file=Projectes/Pla%20de%20viatge`.

A Linux i Windows, Arbolog registra l'esquema `arbolog://` quan s'inicia; obre Arbolog una vegada
després d'instal·lar-lo.

---
title: Les bases
translation-of: Bases and canvas/Bases
aliases: [Base, Bases, Vistes de base de dades, Kanban, Tauler]
---

Una **base** converteix les teves notes en una base de dades: mostra les notes que compleixen els
seus filtres, amb les [[Propietats]] com a columnes, i et deixa editar-les allà mateix. Les bases
són fitxers `.base` en el format d'Obsidian, així que també s'obren a Obsidian.

## Crear una base

Fes clic amb el botó dret en una carpeta de l'arbre de fitxers i tria **Nova base**, o executa
*Nova base* des de la [[Ordres i dreceres|paleta d'ordres]]. Una base nova té una vista de taula
que mostra tots els fitxers de la caixa. Configura-la per acotar-la.

## Vistes

Una base té una o més **vistes**, que surten com a pestanyes a la part de dalt. Cada vista té la
seva disposició, les seves columnes, els seus filtres, el seu ordre i la seva agrupació.

| Disposició | Mostra |
|---|---|
| **Taula** | una fila per nota, una columna per propietat |
| **Targetes** | una graella de targetes, opcionalment amb una imatge d'una propietat |
| **Llista** | una llista compacta |
| **Tauler** | un tauler kanban: una columna per cada valor de la propietat per la qual s'agrupa la vista |

El nombre de resultats surt al costat de les vistes. **Vista nova** n'afegeix una; **Configura la
vista** canvia l'actual, i des d'allà també pots triar **Duplica** o **Elimina la vista** (una base
sempre conserva almenys una vista).

## Configurar una vista

**Configura la vista** obre els ajustos de la vista:

- **Nom** i **Tipus** (disposició).
- **Columnes**: les propietats que es mostren, en ordre. Afegeix-ne, puja-les, baixa-les o
  treu-les. A més de les propietats de la nota pots mostrar informació del fitxer: *Nom del
  fitxer*, *Nom*, *Camí*, *Carpeta*, *Extensió*, *Mida*, *Creat*, *Modificat*, *Etiquetes* i
  *Enllaços*, i qualsevol fórmula de la base.
- **Ordre**: una o més propietats, cadascuna ascendent o descendent. Els valors buits van al final.
- **Agrupa per**: una propietat i una direcció. Les files es mostren en grups, un per valor. Un
  **Tauler** ho necessita.
- **Filtres**: condicions sobre les propietats, que han de complir **totes les condicions** o
  **qualsevol condició**. Els filtres niats (grups de *and*, *or* i *not*) no es poden canviar
  aquí: fes servir **Edita el fitxer**, més avall.
- **Límit de resultats**: mostra com a màxim aquest nombre de files.

Tria **Desa** per escriure els canvis al fitxer `.base`.

## Editar notes des d'una base

En una taula, les cel·les de propietats de la nota es poden editar:

- Fes clic en una cel·la, o mou-te amb les fletxes; `Inici` i `Fi` van als extrems de la fila.
- `Retorn`, `F2` o simplement escriure edita la cel·la; `Supr` la buida.
- Copiar, retallar i enganxar funcionen amb la cel·la seleccionada.
- `Cmd/Ctrl+Z` desfà els teus canvis a la vista i `Cmd/Ctrl+Maj+Z` (o `Ctrl+Y`) els refà.

El canvi s'escriu a les propietats d'aquella nota. La informació del fitxer i les fórmules es
calculen i no es poden editar.

En un **Tauler**, arrossega una targeta a una altra columna perquè la seva propietat passi a tenir
el valor d'aquella columna.

**Nota nova** crea una nota que encaixa a la vista: a la carpeta que exigeixen els filtres (o al
costat de la base), amb les propietats i les etiquetes que demanen els filtres ja posades.

## Resums

Una taula pot mostrar a sota un resum dels valors d'una columna: *Mitjana*, *Mínim*, *Màxim*,
*Suma*, *Rang*, *Mediana*, *Desv. típica*, *Més antiga*, *Més recent*, *Marcades*, *Sense marcar*,
*Buides*, *Amb valor* o *Únics*. Defineix-los per columna a la clau `summaries` de la vista, tal
com l'escriu Obsidian:

```yaml
views:
  - type: table
    summaries:
      preu: Sum
      puntuacio: Average
```

Una base també pot definir els seus propis resums com a fórmules sobre `values`, els valors de la
columna.

## Bases dins de les notes

Incrusta un fitxer de base en una nota:

```markdown
![[Projectes.base]]
```

O escriu una base directament en una nota amb un bloc de codi `base`, amb el mateix YAML que un
fitxer `.base`:

    ```base
    filters:
      and:
        - file.hasTag("llibre")
    views:
      - type: table
        name: Llista de lectures
        order: [file.name, autor, puntuacio]
    ```

Dins d'una nota, `this` es refereix a aquella nota, de manera que una base pot mostrar, per
exemple, les notes que enllacen amb la nota on és: `file.hasLink(this.file)`.

## El fitxer `.base`

Una base és YAML. Arbolog conserva totes les claus que no gestiona, així que no es perd mai res del
que hagis configurat a Obsidian.

**Edita el fitxer** obre aquest text a Arbolog, per al que **Configura la vista** no cobreix: fórmules,
filtres de tota la base, filtres niats o resums. Es desa mentre escrius, com una nota, i **Mostra els
resultats** torna a la vista.

Una base amb un error també es pot editar. En lloc dels resultats diu què falla; tria **Edita el
fitxer** per corregir-ho. El missatge es queda damunt del text fins que la base és vàlida.

```yaml
filters:
  and:
    - file.inFolder("Projectes")
    - estat != "fet"
formulas:
  endarrerit: venciment < today() && estat != "fet"
properties:
  estat:
    displayName: Estat
views:
  - type: table
    name: Projectes oberts
    order: [file.name, estat, venciment, formula.endarrerit]
    sort:
      - property: venciment
        direction: ASC
    groupBy:
      property: estat
      direction: ASC
    limit: 50
  - type: cards
    name: Galeria
    image: portada
```

- **`filters`**: quins fitxers inclou tota la base (cada vista hi pot afegir els seus).
- **`formulas`**: propietats calculades, que es fan servir com a `formula.nom`
  ([[Fórmules i filtres de les bases]]).
- **`properties`**: els noms que es mostren a les columnes.
- **`views`**: de cada vista, el tipus `type` (`table`, `cards`, `list`, o `kanban` per a un
  tauler), el nom `name`, l'ordre de les columnes `order`, i `sort`, `groupBy`, `limit`, `filters`
  i `summaries`. Les targetes també admeten `image`, `imageFit`, `imageAspectRatio` i `cardSize`.

A `order`, `sort`, `groupBy` i `image`, escriu el nom de la propietat o la fórmula tal com és, encara
que tingui espais: `data de lliurament` o `formula.dies que falten`.

Consulta [[Fórmules i filtres de les bases]] per al llenguatge d'expressions.

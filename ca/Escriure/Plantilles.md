---
title: Plantilles
translation-of: Writing/Templates
---

Una plantilla és una nota que insereixes dins d'altres notes: l'esquelet d'una reunió, la ressenya
d'un llibre, el pla de la setmana. Arbolog fa servir la mateixa carpeta de plantilles i la mateixa
configuració que el connector principal *Templates* d'Obsidian.

## Configurar la carpeta de plantilles

Arbolog llegeix la configuració de `.obsidian/templates.json`. Si has configurat les plantilles a
Obsidian, Arbolog ja les fa servir. Si no, crea una carpeta per a les plantilles (per exemple,
`Plantilles`) i el fitxer `.obsidian/templates.json`:

```json
{
  "folder": "Plantilles",
  "dateFormat": "YYYY-MM-DD",
  "timeFormat": "HH:mm"
}
```

`dateFormat` i `timeFormat` són opcionals; els valors de l'exemple són els predeterminats.

## Inserir una plantilla

Executa **Insereix una plantilla** des de la [[Ordres i dreceres|paleta d'ordres]], el menú `/` o
el menú del botó dret, i tria'n una. El text s'insereix on hi ha el cursor. Si la plantilla té
[[Propietats]], s'afegeixen a les de la nota: les llistes s'uneixen, i en la resta guanyen els
valors de la nota.

## Variables

| Variable | Es converteix en |
|---|---|
| `{{title}}` | el títol de la nota |
| `{{date}}` | la data d'avui, en el format `dateFormat` |
| `{{time}}` | l'hora actual, en el format `timeFormat` |
| `{{date:dddd D MMMM}}` | la data d'avui en el format que indiquis |
| `{{time:HH}}` | l'hora actual en el format que indiquis |

Els formats fan servir els codis de Moment.js:

| Codi | Significat | Exemple |
|---|---|---|
| `YYYY` / `YY` | any | `2026` / `26` |
| `MMMM` / `MMM` / `MM` / `M` | mes | `December` / `Dec` / `12` / `12` |
| `DD` / `D` | dia del mes | `05` / `5` |
| `dddd` / `ddd` | dia de la setmana | `Monday` / `Mon` |
| `HH` / `H` | hora (24 h) | `09` / `9` |
| `mm` / `m` | minuts | `05` / `5` |

Les plantilles també es fan servir a les [[Notes diàries i notes úniques]].

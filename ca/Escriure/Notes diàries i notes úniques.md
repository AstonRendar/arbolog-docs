---
title: Notes diàries i notes úniques
translation-of: Writing/Daily notes and unique notes
aliases: [Notes diàries, Diari, Nota única, Zettelkasten]
---

## Notes diàries

**Obre la nota d'avui** (el botó del calendari de la barra lateral, o l'ordre del mateix nom) obre
la nota d'avui, i la crea la primera vegada. Fes-la servir com a diari, com a registre o com a
safata d'entrada.

Arbolog llegeix la configuració de *Daily notes* d'Obsidian de `.obsidian/daily-notes.json`:

```json
{
  "folder": "Diari",
  "format": "YYYY-MM-DD",
  "template": "Plantilles/Dia"
}
```

- **`folder`**: on van les notes diàries. Per defecte, l'arrel de la caixa.
- **`format`**: el nom de la nota, amb els codis de data de [[Plantilles#Variables]]. Per defecte,
  `YYYY-MM-DD`, com ara `2026-12-21`. Les barres fan carpetes: `YYYY/MM/YYYY-MM-DD` desa cada dia
  dins del seu any i el seu mes.
- **`template`**: una nota que dona el contingut inicial a cada nota diària nova, amb les
  [[Plantilles#Variables|variables]] ja omplertes.

## Notes úniques

**Crea una nota única** crea una nota amb el minut actual com a nom, com ara `202612212245`: una
nota per idea, com en un Zettelkasten. La configuració ve del *Unique note creator* d'Obsidian, a
`.obsidian/zk-prefixer.json`, amb les mateixes claus `folder`, `format` (per defecte
`YYYYMMDDHHmm`) i `template`.

Si la tornes a executar en el mateix minut, obre la nota que s'havia creat.

## Nota aleatòria

**Obre una nota aleatòria** obre una nota triada a l'atzar, per recuperar idees antigues.

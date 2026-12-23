---
title: Notas diarias y notas únicas
translation-of: Writing/Daily notes and unique notes
aliases: [Notas diarias, Diario, Nota única, Zettelkasten]
---

## Notas diarias

**Abrir la nota de hoy** (el botón del calendario de la barra lateral, o el comando del mismo nombre) abre la
nota del día, y la crea la primera vez. Úsala como diario, como registro o como bandeja de entrada.

Arbolog lee los ajustes de las *Notas diarias* de Obsidian en `.obsidian/daily-notes.json`:

```json
{
  "folder": "Diario",
  "format": "YYYY-MM-DD",
  "template": "Plantillas/Diaria"
}
```

- **`folder`**: dónde van las notas diarias. Por defecto, la raíz de la bóveda.
- **`format`**: el nombre de la nota, con los códigos de fecha de [[Plantillas#Variables]]. Por defecto,
  `YYYY-MM-DD`, como `2026-12-21`. Las barras crean carpetas: `YYYY/MM/YYYY-MM-DD` guarda cada día dentro de
  su año y su mes.
- **`template`**: una nota con cuyo contenido empieza cada nota diaria nueva, con sus
  [[Plantillas#Variables|variables]] ya sustituidas.

## Notas únicas

**Crear nota única** crea una nota con el nombre del minuto actual, como `202612212245`: una nota por idea,
como en un Zettelkasten. Sus ajustes son los del *Creador de notas únicas* de Obsidian, en
`.obsidian/zk-prefixer.json`, con las mismas claves `folder`, `format` (por defecto, `YYYYMMDDHHmm`) y
`template`.

Si lo ejecutas otra vez en el mismo minuto, abre la nota que ya se había creado.

## Nota aleatoria

**Abrir nota aleatoria** abre una nota al azar, para reencontrarte con ideas antiguas.

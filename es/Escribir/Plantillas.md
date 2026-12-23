---
title: Plantillas
translation-of: Writing/Templates
---

Una plantilla es una nota cuyo contenido insertas en otras: el esqueleto de una reunión, la reseña de un
libro, un plan semanal. Arbolog usa la misma carpeta de plantillas y los mismos ajustes que el complemento
principal *Plantillas* de Obsidian.

## Configurar la carpeta de plantillas

Arbolog lee los ajustes de `.obsidian/templates.json`. Si ya has configurado las plantillas en Obsidian,
Arbolog las usa sin más. Si no, crea una carpeta para tus plantillas (por ejemplo, `Plantillas`) y el archivo
`.obsidian/templates.json`:

```json
{
  "folder": "Plantillas",
  "dateFormat": "YYYY-MM-DD",
  "timeFormat": "HH:mm"
}
```

`dateFormat` y `timeFormat` son opcionales; los valores de arriba son los predeterminados.

## Insertar una plantilla

Ejecuta **Insertar plantilla** desde la [[Paleta de comandos y atajos|paleta de comandos]], el menú `/` o el
menú del clic derecho, y elige una. Su texto se inserta donde está el cursor. Si la plantilla tiene
[[Propiedades]], se añaden a las de la nota: las listas se unen y, en el resto, ganan los valores de la nota.

## Variables

| Variable | Se convierte en |
|---|---|
| `{{title}}` | el título de la nota |
| `{{date}}` | la fecha de hoy, en `dateFormat` |
| `{{time}}` | la hora actual, en `timeFormat` |
| `{{date:dddd D MMMM}}` | la fecha de hoy en el formato que indiques |
| `{{time:HH}}` | la hora actual en el formato que indiques |

Los formatos usan los códigos de Moment.js. Los nombres de los meses y de los días salen en inglés:

| Código | Significado | Ejemplo |
|---|---|---|
| `YYYY` / `YY` | año | `2026` / `26` |
| `MMMM` / `MMM` / `MM` / `M` | mes | `December` / `Dec` / `12` / `12` |
| `DD` / `D` | día del mes | `05` / `5` |
| `dddd` / `ddd` | día de la semana | `Monday` / `Mon` |
| `HH` / `H` | hora (24 h) | `09` / `9` |
| `mm` / `m` | minutos | `05` / `5` |

Las plantillas también se usan en [[Notas diarias y notas únicas]].

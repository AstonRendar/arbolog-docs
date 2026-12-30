---
title: Sintaxis de Markdown
translation-of: Writing/Markdown syntax
aliases: [Formato, Avisos, Callouts, Fórmulas matemáticas, Mermaid, Notas al pie]
---

Arbolog usa el mismo Markdown que Obsidian: CommonMark y GitHub Flavored Markdown, más las extensiones de
Obsidian. Una nota escrita en Arbolog se ve igual en Obsidian, y al revés.

## Texto

| Escribes | Obtienes |
|---|---|
| `**negrita**` | **negrita** |
| `*cursiva*` | *cursiva* |
| `~~tachado~~` | ~~tachado~~ |
| `==resaltado==` | ==resaltado== |
| `` `código` `` | `código` |
| `%%comentario%%` | nada: los comentarios solo se ven al editar |

Los encabezados empiezan con entre uno y seis `#`: `# Título`, `## Sección`, `### Subsección`.

Un comentario puede ocupar varias líneas:

```markdown
%%
Solo se ve en el editor.
%%
```

## Listas y tareas

```markdown
- Viñeta
  - Viñeta anidada
1. Numerada
- [ ] Tarea pendiente
- [x] Tarea hecha
```

Haz clic en una casilla para marcarla, o pulsa `Cmd/Ctrl+L` en la línea.

## Citas, código y separadores

```markdown
> Una cita.

    ```python
    print("Los bloques de código se resaltan según el lenguaje")
    ```

---
```

## Tablas

```markdown
| Concepto | Importe |
|:---------|--------:|
| Alquiler |     900 |
```

Los dos puntos fijan la alineación de cada columna. Dentro de una celda, `<br>` cambia de línea y `\|` es una `|` que
no termina la celda. En la vista en vivo no hace falta escribir nada de esto: las tablas se editan como una cuadrícula
([[El editor#Tablas]]).

## Avisos (callouts)

```markdown
> [!tip] Título opcional
> El contenido del aviso.
```

Tipos: `note`, `abstract` (`summary`, `tldr`), `info`, `todo`, `tip` (`hint`, `important`), `success`
(`check`, `done`), `question` (`help`, `faq`), `warning` (`caution`, `attention`), `failure` (`fail`,
`missing`), `danger` (`error`), `bug`, `example` y `quote` (`cite`). Un tipo desconocido se muestra como una
nota.

Añade `-` después del tipo para que el aviso aparezca plegado, o `+` para que se pueda plegar pero aparezca
abierto:

```markdown
> [!faq]- Haz clic para desplegar
> Oculto hasta que se abre.
```

## Fórmulas matemáticas

Arbolog compone LaTeX con KaTeX.

```markdown
En línea: $e^{i\pi} + 1 = 0$

$$
\int_0^1 x^2\,dx = \frac{1}{3}
$$
```

## Diagramas

Los bloques de código en el lenguaje `mermaid` se dibujan como diagramas:

    ```mermaid
    graph LR
      Editar --> Commit --> Push
    ```

Diagramas de flujo, de secuencia, de Gantt, de clases y de estados, gráficos circulares y todos los demás
tipos que admite [Mermaid](https://mermaid.js.org). Los diagramas siguen el tema claro u oscuro.

## Notas al pie

```markdown
Una afirmación que necesita una fuente.[^1]
O una nota al pie escrita ahí mismo.^[Como esta.]

[^1]: La fuente.
```

La pestaña **Notas al pie** del panel lateral enumera las de la nota.

## Etiquetas

Escribe `#etiqueta` en cualquier parte del texto, o `#área/subtema` para etiquetas anidadas. Consulta
[[Etiquetas]].

## Enlaces, incrustaciones y propiedades

- `[[Nota]]` y las demás formas de enlazar: consulta [[Enlaces e incrustaciones]].
- `![[imagen.png]]` y otras incrustaciones: consulta [[Imágenes, multimedia y adjuntos]].
- El bloque YAML del principio de una nota: consulta [[Propiedades]].
- Un bloque de código ` ```base ` muestra una [[Las bases|base]] dentro de una nota.

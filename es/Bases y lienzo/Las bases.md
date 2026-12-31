---
title: Las bases
translation-of: Bases and canvas/Bases
aliases: [Base, Vistas de base de datos, Kanban, Tablero]
---

Una **base** convierte tus notas en una base de datos: muestra las notas que cumplen sus filtros, con sus
[[Propiedades]] como columnas, y te deja editar esas propiedades ahí mismo. Las bases son archivos `.base` en el
formato de Obsidian, así que también se abren en Obsidian.

## Crear una base

Haz clic derecho en una carpeta del árbol de archivos y elige **Nueva base**, o ejecuta *Nueva base* desde la
[[Paleta de comandos y atajos|paleta de comandos]]. Una base nueva tiene una vista de tabla con todos los archivos
de la bóveda. Configúrala para acotarla.

## Vistas

Una base tiene una o varias **vistas**, que aparecen como pestañas en la parte superior. Cada vista tiene su propio
tipo, sus columnas, sus filtros, su orden y su agrupación.

| Tipo | Muestra |
|---|---|
| **Tabla** | una fila por nota y una columna por propiedad |
| **Tarjetas** | una cuadrícula de tarjetas, si quieres con una imagen tomada de una propiedad |
| **Lista** | una lista compacta |
| **Tablero** | un tablero kanban: una columna por cada valor de la propiedad por la que se agrupa la vista |

Junto a las vistas aparece el número de resultados. **Nueva vista** añade una; **Configurar vista** cambia la actual,
y desde ahí también puedes **Duplicar** o **Eliminar vista** (una base conserva siempre al menos una).

## Configurar una vista

**Configurar vista** abre los ajustes de la vista:

- **Nombre** y **Tipo**.
- **Columnas**: las propiedades que se muestran, en orden. Añádelas, súbelas, bájalas o quítalas. Además de las
  propiedades de las notas, puedes mostrar información del archivo (*Nombre de archivo*, *Nombre*, *Ruta*,
  *Carpeta*, *Extensión*, *Tamaño*, *Creado*, *Modificado*, *Etiquetas* y *Enlaces*) y cualquier fórmula de la base.
- **Orden**: una o varias propiedades, cada una ascendente o descendente. Los valores vacíos van al final.
- **Agrupar por**: una propiedad y una dirección. Las filas se muestran en grupos, uno por valor. Un **Tablero** lo
  necesita.
- **Filtros**: condiciones sobre las propiedades; se deben cumplir **todas las condiciones** o **cualquier
  condición**. Los filtros anidados (grupos de *and*, *or* y *not*) no se pueden cambiar aquí: usa **Editar
  archivo**, más abajo.
- **Límite de resultados**: muestra como mucho ese número de filas.

Elige **Guardar** para escribir los cambios en el archivo `.base`.

## Editar notas desde una base

En una tabla, las celdas de las propiedades de las notas se pueden editar:

- Haz clic en una celda, o muévete con las flechas; `Inicio` y `Fin` saltan a los extremos de la fila.
- `Intro`, `F2` o simplemente escribir editan la celda; `Supr` la vacía.
- Copiar, cortar y pegar funcionan en la celda seleccionada.
- `Cmd/Ctrl+Z` deshace y `Cmd/Ctrl+Shift+Z` (o `Ctrl+Y`) rehace tus cambios en la vista.

El cambio se escribe en las propiedades de esa nota. La información del archivo y las fórmulas se calculan y no se
pueden editar.

En un **Tablero**, arrastra una tarjeta a otra columna para dar a su propiedad el valor de esa columna.

**Nueva nota** crea una nota que encaja en la vista: en la carpeta que exigen sus filtros (o junto a la base) y con las
propiedades y etiquetas que piden sus filtros ya puestas.

## Resúmenes

Una tabla puede mostrar debajo de una columna un resumen de sus valores: *Media*, *Mínimo*, *Máximo*, *Suma*,
*Rango*, *Mediana*, *Desv. típica*, *Más antigua*, *Más reciente*, *Marcadas*, *Sin marcar*, *Vacías*, *Con valor* o
*Únicos*. Se indican por columna en la clave `summaries` de la vista, tal como la escribe Obsidian y con sus nombres en
inglés (`Average`, `Min`, `Max`, `Sum`, `Range`, `Median`, `Stddev`, `Earliest`, `Latest`, `Checked`, `Unchecked`,
`Empty`, `Filled`, `Unique`):

```yaml
views:
  - type: table
    summaries:
      precio: Sum
      nota: Average
```

Una base también puede definir sus propios resúmenes como fórmulas sobre `values`, los valores de la columna.

## Bases dentro de notas

Incrusta el archivo de una base en una nota:

```markdown
![[Proyectos.base]]
```

O escribe una base directamente en una nota con un bloque de código `base`, con el mismo YAML que un archivo `.base`:

    ```base
    filters:
      and:
        - file.hasTag("libro")
    views:
      - type: table
        name: Lecturas
        order: [file.name, autor, nota]
    ```

Dentro de una nota, `this` se refiere a esa nota, así que una base puede mostrar, por ejemplo, las notas que enlazan a
la nota en la que está: `file.hasLink(this.file)`.

## El archivo `.base`

Una base es YAML. Arbolog conserva todas las claves que no gestiona, así que los ajustes hechos en Obsidian nunca se
pierden.

**Editar archivo** abre ese texto en Arbolog, para lo que **Configurar vista** no cubre: fórmulas, filtros de toda la
base, filtros anidados o resúmenes. Se guarda mientras escribes, como una nota, y **Ver resultados** vuelve a la vista.

Una base con un error también se puede editar. En lugar de los resultados dice qué falla; elige **Editar archivo** para
corregirlo. El mensaje sigue encima del texto hasta que la base es válida.

```yaml
filters:
  and:
    - file.inFolder("Proyectos")
    - estado != "hecho"
formulas:
  atrasado: entrega < today() && estado != "hecho"
properties:
  estado:
    displayName: Estado
views:
  - type: table
    name: Proyectos abiertos
    order: [file.name, estado, entrega, formula.atrasado]
    sort:
      - property: entrega
        direction: ASC
    groupBy:
      property: estado
      direction: ASC
    limit: 50
  - type: cards
    name: Galería
    image: portada
```

- **`filters`**: qué archivos incluye la base entera (cada vista puede añadir los suyos).
- **`formulas`**: propiedades calculadas, que se usan como `formula.nombre` ([[Fórmulas y filtros de las bases]]).
- **`properties`**: los nombres con los que se muestran las columnas.
- **`views`**: el `type` de cada vista (`table`, `cards`, `list`, o `kanban` para un tablero), `name`, el orden de las
  columnas en `order`, `sort`, `groupBy`, `limit`, `filters` y `summaries`. Las tarjetas también admiten `image`,
  `imageFit`, `imageAspectRatio` y `cardSize`.

En `order`, `sort`, `groupBy` e `image`, escribe el nombre de la propiedad o la fórmula tal cual, aunque lleve espacios:
`fecha de entrega` o `formula.días que faltan`.

El lenguaje de expresiones se explica en [[Fórmulas y filtros de las bases]].

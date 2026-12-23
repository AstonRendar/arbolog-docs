---
title: Tus primeras notas
translation-of: Getting started/Your first notes
---

## La ventana

- **Barra lateral** (izquierda): el nombre de la bóveda, los botones para buscar, abrir la nota de hoy,
  crear una nota o una carpeta y abrir los ajustes, el árbol de archivos y, al pie, el estado de
  sincronización.
- **Zona principal**: las notas que tienes abiertas, en
  [[Pestañas, paneles y ventanas|pestañas y paneles]].
- **Panel lateral** (derecha): información sobre la nota abierta: propiedades, enlaces entrantes,
  enlaces salientes, grafo local, esquema, notas al pie, etiquetas, marcadores e historial.

En el móvil, la barra lateral se abre con el botón ☰: consulta [[Arbolog en Android]].

## Crear una nota

Elige **Nueva nota** en la barra lateral, o haz clic derecho en una carpeta del árbol de archivos y elige
*Nueva nota*. Escribe un nombre y pulsa Intro. El nombre es el título de la nota y el de su archivo:
`Notas de la reunión` se convierte en `Notas de la reunión.md`. Dónde van las notas nuevas se decide en
[[Archivos y carpetas#Dónde van las notas nuevas|Archivos y enlaces]].

Escribe. No hay botón de guardar: Arbolog guarda en el disco una fracción de segundo después de que
dejes de teclear, y hace el *commit* y el *push* en la siguiente sincronización.

## Enlazar notas

Escribe `[[` y empieza a escribir el nombre de otra nota. Arbolog sugiere las que coinciden; pulsa Intro
para insertar el enlace. En la vista en vivo, el enlace se ve como su título:

```markdown
Acordamos el plan en [[Notas de la reunión]].
```

Haz clic en un enlace para abrirlo. Puedes enlazar una nota que todavía no existe: al seguir el enlace,
se crea. Consulta [[Enlaces e incrustaciones]] para los encabezados, los alias y las incrustaciones.

## Encontrar cosas

- `Cmd/Ctrl+O` abre una nota por su nombre.
- `Cmd/Ctrl+Shift+F` busca en el texto de todas las notas ([[Buscar]]).
- `Cmd/Ctrl+P` abre la [[Paleta de comandos y atajos|paleta de comandos]]: todas las acciones de Arbolog
  por su nombre.
- Si escribes `/` al principio de una palabra en una nota, se abren ahí mismo los mismos comandos.

## Sincronizar

El estado de sincronización, al pie de la barra lateral, muestra cuántos cambios hay pendientes y la rama
actual. Arbolog sincroniza solo cada cinco minutos; elige **Sincronizar** o pulsa `Cmd/Ctrl+S` para
hacerlo en el momento. Consulta [[Cómo funciona la sincronización]].

## Siguientes pasos

- Añade metadatos a las notas con las [[Propiedades]] y reúnelas en una [[Las bases|base]].
- Usa [[Plantillas]] y [[Notas diarias y notas únicas|notas diarias]].
- Mira tus notas como un [[Vista de grafo|grafo]].

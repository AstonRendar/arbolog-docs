---
title: Conflictos
translation-of: Sync and history/Conflicts
aliases: [Copia en conflicto, Conflictos de fusión]
---

Hay un conflicto cuando dos dispositivos cambian la misma nota entre dos sincronizaciones. Arbolog nunca
pierde ninguna de las dos versiones, y nunca escribe en tus notas las marcas `<<<<<<<` de Git.

## Qué hace Arbolog

| En este dispositivo | En el otro dispositivo | Resultado |
|---|---|---|
| editada | editada | Tu versión se queda en su sitio. La otra se guarda al lado como `Nota (conflict 2026-11-21 2245).md`. |
| editada | eliminada | Se conserva tu versión. |
| eliminada | editada | Vuelve la versión del otro dispositivo. |
| eliminada | eliminada | La nota se elimina. |

La fecha y la hora del nombre de la copia son las de la sincronización. Si ese nombre ya existe, Arbolog
añade un número: `Nota (conflict 2026-11-21 2245 2).md`.

Después de una sincronización que ha creado una copia, Arbolog te dice qué nota está afectada y dónde ha
quedado la otra versión.

## Fusionar las dos versiones

Abre la copia en conflicto. Un aviso dice de qué nota es copia; elige **Comparar y fusionar**.

Arbolog muestra cada diferencia entre *Esta nota* y la *Copia en conflicto*. En cada cambio, elige **Esta
nota**, **Copia** o **Ambas**. Después elige **Guardar y borrar la copia**: la nota recibe el texto
fusionado y la copia se elimina.

También puedes fusionarlas a mano: pasa a la nota lo que necesites de la copia y elimina la copia.

## Evitar conflictos

- Deja activada la sincronización automática, con un intervalo corto, en todos los dispositivos.
- Pulsa `Cmd/Ctrl+S` antes de cerrar el portátil o guardar el móvil.
- Las bases, los lienzos, los marcadores y los demás archivos se tratan igual: un conflicto deja al lado
  una copia `(conflict …)`.

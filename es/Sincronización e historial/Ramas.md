---
title: Ramas
translation-of: Sync and history/Branches
---

Una bóveda sincroniza una rama de su repositorio. Cuando [[Bóvedas|clonas un repositorio]] que tiene
varias, Arbolog pregunta cuál quieres; si no, usa la predeterminada, normalmente `main`. Después puedes
cambiar a otra rama, por ejemplo para tener un conjunto de notas aparte o para probar una reorganización
sin tocar las notas principales.

Si en un dispositivo parece que faltan notas o secciones enteras, mira primero en qué rama está: puede que
sea una más antigua.

## Cambiar de rama

Haz clic en el nombre de la rama (**⎇ main**) al pie de la barra lateral, o ejecuta *Elegir rama* desde la
[[Paleta de comandos y atajos|paleta de comandos]]. La lista muestra las ramas locales y remotas,
actualizadas desde el remoto cuando se puede acceder a él. Elige una, o escribe un nombre para filtrar.

Al cambiar:

1. Primero se guardan los cambios pendientes y se hace un *commit* en la rama actual.
2. Arbolog pasa a la otra rama. Si es una rama remota que nunca has usado en este dispositivo, se crea en
   local y queda vinculada a la remota.

A partir de ahí, las sincronizaciones hacen *commit*, *pull* y *push* en esa rama.

## Conviene saber

- La rama se elige **en cada dispositivo** y no se guarda en la bóveda: el móvil puede seguir en `main`
  mientras el portátil trabaja en otra rama.
- Arbolog no crea, fusiona ni elimina ramas. Hazlo con Git o en GitHub; Arbolog ve el resultado en la
  siguiente sincronización.

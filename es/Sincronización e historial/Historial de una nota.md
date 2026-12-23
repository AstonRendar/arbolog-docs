---
title: Historial de una nota
translation-of: Sync and history/Note history
aliases: [Historial, Historial de versiones, Recuperación de archivos]
---

Arbolog guarda dos tipos de historial de cada nota.

## Historial (de Git)

Cada sincronización hace un *commit* con tus cambios, así que todas las versiones sincronizadas de una
nota están en el repositorio. Abre la pestaña **Historial** del panel lateral para ver las versiones de
la nota abierta, primero la más reciente. Cada una muestra su descripción (la tuya, o una como
`Update Inicio and Glosario`: consulta
[[Cómo funciona la sincronización#Automáticamente o a mano]]), su fecha y su autor.

- Selecciona una versión para leerla.
- Elige **Restaurar esta versión** para recuperarla. El texto restaurado pasa a ser un cambio nuevo, así
  que la versión que has sustituido también se queda en el historial.

El historial aparece después de la primera sincronización, y solo en las bóvedas versionadas. Es el mismo
en todos los dispositivos, porque está en el repositorio.

### Notas eliminadas

Una nota eliminada sigue en el historial del repositorio una vez sincronizada su eliminación. Para
recuperarla, usa la *Recuperación de archivos* (más abajo) mientras duren sus instantáneas, o recupérala
con Git o en GitHub.

## Recuperación de archivos (instantáneas en este dispositivo)

Como el complemento principal *Recuperación de archivos* de Obsidian, Arbolog hace una instantánea local
de una nota cada vez que la guardas, como mucho una cada cinco minutos por nota, y conserva las
instantáneas siete días. Así quedan cubiertos los cambios hechos entre sincronizaciones y las bóvedas sin
versionar.

Ejecuta **Abrir la recuperación de archivos** desde la
[[Paleta de comandos y atajos|paleta de comandos]]:

1. Filtra y elige una nota. Las que ya no existen aparecen marcadas como *eliminada*.
2. Elige una instantánea para leerla.
3. Elige **Restaurar** para volver a escribirla en la nota.

Las instantáneas se guardan en la carpeta de datos de Arbolog, fuera de la bóveda. Nunca se sincronizan ni
entran en un *commit*.

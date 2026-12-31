---
title: Arbolog en Android
translation-of: Workspace/Arbolog on Android
aliases: [Android, Móvil, Teléfono]
---

Arbolog en Android es la misma aplicación que en el ordenador, adaptada al móvil. Instálala desde el `.apk` de la
[última versión](https://github.com/AstonRendar/arbolog/releases/latest) ([[Instalar Arbolog]]).

## Las bóvedas están dentro de la aplicación

Android no deja que las aplicaciones trabajen libremente en cualquier carpeta, así que Arbolog guarda sus bóvedas en su
propio almacenamiento:

- **Clonar repositorio** y **Crear bóveda** ponen la bóveda dentro de la aplicación. No hay *Abrir carpeta*.
- **Mis bóvedas** muestra todas las bóvedas guardadas en la aplicación.
- **Eliminar**, en **Mis bóvedas**, borra una bóveda del móvil para liberar espacio. Los cambios sin sincronizar se
  pierden; el repositorio remoto no se toca.

Lo normal para empezar es [[Iniciar sesión con GitHub]] y clonar el repositorio que ya usas en el ordenador.

## La distribución

- El botón ☰ muestra la barra lateral: el árbol de archivos, la búsqueda y el estado de sincronización. Toca fuera para
  cerrarla.
- El botón **+** que hay junto a las pestañas abre una nota en una pestaña nueva ([[Pestañas, paneles y ventanas]]).
- El botón que hay al final de las pestañas muestra el panel lateral: [[Propiedades]], enlaces entrantes, esquema,
  historial… Toca fuera para cerrarlo.
- El nombre de la bóveda, arriba, abre **Mis bóvedas**.
- El botón o gesto **Atrás** de Android cierra lo que esté abierto encima de la nota, empezando por lo último que abriste:
  un menú, una ventana, la búsqueda dentro de una nota, el panel lateral o la barra lateral. Cuando no queda nada por
  cerrar, sale de Arbolog.
- Solo se muestra el panel activo, aunque la bóveda estuviera dividida en el ordenador.
- Al seleccionar texto se usa el menú del sistema (copiar, pegar…) en lugar del menú del clic derecho de Arbolog.

## Qué cambia

- **Las versiones** indican el modelo del móvil debajo de su descripción: `Sync from Pixel 8`.
- **Los archivos eliminados** van a la carpeta `.trash` de la bóveda cuando el ajuste es *papelera del sistema*, porque
  Android no tiene.
- **Exportar a PDF** y las **ventanas independientes** no están disponibles.
- **Grabar audio** pide permiso para usar el micrófono la primera vez.

Todo lo demás (editor, enlaces, propiedades, bases, lienzo, grafo, búsqueda, historial, conflictos, ramas) funciona como en
el ordenador.

## Consejos

- Deja activada la sincronización automática y toca **Sincronizar** antes de guardar el móvil, para que tus cambios lleguen
  pronto a tus otros dispositivos ([[Conflictos]]).

---
title: Ajustes
translation-of: Workspace/Settings
aliases: [Preferencias, Apariencia, Tema, Idioma, Fragmentos CSS]
---

Abre los **Ajustes** con el botón ⚙ de la parte superior de la barra lateral, con `Cmd/Ctrl+,` o desde la
[[Paleta de comandos y atajos|paleta de comandos]]. Todo está en una sola ventana: elige una sección a la izquierda o, en
un móvil, entre los iconos de arriba.

Los cambios se aplican al momento; no hay botón de guardar. Lo que escribes se aplica al pulsar Intro, al salir del campo o
al cerrar la ventana.

El idioma, el tema y cuándo sincronizar son de la aplicación en este dispositivo. El resto es de la bóveda y se guarda en su
carpeta `.obsidian/`, así que la acompaña a todos los dispositivos y a Obsidian. **Editor**, **Archivos y enlaces** y
**Atajos de teclado** solo aparecen con una bóveda abierta.

## General

- **Idioma**: English, Español, 简体中文 o Català, o *El del sistema*.
- La versión de Arbolog que tienes.

## Editor

- **Propiedades en el documento**: *Ocultas* o *Código fuente* ([[Propiedades]]).
- **Corrector ortográfico**, **Atajos de Vim** y **Vista en vivo** ([[El editor]]).

## Archivos y enlaces

Dónde van las notas nuevas y los adjuntos, el formato de los enlaces, los archivos excluidos y los eliminados
([[Archivos y carpetas#Ajustes de archivos y enlaces]]).

## GitHub

- **GitHub**: [[Iniciar sesión con GitHub|iniciar sesión]], cerrarla o pegar un token
  ([[Otros servidores Git y tokens]]).
- **Subir los cambios**: *Automáticamente* o *Cuando pulse el botón*
  ([[Cómo funciona la sincronización#Automáticamente o a mano]]).
- **Sincronizar cada (minutos, 0 = nunca)**: el intervalo de la sincronización automática, 5 por defecto
  ([[Cómo funciona la sincronización]]).
- **Repositorio remoto**: la dirección con la que se sincroniza la bóveda. Cámbiala y elige **Conectar** para conectar la
  bóveda a otro repositorio. Si la bóveda todavía no está versionada, aparece **Versionar esta carpeta**
  ([[Bóvedas#Guardar una bóveda en GitHub]]).

## Atajos de teclado

Las teclas de cada comando ([[Paleta de comandos y atajos#Atajos]]).

## Apariencia

- **Tema**: *Claro*, *Oscuro* o *El del sistema*.

Con una bóveda abierta, **Apariencia** también decide cómo se ven sus notas, y lo guarda en `.obsidian/appearance.json`,
como en Obsidian:

- **Tamaño de letra** del texto de las notas, de 10 a 30 px (16 por defecto).
- **Color de acento**: activa *Color de acento personalizado* y elige uno.
- **Fuente del texto**, **Fuente de la interfaz** y **Fuente monoespaciada**: el nombre de cualquier fuente instalada en el
  sistema, o *Predeterminada*.
- **Fragmentos CSS**: activa los fragmentos de la bóveda.

### Fragmentos CSS

Un fragmento es un archivo `.css` en la carpeta `.obsidian/snippets/` de la bóveda. Pon ahí los archivos (con tu gestor de
archivos o desde Obsidian) y actívalos en **Apariencia**. Se aplican a toda la ventana de Arbolog, así que puedes cambiar
el aspecto de los encabezados, los avisos o cualquier otra cosa. Los fragmentos escritos para Obsidian pueden referirse a
clases propias de Obsidian, que Arbolog no siempre comparte.

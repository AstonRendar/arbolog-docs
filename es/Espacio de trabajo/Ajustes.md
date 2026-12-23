---
title: Ajustes
translation-of: Workspace/Settings
aliases: [Preferencias, Apariencia, Tema, Idioma, Fragmentos CSS]
---

Abre los **Ajustes** con el botón ⚙ de la parte superior de la barra lateral, o desde la
[[Paleta de comandos y atajos|paleta de comandos]]. Elige **Guardar** para aplicar los cambios. La última línea, debajo de
los botones, es la versión de Arbolog que tienes.

Algunos ajustes son de la aplicación en este dispositivo; otros son de la bóveda y se guardan en su carpeta `.obsidian/`,
así que la acompañan a todos los dispositivos y a Obsidian.

## Ajustes de la aplicación (este dispositivo)

- **Idioma**: English, Español, 简体中文 o Català, o *El del sistema*.
- **Tema**: *Claro*, *Oscuro* o *El del sistema*.
- **Subir los cambios**: *Automáticamente* o *Cuando pulse el botón*
  ([[Cómo funciona la sincronización#Automáticamente o a mano]]).
- **Sincronizar cada (minutos, 0 = nunca)**: el intervalo de la sincronización automática, 5 por defecto
  ([[Cómo funciona la sincronización]]).
- **GitHub**: [[Iniciar sesión con GitHub|iniciar sesión]], cerrarla o pegar un token
  ([[Otros servidores Git y tokens]]).

## Ajustes de la bóveda

Con una bóveda abierta:

- **Propiedades en el documento**: *Ocultas* o *Código fuente* ([[Propiedades]]).
- **Corrector ortográfico**, **Atajos de Vim** y **Vista en vivo** ([[El editor]]).
- **Atajos de teclado** ([[Paleta de comandos y atajos]]).
- **Archivos y enlaces**: dónde van las notas nuevas y los adjuntos, el formato de los enlaces, los archivos excluidos y
  los eliminados ([[Archivos y carpetas#Ajustes de archivos y enlaces]]).
- **Apariencia** (más abajo).
- **Repositorio remoto**: la dirección con la que se sincroniza la bóveda. Si la cambias, la bóveda se conecta a otro
  repositorio. Si la bóveda todavía no está versionada, aparece **Versionar esta carpeta**
  ([[Bóvedas#Guardar una bóveda en GitHub]]).

## Apariencia

**Apariencia** decide cómo se ven las notas, y se guarda en `.obsidian/appearance.json`, como en Obsidian:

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

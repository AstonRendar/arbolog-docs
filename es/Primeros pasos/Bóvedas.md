---
title: Bóvedas
translation-of: Getting started/Vaults
aliases: [Bóveda, Abrir una bóveda, Clonar un repositorio, Guardar en GitHub, Mis bóvedas]
---

Una **bóveda** es una carpeta de notas Markdown, normalmente un repositorio Git. Todo lo que contiene
(notas, carpetas, imágenes, bases, lienzos) son archivos normales que también puedes abrir con
Obsidian o con cualquier editor de texto. Arbolog no añade ninguna base de datos: lo que ves en el
árbol de archivos es lo que hay en el disco.

Cuando Arbolog arranca sin ninguna bóveda abierta, muestra la pantalla de bienvenida, con tres formas
de empezar y tus **bóvedas recientes**: las cinco últimas que has usado. La primera vez, ofrece
conectar tu cuenta de GitHub ([[Iniciar sesión con GitHub]]); también puedes seguir sin ella.

## Clonar un repositorio

Úsalo cuando tus notas ya estén en un repositorio de GitHub o de otro servidor Git, o para empezar en
un dispositivo nuevo.

1. Elige **Clonar repositorio**.
2. Si has [[Iniciar sesión con GitHub|iniciado sesión con GitHub]], elige uno de tus repositorios en
   la lista. Si no, escribe su dirección HTTPS, como `https://github.com/me/notes.git`.
3. En el ordenador, elige **Elegir carpeta y clonar**; en Android, **Clonar**.
4. Si el repositorio tiene varias ramas, elige aquella en la que trabajas. La rama predeterminada sale
   la primera, pero puede que no sea la que tiene tus últimas notas ([[Ramas]]).
5. En el ordenador, elige la carpeta donde estará la bóveda. En Android, la bóveda se guarda dentro de
   la aplicación ([[Arbolog en Android]]).

Clonar puede tardar un poco, según el tamaño del repositorio. Al terminar, la bóveda se abre y se
sincroniza cada pocos minutos ([[Cómo funciona la sincronización]]).

Un repositorio privado en un servidor que no sea GitHub necesita un token: consulta
[[Otros servidores Git y tokens]].

## Abrir una carpeta

*Solo en el ordenador.* **Abrir carpeta** abre cualquier carpeta de tu ordenador como bóveda: una
bóveda de Obsidian, un clon que hayas hecho con Git o una carpeta de archivos Markdown.

- Si la carpeta es un repositorio Git, Arbolog la sincroniza con su remoto `origin`.
- Si no lo es, el estado de sincronización dice **Sin versionar**. Arbolog trabaja con ella como con
  cualquier otra bóveda, sin historial ni sincronización, hasta que la guardes en GitHub (más abajo).

## Crear una bóveda

**Crear bóveda** pide un nombre y, en el ordenador, dónde ponerla. Arbolog crea una carpeta vacía y la
abre. Activa **Guardarla también en GitHub** para pasar directamente a la sección siguiente.

## Guardar una bóveda en GitHub

Una bóveda que solo está en este dispositivo muestra **Guardar en GitHub** al pie de la barra lateral.
Sirve para una bóveda que acabas de crear y para una carpeta que ya tenías, como una bóveda de
Obsidian. Tienes que haber [[Iniciar sesión con GitHub|iniciado sesión con GitHub]].

1. Elige **Guardar en GitHub**. Arbolog dice cuántos archivos va a subir.
2. Elige el nombre del repositorio. Es **privado** salvo que lo cambies.
3. Confirma. Arbolog crea el repositorio en tu cuenta y sube la bóveda.

A partir de ahí, la bóveda se sincroniza como cualquier otra. Si la carpeta contiene un archivo de más
de 100 MB, Arbolog dice cuál es y no crea nada: GitHub no lo acepta, así que antes tienes que sacarlo
de la bóveda o añadirlo a `.gitignore`.

El repositorio se crea en tu propia cuenta. Para usar una organización, o un servidor que no sea
GitHub, crea allí un repositorio vacío, elige **Versionar esta carpeta** en los [[Ajustes]] y pega su
dirección en **Repositorio remoto**.

Una bóveda sin remoto también se puede versionar con **Versionar esta carpeta**: tienes el
[[Historial de una nota|historial]] en este dispositivo, y puedes guardarla en GitHub más adelante.

## Mis bóvedas

Cada bóveda que abres en un dispositivo se añade a **Mis bóvedas**. Para ver la lista, pulsa el nombre
de la bóveda en la parte superior de la barra lateral, o ejecuta *Mis bóvedas* desde la
[[Paleta de comandos y atajos|paleta de comandos]]. Cada bóveda muestra dónde está guardada: en su
repositorio o solo en este dispositivo.

- Elige una bóveda para cambiar a ella. Antes se guardan los cambios pendientes.
- **Añadir una bóveda…** vuelve a la pantalla de bienvenida para abrir, crear o clonar otra.
- En el ordenador, puedes quitar una bóveda de la lista. Su carpeta y sus notas se quedan donde están;
  para borrarlas, usa tu gestor de archivos.

El botón ⏏ de la parte superior de la barra lateral cierra la bóveda y vuelve a la pantalla de
bienvenida.

## Eliminar una bóveda de este dispositivo

*Solo en Android.* En **Mis bóvedas**, cada bóveda tiene un botón para eliminarla. Borra los archivos de
la bóveda de este dispositivo para liberar espacio. **Los cambios que no se hayan sincronizado se
pierden.** El repositorio remoto no se toca, así que puedes volver a clonar la bóveda cuando quieras.

## Qué contiene una bóveda

- **Notas**: archivos `.md`. El título de la nota es el nombre del archivo.
- **Adjuntos**: imágenes, audio, vídeo, PDF y cualquier otro archivo
  ([[Imágenes, multimedia y adjuntos]]).
- **Bases** (`.base`) y **lienzos** (`.canvas`): consulta [[Las bases]] y [[El lienzo]].
- **`.obsidian/`**: la carpeta de ajustes de Obsidian. Arbolog la lee y escribe algunos de sus archivos,
  en el formato de Obsidian ([[Compatibilidad con Obsidian]]).

Los archivos y las carpetas cuyo nombre empieza por punto no aparecen en el árbol de archivos.

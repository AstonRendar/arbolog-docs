---
title: Solución de problemas
translation-of: Reference/Troubleshooting
aliases: [Errores, Preguntas frecuentes, Problemas]
---

## Mensajes de error

| Mensaje | Qué hacer |
|---|---|
| *El repositorio necesita un token. Añádelo en Ajustes.* | [[Iniciar sesión con GitHub\|Inicia sesión con GitHub]], o pega un token ([[Otros servidores Git y tokens]]). |
| *El repositorio no ha dejado entrar a Arbolog. …* | Elige **Dar acceso en GitHub** y añade el repositorio a la lista de *Arbolog Notes Sync*. Si ya está, el acceso ha caducado o se ha revocado: vuelve a iniciar sesión ([[Iniciar sesión con GitHub#Elegir qué repositorios puede usar Arbolog]]). |
| *No se puede acceder al repositorio. Revisa la conexión.* | No tienes conexión o el servidor no responde. Tus cambios están a salvo; Arbolog lo vuelve a intentar en la siguiente sincronización. |
| *Otro dispositivo no ha dejado de modificar el repositorio. Vuelve a intentarlo.* | Varios dispositivos han subido cambios a la vez. Vuelve a elegir **Sincronizar**. |
| *«…» ocupa más de 100 MB y no se puede sincronizar.* | Saca ese archivo de la bóveda, o añádelo a `.gitignore`. GitHub rechaza los archivos de más de 100 MB. |
| *Esta bóveda todavía no está versionada.* | [[Bóvedas#Guardar una bóveda en GitHub\|Guárdala en GitHub]], o usa **Versionar esta carpeta** en los [[Ajustes]]. |
| *«…» no es una dirección de repositorio que Arbolog pueda usar.* | Usa la dirección HTTPS del repositorio, como `https://github.com/me/notes.git`. |
| *El llavero del sistema no está disponible.* | En Linux, instala y desbloquea un llavero compatible con Secret Service (GNOME Keyring o KWallet). |
| *El código de inicio de sesión ha caducado. Vuelve a empezar.* | Vuelve a elegir **Iniciar sesión con GitHub** e introduce antes el código nuevo. |
| *Se canceló el inicio de sesión en GitHub.* | Se rechazó la autorización en GitHub. Empieza otra vez y elige *Authorize*. |
| *La carpeta de la bóveda ya no existe.* | La carpeta se ha movido o eliminado. Ábrela desde su nuevo sitio, o vuelve a clonarla. |
| *Esta base no es válida: …* | El archivo `.base` tiene un error de YAML o de una expresión; el mensaje dice dónde. Elige **Editar archivo** para corregirlo ([[Las bases]], [[Fórmulas y filtros de las bases]]). |
| *El bloque de propiedades no es YAML válido; edítalo como texto.* | Corrige el YAML del principio de la nota; por ejemplo, falta un espacio después de `:` o hay unas comillas sin cerrar. |

## Preguntas

### No veo mi repositorio al clonar

Arbolog solo ve los repositorios a los que has dado acceso a *Arbolog Notes Sync*. Elige **Elegir repositorios en GitHub**,
añádelo y después elige **Recargar**.

### Ha aparecido una nota con «(conflict …)» en el nombre

Dos dispositivos han cambiado la misma nota. No se ha perdido nada: en [[Conflictos]] se explica cómo fusionarlas.

### Mis cambios no están en mi otro dispositivo

Mira en los dos dispositivos el estado de sincronización, al pie de la barra lateral. Si dice *pendientes*, elige
**Sincronizar**. Si dice *solo local*, la bóveda no tiene remoto:
[[Bóvedas#Guardar una bóveda en GitHub|guárdala en GitHub]]. Si has elegido subir los cambios *Cuando pulse el botón*, esperan
hasta que elijas **Subir cambios** ([[Cómo funciona la sincronización#Automáticamente o a mano]]).

### macOS dice que Arbolog está dañado

La aplicación todavía no está firmada. Ejecuta `xattr -cr /Applications/Arbolog.app` en Terminal y vuelve a abrirla
([[Instalar Arbolog]]).

### Los enlaces se han roto después de mover notas

Los enlaces solo se actualizan cuando renombras o mueves las notas dentro de Arbolog (o de Obsidian). Para arreglarlos,
devuelve a las notas su nombre anterior y muévelas después en Arbolog.

### He eliminado una nota sin querer

Mira en la papelera del sistema o en la carpeta `.trash` de la bóveda, según el ajuste
[[Archivos y carpetas#Archivos eliminados|Archivos eliminados]]. Las versiones recientes también están en la **Recuperación de
archivos**, y las sincronizadas, en el repositorio ([[Historial de una nota]]).

## Informar de un problema

Cuando Arbolog falla de una forma que no puedes resolver, el mensaje tiene un botón **Informar del error**. Abre una issue en
GitHub ya rellena con la versión de Arbolog, tu sistema y el código técnico del error. Cuenta qué estabas haciendo, revísala y
envíala: necesitas una cuenta de GitHub, y la issue es pública.

Arbolog no envía nada por su cuenta, y el informe nunca incluye tus notas, sus nombres ni tus carpetas.

Para cualquier otra cosa, [abre una issue](https://github.com/AstonRendar/arbolog/issues) con tu sistema, la versión de
Arbolog y los pasos para reproducirla.

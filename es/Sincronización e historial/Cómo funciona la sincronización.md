---
title: Cómo funciona la sincronización
translation-of: Sync and history/How sync works
aliases: [Sincronizar, Sincronización]
---

Cada bóveda es un repositorio Git. Arbolog convierte tus cambios en *commits* y los intercambia con el
repositorio remoto (normalmente en GitHub), de modo que todos los dispositivos acaban con las mismas
notas. Nunca tienes que usar Git directamente.

## Cuándo sincroniza Arbolog

- **Automáticamente**, cada 5 minutos por defecto. Cambia el intervalo en los [[Ajustes]] (*Sincronizar
  cada … minutos*); con `0` se desactiva la sincronización automática.
- **Cuando se lo pides**, con **Sincronizar** al pie de la barra lateral, `Cmd/Ctrl+S` o el comando
  *Sincronizar ahora*.

Los cambios se guardan en el disco 600 ms después de que dejes de teclear, haya o no una sincronización
después.

## Automáticamente o a mano

**Subir los cambios**, en los [[Ajustes]], decide cuándo salen tus cambios de este dispositivo:

- **Automáticamente** (por defecto): cada sincronización los sube. Arbolog describe cada versión según lo
  que ha cambiado, por ejemplo `Update Inicio, Glosario and 3 more`. Para señalar un momento
  importante, elige **Poner nombre a esta versión** (la etiqueta al pie de la barra lateral) y di qué
  has hecho.
- **Cuando pulse el botón**: tus cambios esperan hasta que elijas **Subir cambios**. Arbolog pregunta
  *¿Qué has hecho?* y usa tu respuesta como descripción; déjala vacía para que Arbolog describa los
  cambios. Los cambios de tus otros dispositivos siguen llegando solos, pero únicamente mientras no
  tengas nada pendiente.

Las descripciones son lo que ves en el [[Historial de una nota|historial]] y en GitHub.

## Qué hace una sincronización

1. **Guarda** los cambios pendientes de todas las ventanas abiertas.
2. **Hace un *commit*** con todo lo que ha cambiado (archivos nuevos, editados, renombrados y
   eliminados), con tu descripción o con una hecha a partir de los cambios. Debajo aparece el nombre
   del dispositivo. Los archivos indicados en `.gitignore` se quedan fuera.
3. **Descarga** la rama del remoto (*fetch*).
4. **Fusiona**: si solo ha cambiado un lado, Arbolog pasa a la versión más nueva. Si han cambiado los
   dos, los une en un *commit* llamado `Merge remote changes`. Cuando los dos lados han cambiado la
   misma nota, Arbolog conserva las dos versiones: consulta [[Conflictos]].
5. **Sube** el resultado (*push*). Si mientras tanto otro dispositivo ha subido algo, Arbolog vuelve al
   paso 3, hasta tres veces.
6. **Actualiza** todas las notas abiertas que hayan cambiado.

Las descripciones que escribe Arbolog y los nombres de los archivos en conflicto están siempre en inglés,
sea cual sea el idioma de la aplicación, para que todos los dispositivos escriban los mismos nombres.

## El estado de sincronización

Al pie de la barra lateral:

- **N pendientes**: archivos cambiados desde el último *commit*.
- **solo local**: la bóveda no tiene remoto, así que las sincronizaciones solo hacen *commits* en este
  dispositivo.
- **Sin versionar**: la bóveda todavía no es un repositorio Git.
- **Guardar en GitHub**, en los dos casos anteriores: consulta
  [[Bóvedas#Guardar una bóveda en GitHub]].
- **El nombre de la rama**, por ejemplo *main*: la rama actual. Haz clic en él para [[Ramas|cambiar de rama]].
- **Sincronizando…** mientras se está sincronizando.

## Lo que Arbolog no hace nunca

- Nunca fuerza un *push*, ni reescribe el historial, ni descarta tus cambios.
- Nunca escribe marcas de conflicto `<<<<<<<` en tus notas.
- Nunca sube un archivo de más de 100 MB (el límite de GitHub): la sincronización se detiene y dice cuál
  es, para que puedas sacarlo de la bóveda.

## Errores

- Los errores de **autenticación** (sin token, token rechazado) detienen la sincronización en el momento:
  vuelve a iniciar sesión o corrige el token ([[Iniciar sesión con GitHub]],
  [[Otros servidores Git y tokens]]).
- Los errores de **red** solo afectan a esa sincronización. Arbolog lo vuelve a intentar en el siguiente
  intervalo y, mientras tanto, tus cambios están a salvo en el disco y en *commits* locales.

Consulta todos los mensajes en [[Solución de problemas]].

## Notas cambiadas fuera de Arbolog

Arbolog vigila la carpeta de la bóveda. Si otra aplicación (o una sincronización) cambia una nota abierta
y no tienes cambios sin guardar, el editor la recarga. Si estabas escribiendo, ganan tus cambios y se
guardan encima del archivo; la otra versión sigue en el [[Historial de una nota|historial]] si ya se
había hecho un *commit* con ella.

## De quién son los commits

Arbolog usa la identidad de Git configurada para el repositorio o para tu usuario
(`git config user.name` y `user.email`). Si no hay ninguna, los *commits* se firman como
`Arbolog <arbolog@localhost>`.

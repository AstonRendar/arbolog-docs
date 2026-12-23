---
title: Iniciar sesión con GitHub
translation-of: Getting started/Sign in with GitHub
aliases: [Inicio de sesión en GitHub, Arbolog Notes Sync]
---

Arbolog accede a tus repositorios de GitHub mediante **Arbolog Notes Sync**, una GitHub App.
Inicias sesión una vez en cada dispositivo y eliges exactamente qué repositorios puede usar Arbolog.
Arbolog nunca ve tu contraseña de GitHub.

## Iniciar sesión

1. La primera vez que abras Arbolog, elige **Conectar con GitHub**. Más adelante, elige **Iniciar
   sesión con GitHub** en los [[Ajustes]] (el botón ⚙ de la barra lateral) o en la pantalla **Clonar
   repositorio**.
2. Arbolog muestra un código corto. Elige **Copiar código y abrir GitHub**.
3. En GitHub, pega el código y autoriza *Arbolog Notes Sync*. En el móvil, mantén pulsado el primer
   recuadro y elige *Pegar*: la sugerencia del teclado solo escribe el primer carácter.
4. De vuelta en Arbolog, el inicio de sesión se completa solo. Los ajustes dicen ahora **Sesión
   iniciada con GitHub**.

Si tardas demasiado, el código caduca: vuelve a empezar. Si cancelas en GitHub, Arbolog avisa de que
se canceló el inicio de sesión.

## Elegir qué repositorios puede usar Arbolog

La primera vez, Arbolog todavía no puede acceder a ningún repositorio. Elige **Elegir repositorios en
GitHub** e instala la aplicación en tu cuenta (o en una organización) con una de estas opciones:

- **Only select repositories**: solo los que contienen tus notas. Es la opción más segura.
- **All repositories**: todos.

De vuelta en Arbolog, elige **Recargar**. Los repositorios que hayas elegido aparecen en la lista para
clonar, marcados como **Privado** cuando lo son. Arbolog no puede acceder a ningún otro.

Puedes añadir o quitar repositorios cuando quieras desde el mismo enlace, o desde *GitHub → Settings →
Applications → Installed GitHub Apps → Arbolog Notes Sync → Configure*.

## Qué puede hacer la aplicación

*Arbolog Notes Sync* pide dos permisos:

- **Contents: read and write** (leer y escribir el contenido), en los repositorios que elijas.
- **Repository creation** (crear repositorios), para
  [[Bóvedas#Guardar una bóveda en GitHub|guardar una bóveda en GitHub]]. Arbolog también puede usar
  los repositorios que crea, sin que tengas que añadirlos.

No puede eliminar repositorios, y no puede ver issues, pull requests, ajustes ni ningún otro
repositorio que no hayas elegido.

Si instalaste la aplicación antes de que pudiera crear repositorios, GitHub te pide que aceptes el
permiso nuevo: abre *GitHub → Settings → Applications → Installed GitHub Apps → Arbolog Notes Sync* y
revisa la solicitud.

Sus tokens caducan a las pocas horas, y Arbolog los renueva en segundo plano. Se guardan en el
almacén de credenciales del sistema (el llavero en macOS, Secret Service en Linux, el Administrador
de credenciales en Windows, Keystore en Android), nunca en la bóveda.

## Cerrar sesión

En los [[Ajustes]], elige **Cerrar sesión**. Arbolog olvida los tokens de este dispositivo. Para
retirar el acceso en todos los dispositivos, desinstala o revoca *Arbolog Notes Sync* en los ajustes
de GitHub.

Si GitHub deja de aceptar la renovación (por ejemplo, después de revocar la aplicación), Arbolog borra
la sesión y te pide que vuelvas a iniciarla en la siguiente sincronización.

## Sin la GitHub App

También puedes pegar un token de acceso personal, o usar un servidor que no sea GitHub: consulta
[[Otros servidores Git y tokens]].

---
title: Otros servidores Git y tokens
translation-of: Sync and history/Other Git hosts and tokens
aliases: [Token de acceso personal, Token, GitLab]
---

[[Iniciar sesión con GitHub]] es la forma más fácil de usar GitHub. También puedes usar un token que
crees tú, en GitHub o en cualquier otro servidor Git accesible por HTTPS: GitLab, Bitbucket, Gitea,
Forgejo o tu propio servidor.

## Usar un token

1. Crea en tu servidor un token con permiso de lectura y escritura sobre el contenido del repositorio. En
   GitHub basta con un *fine-grained personal access token* limitado al repositorio de tus notas, con
   *Contents: Read and write*.
2. En [[Ajustes]] → **GitHub**, pégalo en **O pega un token de GitHub** y elige **Guardar token**.

Arbolog comprueba el token y lo guarda en el almacén de credenciales del sistema. A partir de ahí, los
ajustes indican que hay un token guardado: escribe otro para sustituirlo, o elige **Eliminar token** para
borrarlo.

Arbolog envía el token como contraseña, con el nombre de usuario `x-access-token`. Así funcionan los
servidores que aceptan un token con cualquier nombre de usuario (GitHub y GitLab lo hacen).

## Direcciones de los repositorios

- Usa la dirección **HTTPS**, como `https://gitlab.com/me/notes.git`.
- También se acepta una dirección **SSH** (`git@github.com:me/notes.git`): Arbolog la conserva en la
  configuración del repositorio, pero habla con el servidor por HTTPS. No usa claves SSH.
- Un repositorio público no necesita token para clonarlo, solo para subir cambios.
- Una carpeta local (`file:///path/to/repo.git`) también sirve como remoto.

## Un token por dispositivo

El token, igual que la sesión de GitHub, pertenece al dispositivo, no a la bóveda: se usa para todas las
bóvedas que abras en él. Cada dispositivo necesita su propio inicio de sesión o su propio token.

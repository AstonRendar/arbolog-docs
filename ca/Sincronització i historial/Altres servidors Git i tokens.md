---
title: Altres servidors Git i tokens
translation-of: Sync and history/Other Git hosts and tokens
aliases: [Token d'accés personal, Token, GitLab]
---

[[Iniciar la sessió amb GitHub]] és la manera més fàcil de fer servir GitHub. També pots fer
servir un token que creïs tu, a GitHub o en qualsevol altre servidor Git accessible per HTTPS:
GitLab, Bitbucket, Gitea, Forgejo o el teu propi servidor.

## Fer servir un token

1. Crea un token al teu servidor amb accés de lectura i escriptura al contingut del
   repositori. A GitHub n'hi ha prou amb un *fine-grained personal access token* limitat al
   repositori de les notes, amb *Contents: Read and write*.
2. A [[Ajustos]] → **GitHub**, enganxa'l a **O enganxa un token de GitHub** i tria **Desa el token**.

Arbolog comprova el token i el desa al magatzem de credencials del sistema. A partir
d'aleshores, a Ajustos hi diu que hi ha un token desat: escriu-ne un altre per substituir-lo,
o tria **Eliminar el token** per esborrar-lo.

Arbolog envia el token com a contrasenya, amb el nom d'usuari `x-access-token`. Els servidors
que accepten un token sigui quin sigui el nom d'usuari (GitHub i GitLab ho fan) funcionen
així.

## Adreces de repositori

- Fes servir l'adreça **HTTPS**, com ara `https://gitlab.com/jo/notes.git`.
- També s'accepta una adreça **SSH** (`git@github.com:jo/notes.git`): Arbolog la conserva a la
  configuració del repositori però parla amb el servidor per HTTPS. No es fan servir claus SSH.
- Un repositori públic no necessita token per clonar-lo, només per pujar-hi canvis.
- Una carpeta local (`file:///cami/al/repo.git`) també funciona com a remot.

## Un token per dispositiu

El token, com l'inici de sessió amb GitHub, és del dispositiu, no de la caixa: es fa servir
per a totes les caixes que obres en aquell dispositiu. Cada dispositiu necessita el seu inici de
sessió o el seu token.

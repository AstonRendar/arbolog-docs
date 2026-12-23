---
title: Altres servidors Git i testimonis
translation-of: Sync and history/Other Git hosts and tokens
aliases: [Testimoni d'accés personal, Testimoni, Token, GitLab]
---

[[Iniciar la sessió amb GitHub]] és la manera més fàcil de fer servir GitHub. També pots fer
servir un testimoni que creïs tu, a GitHub o en qualsevol altre servidor Git accessible per HTTPS:
GitLab, Bitbucket, Gitea, Forgejo o el teu propi servidor.

## Fer servir un testimoni

1. Crea un testimoni al teu servidor amb accés de lectura i escriptura al contingut del
   repositori. A GitHub n'hi ha prou amb un *fine-grained personal access token* limitat al
   repositori de les notes, amb *Contents: Read and write*.
2. A [[Ajustos]], enganxa'l a **O enganxa un token de GitHub** i tria **Desar**.

Arbolog comprova el testimoni i el desa al magatzem de credencials del sistema. A partir
d'aleshores, a Ajustos hi diu que hi ha un testimoni desat: escriu-ne un altre per substituir-lo,
o tria **Eliminar el testimoni** per esborrar-lo.

Arbolog envia el testimoni com a contrasenya, amb el nom d'usuari `x-access-token`. Els servidors
que accepten un testimoni sigui quin sigui el nom d'usuari (GitHub i GitLab ho fan) funcionen
així.

## Adreces de repositori

- Fes servir l'adreça **HTTPS**, com ara `https://gitlab.com/jo/notes.git`.
- També s'accepta una adreça **SSH** (`git@github.com:jo/notes.git`): Arbolog la conserva a la
  configuració del repositori però parla amb el servidor per HTTPS. No es fan servir claus SSH.
- Un repositori públic no necessita testimoni per clonar-lo, només per pujar-hi canvis.
- Una carpeta local (`file:///cami/al/repo.git`) també funciona com a remot.

## Un testimoni per dispositiu

El testimoni, com l'inici de sessió amb GitHub, és del dispositiu, no de la caixa: es fa servir
per a totes les caixes que obres en aquell dispositiu. Cada dispositiu necessita el seu inici de
sessió o el seu testimoni.

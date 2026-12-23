---
title: Iniciar la sessió amb GitHub
translation-of: Getting started/Sign in with GitHub
aliases: [Inici de sessió amb GitHub, Arbolog Notes Sync]
---

Arbolog accedeix als teus repositoris de GitHub mitjançant **Arbolog Notes Sync**, una GitHub
App. Inicies la sessió una vegada a cada dispositiu i tries exactament quins repositoris pot fer
servir Arbolog. Arbolog no veu mai la teva contrasenya de GitHub.

## Iniciar la sessió

1. La primera vegada que obris Arbolog, tria **Connecta amb GitHub**. Més endavant, tria **Inicia
   la sessió amb GitHub** a [[Ajustos]] (el botó ⚙ de la barra lateral) o a la pantalla **Clonar
   repositori**.
2. Arbolog mostra un codi curt. Tria **Copia el codi i obre GitHub**.
3. A GitHub, enganxa el codi i autoritza *Arbolog Notes Sync*. En un telèfon, mantén premut el
   primer requadre i tria *Enganxa*: el suggeriment del teclat només escriu el primer caràcter.
4. De tornada a Arbolog, l'inici de sessió es completa sol. A Ajustos ara diu **Sessió iniciada
   amb GitHub**.

Si trigues massa, el codi caduca: torna a començar. Si cancel·les a GitHub, Arbolog diu que
l'inici de sessió s'ha cancel·lat.

## Triar quins repositoris pot fer servir Arbolog

La primera vegada, Arbolog encara no pot accedir a cap repositori. Tria **Tria repositoris a
GitHub** i instal·la l'aplicació al teu compte (o a una organització) amb una d'aquestes opcions:

- **Only select repositories**: els que contenen les teves notes. És l'opció més segura.
- **All repositories**: tots els repositoris.

De tornada a Arbolog, tria **Torna a carregar**. Els repositoris que has triat apareixen a la
llista per clonar, marcats com a **Privat** quan ho són. Arbolog no pot accedir a cap altre
repositori.

Pots afegir o treure repositoris quan vulguis des del mateix enllaç, o des de *GitHub →
Settings → Applications → Installed GitHub Apps → Arbolog Notes Sync → Configure*.

## Què pot fer l'aplicació

*Arbolog Notes Sync* demana dos permisos:

- **Contents: read and write**, als repositoris que triïs.
- **Repository creation**, per [[Caixes#Desar una caixa a GitHub|desar una caixa a GitHub]].
  Arbolog també pot fer servir els repositoris que crea, sense que els hagis d'afegir.

No pot eliminar repositoris, ni pot veure les incidències, les pull requests, la configuració ni
cap altre repositori que no hagis seleccionat.

Si vas instal·lar l'aplicació abans que pogués crear repositoris, GitHub et demana que acceptis
el permís nou: obre *GitHub → Settings → Applications → Installed GitHub Apps → Arbolog Notes
Sync* i revisa la sol·licitud.

Els seus testimonis caduquen al cap d'unes hores, i Arbolog els renova en segon pla. Es guarden
al magatzem de credencials del sistema (el Clauer a macOS, el Secret Service a Linux,
l'Administrador de credencials a Windows, el Keystore a Android), mai a la caixa.

## Tancar la sessió

A [[Ajustos]], tria **Tanca la sessió**. Arbolog oblida els testimonis en aquest dispositiu. Per
revocar l'accés a tots els dispositius, desinstal·la o revoca *Arbolog Notes Sync* a la
configuració de GitHub.

Si GitHub deixa d'acceptar la renovació (per exemple, després que revoquis l'aplicació), Arbolog
elimina la sessió i et demana que la tornis a iniciar a la sincronització següent.

## Sense la GitHub App

També pots enganxar un testimoni d'accés personal, o fer servir un servidor que no sigui GitHub:
consulta [[Altres servidors Git i testimonis]].

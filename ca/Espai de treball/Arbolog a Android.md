---
title: Arbolog a Android
translation-of: Workspace/Arbolog on Android
aliases: [Android, Mòbil, Telèfon]
---

Arbolog a Android és la mateixa aplicació que a l'ordinador, disposada per a un telèfon.
Instal·la-la des de l'`.apk` de l'[última versió](https://github.com/AstonRendar/arbolog/releases/latest)
([[Instal·lar Arbolog]]).

## Les caixes viuen dins de l'aplicació

Android no deixa que les aplicacions treballin lliurement en qualsevol carpeta, així que Arbolog
guarda les caixes al seu propi emmagatzematge:

- **Clonar repositori** i **Crear caixa** posen la caixa dins de l'aplicació. No hi ha *Obrir
  carpeta*.
- **Les meves caixes** mostra totes les caixes guardades a l'aplicació.
- **Eliminar**, a **Les meves caixes**, esborra una caixa del telèfon per alliberar espai. Els
  canvis que encara no s'havien sincronitzat es perden; el repositori remot no es toca.

La manera habitual de començar és [[Iniciar la sessió amb GitHub]] i clonar el repositori que ja fas
servir a l'ordinador.

## La disposició

- El botó ☰ mostra la barra lateral: arbre de fitxers, cerca i estat de la sincronització. Toca
  fora per tancar-la.
- El botó **+** del costat de les pestanyes obre una nota en una pestanya nova
  ([[Pestanyes, panells i finestres]]).
- El botó del final de les pestanyes mostra el panell lateral: [[Propietats]], enllaços entrants,
  esquema, historial… Toca fora per tancar-lo.
- El nom de la caixa, a la part de dalt, obre **Les meves caixes**.
- El botó o gest **Enrere** d'Android tanca el que hi hagi obert damunt de la nota, començant per
  l'últim que has obert: un menú, una finestra, la cerca dins d'una nota, el panell lateral o la
  barra lateral. Quan no queda res per tancar, surt d'Arbolog.
- Només es mostra el panell actiu, encara que a l'ordinador hi hagués panells dividits.
- En seleccionar text surt el menú del sistema (copiar, enganxar…) en lloc del menú del botó dret
  d'Arbolog.

## Què és diferent

- Les **versions** porten el model del telèfon sota la descripció: `Sync from Pixel 8`.
- Els **fitxers eliminats** van a la carpeta `.trash` de la caixa quan l'ajust diu *paperera del
  sistema*, perquè Android no en té.
- **Exporta a PDF** i les **finestres separades** no estan disponibles.
- **Enregistrar àudio** demana permís per al micròfon la primera vegada.

Tota la resta (editor, enllaços, propietats, bases, llenç, graf, cerca, historial, conflictes,
branques) funciona com a l'ordinador.

## Consells

- Tingues la sincronització automàtica activada, i toca **Sincronitzar** abans de guardar el
  telèfon, perquè els teus canvis arribin aviat als altres dispositius ([[Conflictes]]).

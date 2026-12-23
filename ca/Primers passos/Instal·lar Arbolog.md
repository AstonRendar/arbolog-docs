---
title: Instal·lar Arbolog
translation-of: Getting started/Install Arbolog
---

Descarrega l'instal·lador per al teu sistema des de
l'[última versió](https://github.com/AstonRendar/arbolog/releases/latest) a GitHub.

| Sistema | Fitxer | Com s'instal·la |
|---|---|---|
| macOS (Apple silicon i Intel) | `Arbolog_<versió>_universal.dmg` | Obre el `.dmg` i arrossega Arbolog a *Aplicacions*. |
| Ubuntu / Debian | `Arbolog_<versió>_amd64.deb` | `sudo apt install ./Arbolog_<versió>_amd64.deb` |
| Fedora / openSUSE | `Arbolog-<versió>-1.x86_64.rpm` | `sudo dnf install ./Arbolog-*.rpm` (o `zypper install`) |
| Altres Linux | `Arbolog_<versió>_amd64.AppImage` | `chmod +x Arbolog_*.AppImage`, i després executa'l. |
| Windows | `Arbolog_<versió>_x64_en-US.msi` o `Arbolog_<versió>_x64-setup.exe` | Executa l'instal·lador. |
| Android (arm64) | `Arbolog_<versió>_android_arm64.apk` | Obre l'`.apk` al telèfon i permet instal·lar aplicacions des d'aquest origen. |

## La primera vegada que l'obres

Els instal·ladors encara no estan signats, així que cada sistema demana confirmació la primera
vegada:

- **macOS** diu que l'aplicació està malmesa o que és d'un desenvolupador no identificat. Obre
  el Terminal i executa `xattr -cr /Applications/Arbolog.app`, i després torna a obrir Arbolog.
- **Windows**: SmartScreen pot dir que l'editor és desconegut. Tria *Més informació → Executa de
  totes maneres*.
- **Android** et demana que permetis instal·lar aplicacions des del navegador o el gestor de
  fitxers que has fet servir.

## Plataformes

Arbolog és un sol codi fet amb [Tauri](https://tauri.app). macOS, Linux i Android són les
plataformes principals. Hi ha versions per a Windows, però menys provades, i la d'iOS està
prevista.

Per saber quina versió tens, obre [[Ajustos]] (⚙): és a la part de baix.

## Actualitzar

Descarrega i instal·la la versió nova a sobre de l'anterior. Les teves caixes, els ajustos i la
sessió es conserven: viuen fora de l'aplicació.

A Android, la versió 0.9.0 i les anteriors no es poden actualitzar així. Sincronitza les caixes,
desinstal·la Arbolog, cosa que elimina les caixes desades al telèfon, instal·la la versió nova i
torna a clonar-les. A partir d'aquí, cada versió s'instal·la a sobre de l'anterior.

## Compilar des del codi font

Necessites Node 20 o posterior, Rust estable ([rustup](https://rustup.rs)) i els
[requisits de Tauri](https://tauri.app/start/prerequisites/) per a la teva plataforma.

```bash
git clone https://github.com/AstonRendar/arbolog.git
cd arbolog
make install
make dev
```

Següent: [[Caixes]].

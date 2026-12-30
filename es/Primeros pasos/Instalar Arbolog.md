---
title: Instalar Arbolog
translation-of: Getting started/Install Arbolog
---

Descarga el instalador para tu sistema desde la
[última versión](https://github.com/AstonRendar/arbolog/releases/latest) en GitHub.

| Sistema | Archivo | Cómo instalarlo |
|---|---|---|
| macOS (Apple silicon e Intel) | `Arbolog_<versión>_universal.dmg` | Abre el `.dmg` y arrastra Arbolog a *Aplicaciones*. |
| Ubuntu / Debian | `Arbolog_<versión>_amd64.deb` | `sudo apt install ./Arbolog_<versión>_amd64.deb` |
| Fedora / openSUSE | `Arbolog-<versión>-1.x86_64.rpm` | `sudo dnf install ./Arbolog-*.rpm` (o `zypper install`) |
| Otros Linux | `Arbolog_<versión>_amd64.AppImage` | `chmod +x Arbolog_*.AppImage` y ejecútalo. |
| Windows | `Arbolog_<versión>_x64_en-US.msi` o `Arbolog_<versión>_x64-setup.exe` | Ejecuta el instalador. |
| Android (arm64) | `Arbolog_<versión>_android_arm64.apk` | Abre el `.apk` en el móvil y permite instalar aplicaciones de ese origen. |

## El primer arranque

Los instaladores todavía no están firmados, así que cada sistema pide confirmación la primera vez:

- **macOS** dice que la aplicación está dañada o que es de un desarrollador no identificado. Abre
  Terminal, ejecuta `xattr -cr /Applications/Arbolog.app` y vuelve a abrir Arbolog.
- **Windows** SmartScreen puede decir que el editor es desconocido: elige *Más información →
  Ejecutar de todas formas*.
- **Android** te pide que permitas instalar aplicaciones desde el navegador o el gestor de archivos
  que has usado.

## Plataformas

Arbolog es un único código hecho con [Tauri](https://tauri.app). macOS, Linux y Android son las
plataformas principales. Hay versiones para Windows, aunque están menos probadas, e iOS está
previsto.

Para saber qué versión tienes, abre los [[Ajustes]] (⚙): está en **General**.

## Actualizar

Descarga la versión nueva e instálala encima de la anterior. Tus bóvedas, tus ajustes y tu sesión se
conservan: están fuera de la aplicación.

En Android, la versión 0.9.0 y las anteriores no se pueden actualizar así. Sincroniza tus bóvedas,
desinstala Arbolog (eso borra las bóvedas guardadas en el móvil), instala la versión nueva y
vuelve a clonarlas. A partir de ahí, cada versión se instala encima de la anterior.

## Compilar desde el código fuente

Necesitas Node 20 o posterior, Rust estable ([rustup](https://rustup.rs)) y los
[requisitos de Tauri](https://tauri.app/start/prerequisites/) para tu plataforma.

```bash
git clone https://github.com/AstonRendar/arbolog.git
cd arbolog
make install
make dev
```

Siguiente: [[Bóvedas]].

---
title: Install Arbolog
---

Download the installer for your system from the
[latest release](https://github.com/AstonRendar/arbolog/releases/latest) on GitHub.

| System | File | How to install |
|---|---|---|
| macOS (Apple silicon and Intel) | `Arbolog_<version>_universal.dmg` | Open the `.dmg` and drag Arbolog to *Applications*. |
| Ubuntu / Debian | `Arbolog_<version>_amd64.deb` | `sudo apt install ./Arbolog_<version>_amd64.deb` |
| Fedora / openSUSE | `Arbolog-<version>-1.x86_64.rpm` | `sudo dnf install ./Arbolog-*.rpm` (or `zypper install`) |
| Other Linux | `Arbolog_<version>_amd64.AppImage` | `chmod +x Arbolog_*.AppImage`, then run it. |
| Windows | `Arbolog_<version>_x64_en-US.msi` or `Arbolog_<version>_x64-setup.exe` | Run the installer. |
| Android (arm64) | `Arbolog_<version>_android_arm64.apk` | Open the `.apk` on the phone and allow installing apps from that source. |

## The first launch

The installers are not signed yet, so each system asks for confirmation the first time:

- **macOS** says the app is damaged or from an unidentified developer. Open Terminal and
  run `xattr -cr /Applications/Arbolog.app`, then open Arbolog again.
- **Windows** SmartScreen may say the publisher is unknown: choose *More info → Run anyway*.
- **Android** asks you to allow installing apps from the browser or file manager you used.

## Platforms

Arbolog is one codebase built with [Tauri](https://tauri.app). macOS, Linux and Android are
the main platforms. Windows builds are available but less tested, and iOS is planned.

To check which version you have, look at the app's *About* window (on macOS, in the
*Arbolog* menu).

## Updating

Download and install the new release over the old one. Your vaults, settings and sign-in
are kept: they live outside the app.

On Android, version 0.9.0 and earlier cannot be updated that way. Synchronise your vaults,
uninstall Arbolog, which deletes the vaults kept in the phone, install the new version and
clone them again. From then on, each version installs over the previous one.

## Building from source

You need Node 20 or later, stable Rust ([rustup](https://rustup.rs)) and the
[Tauri prerequisites](https://tauri.app/start/prerequisites/) for your platform.

```bash
git clone https://github.com/AstonRendar/arbolog.git
cd arbolog
make install
make dev
```

Next: [[Vaults]].

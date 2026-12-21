---
title: Install Jade
---

Download the installer for your system from the
[latest release](https://github.com/AstonRendar/jade/releases/latest) on GitHub.

| System | File | How to install |
|---|---|---|
| macOS (Apple silicon and Intel) | `Jade_<version>_universal.dmg` | Open the `.dmg` and drag Jade to *Applications*. |
| Ubuntu / Debian | `Jade_<version>_amd64.deb` | `sudo apt install ./Jade_<version>_amd64.deb` |
| Fedora / openSUSE | `Jade-<version>-1.x86_64.rpm` | `sudo dnf install ./Jade-*.rpm` (or `zypper install`) |
| Other Linux | `Jade_<version>_amd64.AppImage` | `chmod +x Jade_*.AppImage`, then run it. |
| Windows | `Jade_<version>_x64_en-US.msi` or `Jade_<version>_x64-setup.exe` | Run the installer. |
| Android (arm64) | `Jade_<version>_android_arm64.apk` | Open the `.apk` on the phone and allow installing apps from that source. |

## The first launch

The installers are not signed yet, so each system asks for confirmation the first time:

- **macOS** says the app is damaged or from an unidentified developer. Open Terminal and
  run `xattr -cr /Applications/Jade.app`, then open Jade again.
- **Windows** SmartScreen may say the publisher is unknown: choose *More info → Run anyway*.
- **Android** asks you to allow installing apps from the browser or file manager you used.

## Platforms

Jade is one codebase built with [Tauri](https://tauri.app). macOS, Linux and Android are
the main platforms. Windows builds are available but less tested, and iOS is planned.

To check which version you have, look at the app's *About* window (on macOS, in the
*Jade* menu).

## Updating

Download and install the new release over the old one. Your vaults, settings and sign-in
are kept: they live outside the app.

## Building from source

You need Node 20 or later, stable Rust ([rustup](https://rustup.rs)) and the
[Tauri prerequisites](https://tauri.app/start/prerequisites/) for your platform.

```bash
git clone https://github.com/AstonRendar/jade.git
cd jade
make install
make dev
```

Next: [[Vaults]].

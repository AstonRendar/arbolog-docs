---
title: Sign in with GitHub
aliases: [GitHub sign-in, Arbolog Notes Sync]
---

Arbolog reaches your repositories on GitHub through **Arbolog Notes Sync**, a GitHub App. You
sign in once on each device and choose exactly which repositories Arbolog may use. Arbolog never
sees your GitHub password.

## Sign in

1. In [[Settings]] (the ⚙ button in the sidebar), or on the **Clone repository** screen,
   choose **Sign in with GitHub**.
2. Arbolog shows a short code. Choose **Copy code**, then **Open GitHub**.
3. On GitHub, paste the code and authorise *Arbolog Notes Sync*.
4. Back in Arbolog, the sign-in completes on its own. Settings now says **Signed in with GitHub**.

If you take too long, the code expires: start again. If you cancel on GitHub, Arbolog says the
sign-in was cancelled.

## Choose which repositories Arbolog may use

The first time, Arbolog cannot reach any repository yet. Choose **Choose repositories on
GitHub** and install the app on your account (or an organisation) with either:

- **Only select repositories**: the ones that hold your notes. This is the safest choice.
- **All repositories**.

Back in Arbolog, choose **Reload**. The repositories you picked appear in the clone list,
marked **Private** when they are. Arbolog can reach no other repository.

You can add or remove repositories at any time from the same link, or from *GitHub →
Settings → Applications → Installed GitHub Apps → Arbolog Notes Sync → Configure*.

## What the app may do

*Arbolog Notes Sync* asks for one permission: **Contents: read and write** on the
repositories you choose. It cannot see issues, pull requests, settings or any repository
you did not select.

Its tokens expire after a few hours, and Arbolog renews them in the background. They are kept
in your system's credential store (Keychain on macOS, the Secret Service on Linux,
Credential Manager on Windows, the Keystore on Android), never in the vault.

## Sign out

In [[Settings]], choose **Sign out**. Arbolog forgets the tokens on this device. To revoke
access on every device, uninstall or revoke *Arbolog Notes Sync* in GitHub's settings.

If GitHub stops accepting the renewal (for example, after you revoke the app), Arbolog deletes
the session and asks you to sign in again at the next sync.

## Without the GitHub App

You can also paste a personal access token instead, or use a host other than GitHub: see
[[Other Git hosts and tokens]].

---
title: Troubleshooting
aliases: [Errors, FAQ, Problems]
---

## Error messages

| Message | What to do |
|---|---|
| *The repository needs a token. Add one in Settings.* | [[Sign in with GitHub]], or paste a token ([[Other Git hosts and tokens]]). |
| *The repository did not let Arbolog in. …* | Choose **Give access on GitHub** and add the repository to *Arbolog Notes Sync*'s list. If it is already there, the access expired or was revoked: sign in again ([[Sign in with GitHub#Choose which repositories Arbolog may use]]). |
| *The repository cannot be reached. Check your connection.* | You are offline or the host is down. Your edits are safe; Arbolog tries again at the next sync. |
| *Another device kept changing the repository. Try again.* | Several devices pushed at the same time. Choose **Sync now** again. |
| *“…” is larger than 100 MB and cannot be synchronised.* | Move that file out of the vault, or add it to `.gitignore`. GitHub refuses files over 100 MB. |
| *This vault is not versioned yet.* | [[Vaults#Save a vault to GitHub\|Save it to GitHub]], or use **Version this folder** in [[Settings]]. |
| *“…” is not a repository address Arbolog can use.* | Use the HTTPS address of the repository, such as `https://github.com/me/notes.git`. |
| *The system keychain is not available.* | On Linux, install and unlock a Secret Service keyring (GNOME Keyring or KWallet). |
| *The sign-in code expired. Start again.* | Choose **Sign in with GitHub** again and enter the new code sooner. |
| *GitHub sign-in was cancelled.* | Authorisation was refused on GitHub. Start again and choose *Authorize*. |
| *The vault folder no longer exists.* | The folder was moved or deleted. Open it from its new place, or clone it again. |
| *This base is not valid: …* | The `.base` file has a YAML or expression error; the message says where. Choose **Edit file** to correct it ([[Bases]], [[Base formulas and filters]]). |
| *The properties block is not valid YAML; edit it as text.* | Fix the YAML at the top of the note, for example a missing space after `:` or an unclosed quote. |

## Questions

### I don't see my repository when cloning

Arbolog only sees the repositories you allowed *Arbolog Notes Sync* to reach. Choose **Choose
repositories on GitHub**, add it, then **Reload**.

### A note appeared with "(conflict …)" in its name

Two devices changed the same note. Nothing was lost: see [[Conflicts]] to merge them.

### My edits are not on my other device

Check the sync status at the bottom of the sidebar on both devices. If it says *pending*,
choose **Sync now**. If it says *local only*, the vault has no remote:
[[Vaults#Save a vault to GitHub|save it to GitHub]]. If uploading is set to *When I press the
button*, your edits wait until you choose **Upload changes**
([[How sync works#Automatically or by hand]]).

### macOS says Arbolog is damaged

The app is not signed yet. Run `xattr -cr /Applications/Arbolog.app` in Terminal and open it
again ([[Install Arbolog]]).

### Links broke after I moved notes

Links are updated only when you rename or move notes inside Arbolog (or Obsidian). Fix them
by renaming the notes back, then moving them in Arbolog.

### I deleted a note by mistake

Look in the system trash or the vault's `.trash` folder, depending on the
[[Files and folders#Deleted files|Deleted files]] setting. Recent versions are also in
**File recovery**, and synchronised versions in the repository ([[Note history]]).

## Report a problem

When Arbolog fails in a way you cannot solve, the message has a **Report the error** button. It
opens an issue on GitHub already filled in with Arbolog's version, your system and the technical
code of the error. Tell what you were doing, review it and send it: you need a GitHub account, and
the issue is public.

Arbolog sends nothing on its own, and the report never includes your notes, their names or your
folders.

For anything else, [open an issue](https://github.com/AstonRendar/arbolog/issues) with your
system, Arbolog's version and the steps to reproduce it.

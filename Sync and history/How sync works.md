---
title: How sync works
aliases: [Sync, Synchronisation]
---

Every vault is a Git repository. Arbolog turns your edits into commits and exchanges them
with the remote repository (usually on GitHub), so every device ends up with the same
notes. You never have to run Git yourself.

## When Arbolog synchronises

- **Automatically**, every 5 minutes by default. Change the interval in [[Settings]]
  (*Sync every … minutes*); `0` turns automatic sync off.
- **On demand**, with **Sync now** at the bottom of the sidebar, `Cmd/Ctrl+S`, or the
  *Sync now* command.

Edits are saved to disk 600 ms after you stop typing, whether or not a sync follows.

## Automatically or by hand

**Upload changes** in [[Settings]] decides when your edits leave this device:

- **Automatically** (the default): every sync uploads them. Arbolog describes each version from
  what changed, such as `Update Home, Glossary and 3 more`. To mark an important moment, choose
  **Name this version** (the tag at the bottom of the sidebar) and say what you have done.
- **When I press the button**: your edits wait until you choose **Upload changes**. Arbolog asks
  *What have you done?* and uses your answer as the description; leave it empty to let Arbolog
  describe the changes. Changes from your other devices still arrive on their own, but only
  while you have nothing pending.

The descriptions are what you see in the [[Note history]] and on GitHub.

## What a sync does

1. **Saves** pending edits in every open window.
2. **Commits** everything that changed (new, edited, renamed and deleted files), with your
   description or one made from the changes. The device is named below it. Files listed in
   `.gitignore` are left out.
3. **Fetches** the branch from the remote.
4. **Merges**: if only one side changed, Arbolog moves to the newest version. If both did, it
   merges them in a commit called `Merge remote changes`. When both sides changed the same
   note, Arbolog keeps both versions: see [[Conflicts]].
5. **Pushes** the result. If another device pushed in the meantime, Arbolog goes back to
   step 3, up to three times.
6. **Refreshes** every open note that changed.

The descriptions Arbolog writes and conflict file names are always in English, whatever the language of
the app, so every device writes the same names.

## The sync status

At the bottom of the sidebar:

- **N pending**: files changed since the last commit.
- **local only**: the vault has no remote, so syncs only commit on this device.
- **Not versioned**: the vault is not a Git repository yet.
- **Save to GitHub**, in both cases: see [[Vaults#Save a vault to GitHub]].
- **The branch name**, such as *main*: the current branch. Click it to [[Branches|switch branch]].
- **Syncing…** while a sync runs.

## What Arbolog never does

- Never force-pushes, rewrites history, resets or discards your changes.
- Never writes `<<<<<<<` conflict markers into your notes.
- Never pushes a file larger than 100 MB (GitHub's limit): the sync stops and names the
  file, so you can move it out of the vault.

## Errors

- **Authentication** errors (no token, token rejected) stop the sync at once: sign in
  again or fix the token ([[Sign in with GitHub]], [[Other Git hosts and tokens]]).
- **Network** errors fail this sync only. Arbolog tries again at the next interval, and your
  edits are safe on disk and in local commits meanwhile.

See [[Troubleshooting]] for every message.

## Notes changed outside Arbolog

Arbolog watches the vault folder. If another app (or a sync) changes an open note and you
have no unsaved edits, the editor reloads it. If you were in the middle of typing, your
edits win and are saved over the file; the other version is still in the
[[Note history]] if it had been committed.

## Who the commits are from

Arbolog uses the Git identity configured for the repository or for your user
(`git config user.name` and `user.email`). Without one, commits are signed
`Arbolog <arbolog@localhost>`.

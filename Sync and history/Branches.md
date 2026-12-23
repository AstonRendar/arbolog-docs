---
title: Branches
---

A vault syncs one branch of its repository. When you [[Vaults|clone a repository]] that has
several, Arbolog asks which one you want; otherwise it uses the default one, usually `main`.
You can switch to another branch later, for instance to keep a separate set of notes or to
try a reorganisation without touching the main notes.

If notes or whole sections seem to be missing on a device, check its branch first: it may
be on an older one.

## Switch branch

Click the branch name (**⎇ main**) at the bottom of the sidebar, or run *Choose branch*
from the [[Command palette and hotkeys|command palette]]. The list shows the local and
remote branches, refreshed from the remote when it can be reached. Pick one, or type a
name to filter.

When you switch:

1. Pending edits are saved and committed on the current branch first.
2. Arbolog checks out the other branch. A remote branch you have never used on this device is
   created locally and set to track the remote one.

From then on, syncs commit to, pull and push that branch.

## Good to know

- The branch is chosen **per device** and is not stored in the vault: your phone can stay
  on `main` while your laptop works on another branch.
- Arbolog does not create, merge or delete branches. Do that with Git or on GitHub; Arbolog
  sees the result at the next sync.

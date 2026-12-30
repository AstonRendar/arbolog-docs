---
title: Other Git hosts and tokens
aliases: [Personal access token, Token, GitLab]
---

[[Sign in with GitHub]] is the easiest way to use GitHub. You can also use a token you
create yourself, on GitHub or on any other Git host reachable over HTTPS: GitLab,
Bitbucket, Gitea, Forgejo or your own server.

## Use a token

1. Create a token on your host with read and write access to the repository's contents.
   On GitHub, a *fine-grained personal access token* limited to your notes repository,
   with *Contents: Read and write*, is enough.
2. In [[Settings]] → **GitHub**, paste it into **Or paste a GitHub token** and choose **Save token**.

Arbolog checks the token and stores it in the system's credential store. Settings then says a
token is stored: type a new one to replace it, or choose **Remove token** to delete it.

Arbolog sends the token as the password, with the user name `x-access-token`. Hosts that
accept a token whatever the user name (GitHub and GitLab do) work this way.

## Repository addresses

- Use the **HTTPS** address, such as `https://gitlab.com/me/notes.git`.
- An **SSH** address (`git@github.com:me/notes.git`) is also accepted: Arbolog keeps it in the
  repository's settings but talks to the host over HTTPS. SSH keys are not used.
- A public repository needs no token to clone, only to push.
- A local folder (`file:///path/to/repo.git`) works as a remote too.

## One token per device

The token, like the GitHub sign-in, belongs to the device, not to the vault: it is used for
every vault you open on that device. Each device needs its own sign-in or token.

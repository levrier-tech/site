---
title: Install Lévrier at home
description: Preparing a Linux machine and checking that it has what it takes. This guide grows as the installer does.
address: install
order: 1
stage: preview
updated: 2026-12-03
---

> **Where this guide stands.** Lévrier’s installer is called `starting-box` and it is being built. Today it can do one thing: say whether a machine has what it takes. It does not install anything yet. So this guide stops at that check; it will grow with each step the installer learns.

## What you need

A Linux machine that can stay on: a mini PC, an old laptop, a server. And a way to open a terminal on it, with administrator rights.

The installer checks the following by itself:

- a 64-bit processor, x86 or ARM, with at least 2 cores;
- 2 GB of memory;
- 10 GB free where the data will live;
- systemd, and control groups (cgroups) v2;
- the `curl`, `sha256sum` and `systemctl` commands;
- a TPM 2.0 chip, only if you ask for the machine to unlock with nobody in front of it.

The first three are floors, not recommendations: they are those of [k3s](https://k3s.io), the small Kubernetes the installation will rest on.

The installer installs no package on your system. If something is missing, it says so, says how to get it, and stops: the choice stays yours.

## Build the installer

There is no release to download yet: the installer is built from its source code. You need `git` and Rust 1.85 or newer. On Debian and Ubuntu:

```sh
sudo apt install git cargo
```

Then:

```sh
git clone https://github.com/levrier-tech/starting-box.git
cd starting-box/installer
cargo build --release
```

The program is then at `target/release/starting-box`.

These commands, and the ones that follow, were replayed on 3 December 2026 on blank systems, Ubuntu 26.04 and Debian 13.

## Write the configuration

Everything the installer decides about a machine is written in one file, which it reads from `/etc/starting-box/config.toml` by default. Start from the example that comes with the code:

```sh
sudo install -D -m 644 ../docs/examples/config.toml /etc/starting-box/config.toml
```

It holds two settings:

```toml
data_dir = "/var/lib/starting-box"

[unlock]
provider = "none"
```

- `data_dir` is the one directory where all data will live. Give an absolute path. It can sit on a dedicated disk or partition, and does not need to exist yet.
- `provider`, under `[unlock]`, says how the machine will get its keys back after a restart with nobody present: `"none"` will keep them on the disk as they are, `"tpm"` will seal them with the machine’s TPM 2.0 chip. Today this setting only decides whether the check looks for a TPM chip.

To edit the file:

```sh
sudoedit /etc/starting-box/config.toml
```

A setting the installer does not know is refused: a typo does not go unnoticed.

## Check the machine

```sh
./target/release/starting-box check
```

The check changes nothing on the machine: run it as often as you like. Each line says what is expected and, in brackets, what was found. For example, on a machine where `curl` is missing:

```text
Checking this machine for /etc/starting-box/config.toml

  ok       64-bit x86 or ARM processor (x86_64)
  ok       2 processor cores (4)
  ok       2 GB of memory (7.7 GB)
  ok       systemd as the service manager (running)
  ok       control groups v2 (cpu, cpuset, memory, pids)
  ok       10 GB free for the data (212.4 GB free for /var/lib/starting-box, to be created in /var/lib)
  MISSING  the `curl` command (not found)
           Install it: `sudo apt install curl`.
  ok       the `sha256sum` command (found)
  ok       the `systemctl` command (found)

1 requirement is not met. Nothing was changed on this machine.
```

The command exits with `0` when everything is there, `1` when something is missing, and `2` when the configuration or the command line cannot be understood.

To read another file than the default one:

```sh
./target/release/starting-box check --config path/to/config.toml
```

## What comes next

The installation itself does not exist yet. Here is what is planned, in order; nothing in this list is done:

1. install a first machine, Lévrier’s own, with every step written in the installer;
2. replay the whole installation on a blank machine, automatically, at every change;
3. only then: the interactive mode, which asks only what the file does not answer, and a single command to run from this page.

The [full plan](https://github.com/levrier-tech/starting-box/blob/main/docs/design.md) is in the installer’s repository.

Something does not go as described here? [Open an issue](https://github.com/levrier-tech/starting-box/issues): that is exactly what this guide wants to know.

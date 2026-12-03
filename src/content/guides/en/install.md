---
title: Install Lévrier at home
description: What a machine needs to host Lévrier. The installation itself does not exist yet, and this guide grows as it does.
address: install
section: selfhost
order: 1
stage: preview
updated: 2026-12-03
---

> **Where this guide stands.** Lévrier’s installer is called `starting-box` and it is being built: it does not install anything yet, and there is no release of it to download. So this guide only says what your machine will need. The steps of the installation will be added one by one, as they come to exist.

## The hardware, at least

A machine that can stay on: a mini PC, an old laptop, a server.

- **Processor**: 64-bit, x86 or ARM, with at least 2 cores.
- **Memory**: 2 GB.
- **Disk**: 10 GB free where the data will live. It can be a dedicated disk or partition.

These are floors, not recommendations: those of [k3s](https://docs.k3s.io/installation/requirements), the small Kubernetes the installation will rest on. Lévrier’s services will need room on top of that.

## What the machine must support

- **Linux, booted by [systemd](https://systemd.io/).** A container or a WSL session without systemd will not do.
- **Control groups v2** ([cgroups v2](https://docs.kernel.org/admin-guide/cgroup-v2.html)), with the `cpu`, `cpuset`, `memory` and `pids` controllers.
- **A [TPM 2.0](https://trustedcomputinggroup.org/resource/tpm-library-specification/) chip**, optional: only if you want the machine to get its keys back by itself after a restart, with nobody in front of it. It is often enabled in the firmware, under the name fTPM or PTT.

## The software to install

The installer installs no package on your system: it checks that these commands are there, says what is missing, and stops. How you install them stays your choice.

- [`curl`](https://curl.se/download.html);
- `sha256sum`, which comes with [GNU coreutils](https://www.gnu.org/software/coreutils/);
- `systemctl`, which comes with [systemd](https://systemd.io/).

The aim is to ask nothing else of your system: no Kubernetes, no Docker, no database to install yourself. k3s is a single file, which the installer will put in place, and everything else will run inside it.

## What comes next

The installation itself does not exist yet. Here is what is planned, in order; nothing in this list is done:

1. an installer to download, with nothing to compile on your machine;
2. the installation of a first machine, Lévrier’s own, with every step written in the installer;
3. the whole installation replayed on a blank machine, automatically, at every change;
4. only then: the interactive mode, which asks only what is still unanswered, and a single command to run from this page.

The [full plan](https://github.com/levrier-tech/starting-box/blob/main/docs/design.md) is in the installer’s repository.

A question, something missing from this page? [Open an issue](https://github.com/levrier-tech/starting-box/issues).

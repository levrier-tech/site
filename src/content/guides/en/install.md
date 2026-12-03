---
title: Install Lévrier at home
description: What a machine needs to host Lévrier. The installation itself will come later.
address: install
section: selfhost
order: 1
stage: preview
updated: 2026-12-03
---

> **The installation is not available yet.** This page says what your machine will need. The steps of the installation will be added as soon as they exist.

## The hardware, at least

A machine that can stay on: a mini PC, an old laptop, a server.

- **Processor**: 64-bit, x86 or ARM, with at least 2 cores.
- **Memory**: 2 GB.
- **Disk**: 10 GB free where the data will live. It can be a dedicated disk or partition.

These are the minimums of [k3s](https://docs.k3s.io/installation/requirements), the small Kubernetes that will run Lévrier. Lévrier’s services will need room on top of that.

## What the machine must support

- **Linux, booted by [systemd](https://systemd.io/).** A container or a WSL session without systemd will not do.
- **Control groups v2** ([cgroups v2](https://docs.kernel.org/admin-guide/cgroup-v2.html)), with the `cpu`, `cpuset`, `memory` and `pids` controllers.
- **A [TPM 2.0](https://trustedcomputinggroup.org/resource/tpm-library-specification/) chip**, optional: only if you want the machine to get its keys back by itself after a restart, with nobody in front of it. It is often enabled in the firmware, under the name fTPM or PTT.

## The software to install

Three commands must be present on the machine:

- [`curl`](https://curl.se/download.html);
- `sha256sum`, which comes with [GNU coreutils](https://www.gnu.org/software/coreutils/);
- `systemctl`, which comes with [systemd](https://systemd.io/).

Nothing else: Kubernetes, Lévrier’s services and their data will be put in place by the installation.

Before it touches anything, the installation will check every point of this page and tell you what is missing.

## What comes next

What is planned: an installation in a single command, given on this page. It will ask where to keep the data, and can be run again safely.

The [installer’s repository](https://github.com/levrier-tech/starting-box) shows where the work stands. A question, something missing from this page? [Open an issue](https://github.com/levrier-tech/starting-box/issues).

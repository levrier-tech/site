---
title: Installer Lévrier chez soi
description: Ce qu’il faut à une machine pour héberger Lévrier. L’installation elle-même arrivera plus tard.
address: installer
section: selfhost
order: 1
stage: preview
updated: 2026-12-03
---

> **L’installation n’est pas encore disponible.** Cette page dit ce qu’il faudra à votre machine. Les étapes de l’installation s’y ajouteront dès qu’elles existeront.

## Le matériel, au minimum

Une machine qui peut rester allumée : un mini PC, un ancien portable, un serveur.

- **Processeur** : 64 bits, x86 ou ARM, avec au moins 2 cœurs.
- **Mémoire** : 2 Go.
- **Disque** : 10 Go libres à l’endroit où vivront les données. Ce peut être un disque ou une partition dédiés.

Ce sont les minimums de [k3s](https://docs.k3s.io/installation/requirements), le Kubernetes léger qui fera tourner Lévrier. Les services de Lévrier demanderont de la place en plus.

## Ce que la machine doit prendre en charge

- **Linux, démarré par [systemd](https://systemd.io/).** Un conteneur ou une session WSL sans systemd ne convient pas.
- **Les groupes de contrôle en version 2** ([cgroups v2](https://docs.kernel.org/admin-guide/cgroup-v2.html)), avec les contrôleurs `cpu`, `cpuset`, `memory` et `pids`.
- **Une puce [TPM 2.0](https://trustedcomputinggroup.org/resource/tpm-library-specification/)**, en option : seulement si vous voulez que la machine retrouve ses clés seule après un redémarrage, sans personne devant. Elle s’active souvent dans le micrologiciel, sous le nom fTPM ou PTT.

## Les logiciels à installer

Trois commandes doivent être présentes sur la machine :

- [`curl`](https://curl.se/download.html) ;
- `sha256sum`, fourni par [GNU coreutils](https://www.gnu.org/software/coreutils/) ;
- `systemctl`, fourni par [systemd](https://systemd.io/).

Rien d’autre : Kubernetes, les services de Lévrier et leurs données seront mis en place par l’installation.

Avant de toucher à quoi que ce soit, l’installation vérifiera tous les points de cette page et vous dira ce qui manque.

## La suite

Ce qui est prévu : une installation en une seule commande, donnée sur cette page. Elle demandera où ranger les données, et pourra être relancée sans risque.

Le [dépôt de l’installeur](https://github.com/levrier-tech/starting-box) montre où en est le travail, en anglais. Une question, un oubli dans cette page ? [Ouvrez un ticket](https://github.com/levrier-tech/starting-box/issues).

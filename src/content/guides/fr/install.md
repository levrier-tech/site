---
title: Installer Lévrier chez soi
description: Ce qu’il faut à une machine pour accueillir Lévrier. L’installation elle-même n’existe pas encore, ce guide s’allonge à mesure qu’elle avance.
address: installer
section: selfhost
order: 1
stage: preview
updated: 2026-12-03
---

> **Où en est ce guide.** L’installeur de Lévrier s’appelle `starting-box` et il est en construction : il n’installe encore rien, et il n’en existe pas de version à télécharger. Ce guide dit donc seulement ce qu’il faudra à votre machine. Les étapes de l’installation s’y ajouteront une à une, quand elles existeront.

## Le matériel, au minimum

Une machine qui peut rester allumée : un mini PC, un ancien portable, un serveur.

- **Processeur** : 64 bits, x86 ou ARM, avec au moins 2 cœurs.
- **Mémoire** : 2 Go.
- **Disque** : 10 Go libres à l’endroit où vivront les données. Ce peut être un disque ou une partition dédiés.

Ce sont des planchers, pas des recommandations : ceux de [k3s](https://docs.k3s.io/installation/requirements), le Kubernetes léger sur lequel l’installation reposera. Les services de Lévrier demanderont de la place en plus.

## Ce que la machine doit prendre en charge

- **Linux, démarré par [systemd](https://systemd.io/).** Un conteneur ou une session WSL sans systemd ne convient pas.
- **Les groupes de contrôle en version 2** ([cgroups v2](https://docs.kernel.org/admin-guide/cgroup-v2.html)), avec les contrôleurs `cpu`, `cpuset`, `memory` et `pids`.
- **Une puce [TPM 2.0](https://trustedcomputinggroup.org/resource/tpm-library-specification/)**, en option : seulement si vous voulez que la machine retrouve ses clés seule après un redémarrage, sans personne devant. Elle s’active souvent dans le micrologiciel, sous le nom fTPM ou PTT.

## Les logiciels à installer

L’installeur n’installe aucun paquet sur votre système : il vérifie que ces commandes sont là, dit ce qui manque, et s’arrête. Le choix de la façon de les installer reste le vôtre.

- [`curl`](https://curl.se/download.html) ;
- `sha256sum`, fourni par [GNU coreutils](https://www.gnu.org/software/coreutils/) ;
- `systemctl`, fourni par [systemd](https://systemd.io/).

Le but est de ne rien demander d’autre à votre système : ni Kubernetes, ni Docker, ni base de données à installer vous-même. k3s tient dans un seul fichier, que l’installeur mettra en place, et tout le reste tournera dedans.

## La suite

L’installation elle-même n’existe pas encore. Voici ce qui est prévu, dans l’ordre ; rien de cette liste n’est fait :

1. un installeur à télécharger, sans rien à compiler sur votre machine ;
2. l’installation d’une première machine, celle de Lévrier, chaque étape étant écrite dans l’installeur ;
3. toute l’installation rejouée sur une machine vierge, automatiquement, à chaque changement ;
4. ensuite seulement : le mode interactif, qui ne pose que les questions restées sans réponse, et une commande unique à lancer depuis cette page.

Le [plan complet](https://github.com/levrier-tech/starting-box/blob/main/docs/design.md) est dans le dépôt de l’installeur, en anglais.

Une question, un oubli dans cette page ? [Ouvrez un ticket](https://github.com/levrier-tech/starting-box/issues).

---
title: Installer Lévrier chez soi
description: Préparer une machine Linux et vérifier qu’elle a ce qu’il faut. Ce guide s’allonge à mesure que l’installeur avance.
address: installer
order: 1
stage: preview
updated: 2026-12-03
---

> **Où en est ce guide.** L’installeur de Lévrier s’appelle `starting-box` et il est en construction. Aujourd’hui, il sait faire une seule chose : dire si une machine a ce qu’il faut. Il n’installe encore rien. Ce guide s’arrête donc à cette vérification ; il s’allongera à chaque étape que l’installeur apprendra.

## Ce qu’il vous faut

Une machine sous Linux qui peut rester allumée : un mini PC, un ancien portable, un serveur. Et de quoi y ouvrir un terminal, avec les droits d’administration.

L’installeur vérifie lui-même les points suivants :

- un processeur 64 bits, x86 ou ARM, avec au moins 2 cœurs ;
- 2 Go de mémoire ;
- 10 Go libres à l’endroit où vivront les données ;
- systemd, et les groupes de contrôle (cgroups) en version 2 ;
- les commandes `curl`, `sha256sum` et `systemctl` ;
- une puce TPM 2.0, seulement si vous demandez que la machine se déverrouille sans personne devant.

Les trois premiers sont des planchers, pas des recommandations : ce sont ceux de [k3s](https://k3s.io), le Kubernetes léger sur lequel l’installation reposera.

L’installeur n’installe aucun paquet sur votre système. S’il manque quelque chose, il le dit, indique comment l’obtenir, et s’arrête : le choix reste le vôtre.

## Construire l’installeur

Il n’existe pas encore de version à télécharger : l’installeur se construit depuis son code source. Il vous faut `git` et Rust 1.85 ou plus récent. Sur Debian et Ubuntu :

```sh
sudo apt install git cargo
```

Puis :

```sh
git clone https://github.com/levrier-tech/starting-box.git
cd starting-box/installer
cargo build --release
```

Le programme se trouve ensuite dans `target/release/starting-box`.

Ces commandes, et celles de la suite, ont été rejouées le 3 décembre 2026 sur des systèmes vierges, Ubuntu 26.04 et Debian 13.

## Écrire la configuration

Tout ce que l’installeur décide pour une machine tient dans un seul fichier, qu’il lit par défaut à `/etc/starting-box/config.toml`. Partez de l’exemple fourni avec le code :

```sh
sudo install -D -m 644 ../docs/examples/config.toml /etc/starting-box/config.toml
```

Il contient deux réglages :

```toml
data_dir = "/var/lib/starting-box"

[unlock]
provider = "none"
```

- `data_dir` est le seul dossier où vivront toutes les données. Donnez un chemin absolu. Il peut se trouver sur un disque ou une partition dédiés, et n’a pas besoin d’exister déjà.
- `provider`, sous `[unlock]`, dit comment la machine retrouvera ses clés après un redémarrage sans personne devant : `"none"` les laissera telles quelles sur le disque, `"tpm"` les scellera avec la puce TPM 2.0 de la machine. Aujourd’hui, ce réglage décide seulement si la vérification cherche une puce TPM.

Pour modifier le fichier :

```sh
sudoedit /etc/starting-box/config.toml
```

Un réglage que l’installeur ne connaît pas est refusé : une faute de frappe ne passe pas inaperçue.

## Vérifier la machine

```sh
./target/release/starting-box check
```

La vérification ne change rien sur la machine : relancez-la autant de fois que vous voulez. Chaque ligne dit ce qui est attendu et, entre parenthèses, ce qui a été trouvé. Par exemple, sur une machine où il manque `curl` :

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

Les messages de l’installeur sont en anglais pour l’instant.

La commande se termine avec le code `0` quand tout est là, `1` quand il manque quelque chose, et `2` quand la configuration ou la ligne de commande n’est pas comprise.

Pour lire un autre fichier que celui par défaut :

```sh
./target/release/starting-box check --config chemin/vers/config.toml
```

## La suite

L’installation elle-même n’existe pas encore. Voici ce qui est prévu, dans l’ordre ; rien de cette liste n’est fait :

1. installer une première machine, celle de Lévrier, chaque étape étant écrite dans l’installeur ;
2. rejouer toute l’installation sur une machine vierge, automatiquement, à chaque changement ;
3. ensuite seulement : le mode interactif, qui ne pose que les questions auxquelles le fichier ne répond pas, et une commande unique à lancer depuis cette page.

Le [plan complet](https://github.com/levrier-tech/starting-box/blob/main/docs/design.md) est dans le dépôt de l’installeur, en anglais.

Quelque chose ne se passe pas comme décrit ici ? [Ouvrez un ticket](https://github.com/levrier-tech/starting-box/issues) : c’est exactement ce que ce guide cherche à savoir.

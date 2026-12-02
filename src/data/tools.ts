// The tools of Lévrier: the two that open with the service, and the ideas
// visitors vote on. Plain data with no import, because the Worker reads it
// too (worker/api.ts accepts a vote only for an id listed here).
//
// An id is stored with every vote: never rename or reuse one. To withdraw an
// idea, remove it here; its votes stay in the database and stop being counted.

export type Locale = "fr" | "en";

export type Localized = Record<Locale, string>;

export type CategoryId =
  "web" | "talk" | "culture" | "notes" | "devices" | "daily" | "dev";

export interface Category {
  id: CategoryId;
  name: Localized;
}

export interface LaunchTool {
  id: string;
  name: Localized;
  text: Localized;
  /** The apps the tool works with, shown as they are named by their makers. */
  apps: string[];
}

export interface Idea {
  id: string;
  category: CategoryId;
  name: Localized;
  text: Localized;
}

/** How many ideas one person may vote for. */
export const MAX_VOTES = 3;

export const LAUNCH_TOOLS: LaunchTool[] = [
  {
    id: "browser",
    name: { fr: "Navigateur", en: "Browser" },
    text: {
      fr: "Vos onglets, vos marque-pages et votre historique vous suivent d’un appareil à l’autre.",
      en: "Your tabs, bookmarks and history follow you from one device to the next.",
    },
    apps: ["Firefox", "Zen"],
  },
  {
    id: "podcasts",
    name: { fr: "Podcasts", en: "Podcasts" },
    text: {
      fr: "Vos abonnements et l’épisode en cours, là où vous les avez laissés.",
      en: "Your subscriptions and the episode you were on, right where you left them.",
    },
    apps: ["gPodder", "AntennaPod"],
  },
];

export const CATEGORIES: Category[] = [
  { id: "web", name: { fr: "Sur le web", en: "On the web" } },
  { id: "talk", name: { fr: "Échanger", en: "Staying in touch" } },
  {
    id: "culture",
    name: { fr: "Lire, écouter, regarder", en: "Read, listen, watch" },
  },
  { id: "notes", name: { fr: "Notes et fichiers", en: "Notes and files" } },
  { id: "devices", name: { fr: "Appareils", en: "Devices" } },
  { id: "daily", name: { fr: "Au quotidien", en: "Everyday life" } },
  { id: "dev", name: { fr: "Pour coder", en: "For coding" } },
];

export const IDEAS: Idea[] = [
  // -- On the web -------------------------------------------------------------
  {
    id: "passwords",
    category: "web",
    name: { fr: "Mots de passe", en: "Passwords" },
    text: {
      fr: "Un coffre par identité, compatible avec les applis Bitwarden.",
      en: "One vault per identity, compatible with the Bitwarden apps.",
    },
  },
  {
    id: "chromium-browsers",
    category: "web",
    name: { fr: "Brave et Chromium", en: "Brave and Chromium" },
    text: {
      fr: "Le même suivi du navigateur, pour qui n’est pas sur Firefox.",
      en: "The same browser tool, for those who are not on Firefox.",
    },
  },
  {
    id: "rss",
    category: "web",
    name: { fr: "Flux RSS", en: "RSS feeds" },
    text: {
      fr: "Vos abonnements et vos articles lus, dans tous vos lecteurs.",
      en: "Your subscriptions and read articles, in every reader you use.",
    },
  },
  {
    id: "read-later",
    category: "web",
    name: { fr: "Lire plus tard", en: "Read later" },
    text: {
      fr: "Un article mis de côté sur le téléphone, lu sur l’ordinateur.",
      en: "An article saved on your phone, read on your computer.",
    },
  },
  {
    id: "email-aliases",
    category: "web",
    name: { fr: "Alias e-mail", en: "Email aliases" },
    text: {
      fr: "Une adresse différente pour chaque site, qui arrive dans votre boîte.",
      en: "A different address for every website, all landing in your inbox.",
    },
  },
  {
    id: "private-search",
    category: "web",
    name: { fr: "Recherche sans pistage", en: "Search without tracking" },
    text: {
      fr: "Un moteur de recherche qui ne dresse pas votre profil.",
      en: "A search engine that builds no profile of you.",
    },
  },
  {
    id: "ad-blocking",
    category: "web",
    name: { fr: "Blocage des pubs", en: "Ad blocking" },
    text: {
      fr: "Publicités et pisteurs filtrés sur tous vos appareils, même hors de chez vous.",
      en: "Ads and trackers filtered on all your devices, even away from home.",
    },
  },
  {
    id: "video-subscriptions",
    category: "web",
    name: { fr: "Abonnements vidéo", en: "Video subscriptions" },
    text: {
      fr: "Suivre vos chaînes YouTube sans compte Google.",
      en: "Follow your YouTube channels without a Google account.",
    },
  },
  // -- Staying in touch -------------------------------------------------------
  {
    id: "bridged-chats",
    category: "talk",
    name: { fr: "Messageries reliées", en: "Bridged messengers" },
    text: {
      fr: "Écrire depuis Signal à quelqu’un qui est sur WhatsApp.",
      en: "Write from Signal to someone who is on WhatsApp.",
    },
  },
  {
    id: "contacts",
    category: "talk",
    name: { fr: "Contacts", en: "Contacts" },
    text: {
      fr: "Un carnet d’adresses par identité, sur le téléphone et l’ordinateur.",
      en: "One address book per identity, on your phone and your computer.",
    },
  },
  {
    id: "calendar",
    category: "talk",
    name: { fr: "Agenda", en: "Calendar" },
    text: {
      fr: "Vos calendriers perso et pro, séparés mais visibles ensemble.",
      en: "Your personal and work calendars, kept apart yet seen together.",
    },
  },
  {
    id: "tasks",
    category: "talk",
    name: { fr: "Tâches", en: "Tasks" },
    text: {
      fr: "Vos listes de choses à faire, d’une appli à l’autre.",
      en: "Your to-do lists, from one app to another.",
    },
  },
  {
    id: "email",
    category: "talk",
    name: { fr: "E-mail", en: "Email" },
    text: {
      fr: "Une boîte aux lettres par identité.",
      en: "One mailbox per identity.",
    },
  },
  {
    id: "fediverse",
    category: "talk",
    name: { fr: "Compte Mastodon", en: "Mastodon account" },
    text: {
      fr: "Une présence sur le Fediverse pour chaque identité.",
      en: "A place on the Fediverse for each identity.",
    },
  },
  {
    id: "push-notifications",
    category: "talk",
    name: {
      fr: "Notifications sans Google",
      en: "Notifications without Google",
    },
    text: {
      fr: "Les notifications de vos applis, sans passer par Google.",
      en: "Your apps’ notifications, without going through Google.",
    },
  },
  // -- Read, listen, watch ----------------------------------------------------
  {
    id: "audiobooks",
    category: "culture",
    name: { fr: "Livres audio", en: "Audiobooks" },
    text: {
      fr: "Reprendre un livre là où vous l’avez laissé, sur un autre appareil.",
      en: "Pick a book up where you left it, on another device.",
    },
  },
  {
    id: "reading-progress",
    category: "culture",
    name: { fr: "Liseuse", en: "E-reader" },
    text: {
      fr: "La page où vous en êtes, de la liseuse au téléphone.",
      en: "The page you are on, from your e-reader to your phone.",
    },
  },
  {
    id: "ebooks",
    category: "culture",
    name: { fr: "Bibliothèque de livres", en: "Book library" },
    text: {
      fr: "Vos livres numériques, sur tous vos appareils.",
      en: "Your e-books, on all your devices.",
    },
  },
  {
    id: "music",
    category: "culture",
    name: { fr: "Musique", en: "Music" },
    text: {
      fr: "Votre discothèque en streaming, depuis vos propres fichiers.",
      en: "Your music collection, streamed from your own files.",
    },
  },
  {
    id: "listening-history",
    category: "culture",
    name: { fr: "Historique d’écoute", en: "Listening history" },
    text: {
      fr: "Ce que vous écoutez, gardé pour vous plutôt que par une plateforme.",
      en: "What you listen to, kept by you rather than by a platform.",
    },
  },
  {
    id: "watch-progress",
    category: "culture",
    name: { fr: "Films et séries", en: "Films and series" },
    text: {
      fr: "Savoir où vous en êtes, quel que soit l’écran.",
      en: "Know where you stopped, whatever the screen.",
    },
  },
  {
    id: "photos",
    category: "culture",
    name: { fr: "Photos", en: "Photos" },
    text: {
      fr: "Les photos du téléphone sauvegardées automatiquement.",
      en: "Your phone’s photos, backed up automatically.",
    },
  },
  {
    id: "game-saves",
    category: "culture",
    name: { fr: "Sauvegardes de jeux", en: "Game saves" },
    text: {
      fr: "Reprendre une partie sur une autre machine.",
      en: "Carry on a game on another machine.",
    },
  },
  // -- Notes and files --------------------------------------------------------
  {
    id: "notes",
    category: "notes",
    name: { fr: "Notes", en: "Notes" },
    text: {
      fr: "Vos notes à jour partout, avec l’appli que vous aimez déjà.",
      en: "Your notes up to date everywhere, in the app you already like.",
    },
  },
  {
    id: "files",
    category: "notes",
    name: { fr: "Fichiers", en: "Files" },
    text: {
      fr: "Un dossier qui se retrouve sur tous vos appareils.",
      en: "A folder that shows up on all your devices.",
    },
  },
  {
    id: "file-sharing",
    category: "notes",
    name: { fr: "Envoi de fichiers", en: "File sending" },
    text: {
      fr: "Envoyer un gros fichier par un lien qui expire.",
      en: "Send a large file with a link that expires.",
    },
  },
  {
    id: "clipboard",
    category: "notes",
    name: { fr: "Presse-papiers", en: "Clipboard" },
    text: {
      fr: "Copier sur le téléphone, coller sur l’ordinateur.",
      en: "Copy on your phone, paste on your computer.",
    },
  },
  {
    id: "scanned-documents",
    category: "notes",
    name: { fr: "Documents numérisés", en: "Scanned documents" },
    text: {
      fr: "Factures et courriers scannés, classés, retrouvables.",
      en: "Scanned bills and letters, filed and easy to find.",
    },
  },
  {
    id: "login-codes",
    category: "notes",
    name: { fr: "Codes de connexion", en: "Login codes" },
    text: {
      fr: "Vos codes à six chiffres sauvegardés, sur tous vos appareils.",
      en: "Your six-digit codes backed up, on all your devices.",
    },
  },
  {
    id: "flashcards",
    category: "notes",
    name: { fr: "Cartes mémoire", en: "Flashcards" },
    text: {
      fr: "Vos paquets Anki et votre progression, partout.",
      en: "Your Anki decks and your progress, everywhere.",
    },
  },
  // -- Devices ----------------------------------------------------------------
  {
    id: "kde-connect",
    category: "devices",
    name: { fr: "KDE Connect", en: "KDE Connect" },
    text: {
      fr: "Téléphone et ordinateurs reliés, même loin l’un de l’autre.",
      en: "Phone and computers linked, even far from each other.",
    },
  },
  {
    id: "private-network",
    category: "devices",
    name: { fr: "Réseau privé", en: "Private network" },
    text: {
      fr: "Vos appareils se voient entre eux, où qu’ils soient.",
      en: "Your devices reach each other, wherever they are.",
    },
  },
  {
    id: "find-my-device",
    category: "devices",
    name: { fr: "Localiser mes appareils", en: "Find my devices" },
    text: {
      fr: "Retrouver un téléphone perdu, sans compte Google ni Apple.",
      en: "Find a lost phone, with no Google or Apple account.",
    },
  },
  {
    id: "phone-backup",
    category: "devices",
    name: { fr: "Sauvegarde du téléphone", en: "Phone backup" },
    text: {
      fr: "Applis et réglages sauvegardés, prêts à restaurer.",
      en: "Apps and settings backed up, ready to restore.",
    },
  },
  {
    id: "saved-places",
    category: "devices",
    name: { fr: "Lieux enregistrés", en: "Saved places" },
    text: {
      fr: "Vos adresses favorites dans toutes vos applis de cartes.",
      en: "Your favourite places in all your map apps.",
    },
  },
  {
    id: "location-history",
    category: "devices",
    name: { fr: "Historique de position", en: "Location history" },
    text: {
      fr: "Vos trajets gardés pour vous seul.",
      en: "Your journeys, kept for you alone.",
    },
  },
  {
    id: "smart-home",
    category: "devices",
    name: { fr: "Maison connectée", en: "Smart home" },
    text: {
      fr: "Piloter votre domotique depuis l’extérieur.",
      en: "Control your smart home from outside.",
    },
  },
  // -- Everyday life ----------------------------------------------------------
  {
    id: "budget",
    category: "daily",
    name: { fr: "Budget", en: "Budget" },
    text: {
      fr: "Vos comptes et votre budget, d’un appareil à l’autre.",
      en: "Your accounts and your budget, from one device to another.",
    },
  },
  {
    id: "recipes",
    category: "daily",
    name: { fr: "Recettes", en: "Recipes" },
    text: {
      fr: "Votre carnet de recettes et les menus de la semaine.",
      en: "Your recipe book and the week’s menus.",
    },
  },
  {
    id: "shopping-lists",
    category: "daily",
    name: { fr: "Listes de courses", en: "Shopping lists" },
    text: {
      fr: "Une liste partagée, à jour pour tout le foyer.",
      en: "A shared list, up to date for the whole household.",
    },
  },
  {
    id: "workouts",
    category: "daily",
    name: { fr: "Activités sportives", en: "Workouts" },
    text: {
      fr: "Vos sorties et vos entraînements, hors des plateformes.",
      en: "Your runs, rides and training, away from the platforms.",
    },
  },
  {
    id: "habits",
    category: "daily",
    name: { fr: "Habitudes", en: "Habits" },
    text: {
      fr: "Le suivi de vos habitudes sur tous vos appareils.",
      en: "Your habit tracking, on all your devices.",
    },
  },
  {
    id: "loyalty-cards",
    category: "daily",
    name: { fr: "Cartes de fidélité", en: "Loyalty cards" },
    text: {
      fr: "Toutes vos cartes dans le téléphone, sauvegardées.",
      en: "All your cards in your phone, backed up.",
    },
  },
  {
    id: "polls",
    category: "daily",
    name: { fr: "Sondages et rendez-vous", en: "Polls and meetings" },
    text: {
      fr: "Trouver une date à plusieurs, sans créer de compte.",
      en: "Find a date together, without anyone creating an account.",
    },
  },
  // -- For coding -------------------------------------------------------------
  {
    id: "api-access",
    category: "dev",
    name: { fr: "Accès aux API", en: "API access" },
    text: {
      fr: "GitHub, YouTube… vos outils s’y connectent sans jeton à recopier.",
      en: "GitHub, YouTube… your tools connect with no token to copy around.",
    },
  },
  {
    id: "git-identity",
    category: "dev",
    name: { fr: "Identité Git", en: "Git identity" },
    text: {
      fr: "Le bon nom, le bon e-mail et la bonne signature selon le projet.",
      en: "The right name, email and signature for each project.",
    },
  },
  {
    id: "shell-history",
    category: "dev",
    name: { fr: "Historique du terminal", en: "Terminal history" },
    text: {
      fr: "Vos commandes retrouvées sur toutes vos machines.",
      en: "Your commands, found again on all your machines.",
    },
  },
  {
    id: "editor-settings",
    category: "dev",
    name: { fr: "Réglages de l’éditeur", en: "Editor settings" },
    text: {
      fr: "Extensions et préférences de votre éditeur de code.",
      en: "Your code editor’s extensions and preferences.",
    },
  },
  {
    id: "git-hosting",
    category: "dev",
    name: { fr: "Dépôts Git", en: "Git repositories" },
    text: {
      fr: "Un hébergement de code par identité.",
      en: "Code hosting for each identity.",
    },
  },
  {
    id: "secrets",
    category: "dev",
    name: { fr: "Secrets", en: "Secrets" },
    text: {
      fr: "Clés et variables d’environnement, rangées par identité.",
      en: "Keys and environment variables, filed by identity.",
    },
  },
];

export const IDEA_IDS: ReadonlySet<string> = new Set(
  IDEAS.map((idea) => idea.id),
);

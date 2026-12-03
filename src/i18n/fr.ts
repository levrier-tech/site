// Every sentence of the site, in French: the language it is written in first.
// en.ts follows this file key for key.
//
// Written for people who are not technical: "outil" rather than "module",
// "vie" before "identité", no acronym. Spaces before ":", "?" and "!" are
// typed as plain spaces: index.ts turns them into non-breaking ones.

export const fr = {
  meta: {
    name: "Lévrier",
    tagline: "Votre quotidien numérique, en plus simple.",
  },

  pages: {
    home: {
      title: "Lévrier : votre quotidien numérique, en plus simple",
      description:
        "Des outils pensés pour vos vrais usages : plusieurs appareils, plusieurs vies, les applis que vous aimez déjà. Un outil après l’autre.",
    },
    how: {
      title: "Comment ça marche",
      description:
        "Un seul compte, vos différentes vies bien séparées, et vos applis habituelles qui se retrouvent sur tous vos appareils.",
    },
    tools: {
      title: "Les outils",
      description:
        "Lévrier commence avec deux outils, Navigateur et Podcasts. Pour la suite, 50 idées attendent vos voix.",
    },
    pricing: {
      title: "Tarif",
      description:
        "Un seul prix : 1 € par mois. Et gratuit, pour toujours, si vous installez Lévrier chez vous.",
    },
    selfhost: {
      title: "L’installer chez vous",
      description:
        "Lévrier est un logiciel libre : vous pouvez l’héberger vous-même, gratuitement.",
    },
    guides: {
      title: "Guides",
      description:
        "Les guides techniques de Lévrier, pour celles et ceux qui sont à l’aise avec un terminal.",
    },
    identities: {
      title: "Vos identités, vues ensemble",
      description:
        "Lévrier voit ensemble les identités brig·id que vous choisissez de lui montrer. Ce qu’il en fait, et ce qu’il ne fait pas.",
    },
    thanks: {
      title: "Merci",
      description: "Votre demande est bien arrivée.",
    },
  },

  nav: {
    label: "Navigation principale",
    home: "Accueil",
    how: "Comment ça marche",
    tools: "Outils",
    pricing: "Tarif",
    selfhost: "Chez vous",
    guides: "Guides",
    identities: "Vos identités",
    cta: "Me prévenir",
    menu: "Menu",
    skip: "Aller au contenu",
    theme: "Passer du thème clair au thème sombre",
    language: "Langue",
  },

  /** The drawing of the home page and of "how it works". */
  figure: {
    description:
      "Schéma : au centre, vous. Autour, trois cercles qui ne se touchent pas : perso, travail et asso. Chacun contient ses propres applis. Un grand cercle, votre compte, les entoure tous.",
    self: "Vous",
    account: "Votre compte",
    identities: ["Perso", "Travail", "Asso"],
    caption: "Un compte. Vos différentes vies, chacune dans son cercle.",
  },

  home: {
    status: "En préparation",
    /** In two parts: the second one is set in the accent colour. */
    title: ["Votre quotidien numérique,", "en plus simple."],
    lead: "Des outils pensés pour vos vrais usages : plusieurs appareils, plusieurs vies, les applis que vous aimez déjà. Un outil après l’autre.",
    primary: "Me prévenir du lancement",
    secondary: "Voir les premiers outils",

    usages: {
      label: "Vos vrais usages",
      title: "Pensé pour la vie telle qu’elle est.",
      items: [
        {
          title: "Plusieurs vies",
          text: "Perso, travail, association : chacune a ses onglets, ses abonnements, ses habitudes. Lévrier les garde bien séparées.",
        },
        {
          title: "Plusieurs appareils",
          text: "Ce que vous commencez sur le téléphone, vous le retrouvez sur l’ordinateur. Sans y penser.",
        },
        {
          title: "Vos applis à vous",
          text: "Gardez Firefox, votre appli de podcasts, vos habitudes. Lévrier se branche dessus, il ne les remplace pas.",
        },
      ],
    },

    tools: {
      label: "Un outil après l’autre",
      title: "Deux outils pour commencer. Bien faits.",
      lead: "Plutôt que de tout promettre d’un coup, Lévrier avance un outil à la fois.",
      next: "Et ensuite ? 50 idées attendent votre avis.",
      link: "Choisir la suite",
    },

    facts: {
      label: "Simple et honnête",
      title: "Pas de surprise.",
      items: [
        {
          title: "1 € par mois",
          text: "Un seul prix. C’est lui qui fait vivre le service, pas la publicité.",
        },
        {
          title: "Rien à retenir",
          text: "Pas de mot de passe. Vous vous connectez avec votre téléphone ou votre ordinateur, comme pour le déverrouiller.",
        },
        {
          title: "Un logiciel libre",
          text: "Vous pourrez même l’installer chez vous, gratuitement.",
        },
      ],
      link: "Voir le tarif",
    },
  },

  how: {
    label: "Comment ça marche",
    title: "Un compte. Vos différentes vies.",
    lead: "Lévrier range chaque chose à sa place, et vous la fait retrouver sur tous vos appareils.",

    steps: {
      label: "En trois étapes",
      title: "Simple à mettre en place.",
      items: [
        {
          title: "Créez votre compte",
          text: "Un seul compte pour tout. Pas de mot de passe à retenir : votre téléphone ou votre ordinateur suffit pour vous connecter.",
        },
        {
          title: "Dessinez vos vies",
          text: "Perso, travail, association… Dans Lévrier, chacune s’appelle une identité. Vous créez celles dont vous avez besoin.",
        },
        {
          title: "Reliez vos applis",
          text: "Firefox, Zen, votre appli de podcasts : vous reliez chacune à l’identité de votre choix. Ensuite, tout se fait tout seul.",
        },
      ],
    },

    apart: {
      label: "Chaque chose à sa place",
      title: "Ce qui est séparé le reste.",
      items: [
        {
          title: "Rien ne se mélange",
          text: "Les onglets du travail restent au travail. Vos podcasts du dimanche restent à vous. Rien ne passe d’une identité à l’autre.",
        },
        {
          title: "Tous vos appareils",
          text: "Le téléphone, l’ordinateur de la maison, celui du bureau : chaque appareil suit les identités que vous lui confiez.",
        },
      ],
    },

    next: {
      title: "Par quoi commence-t-on ?",
      text: "Par deux outils du quotidien : le navigateur et les podcasts.",
      link: "Voir les outils",
    },
  },

  tools: {
    label: "Outils",
    title: "Deux outils pour commencer. Vous choisissez la suite.",
    lead: "Lévrier avance un outil après l’autre. Voici les deux premiers, et 50 idées pour la suite.",

    launch: {
      label: "Au lancement",
      title: "Les deux premiers.",
      worksWith: "Pour",
    },

    vote: {
      label: "À vous de choisir",
      title: "Quels outils voulez-vous ensuite ?",
      lead: "Voici 50 idées. Cochez les trois qui vous manquent le plus : les plus demandées passeront en premier.",
      caveat: "Ce sont des idées, pas des promesses.",
      ballot: "Vos voix",
      counter: "{n} sur {max}",
      email: "Votre e-mail",
      placeholder: "vous@exemple.fr",
      submit: "Envoyer mes voix",
      note: "Votre e-mail sert à compter une voix par personne et à vous prévenir du lancement. Rien d’autre.",
      full: "Vos trois voix sont données. Décochez-en une pour en changer.",
      empty: "Cochez au moins une idée.",
      success: "Merci ! Vos voix sont comptées.",
      votesOne: "{n} voix",
      votesOther: "{n} voix",
    },
  },

  pricing: {
    label: "Tarif",
    title: "1 € par mois. C’est tout.",
    lead: "Un seul prix, simple à comprendre. Et si vous préférez tout gérer vous-même, c’est gratuit.",

    hosted: {
      name: "Chez nous",
      price: "1 €",
      per: "par mois",
      text: "On s’occupe de tout. Vous, vous utilisez.",
      includes: [
        "Un compte et vos identités",
        "Les outils Navigateur et Podcasts, dès l’ouverture",
        "Aucun serveur à installer ni à entretenir",
      ],
      cta: "Me prévenir du lancement",
    },
    self: {
      name: "Chez vous",
      price: "0 €",
      per: "pour toujours",
      text: "Lévrier est un logiciel libre : installez-le sur votre propre machine.",
      includes: [
        "Le logiciel, sans limite de durée",
        "Vos données sur votre machine",
        "L’installation et l’entretien sont pour vous",
      ],
      cta: "En savoir plus",
    },

    why: {
      label: "Pourquoi 1 € ?",
      title: "Parce que rien n’est vraiment gratuit.",
      text: "Faire tourner un service en ligne coûte quelque chose. Avec Lévrier, c’est vous qui le payez, pas la publicité. Un euro, c’est assez pour être libre de vous servir, vous.",
    },
  },

  selfhost: {
    label: "Chez vous",
    title: "Chez vous, gratuitement, pour toujours.",
    lead: "Lévrier est un logiciel libre. Avec une machine qui reste allumée et un peu de goût pour la technique, vous pouvez l’héberger vous-même.",

    points: {
      label: "Ce que ça veut dire",
      title: "Le logiciel est à vous.",
      items: [
        {
          title: "Gratuit, sans limite",
          text: "Pas d’abonnement, pas de version d’essai, pas de date de fin.",
        },
        {
          title: "Vos données chez vous",
          text: "Tout reste sur votre propre machine.",
        },
        {
          title: "Une licence libre",
          text: "Lévrier est publié sous licence AGPL-3.0 : chacun peut lire le code, le modifier et le partager.",
        },
      ],
    },

    honest: {
      label: "À savoir avant de se lancer",
      title: "Héberger soi-même demande du temps.",
      text: "Il faut installer, mettre à jour, sauvegarder. Si vous préférez ne pas vous en occuper, l’offre à 1 € par mois est faite pour ça.",
      link: "Voir le tarif",
    },

    guide: {
      text: "L’installation n’est pas encore disponible.",
      link: "Voir ce qu’il faudra à votre machine",
    },
  },

  /** The technical side of the site. The guides themselves are in src/content/guides. */
  guides: {
    label: "Guides",
    title: "Le côté technique.",
    lead: "Ces pages s’adressent à celles et ceux qui sont à l’aise avec un terminal. Elles s’ajoutent une à une, à mesure que Lévrier se construit.",
    sections: {
      selfhost: "Héberger chez soi",
    },
    stage: {
      preview: "En cours d’écriture",
      stable: "Complet",
    },
    updated: "Mis à jour le {date}",
    read: "Lire le guide",
    all: "Tous les guides",
    onThisPage: "Sur cette page",
    edit: "Corriger cette page sur GitHub",
    copy: "Copier",
    copied: "Copié",
  },

  waitlist: {
    label: "Liste d’attente",
    title: "Lévrier n’est pas encore ouvert.",
    text: "Laissez votre e-mail : on vous écrit le jour du lancement.",
    email: "Votre e-mail",
    placeholder: "vous@exemple.fr",
    submit: "Me prévenir",
    note: "Votre e-mail ne sert qu’à ça. Pas de publicité, aucun partage.",
    success: "C’est noté. À bientôt !",
  },

  /** What the forms answer. The keys are the error codes of worker/api.ts. */
  form: {
    sending: "Envoi…",
    preview:
      "Formulaire reçu. Sur cette version de test, rien n’est enregistré.",
    errors: {
      invalid_email: "Cette adresse e-mail ne semble pas valide.",
      invalid_tools: "Choisissez entre une et trois idées.",
      too_large: "Ce formulaire est trop long.",
      rate_limited: "Trop d’envois d’un coup. Réessayez dans une minute.",
      unavailable:
        "L’enregistrement ne répond pas pour le moment. Réessayez un peu plus tard.",
      network: "Connexion impossible. Vérifiez votre réseau, puis réessayez.",
    },
  },

  thanks: {
    label: "Bien reçu",
    title: "Merci, c’est noté.",
    text: "On vous écrit le jour du lancement.",
    back: "Revenir à l’accueil",
  },

  identities: {
    label: "Vos identités",
    title: "Vos identités, vues ensemble.",
    lead: "Lévrier voit ensemble les identités brig·id que vous choisissez de lui montrer. Voici ce qu’il en fait, et ce qu’il ne fait pas.",
    status:
      "Lévrier n’est pas encore ouvert : cette page décrit comment il est construit.",
    sections: [
      {
        title: "Ce que Lévrier reçoit",
        before: [
          "Quand vous vous connectez, votre serveur brig·id vous demande quelles identités montrer à Lévrier. Vous cochez celles que vous voulez ; une seule suffit.",
          "Pour chaque identité cochée, Lévrier reçoit :",
        ],
        items: [
          "son nom, son icône et sa couleur, tels que vous les avez choisis ;",
          "un identifiant qui ne sert que chez Lévrier : aucun autre service ne reçoit le même.",
        ],
        after: [
          "Il reçoit aussi un identifiant pour l’ensemble, propre à Lévrier lui aussi.",
          "Lévrier ne demande rien d’autre : ni votre nom, ni votre adresse e-mail. Des identités que vous n’avez pas cochées, il ne reçoit rien, pas même leur existence.",
        ],
      },
      {
        title: "Ce qu’il en fait",
        before: [
          "Lévrier s’en sert pour vous montrer vos identités une fois connecté. Ses outils s’en serviront pour ranger vos données identité par identité : ce que vous faites avec l’une ne se mêlera pas à ce que vous faites avec une autre.",
          "Il garde ces informations telles qu’elles étaient à votre dernière connexion.",
        ],
        items: [],
        after: [],
      },
      {
        title: "Ce qu’il ne fait pas",
        before: [
          "Lévrier sait que les identités cochées sont celles d’une même personne : c’est ce que vous acceptez en les cochant. Il ne le montre à personne d’autre.",
        ],
        items: [
          "Rien de ce que Lévrier affiche à d’autres que vous ne relie deux de vos identités.",
          "Il ne transmet ces informations à aucun autre service.",
          "Il ne cherche pas à connaître vos autres identités.",
        ],
        after: [],
      },
      {
        title: "Changer d’avis",
        before: [
          "Vous choisissez les identités à montrer sur votre serveur brig·id, au moment de vous connecter ou depuis votre compte. Une identité que vous retirez est oubliée par Lévrier à votre connexion suivante.",
        ],
        items: [],
        after: [],
      },
    ],
    contact: {
      title: "Une question, ou tout effacer",
      before: "Écrivez à",
      after:
        "pour une question sur cette page, ou pour faire effacer tout ce que Lévrier garde sur vous.",
    },
  },

  footer: {
    label: "Pied de page",
    pages: "Le site",
    project: "Le projet",
    source: "Code source de ce site",
    licence: "Ce site est un logiciel libre, sous licence AGPL-3.0.",
    languages: "Langues",
  },
};

export type Dictionary = typeof fr;

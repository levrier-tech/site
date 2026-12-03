// Every sentence of the site, in English. It follows fr.ts key for key: the
// Dictionary type refuses a missing or an extra one.

import type { Dictionary } from "./fr";

export const en: Dictionary = {
  meta: {
    name: "Lévrier",
    tagline: "Your digital life, made simpler.",
  },

  pages: {
    home: {
      title: "Lévrier: your digital life, made simpler",
      description:
        "Tools designed for how you really live: several devices, several lives, the apps you already love. One tool at a time.",
    },
    how: {
      title: "How it works",
      description:
        "One account, your different lives kept well apart, and your usual apps in step on all your devices.",
    },
    tools: {
      title: "The tools",
      description:
        "Lévrier starts with two tools, Browser and Podcasts. For what comes next, 50 ideas are waiting for your votes.",
    },
    pricing: {
      title: "Pricing",
      description:
        "One price: €1 a month. And free, forever, if you install Lévrier at home.",
    },
    selfhost: {
      title: "Run it at home",
      description:
        "Lévrier is free software: you can host it yourself, at no cost.",
    },
    guides: {
      title: "Guides",
      description:
        "The technical guides of Lévrier, for people who are comfortable with a terminal.",
    },
    identities: {
      title: "Your identities, seen together",
      description:
        "Lévrier sees together the brig·id identities you choose to show it. What it does with them, and what it does not.",
    },
    thanks: {
      title: "Thank you",
      description: "Your request has arrived.",
    },
  },

  nav: {
    label: "Main navigation",
    home: "Home",
    how: "How it works",
    tools: "Tools",
    pricing: "Pricing",
    selfhost: "At home",
    guides: "Guides",
    identities: "Your identities",
    cta: "Notify me",
    menu: "Menu",
    skip: "Skip to content",
    theme: "Switch between the light and dark themes",
    language: "Language",
  },

  figure: {
    description:
      "Diagram: you, at the centre. Around you, three circles that never touch: personal, work and community. Each one holds its own apps. One large circle, your account, surrounds them all.",
    self: "You",
    account: "Your account",
    identities: ["Personal", "Work", "Community"],
    caption: "One account. Your different lives, each in its own circle.",
  },

  home: {
    status: "In the making",
    title: ["Your digital life,", "made simpler."],
    lead: "Tools designed for how you really live: several devices, several lives, the apps you already love. One tool at a time.",
    primary: "Notify me at launch",
    secondary: "See the first tools",

    usages: {
      label: "How you really live",
      title: "Made for life as it is.",
      items: [
        {
          title: "Several lives",
          text: "Personal, work, community: each has its tabs, its subscriptions, its habits. Lévrier keeps them well apart.",
        },
        {
          title: "Several devices",
          text: "What you start on your phone is there on your computer. Without a thought.",
        },
        {
          title: "Your own apps",
          text: "Keep Firefox, your podcast app, your habits. Lévrier plugs into them; it does not replace them.",
        },
      ],
    },

    tools: {
      label: "One tool at a time",
      title: "Two tools to begin with. Done well.",
      lead: "Rather than promise everything at once, Lévrier moves forward one tool at a time.",
      next: "And then? 50 ideas are waiting for your opinion.",
      link: "Choose what comes next",
    },

    facts: {
      label: "Simple and honest",
      title: "No surprises.",
      items: [
        {
          title: "€1 a month",
          text: "One price. It is what keeps the service running, not advertising.",
        },
        {
          title: "Nothing to remember",
          text: "No password. You sign in with your phone or your computer, the way you unlock it.",
        },
        {
          title: "Free software",
          text: "You will even be able to install it at home, at no cost.",
        },
      ],
      link: "See the pricing",
    },
  },

  how: {
    label: "How it works",
    title: "One account. Your different lives.",
    lead: "Lévrier puts everything in its place, and brings it back to you on all your devices.",

    steps: {
      label: "In three steps",
      title: "Simple to set up.",
      items: [
        {
          title: "Create your account",
          text: "One account for everything. No password to remember: your phone or your computer is all you need to sign in.",
        },
        {
          title: "Draw your lives",
          text: "Personal, work, community… In Lévrier, each one is called an identity. You create the ones you need.",
        },
        {
          title: "Connect your apps",
          text: "Firefox, Zen, your podcast app: you connect each one to the identity you choose. After that, it all takes care of itself.",
        },
      ],
    },

    apart: {
      label: "Everything in its place",
      title: "What is apart stays apart.",
      items: [
        {
          title: "Nothing gets mixed up",
          text: "Work tabs stay at work. Your Sunday podcasts stay yours. Nothing crosses from one identity to another.",
        },
        {
          title: "All your devices",
          text: "Your phone, the computer at home, the one at the office: each device follows the identities you entrust it with.",
        },
      ],
    },

    next: {
      title: "Where does it start?",
      text: "With two everyday tools: the browser and podcasts.",
      link: "See the tools",
    },
  },

  tools: {
    label: "Tools",
    title: "Two tools to begin with. You choose what comes next.",
    lead: "Lévrier moves forward one tool at a time. Here are the first two, and 50 ideas for what follows.",

    launch: {
      label: "At launch",
      title: "The first two.",
      worksWith: "For",
    },

    vote: {
      label: "Your call",
      title: "Which tools do you want next?",
      lead: "Here are 50 ideas. Tick the three you miss the most: the most requested will come first.",
      caveat: "These are ideas, not promises.",
      ballot: "Your votes",
      counter: "{n} of {max}",
      email: "Your email",
      placeholder: "you@example.org",
      submit: "Send my votes",
      note: "Your email is used to count one ballot per person and to tell you about the launch. Nothing else.",
      full: "Your three votes are cast. Untick one to change your mind.",
      empty: "Tick at least one idea.",
      success: "Thank you! Your votes are counted.",
      votesOne: "{n} vote",
      votesOther: "{n} votes",
    },
  },

  pricing: {
    label: "Pricing",
    title: "€1 a month. That is all.",
    lead: "One price, easy to understand. And if you would rather run everything yourself, it is free.",

    hosted: {
      name: "With us",
      price: "€1",
      per: "a month",
      text: "We take care of everything. You just use it.",
      includes: [
        "One account and your identities",
        "The Browser and Podcasts tools, from day one",
        "No server to install or look after",
      ],
      cta: "Notify me at launch",
    },
    self: {
      name: "At home",
      price: "€0",
      per: "forever",
      text: "Lévrier is free software: install it on your own machine.",
      includes: [
        "The software, with no time limit",
        "Your data on your machine",
        "Installing and maintaining it is up to you",
      ],
      cta: "Learn more",
    },

    why: {
      label: "Why €1?",
      title: "Because nothing is really free.",
      text: "Running an online service costs something. With Lévrier, you are the one paying for it, not advertising. One euro is enough for us to be free to serve you, and only you.",
    },
  },

  selfhost: {
    label: "At home",
    title: "At home, free, forever.",
    lead: "Lévrier is free software. With a machine that stays on and a taste for tinkering, you can host it yourself.",

    points: {
      label: "What it means",
      title: "The software is yours.",
      items: [
        {
          title: "Free, with no limit",
          text: "No subscription, no trial version, no end date.",
        },
        {
          title: "Your data at home",
          text: "Everything stays on your own machine.",
        },
        {
          title: "A free licence",
          text: "Lévrier is published under the AGPL-3.0 licence: anyone can read the code, change it and share it.",
        },
      ],
    },

    honest: {
      label: "Good to know before you start",
      title: "Hosting it yourself takes time.",
      text: "You have to install, update and back up. If you would rather not deal with that, the €1 a month offer is made for it.",
      link: "See the pricing",
    },

    guide: {
      text: "The installation is not available yet.",
      link: "See what your machine will need",
    },
  },

  guides: {
    label: "Guides",
    title: "The technical side.",
    lead: "These pages are for people who are comfortable with a terminal. They are added one by one, as Lévrier is built.",
    sections: {
      selfhost: "Self-hosting",
    },
    stage: {
      preview: "Being written",
      stable: "Complete",
    },
    updated: "Updated on {date}",
    read: "Read the guide",
    all: "All guides",
    onThisPage: "On this page",
    edit: "Fix this page on GitHub",
    copy: "Copy",
    copied: "Copied",
  },

  waitlist: {
    label: "Waiting list",
    title: "Lévrier is not open yet.",
    text: "Leave your email: we will write to you on launch day.",
    email: "Your email",
    placeholder: "you@example.org",
    submit: "Notify me",
    note: "Your email is used for that alone. No advertising, no sharing.",
    success: "Noted. See you soon!",
  },

  form: {
    sending: "Sending…",
    preview: "Form received. On this test version, nothing is stored.",
    errors: {
      invalid_email: "This email address does not look valid.",
      invalid_tools: "Pick between one and three ideas.",
      too_large: "This form is too long.",
      rate_limited: "Too many submissions at once. Try again in a minute.",
      unavailable:
        "Saving is not answering right now. Try again a little later.",
      network: "Could not connect. Check your network, then try again.",
    },
  },

  thanks: {
    label: "Received",
    title: "Thank you, noted.",
    text: "We will write to you on launch day.",
    back: "Back to the home page",
  },

  identities: {
    label: "Your identities",
    title: "Your identities, seen together.",
    lead: "Lévrier sees together the brig·id identities you choose to show it. Here is what it does with them, and what it does not.",
    status: "Lévrier is not open yet: this page describes how it is built.",
    sections: [
      {
        title: "What Lévrier receives",
        before: [
          "When you sign in, your brig·id server asks which identities to show to Lévrier. You tick the ones you want; one is enough.",
          "For each identity you tick, Lévrier receives:",
        ],
        items: [
          "its name, icon and colour, as you chose them;",
          "an identifier used at Lévrier only: no other service receives the same one.",
        ],
        after: [
          "It also receives an identifier for the set, used at Lévrier only as well.",
          "Lévrier asks for nothing else: not your name, not your e-mail address. Of the identities you did not tick it receives nothing, not even that they exist.",
        ],
      },
      {
        title: "What it does with them",
        before: [
          "Lévrier uses them to show you your identities once you are signed in. Its tools will use them to keep your data identity by identity: what you do with one will not mix with what you do with another.",
          "It keeps this information as it was the last time you signed in.",
        ],
        items: [],
        after: [],
      },
      {
        title: "What it does not do",
        before: [
          "Lévrier knows that the identities you ticked belong to one person: that is what you accept by ticking them. It shows this to no one else.",
        ],
        items: [
          "Nothing Lévrier shows to anyone but you links two of your identities.",
          "It passes this information to no other service.",
          "It does not try to learn your other identities.",
        ],
        after: [],
      },
      {
        title: "Changing your mind",
        before: [
          "You choose the identities to show on your brig·id server, when you sign in or from your account. An identity you remove is forgotten by Lévrier the next time you sign in.",
        ],
        items: [],
        after: [],
      },
    ],
    contact: {
      title: "A question, or erasing everything",
      before: "Write to",
      after:
        "for a question about this page, or to have everything Lévrier keeps about you erased.",
    },
  },

  footer: {
    label: "Footer",
    pages: "The site",
    project: "The project",
    source: "Source code of this site",
    licence: "This site is free software, under the AGPL-3.0 licence.",
    languages: "Languages",
  },
};

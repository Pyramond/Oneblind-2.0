export interface ChangelogEntry {
  version: string;
  date: string;
  changes: {
    fr: string[];
    en: string[];
  };
}

export const changelog: ChangelogEntry[] = [
  {
    version: "2.4.0",
    date: "2026",
    changes: {
      fr: [
        "Ajout d'un bouton Add-On",
        "Possibilité de désactiver le composant Spotify",
        "Redesign des boutons d'action et du header dans la page tournoi",
        "Création de la page récapitulatif d'un tournoi",
      ],
      en: [
        "Add Add-On button",
        "Ability to disable Spotify component",
        "Redesign action buttons and header in tournament page",
        "Create tournament summary page",
      ],
    },
  },
  {
    version: "2.3.0",
    date: "2026-09-26",
    changes: {
      fr: ["Affichage de l'heure sur l'écran de tournoi"],
      en: ["Display time on tournament screen"],
    },
  },
  {
    version: "2.2.0",
    date: "2026-06-02",
    changes: {
      fr: [
        "Spotify: affichage de la musique en cours dans le tournoi",
        "Spotify: connexion et déconnexion du compte depuis les réglages",
        "Affichage de l'étape de blind actuelle dans la structure",
        "Thème light pour le header du runner de tournoi",
        "Site de documentation en ligne (FR / EN)",
        "Améliorations de l'UI/UX",
        "Export/Import des structure des blinds en JSON et via un lien",
        "Correction des bouton retour",
        "Correction de l'URL de retour lors d'une connextion Spotify",
      ],
      en: [
        "Spotify: display currently playing track in tournament",
        "Spotify: connect and disconnect account from settings",
        "highlight current blind step in structure table",
        "Light theme for tournament runner header",
        "Online documentation site (FR / EN)",
        "UI/UX improvements",
        "Export/Import blind structures into JSON file and link",
        "Fix back buttons",
        "Fix back URL in spotify connection",
      ],
    },
  },
  {
    version: "2.1.0",
    date: "2026-05-28",
    changes: {
      fr: [
        "Page d'accueil : affichage du top 3 des joueurs par points",
        "Page d'accueil : affichage des 3 derniers tournois avec statut et date",
        "Thème de logo 'OG'",
      ],
      en: [
        "Home page: display top 3 players by points",
        "Home page: display last 3 tournaments with status and date",
        "'OG' logo theme",
      ],
    },
  },
  {
    version: "2.0.0",
    date: "2026-05-26",
    changes: {
      fr: [
        "Intégration Firebase (connexion via clé API)",
        "Sélection de la langue (FR / EN)",
        "Sélection de la couleur et du rayon de bordure",
        "Thème du logo (défaut / One Piece)",
        "Gestion des joueurs et de l'historique de tournois",
        "Création et gestion des structures de blinds",
        "Création et gestion des tournois",
        "Runner de tournoi avec timer, éliminations et recaves",
        "Calcul automatique des points à la fin d'un tournoi",
        "Affichage des points gagnés dans l'historique des joueurs",
        "Journalisation des requêtes Firebase",
        "Page des logs avec aperçu dans les réglages",
        "Alerte sonore quand il reste 10 secondes à une étape",
        "Paramètre de son d'alerte avec mode silencieux",
      ],
      en: [
        "Firebase integration (connection via API key)",
        "Language selection (FR / EN)",
        "Color and border radius selection",
        "Logo theme (default / One Piece)",
        "Player management and tournament history",
        "Blind structure creation and management",
        "Tournament creation and management",
        "Tournament runner with timer, eliminations and rebuys",
        "Automatic points calculation at tournament end",
        "Display earned points in player history",
        "Firebase request logging",
        "Logs page with preview in settings",
        "Sound alert when 10 seconds remain in a tournament step",
        "Alert sound setting with silent mode",
      ],
    },
  },
];

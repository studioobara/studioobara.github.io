// fr: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Modifiez facilement les réglages Windows | Studio Obara",
  desc: "Setora réunit les réglages intégrés de Windows (tactile, Snap, invites clavier, barre des tâches, menu Démarrer, extensions de fichiers, etc.) dans une liste de 24 lignes. Windows 10/11, Microsoft Store.",
  category: "Paramètres Windows",
  tagline: "Modifiez facilement les réglages Windows.",
  lead: "Quand une fonction Windows est utile mais gênante, basculez-la facilement depuis une liste.",
  note: "L’application ne surveille ni n’intercepte le clavier ou la souris. Activer un interrupteur ne garantit pas que le symptôme disparaîtra.",
  heroAlt: "Fenêtre principale de Setora avec la catégorie « L’écran change ou s’ouvre tout seul » et les lignes pour pavé tactile, widgets, etc.",
  heroCap: "Exemple de réglage",
  featuresIntro: "Sans parcourir les menus profonds des Paramètres, changez les réglages Windows facilement.",
  features: [
    {
      h: "24 entrées dans une seule liste",
      p: "Gestes du pavé tactile à trois et quatre doigts, Widgets, Recherche dans la barre des tâches, alignement du menu Démarrer, dispositions Snap et assistance Snap, invites des touches Rémanentes/Filter/Toggle, Impr. écran, Xbox Game Bar, extensions de fichiers, redémarrage des applications à la connexion, applications au démarrage, et plus.",
      hl: true
    },
    {
      h: "Badges redémarrage et déconnexion",
      p: "Les lignes qui exigent un redémarrage du PC ou une déconnexion affichent un badge. Un message peut apparaître à la fermeture."
    },
    {
      h: "Pas d’interception des entrées",
      p: "Setora n’installe pas ses propres hooks clavier ou souris. Il modifie les réglages Windows."
    }
  ],
  shots: [
    {
      alt: "Lignes pour gestes du pavé tactile, Widgets, etc., avec interrupteurs et menus déroulants",
      cap: "Certaines lignes reprennent les mêmes choix que les Paramètres Windows à droite."
    },
    {
      alt: "Lignes du bas : extensions, recommandations du menu Démarrer, applications à la connexion",
      cap: "Les lignes nécessitant un redémarrage sont signalées par un badge."
    }
  ],
  faq: [
    {
      q: "Si j’active un interrupteur, le problème sera-t-il toujours corrigé ?",
      a: "Pas toujours. Certaines lignes ne s’appliquent pas à votre PC ou à votre version de Windows, ou le même symptôme peut avoir une autre cause — y compris la souris ou le clavier."
    },
    {
      q: "Surveille-t-il le clavier ou la souris ?",
      a: "Non. Il ne modifie que les réglages intégrés de Windows (y compris des valeurs de registre déjà utilisées par Windows)."
    },
    {
      q: "Désactive-t-il les touches Rémanentes ou Filtre ?",
      a: "Non. Ces lignes bloquent seulement le raccourci qui affiche l’invite de confirmation. Si vous utilisez déjà les touches Rémanentes, elles restent actives."
    }
  ],
  related: [
    "Pour afficher ou masquer rapidement les icônes du Bureau, voyez <a href=\"@iconblind\">IconBlind</a>.",
    "Pour des coins actifs qui lancent des actions Windows et d’autres apps Studio Obara, voyez <a href=\"@lazyswitch\">LazySwitch</a>.",
    "<a href=\"@guides/active-window\">On ne sait pas quelle fenêtre est active</a>"
  ],
  rowsCatalog: rowsFor.fr,
};

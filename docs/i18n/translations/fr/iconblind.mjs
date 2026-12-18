export default {
  title: `IconBlind | Des icônes seulement quand il le faut. | Studio Obara`,
  desc: `Affichez ou masquez les icônes du Bureau d’un geste. Gardez un fond d’écran dégagé au quotidien, et rappelez les icônes seulement quand il le faut. Très léger.`,
  category: `Icônes du Bureau`,
  tagline: `Des icônes seulement quand il le faut.`,
  lead: `Affichez ou masquez les icônes du Bureau d’un geste. Gardez un fond d’écran dégagé au quotidien, et rappelez les icônes seulement quand il le faut.`,
  note: `Une petite application résidente : l’exécutable pèse environ 150 Ko.`,
  heroAlt: `Un Bureau sans icônes et le menu d’IconBlind dans la zone de notification`,
  heroCap: `Un Bureau sans icônes et le menu de la zone de notification`,
  featuresIntro: `Elle ne fait qu’une chose : basculer l’affichage des icônes du Bureau, de trois façons au choix. Elle ne recouvre pas les icônes : elle utilise le réglage standard de Windows pour les afficher ou les masquer. Même après la fermeture de l’application, les icônes restent affichées ou masquées.`,
  features: [
    {
      h: `Clic gauche dans la zone de notification`,
      p: `Un clic gauche sur l’icône de la zone de notification affiche ou masque les icônes du Bureau. Tant qu’elles sont masquées, seul le fond d’écran reste visible.`,
      hl: true,
    },
    {
      h: `Double-clic sur le Bureau`,
      p: `Double-cliquez sur un emplacement sans icône pour basculer. Vous pouvez aussi n’autoriser le geste que lorsque la touche Ctrl est enfoncée. Quand cette option est désactivée, aucun traitement superflu ne tourne en attente.`,
    },
    {
      h: `Raccourci clavier`,
      p: `Par défaut Ctrl + Alt + B. Vous pouvez choisir la combinaison de touches de votre choix et basculer même pendant que vous travaillez dans une autre application.`,
    },
  ],
  shots: [
    {
      alt: `Paramètres d’IconBlind : image comparant un Bureau avec icônes et un Bureau sans icônes`,
      cap: `Le double-clic et le raccourci clavier se choisissent dans les paramètres.`,
    },
    {
      alt: `Menu d’IconBlind dans la zone de notification, sur un Bureau sans icônes`,
      cap: `Le menu contextuel (clic droit) permet de basculer l’affichage, d’ouvrir les paramètres ou de quitter.`,
    },
  ],
  faq: [
    {
      q: `Se limite-t-elle à afficher ou masquer les icônes du Bureau ?`,
      a: `Oui, uniquement. C’est ce qui la rend simple à installer et assez légère pour ne pas peser sur le système.`,
    },
    {
      q: `Comment masque-t-elle les icônes ?`,
      a: `Elle ne dessine rien par-dessus les icônes : elle utilise la fonction Windows « Afficher les icônes du Bureau ».`,
    },
    {
      q: `Un Bureau sans icônes n’est-il pas peu pratique ?`,
      a: `Certains le trouvent ainsi. Activer le double-clic sur le Bureau comme méthode de bascule atténue ce désagrément : essayez.`,
    },
    {
      q: `Comment basculer ?`,
      a: `Par un clic gauche sur l’icône de la zone de notification, un double-clic sur un emplacement libre du Bureau ou un raccourci clavier. Le double-clic peut être limité aux moments où la touche Ctrl est enfoncée.`,
    },
    {
      q: `Pourquoi masquer les icônes du Bureau ?`,
      a: `Beaucoup de personnes le font pour profiter de leur fond d’écran sans que les icônes le gênent, pour ne pas montrer leurs icônes aux autres au travail ou en streaming, ou simplement pour un Bureau plus épuré.`,
    },
  ],
  related: [
    `Pour afficher les icônes du Bureau sans réduire de fenêtre, utilisez <a href="@deskharbor">DeskHarbor</a>.`,
    `Pour afficher la Vue des tâches depuis un coin de l’écran ou réduire toutes les applications, utilisez <a href="@lazyswitch">LazySwitch</a>.`,
    `<a href="@guides/desktop#hide">Je veux masquer les icônes du Bureau</a>`,
  ],
};

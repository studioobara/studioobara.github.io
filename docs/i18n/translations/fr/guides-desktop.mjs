export default {
  title: `Masquer ou utiliser les icônes du Bureau | Studio Obara`,
  desc: `Pour masquer les icônes du Bureau, utilisez IconBlind ; pour les utiliser sans réduire vos fenêtres, DeskHarbor ; pour exploiter les coins de l’écran, LazySwitch.`,
  h1: `Les icônes du Bureau`,
  body: [
    {
      h2: `Je veux masquer les icônes du Bureau`,
      id: `hide`,
    },
    `On aime parfois n’avoir que le fond d’écran à l’écran et ne faire apparaître les icônes qu’en cas de besoin. Ou, à l’inverse, garder les icônes du Bureau affichées et les masquer ponctuellement. Dans les deux cas, utilisez <a href="@iconblind">IconBlind</a>. Vous basculez l’affichage par un clic gauche dans la zone de notification, un double-clic sur un emplacement du Bureau sans icône, ou un raccourci clavier. L’application s’appuie sur la fonction Windows « Afficher les icônes du Bureau » : aucun risque pour vos fichiers. L’exécutable pèse environ 150 Ko et ne pèse presque pas sur le système.`,
    `C’est aussi efficace pour masquer d’urgence les icônes du Bureau, ou pour présenter un Bureau propre en streaming. Associez-y FocusAura ou CursorBeacon pour un environnement de Bureau encore plus soigné. Et avec DeskHarbor, masquer les icônes ne devient pas un obstacle.`,
    {
      h2: `Je veux cliquer sur une icône du Bureau tout de suite`,
      id: `open`,
    },
    `Il arrive qu’on veuille cliquer sur une icône du Bureau sans interrompre sa tâche en cours. Dans ce cas, mieux vaut pouvoir le faire sans réduire l’application que l’on utilise : utilisez <a href="@deskharbor">DeskHarbor</a>. Pas de dossier dédié ni d’icônes à enregistrer : les fichiers et raccourcis qui se trouvent actuellement sur le Bureau s’affichent au premier plan, et vous pouvez les manipuler à peu près comme sur le Bureau. Même après un changement de bureau virtuel, vous pouvez ouvrir les fichiers du Bureau. La position et la taille de la palette sont mémorisées pour chaque écran. DeskSnap, fourni avec l’application, permet d’enregistrer et de restaurer la disposition actuelle des icônes du Bureau. PinnedApps, également fourni, permet d’ouvrir les applications épinglées à la barre des tâches. Tout cela se lance depuis le menu contextuel (clic droit) du panneau.`,
    `Avec <a href="@lazyswitch">LazySwitch</a>, un coin du moniteur peut déclencher l’affichage du Bureau Windows, la palette DeskHarbor ou l’affichage et le masquage des icônes du Bureau. <a href="@guides/hot-corner">Attribuez une action à chaque coin</a>. L’affichage du Bureau écarte temporairement les fenêtres ouvertes pour montrer le Bureau ; DeskHarbor est une palette pour cliquer sur les icônes sans réduire les fenêtres. Attribuez l’action qui vous convient à un coin. Pour basculer uniquement la visibilité des icônes, <a href="@iconblind">IconBlind</a> est pratique.`,
  ],
  faq: [
    {
      q: `Si je masque les icônes, mes fichiers risquent-ils de disparaître ?`,
      a: `Rassurez-vous : rien ne disparaît. IconBlind se contente de modifier l’affichage des icônes en utilisant une fonction standard de Windows.`,
    },
    {
      q: `Les icônes réapparaissent-elles quand je ferme l’application ?`,
      a: `Non : elles restent dans l’état où vous les avez laissées. Vous pouvez aussi régler l’affichage par un clic droit sur le Bureau, dans le menu Affichage.`,
    },
    {
      q: `DeskHarbor est-il un lanceur où il faut tout enregistrer ?`,
      a: `Non, rien à enregistrer. Il affiche le Bureau tel qu’il est, et vous pouvez l’utiliser tout de suite.`,
    },
    {
      q: `Faut-il installer à la fois IconBlind, DeskHarbor et LazySwitch ?`,
      a: `IconBlind suffit si vous voulez seulement masquer les icônes. Pour cliquer sur les icônes du Bureau sans réduire l’application en cours, il vous faut DeskHarbor. Dans ce cas, LazySwitch est également recommandé.`,
    },
  ],
  end: {
    p: `Pour masquer les icônes, IconBlind ; pour utiliser les icônes du Bureau sans réduire l’application en cours, DeskHarbor ; pour tirer parti des coins de l’écran, LazySwitch.`,
    to: `#apps`,
  },
};

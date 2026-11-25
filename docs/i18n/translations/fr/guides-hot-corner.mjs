export default {
  title: `Ouvrir une application en déplaçant la souris dans un coin de l’écran | Studio Obara`,
  desc: `Pour déclencher une action en amenant la souris dans un coin de l’écran (coins actifs), utilisez LazySwitch. Les applications associées s’installent séparément.`,
  h1: `Ouvrir une application en déplaçant la souris dans un coin de l’écran`,
  body: [
    `Pour déclencher une action en amenant simplement la souris dans un coin de l’écran, utilisez <a href="@lazyswitch">LazySwitch</a>. Chaque coin peut avoir sa propre action, et les coins inutilisés peuvent être désactivés.`,
    `Vous pouvez attribuer la Vue des tâches, l’affichage du Bureau, l’affichage ou le masquage des icônes du Bureau, ainsi que la palette de <a href="@deskharbor">DeskHarbor</a>, la fenêtre de notes de <a href="@memopalette">MemoPalette</a> et <a href="@vireluno">Vireluno Capture</a>. DeskHarbor, MemoPalette et Vireluno ne sont pas inclus dans LazySwitch : il faut les installer séparément.`,
    `La zone de détection et le délai avant déclenchement se règlent coin par coin. Vous pouvez aussi n’autoriser le déclenchement que lorsque la touche Ctrl est enfoncée.`,
    `Par exemple : Vue des tâches en haut à gauche, DeskHarbor en haut à droite, MemoPalette en bas à gauche et Vireluno Capture en bas à droite. Ce n’est qu’un exemple : inutile d’utiliser les quatre coins.`,
    `Pour <a href="@guides/desktop#hide">masquer les icônes du Bureau</a>, utilisez <a href="@iconblind">IconBlind</a>. Pour <a href="@guides/desktop#open">cliquer sur une icône du Bureau tout de suite</a>, utilisez DeskHarbor. Pour manipuler les fichiers une fois la palette ouverte, DeskHarbor ; pour annoter une capture d’écran, Vireluno ; pour modifier une note, MemoPalette. LazySwitch, lui, ouvre l’application quand vous amenez la souris dans un coin.`,
  ],
  faq: [
    {
      q: `LazySwitch suffit-il à lui seul ?`,
      a: `Oui, si la Vue des tâches, l’affichage du Bureau et l’affichage ou le masquage des icônes du Bureau vous suffisent. Pour appeler aussi les applications associées, il faut installer séparément DeskHarbor, MemoPalette et Vireluno.`,
    },
    {
      q: `Un coin se déclenche sans que je le veuille.`,
      a: `Désactivez ce coin, ou modifiez la zone de détection et le délai avant déclenchement. N’autoriser la réaction que lorsque la touche Ctrl est enfoncée réduit aussi les déclenchements involontaires.`,
    },
    {
      q: `« Afficher le Bureau » et DeskHarbor, est-ce la même chose ?`,
      a: `Non. La commande Afficher le Bureau de Windows et la palette de DeskHarbor sont deux actions différentes. La palette permet de manipuler les icônes sans réduire les fenêtres.`,
    },
    {
      q: `Les fonctions de notes et de capture sont-elles incluses dans LazySwitch ?`,
      a: `Non. Installez MemoPalette pour les notes et Vireluno pour la capture.`,
    },
  ],
  end: {
    h2: `Découvrir LazySwitch`,
    p: `Pour chaque coin, vous choisissez l’action, la zone de détection et le délai avant déclenchement.`,
    btn: `Voir LazySwitch`,
    to: `lazyswitch`,
  },
};

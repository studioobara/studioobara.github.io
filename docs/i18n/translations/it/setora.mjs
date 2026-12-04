// it: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Modifica facile delle impostazioni Windows | Studio Obara",
  desc: "Setora elenca le impostazioni integrate di Windows—touch, Snap, messaggi dei tasti, barra delle applicazioni, Start, estensioni file—in 24 righe. Windows 10/11, Microsoft Store.",
  category: "Impostazioni Windows",
  tagline: "Modifica facile delle impostazioni Windows.",
  lead: "Quando una funzione di Windows è utile ma di disturbo, cambiala facilmente da un elenco.",
  note: "L’app non monitora né intercetta input da tastiera o mouse. Attivare un interruttore non garantisce che il sintomo scompaia.",
  heroAlt: "Finestra principale di Setora con la categoria « Lo schermo cambia o si apre da solo » e righe per touchpad, widget, ecc.",
  heroCap: "Esempio di impostazione",
  featuresIntro: "Senza percorsi profondi in Impostazioni, cambia le impostazioni di Windows con facilità.",
  features: [
    {
      h: "24 voci in un’unica lista",
      p: "Gesti del touchpad a tre e quattro dita, Widget, ricerca nella barra delle applicazioni, allineamento del menu Start, layout Snap e assistenza Snap, messaggi per tasti Permanenti/Filtro/Bloc Num, Stampa schermo, Xbox Game Bar, estensioni file, riavvio app all’accesso, app all’avvio e altro.",
      hl: true
    },
    {
      h: "Badge per riavvio e disconnessione",
      p: "Le righe che richiedono riavvio del PC o disconnessione mostrano un badge. All’uscita può comparire un avviso."
    },
    {
      h: "Nessuna intercettazione degli input",
      p: "Setora non installa hook propri per tastiera o mouse. Modifica le impostazioni di Windows."
    }
  ],
  shots: [
    {
      alt: "Righe per gesti del touchpad, Widget e simili, con interruttori e menu a discesa",
      cap: "Alcune righe usano le stesse scelte di Impostazioni di Windows a destra."
    },
    {
      alt: "Righe in basso: estensioni, suggerimenti Start, app all’accesso",
      cap: "Le righe che richiedono un riavvio mostrano un badge."
    }
  ],
  faq: [
    {
      q: "Se attivo un interruttore, il problema si risolve sempre?",
      a: "Non sempre. Alcune righe non si applicano al tuo PC o alla tua versione di Windows, oppure lo stesso sintomo può avere un’altra causa, inclusi mouse o tastiera."
    },
    {
      q: "Monitora tastiera o mouse?",
      a: "No. Cambia solo le impostazioni integrate di Windows (inclusi valori di registro già usati da Windows)."
    },
    {
      q: "Disattiva i tasti Permanenti o Filtro?",
      a: "No. Quelle righe fermano solo la scorciatoia che mostra il messaggio di conferma. Se usi già i tasti Permanenti, continuano a funzionare."
    }
  ],
  related: [
    "Per mostrare o nascondere rapidamente le icone del desktop, vedi <a href=\"@iconblind\">IconBlind</a>.",
    "Per hot corner che aprono azioni di Windows e altre app Studio Obara, vedi <a href=\"@lazyswitch\">LazySwitch</a>.",
    "<a href=\"@guides/active-window\">Non si capisce quale finestra è attiva</a>"
  ],
  rowsCatalog: rowsFor.it,
};

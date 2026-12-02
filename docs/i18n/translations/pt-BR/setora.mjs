// pt-BR: Setora page copy.
export default {
  title: "Setora | Configurações do Windows em palavras do dia a dia | Studio Obara",
  desc: "Setora lista configurações internas do Windows—toque, Snap, avisos de teclas, barra de tarefas, Menu Iniciar, extensões—em 23 linhas. Windows 10/11, Microsoft Store.",
  category: "Configurações do Windows",
  tagline: "Configurações do Windows em palavras do dia a dia.",
  lead: "Quando um recurso do Windows é útil, mas atrapalha, escolha o incômodo na lista e alterne a configuração.",
  note: "The app does not monitor or intercept keyboard or mouse input on its own. Turning a switch on does not guarantee the symptom will stop. Closing the main window quits the app; nothing stays in the notification area.",
  heroAlt: "Setora main window with the “Screen changes or opens by itself” category and touchpad rows",
  heroCap: "Problems worded for everyday use (top of the list)",
  featuresIntro: "Skip deep paths in Settings. Each row names a real annoyance and maps to the same built-in Windows setting.",
  features: [
    {
      h: "23 rows in one list",
      p: "Touchpad three- and four-finger gestures, Widgets, taskbar Search, Start alignment, Snap layouts and Assist, Sticky/Filter/Toggle Key prompts, Print Screen, Xbox Game Bar, file extensions, sign-in app restart, and more.",
      hl: true
    },
    {
      h: "Switches and Settings-matched choices",
      p: "Most rows use on/off switches. Touchpad swipes and taps, taskbar Search, and Start left vs. center use the same choices as Windows Settings on the button to the right."
    },
    {
      h: "Restart and sign-out badges",
      p: "Rows that need a PC restart or sign-out show a badge. You may see a prompt when you exit."
    },
    {
      h: "No input hooking",
      p: "Setora does not install its own keyboard or mouse hooks. It changes built-in Windows settings."
    },
    {
      h: "Eleven UI languages",
      p: "Pick display language in app settings, or follow Windows when unset."
    }
  ],
  shots: [
    {
      "alt": "Rows for touchpad gestures, Widgets, and similar—with switches and dropdowns",
      "cap": "Some rows use the same choices as Windows Settings on the button to the right."
    },
    {
      "alt": "Lower rows: file extensions, Start recommendations, apps opening at sign-in",
      "cap": "Rows that need a restart show a badge."
    }
  ],
  faq: [
    {
      q: "If I turn a switch on, will the problem always stop?",
      a: "Not always. Some rows may not apply on your PC or Windows version, or the same symptom may have another cause—including your mouse or keyboard."
    },
    {
      q: "Does it watch my keyboard or mouse?",
      a: "No. It only changes built-in Windows settings (including registry values Windows already uses)."
    },
    {
      q: "Does it turn Sticky Keys or Filter Keys off?",
      a: "No. Those rows only stop the shortcut that shows the confirmation prompt. If you already use Sticky Keys, it keeps working."
    },
    {
      q: "Does it keep running after I close it?",
      a: "Closing the main window exits the app. Your Windows settings stay as you left them."
    },
    {
      q: "Where can I get it?",
      a: "Microsoft Store."
    }
  ],
  related: [
    "To show or hide desktop icons quickly, see <a href=\"@iconblind\">IconBlind</a>.",
    "For hot corners that open Windows actions and other Studio Obara apps, see <a href=\"@lazyswitch\">LazySwitch</a>.",
    "<a href=\"@guides/active-window\">You cannot tell which window is active</a>"
  ]
};

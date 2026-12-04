// pt-BR: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Altere as configurações do Windows com facilidade | Studio Obara",
  desc: "Setora lista configurações internas do Windows—toque, Snap, avisos de teclas, barra de tarefas, Menu Iniciar, extensões—em 24 linhas. Windows 10/11, Microsoft Store.",
  category: "Configurações do Windows",
  tagline: "Altere as configurações do Windows com facilidade.",
  lead: "Quando um recurso do Windows é útil, mas atrapalha, alterne-o facilmente em uma lista.",
  note: "O app não monitora nem intercepta teclado ou mouse. Ligar um interruptor não garante que o sintoma pare.",
  heroAlt: "Janela principal do Setora com a categoria « A tela muda ou abre sozinha » e linhas do touchpad, widgets etc.",
  heroCap: "Exemplo de configuração",
  featuresIntro: "Sem percorrer menus profundos das Configurações, altere os ajustes do Windows com facilidade.",
  features: [
    {
      h: "24 itens em uma lista",
      p: "Gestos do touchpad com três e quatro dedos, Widgets, Pesquisa na barra de tarefas, alinhamento do Menu Iniciar, layouts Snap e assistência Snap, avisos de Teclas de aderência/Filtro/Alternância, Print Screen, Xbox Game Bar, extensões de arquivo, reinício de apps ao entrar, apps na inicialização e mais.",
      hl: true
    },
    {
      h: "Selos de reinício e encerramento de sessão",
      p: "Linhas que exigem reiniciar o PC ou encerrar a sessão mostram um selo. Ao sair, pode aparecer um aviso."
    },
    {
      h: "Sem interceptar entrada",
      p: "O Setora não instala hooks próprios de teclado ou mouse. Ele altera configurações do Windows."
    }
  ],
  shots: [
    {
      alt: "Linhas de gestos do touchpad, Widgets e similares — com interruptores e menus",
      cap: "Algumas linhas usam as mesmas opções das Configurações do Windows à direita."
    },
    {
      alt: "Linhas inferiores: extensões, recomendações do Iniciar, apps ao entrar",
      cap: "Linhas que precisam de reinício mostram um selo."
    }
  ],
  faq: [
    {
      q: "Se eu ligar um interruptor, o problema sempre some?",
      a: "Nem sempre. Algumas linhas não se aplicam ao seu PC ou versão do Windows, ou o mesmo sintoma pode ter outra causa — inclusive mouse ou teclado."
    },
    {
      q: "Ele monitora teclado ou mouse?",
      a: "Não. Só altera configurações integradas do Windows (incluindo valores de registro que o Windows já usa)."
    },
    {
      q: "Desliga Teclas de aderência ou Teclas de filtro?",
      a: "Não. Essas linhas só impedem o atalho que mostra o aviso de confirmação. Se você já usa Teclas de aderência, elas continuam funcionando."
    }
  ],
  related: [
    "Para mostrar ou ocultar ícones da área de trabalho rapidamente, veja <a href=\"@iconblind\">IconBlind</a>.",
    "Para cantos ativos que abrem ações do Windows e outros apps Studio Obara, veja <a href=\"@lazyswitch\">LazySwitch</a>.",
    "<a href=\"@guides/active-window\">Não dá para saber qual janela está ativa</a>"
  ],
  rowsCatalog: rowsFor["pt-BR"],
};

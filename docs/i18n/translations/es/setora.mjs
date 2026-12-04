// es: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Cambia los ajustes de Windows con facilidad | Studio Obara",
  desc: "Setora reúne ajustes integrados de Windows (táctil, Snap, avisos de teclas, barra de tareas, Inicio, extensiones) en 24 filas. Windows 10/11, Microsoft Store.",
  category: "Ajustes de Windows",
  tagline: "Cambia los ajustes de Windows con facilidad.",
  lead: "Cuando una función de Windows es útil pero molesta, cámbiala fácilmente desde una lista.",
  note: "La aplicación no supervisa ni intercepta el teclado o el ratón. Activar un interruptor no garantiza que el síntoma desaparezca.",
  heroAlt: "Ventana principal de Setora con la categoría « La pantalla cambia o se abre sola » y filas del panel táctil, widgets, etc.",
  heroCap: "Ejemplo de un ajuste",
  featuresIntro: "Sin recorrer menús profundos de Configuración, cambia los ajustes de Windows fácilmente.",
  features: [
    {
      h: "24 entradas en una sola lista",
      p: "Gestos del panel táctil con tres y cuatro dedos, Widgets, búsqueda en la barra de tareas, alineación de Inicio, diseños Snap y asistencia Snap, avisos de Teclas persistentes/Filtro/Alternancia, Impr. pantalla, Xbox Game Bar, extensiones de archivo, reinicio de apps al iniciar sesión, apps al arranque y más.",
      hl: true
    },
    {
      h: "Insignias de reinicio y cierre de sesión",
      p: "Las filas que requieren reiniciar el PC o cerrar sesión muestran una insignia. Al salir puede aparecer un aviso."
    },
    {
      h: "Sin interceptar la entrada",
      p: "Setora no instala sus propios hooks de teclado o ratón. Cambia los ajustes de Windows."
    }
  ],
  shots: [
    {
      alt: "Filas de gestos del panel táctil, Widgets y similares, con interruptores y menús",
      cap: "Algunas filas usan las mismas opciones que Configuración de Windows a la derecha."
    },
    {
      alt: "Filas inferiores: extensiones, recomendaciones de Inicio, apps al iniciar sesión",
      cap: "Las filas que necesitan reinicio muestran una insignia."
    }
  ],
  faq: [
    {
      q: "Si activo un interruptor, ¿siempre se soluciona el problema?",
      a: "No siempre. Algunas filas no aplican en su PC o versión de Windows, o el mismo síntoma puede tener otra causa, incluido el ratón o el teclado."
    },
    {
      q: "¿Supervisa el teclado o el ratón?",
      a: "No. Solo cambia ajustes integrados de Windows (incluidos valores del registro que Windows ya usa)."
    },
    {
      q: "¿Desactiva Teclas persistentes o Teclas de filtro?",
      a: "No. Esas filas solo detienen el acceso directo que muestra el aviso de confirmación. Si ya usa Teclas persistentes, siguen funcionando."
    }
  ],
  related: [
    "Para mostrar u ocultar iconos del escritorio rápidamente, vea <a href=\"@iconblind\">IconBlind</a>.",
    "Para esquinas activas que abren acciones de Windows y otras apps de Studio Obara, vea <a href=\"@lazyswitch\">LazySwitch</a>.",
    "<a href=\"@guides/active-window\">No se distingue qué ventana está activa</a>"
  ],
  rowsCatalog: rowsFor.es,
};

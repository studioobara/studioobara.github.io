// ko: Setora page copy.
import { rowsFor } from "../../data/setora-rows.mjs";

export default {
  title: "Setora | Windows 설정을 쉽게 변경. | Studio Obara",
  desc: "터치·스냅, 키 확인, 작업 표시줄·시작, 확장자 표시 등 Windows 기본 설정을 한 목록에서 전환하는 Setora. 설정 앱을 뒤지지 않고 24개 항목을 일상 언어로 정리합니다. Windows 10/11, Microsoft Store. Windows 10/11용 설정 도구입니다.",
  category: "Windows 설정",
  tagline: "Windows 설정을 쉽게 변경.",
  lead: "편리한데 조금 거슬리는 Windows 동작을 목록에서 쉽게 전환합니다.",
  note: "이 앱은 키보드·마우스 입력을 감시하거나 가로채지 않습니다. 스위치를 켜도 증상이 반드시 멈추지는 않습니다.",
  heroAlt: "Setora 기본 창. 「화면이 저절로 바뀌거나 열림」 범주와 터치패드·위젯 등의 행",
  heroCap: "설정 항목의 한 예",
  featuresIntro: "설정 앱의 깊은 메뉴 없이, Windows 설정을 쉽게 바꿉니다.",
  features: [
    {
      h: "24개 항목을 한 목록에",
      p: "터치패드 3·4손가락, 위젯, 작업 표시줄 검색, 시작 위치, 스냅 레이아웃, 고정 키 등 확인 메시지, Print Screen, Game Bar, 확장자 표시, 로그인 시 앱 자동 재시작, 시작 시 앱 정리까지.",
      hl: true
    },
    {
      h: "재시작·로그아웃 배지",
      p: "PC 재시작이나 로그아웃이 필요한 행에는 배지가 표시됩니다. 종료 시 안내가 나올 수 있습니다."
    },
    {
      h: "입력 가로채기 없음",
      p: "키보드·마우스 후크를 설치하지 않습니다. Windows 설정만 변경합니다."
    }
  ],
  shots: [
    {
      alt: "터치패드 3·4손가락, 위젯 등 스위치와 드롭다운으로 바꾸는 행",
      cap: "Windows 설정과 같은 선택지를 오른쪽 버튼에서 고르는 항목도 있습니다."
    },
    {
      alt: "확장자 표시, 시작 추천, 로그인 시 자동 실행 등 목록 하단의 행",
      cap: "재시작 후 반영이 필요한 행에는 배지가 표시됩니다."
    }
  ],
  faq: [
    {
      q: "스위치를 켜면 반드시 현상이 고쳐지나요?",
      a: "항상 그렇지는 않습니다. PC·Windows 버전에 따라 해당 없는 행이 있거나, 원인이 다를 수 있습니다."
    },
    {
      q: "키보드·마우스를 감시하나요?",
      a: "아니요. 사용자가 고른 Windows 기본 설정만 바꿉니다."
    },
    {
      q: "고정 키 자체를 끄나요?",
      a: "아니요. 확인 메시지를 띄우는 바로 가기만 끕니다."
    }
  ],
  related: [
    "바탕 화면 아이콘을 빠르게 보이거나 숨기려면 <a href=\"@iconblind\">IconBlind</a>가 편합니다.",
    "화면 모서리에서 동작을 부르려면 <a href=\"@lazyswitch\">LazySwitch</a>를 참고하세요.",
    "<a href=\"@guides/active-window\">어느 창이 활성인지 모를 때</a>"
  ],
  rowsCatalog: rowsFor.ko,
};

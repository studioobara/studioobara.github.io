// ko: guide "hot corners".
export default {
  title: `마우스를 화면 모서리로 옮기기만 해서 앱을 열고 싶어요 | Studio Obara`,
  desc: `마우스를 화면 모서리로 옮기기만 해 Task View, 바탕 화면 표시 등을 실행하려면 LazySwitch 핫 코너가 편리합니다. Windows 10/11에서 모서리별 범위·지연을 설정할 수 있으며 연동 앱은 별도 설치가 필요합니다. 연동 앱은 별도 설치가 필요합니다.`,
  h1: `마우스를 화면 모서리로 옮기기만 해서 앱을 열고 싶어요`,
  body: [
    `마우스를 화면 모서리로 가져가기만 해서 특정 동작을 실행하고 싶을 때는 <a href="@lazyswitch">LazySwitch</a>가 편리합니다. 네 모서리에 서로 다른 동작을 지정할 수 있고, 쓰지 않는 모서리는 끌 수 있습니다.`,
    `지정할 수 있는 것은 작업 보기, 바탕 화면 보기, 바탕 화면 아이콘 표시/숨기기, 그리고 <a href="@deskharbor">DeskHarbor</a>의 팔레트, <a href="@memopalette">MemoPalette</a>의 메모 창, <a href="@vireluno">Vireluno Capture</a>입니다. DeskHarbor, MemoPalette, Vireluno는 LazySwitch에 포함되어 있지 않으므로 별도로 설치해야 합니다.`,
    `반응하는 범위와 대기 시간은 모서리마다 바꿀 수 있습니다. Ctrl 키를 누르고 있을 때만 반응하도록 설정할 수도 있습니다.`,
    `예를 들면 왼쪽 위는 작업 보기, 오른쪽 위는 DeskHarbor, 왼쪽 아래는 MemoPalette, 오른쪽 아래는 Vireluno Capture처럼 쓸 수 있습니다. 어디까지나 한 예이니 네 모서리를 모두 쓸 필요는 없습니다.`,
    `<a href="@guides/desktop#hide">바탕 화면 아이콘을 숨기고 싶을</a> 때는 <a href="@iconblind">IconBlind</a>가 편리합니다. <a href="@guides/desktop#open">지금 바로 바탕 화면 아이콘을 클릭하고 싶을</a> 때는 DeskHarbor가 편리합니다. 연 뒤의 파일 조작에는 DeskHarbor, 캡처한 화면의 주석에는 Vireluno, 메모 편집에는 MemoPalette가 편리합니다. LazySwitch는 마우스를 모서리에 가져가면 해당 앱을 열어 줍니다.`,
  ],
  faq: [
    {
      q: `LazySwitch만 설치하면 되나요?`,
      a: `작업 보기, 바탕 화면 보기, 바탕 화면 아이콘 표시/숨기기만 필요하다면 LazySwitch만으로 충분합니다. 연동 앱도 불러내고 싶다면 DeskHarbor, MemoPalette, Vireluno를 별도로 설치해야 합니다.`,
    },
    {
      q: `의도하지 않게 반응해서 불편해요.`,
      a: `해당 모서리를 끄거나, 감지 범위와 감지 시간을 바꿔 보세요. 또한 Ctrl 키를 누르고 있을 때만 반응하도록 설정하면 오작동이 줄어듭니다.`,
    },
    {
      q: `‘바탕 화면 보기’와 DeskHarbor는 같은 건가요?`,
      a: `다릅니다. Windows의 바탕 화면 보기와 DeskHarbor의 팔레트는 서로 다른 동작입니다. 팔레트는 창을 최소화하지 않고 아이콘을 다룹니다.`,
    },
    {
      q: `메모 기능이나 캡처 기능도 LazySwitch에 포함되어 있나요?`,
      a: `포함되어 있지 않습니다. 메모는 MemoPalette, 캡처는 Vireluno를 설치해 주세요.`,
    },
  ],
  end: {
    h2: `LazySwitch 기능 보기`,
    p: `모서리마다 동작은 물론 감지 범위와 감지 시간까지 지정할 수 있습니다.`,
    btn: `LazySwitch 보기`,
    to: `lazyswitch`,
  },
};

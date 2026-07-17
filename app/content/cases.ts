import type { PatentCase } from "../domain/types";

export const PATENT_CASES: PatentCase[] = [
  {
    id: "movable-divider",
    kind: "tutorial",
    title: "안내 사건 · 칸을 바꾸는 연필 정리통",
    subtitle: "같은 목적도 연결 방식에 따라 다르게 작동할 수 있어요.",
    inventions: [
      {
        id: "fixed-pencil-organizer",
        role: "A",
        name: "고정 칸 연필 정리통",
        fictional: true,
        problem: "길이가 다른 학용품이 한 칸에서 뒤섞여요.",
        purpose: "여러 학용품을 칸으로 나누어 정리해요.",
        parts: ["바닥판", "고정 칸막이 3개", "바깥 벽"],
        operation: ["학용품 길이를 확인해요.", "맞는 고정 칸에 넣어요."],
        observations: ["칸의 너비는 바뀌지 않았어요.", "학용품이 칸별로 나뉘었어요."],
        diagramStyle: "divider",
      },
      {
        id: "movable-pencil-organizer",
        role: "B",
        name: "옮기는 칸 연필 정리통",
        fictional: true,
        problem: "학용품 길이에 맞게 칸의 너비를 바꾸고 싶어요.",
        purpose: "여러 학용품을 칸으로 나누어 정리해요.",
        parts: ["홈이 있는 바닥판", "이동 칸막이 3개", "바깥 벽"],
        operation: ["칸막이를 홈에서 빼요.", "원하는 홈에 다시 끼워요."],
        observations: ["칸의 너비를 바꿀 수 있었어요.", "긴 연필도 한 칸에 들어갔어요."],
        diagramStyle: "divider",
      },
      {
        id: "movable-toolbox",
        role: "C",
        name: "옮기는 칸 공구 상자",
        fictional: true,
        problem: "크기가 다른 공구를 나누어 담고 싶어요.",
        purpose: "공구를 나누어 넣고 옮겨요.",
        parts: ["홈이 있는 상자", "이동 칸막이", "뚜껑과 손잡이"],
        operation: ["칸막이를 알맞은 홈에 끼워요.", "뚜껑을 닫아 옮겨요."],
        observations: ["칸 너비를 바꿀 수 있었어요.", "내부 재료 정보는 제공되지 않았어요."],
        diagramStyle: "divider",
      },
    ],
    shared: {
      question: "A와 B에 모두 있는 목적은 무엇일까요?",
      hint: "두 발명품의 ‘목적’ 자료를 비교해 보세요.",
      supportedId: "organize-sections",
      supportedMessage: "맞아요. 두 발명품 모두 물건을 칸으로 나누어 정리해요.",
      options: [
        { id: "organize-sections", label: "여러 물건을 칸으로 나누어 정리해요.", detail: "A와 B의 목적 카드에서 모두 확인할 수 있어요." },
        { id: "carry-tools", label: "공구를 들고 이동해요.", detail: "이 내용은 C 자료에만 있어요." },
        { id: "same-color", label: "바깥 색이 같아요.", detail: "색은 핵심 기능 근거로 제시되지 않았어요." },
      ],
    },
    difference: {
      question: "A와 B의 칸막이는 어떻게 다를까요?",
      hint: "부품이 바닥판과 어떻게 연결되는지 살펴보세요.",
      supportedId: "fixed-vs-groove",
      supportedMessage: "A는 붙어 있고 B는 홈에서 옮길 수 있어 연결 방식이 달라요.",
      options: [
        { id: "fixed-vs-groove", label: "A는 고정, B는 홈에 끼워 옮겨요.", detail: "부품과 사용 순서 자료가 함께 뒷받침해요." },
        { id: "both-fixed", label: "둘 다 칸막이가 움직이지 않아요.", detail: "B의 사용 순서와 맞지 않아요." },
        { id: "different-purpose", label: "두 발명품의 목적이 완전히 달라요.", detail: "목적 카드에서는 같은 점을 확인할 수 있어요." },
      ],
    },
    effect: {
      question: "B의 연결 방식 변화와 이어지는 관찰은 무엇일까요?",
      hint: "홈에서 옮기는 행동 뒤에 무엇이 달라졌는지 찾아보세요.",
      supportedId: "change-width",
      supportedMessage: "홈을 바꾸어 칸 너비를 조절할 수 있었다는 관찰과 이어져요.",
      options: [
        { id: "change-width", label: "학용품 길이에 맞춰 칸 너비를 바꿀 수 있었어요.", detail: "이동 칸막이와 직접 이어지는 가상 관찰이에요." },
        { id: "becomes-lighter", label: "정리통 무게가 더 가벼워졌어요.", detail: "무게 자료는 제공되지 않았어요." },
        { id: "holds-water", label: "물을 담을 수 있게 되었어요.", detail: "사건의 목적과 관계없는 내용이에요." },
      ],
    },
    referencePrompts: [
      { id: "moving-divider", label: "이동 칸막이", evidence: "C도 칸막이를 다른 홈에 끼워요.", status: "also-seen" },
      { id: "pencil-width", label: "연필 길이에 맞춘 칸 너비", evidence: "C는 공구용이며 연필 사용 자료가 없어요.", status: "not-seen-in-set" },
      { id: "spring", label: "내부 스프링", evidence: "세 발명품 모두 내부 스프링 자료가 없어요.", status: "insufficient" },
    ],
  },
  {
    id: "adjustable-pour-cap",
    kind: "main",
    title: "사건 1 · 양을 바꾸는 물 따르기 뚜껑",
    subtitle: "구멍을 고르는 구조와 움직이는 방식을 나누어 비교해요.",
    inventions: [
      {
        id: "single-hole-cap", role: "A", name: "한 구멍 따르기 뚜껑", fictional: true,
        problem: "물을 한 가지 굵기로만 따를 수 있어요.", purpose: "용기 속 물을 밖으로 따라요.",
        parts: ["뚜껑", "같은 크기 구멍 1개", "고정 테두리"], operation: ["뚜껑을 열어요.", "용기를 기울여요."],
        observations: ["비슷한 기울기에서 물줄기 굵기가 비슷했어요."], diagramStyle: "cap",
      },
      {
        id: "rotary-cap", role: "B", name: "돌림 고리 따르기 뚜껑", fictional: true,
        problem: "필요에 따라 물줄기 굵기를 고르고 싶어요.", purpose: "용기 속 물을 밖으로 따라요.",
        parts: ["크기가 다른 구멍 2개", "회전 고리", "선택 표시"], operation: ["고리를 돌려 구멍을 맞춰요.", "용기를 기울여요."],
        observations: ["작은 구멍은 가는 물줄기, 큰 구멍은 굵은 물줄기가 관찰됐어요."], diagramStyle: "cap",
      },
      {
        id: "slider-cap", role: "C", name: "밀기 판 따르기 뚜껑", fictional: true,
        problem: "두 물줄기 굵기 중 하나를 고르고 싶어요.", purpose: "용기 속 물을 밖으로 따라요.",
        parts: ["크기가 다른 구멍 2개", "슬라이드 판", "손잡이 홈"], operation: ["판을 밀어 구멍을 선택해요.", "용기를 기울여요."],
        observations: ["두 굵기를 고를 수 있었어요.", "회전축 정보는 없어요."], diagramStyle: "cap",
      },
    ],
    shared: {
      question: "A와 B에 모두 있는 구조는 무엇일까요?", hint: "물이 실제로 지나가는 부분을 찾아보세요.", supportedId: "cap-hole",
      supportedMessage: "두 발명품 모두 뚜껑과 물이 나오는 구멍이 있어요.",
      options: [
        { id: "cap-hole", label: "뚜껑과 물이 나오는 구멍이 있어요.", detail: "A와 B의 부품 자료에 모두 있어요." },
        { id: "two-holes", label: "크기가 다른 구멍이 두 개 있어요.", detail: "B에만 명시된 구조예요." },
        { id: "same-decoration", label: "같은 장식이 있어요.", detail: "장식 자료는 비교 근거가 아니에요." },
      ],
    },
    difference: {
      question: "B에서 달라진 작동 방법은 무엇일까요?", hint: "구멍을 어떻게 고르는지 비교해 보세요.", supportedId: "rotate-select",
      supportedMessage: "B는 회전 고리를 돌려 두 구멍 중 하나를 선택해요.",
      options: [
        { id: "rotate-select", label: "회전 고리를 돌려 구멍을 선택해요.", detail: "B의 부품과 사용 순서에 함께 나와요." },
        { id: "tilt-only", label: "기울이기만 하면 돼요.", detail: "A의 방법에 가까워요." },
        { id: "press-button", label: "버튼을 눌러 물을 데워요.", detail: "사건 자료에 없는 기능이에요." },
      ],
    },
    effect: {
      question: "두 크기 구멍 선택과 연결되는 관찰은 무엇일까요?", hint: "가상 시험에서 물줄기 굵기를 비교하세요.", supportedId: "two-streams",
      supportedMessage: "선택한 구멍 크기에 따라 물줄기 굵기가 다르게 관찰됐어요.",
      options: [
        { id: "two-streams", label: "가는 물줄기와 굵은 물줄기를 골라 관찰했어요.", detail: "구멍 크기 변화와 이어져요." },
        { id: "cold-water", label: "물이 더 차가워졌어요.", detail: "온도 자료는 없어요." },
        { id: "bottle-lighter", label: "용기 무게가 줄었어요.", detail: "무게 자료는 없어요." },
      ],
    },
    referencePrompts: [
      { id: "two-size-choice", label: "두 크기 중 선택", evidence: "C도 크기가 다른 두 구멍을 골라요.", status: "also-seen" },
      { id: "rotary-ring", label: "회전 고리", evidence: "A와 C 자료에는 회전 고리가 없어요.", status: "not-seen-in-set" },
      { id: "seal-material", label: "밀봉 재료", evidence: "재료 정보가 제공되지 않았어요.", status: "insufficient" },
    ],
  },
  {
    id: "fold-flat-hook",
    kind: "main",
    title: "사건 2 · 접어 두는 가방 걸이",
    subtitle: "접히는 구조가 같아도 설치 장소와 여는 방법은 다를 수 있어요.",
    inventions: [
      {
        id: "fixed-desk-hook", role: "A", name: "고정형 책상 걸이", fictional: true,
        problem: "가방을 바닥에 놓으면 더러워질 수 있어요.", purpose: "물건을 걸어 바닥과 떨어뜨려요.",
        parts: ["책상 고정부", "고정 갈고리", "받침 면"], operation: ["가방 끈을 갈고리에 걸어요."],
        observations: ["바로 걸 수 있지만 사용하지 않을 때도 돌출됐어요."], diagramStyle: "hook",
      },
      {
        id: "press-fold-hook", role: "B", name: "눌러 접는 책상 걸이", fictional: true,
        problem: "사용하지 않을 때 갈고리가 튀어나오지 않게 하고 싶어요.", purpose: "물건을 걸어 바닥과 떨어뜨려요.",
        parts: ["회전축", "접히는 갈고리", "넓은 누름판"], operation: ["누름판을 눌러 펼쳐요.", "다시 밀어 책상 아래로 접어요."],
        observations: ["쓰지 않을 때 갈고리가 책상 아래로 들어갔어요."], diagramStyle: "hook",
      },
      {
        id: "wall-fold-hook", role: "C", name: "접는 벽 걸이", fictional: true,
        problem: "벽 걸이도 쓰지 않을 때 접고 싶어요.", purpose: "물건을 걸어 바닥과 떨어뜨려요.",
        parts: ["벽 고정부", "회전축", "접히는 갈고리"], operation: ["갈고리 끝을 손으로 당겨요.", "벽 쪽으로 밀어 접어요."],
        observations: ["사용하지 않을 때 접혔어요.", "내부 스프링은 보이지 않아요."], diagramStyle: "hook",
      },
    ],
    shared: {
      question: "A와 B의 공통 목적은 무엇일까요?", hint: "물건과 바닥의 관계를 살펴보세요.", supportedId: "keep-off-floor",
      supportedMessage: "둘 다 물건을 걸어 바닥과 떨어뜨리려는 목적이 있어요.",
      options: [
        { id: "keep-off-floor", label: "물건을 걸어 바닥과 떨어뜨려요.", detail: "A와 B의 목적 자료에 모두 있어요." },
        { id: "fold-away", label: "항상 접어 보관해요.", detail: "A는 접히지 않아요." },
        { id: "light-room", label: "방을 밝게 비춰요.", detail: "사건 자료와 관계없어요." },
      ],
    },
    difference: {
      question: "B에서 달라진 구조는 무엇일까요?", hint: "갈고리가 고정부와 만나는 부분을 보세요.", supportedId: "pivot-fold",
      supportedMessage: "B는 회전축을 중심으로 갈고리가 접혀요.",
      options: [
        { id: "pivot-fold", label: "회전축을 중심으로 갈고리가 접혀요.", detail: "부품과 사용 순서로 확인할 수 있어요." },
        { id: "always-fixed", label: "갈고리가 항상 고정돼요.", detail: "A의 구조에 가까워요." },
        { id: "magnet", label: "자석으로 가방을 붙여요.", detail: "자석 자료는 없어요." },
      ],
    },
    effect: {
      question: "접히는 구조와 이어지는 관찰은 무엇일까요?", hint: "사용하지 않을 때 모습을 비교하세요.", supportedId: "less-protruding",
      supportedMessage: "쓰지 않을 때 책상 아래로 들어갔다는 관찰과 이어져요.",
      options: [
        { id: "less-protruding", label: "사용하지 않을 때 갈고리가 덜 튀어나왔어요.", detail: "접히는 구조의 가상 관찰이에요." },
        { id: "holds-more-weight", label: "무거운 가방도 반드시 버텨요.", detail: "무게 시험 자료는 없어요." },
        { id: "changes-color", label: "접으면 색이 바뀌어요.", detail: "색 변화 자료는 없어요." },
      ],
    },
    referencePrompts: [
      { id: "pivot-feature", label: "회전축으로 접힘", evidence: "C도 회전축과 접히는 갈고리가 있어요.", status: "also-seen" },
      { id: "press-plate", label: "넓은 누름판", evidence: "A와 C 자료에는 누름판이 없어요.", status: "not-seen-in-set" },
      { id: "hidden-spring", label: "보이지 않는 내부 스프링", evidence: "내부 구조 자료가 제공되지 않았어요.", status: "insufficient" },
    ],
  },
  {
    id: "linked-book-clips",
    kind: "main",
    title: "사건 3 · 한 번에 여는 책 받침 집게",
    subtitle: "한 번 누르는 사용법과 두 집게 연결 구조를 따로 살펴봐요.",
    inventions: [
      {
        id: "separate-book-clips", role: "A", name: "양쪽 따로 여는 책 받침", fictional: true,
        problem: "책장을 고정하려면 양쪽 집게를 따로 열어야 해요.", purpose: "종이나 책장이 움직이지 않도록 잡아요.",
        parts: ["받침판", "왼쪽 집게", "오른쪽 집게"], operation: ["왼쪽 집게를 눌러요.", "오른쪽 집게를 눌러요."],
        observations: ["두 집게를 열려면 두 번 눌렀어요."], diagramStyle: "clip",
      },
      {
        id: "linked-lever-clips", role: "B", name: "옆 레버 책 받침", fictional: true,
        problem: "두 집게를 한 번에 열고 싶어요.", purpose: "종이나 책장이 움직이지 않도록 잡아요.",
        parts: ["양쪽 집게", "연결 막대", "옆 레버"], operation: ["옆 레버를 한 번 눌러요.", "연결 막대가 두 집게를 올려요."],
        observations: ["한 번 누르자 두 집게가 함께 올라갔어요."], diagramStyle: "clip",
      },
      {
        id: "top-lever-board", role: "C", name: "위 레버 종이판", fictional: true,
        problem: "긴 집게 하나를 간단히 열고 싶어요.", purpose: "종이가 움직이지 않도록 잡아요.",
        parts: ["위쪽 긴 집게", "레버 1개", "연결축"], operation: ["레버를 한 번 눌러요.", "긴 집게 하나가 열려요."],
        observations: ["한 번 눌러 집게가 열렸어요.", "두 집게 연결 자료는 없어요."], diagramStyle: "clip",
      },
    ],
    shared: {
      question: "A와 B에 모두 있는 구조는 무엇일까요?", hint: "책이나 종이를 받치고 누르는 부분을 찾으세요.", supportedId: "board-clips",
      supportedMessage: "두 발명품 모두 받침판과 종이를 누르는 집게가 있어요.",
      options: [
        { id: "board-clips", label: "받침판과 종이를 누르는 집게가 있어요.", detail: "A와 B의 부품 자료에서 확인돼요." },
        { id: "one-lever", label: "레버 한 번으로 모두 열어요.", detail: "A는 집게를 두 번 눌러요." },
        { id: "same-size", label: "모든 부품 크기가 같아요.", detail: "크기 수치는 제공되지 않았어요." },
      ],
    },
    difference: {
      question: "B에서 달라진 힘 전달 구조는 무엇일까요?", hint: "레버와 두 집게 사이를 살펴보세요.", supportedId: "link-bar",
      supportedMessage: "연결 막대가 레버의 힘을 두 집게에 함께 전해요.",
      options: [
        { id: "link-bar", label: "연결 막대가 두 집게에 함께 힘을 전해요.", detail: "B의 부품과 작동 자료가 뒷받침해요." },
        { id: "separate-press", label: "두 집게를 손으로 각각 눌러요.", detail: "A의 방법이에요." },
        { id: "electric-motor", label: "전동 모터가 집게를 움직여요.", detail: "전기 부품 자료는 없어요." },
      ],
    },
    effect: {
      question: "연결 막대와 이어지는 관찰은 무엇일까요?", hint: "몇 번 눌렀고 몇 개의 집게가 움직였는지 보세요.", supportedId: "one-press-two-clips",
      supportedMessage: "레버를 한 번 누르자 두 집게가 함께 올라갔어요.",
      options: [
        { id: "one-press-two-clips", label: "한 번 눌러 두 집게가 함께 올라갔어요.", detail: "연결 막대 작동과 이어지는 관찰이에요." },
        { id: "stronger-paper", label: "종이가 더 튼튼해졌어요.", detail: "종이 성질은 바뀌지 않아요." },
        { id: "never-breaks", label: "집게가 절대로 고장 나지 않아요.", detail: "내구성 자료는 없어요." },
      ],
    },
    referencePrompts: [
      { id: "single-lever", label: "레버 한 번으로 집게 열기", evidence: "C도 레버를 한 번 눌러 집게를 열어요.", status: "also-seen" },
      { id: "two-clip-link", label: "두 집게를 연결 막대로 함께 올리기", evidence: "A와 C 자료에는 이 구조가 없어요.", status: "not-seen-in-set" },
      { id: "durability", label: "오랫동안 쓸 때의 내구성", evidence: "오랜 사용 시험 자료가 없어요.", status: "insufficient" },
    ],
  },
];

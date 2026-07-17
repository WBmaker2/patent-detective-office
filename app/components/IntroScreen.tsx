interface IntroScreenProps {
  onStart: () => void;
}

const PRINCIPLES = [
  {
    number: "01",
    title: "발명과 특허는 같은 말이 아니에요.",
    body: "발명은 문제를 해결하는 생각과 기술이에요. 특허는 별도의 절차와 판단이 필요한 권리예요.",
  },
  {
    number: "02",
    title: "닮았다는 것만으로 판단할 수 없어요.",
    body: "모양보다 목적, 기능, 부품, 연결 방식, 사용 방법을 근거로 살펴봐요.",
  },
  {
    number: "03",
    title: "오늘은 가상 자료만 비교해요.",
    body: "실제 제품이나 특허를 검색하지 않고, 주어진 사건 자료 안에서만 기록해요.",
  },
];

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <main id="main-content" className="intro-main">
      <section className="intro-hero" aria-labelledby="intro-title">
        <div className="intro-copy">
          <p className="hand-note">탐구 노트</p>
          <h1 id="intro-title">특허 탐정사무소</h1>
          <p className="intro-question">
            가상 발명품의 <strong>같은 점</strong>과 <em>다른 점</em>을 찾아볼까요?
          </p>
          <p className="intro-summary">
            A와 B를 비교하고, 추가 자료 C를 본 뒤 처음 기록을 더 정확하게 고쳐요.
          </p>
          <button type="button" className="primary-button hero-button" onClick={onStart}>
            비교 활동 시작하기
          </button>
        </div>
        <div className="dossier-preview" aria-label="활동 흐름 미리보기">
          <div className="folder-tab">이번 사건 파일</div>
          <p className="dossier-caption">자료가 늘어나면 판단 문장도 달라질 수 있어요.</p>
          <ol className="preview-steps">
            <li><span>A</span>기준 발명품 관찰</li>
            <li><span>B</span>공통점·차이점 비교</li>
            <li><span>C</span>추가 자료로 범위 수정</li>
          </ol>
          <div className="scope-note">
            <span>기록 원칙</span>
            <strong>“이 사건 자료에서는…”</strong>
          </div>
        </div>
      </section>

      <section className="principle-grid" aria-label="활동의 세 가지 원칙">
        {PRINCIPLES.map((principle) => (
          <article className="principle" key={principle.number}>
            <span>{principle.number}</span>
            <div>
              <h2>{principle.title}</h2>
              <p>{principle.body}</p>
            </div>
          </article>
        ))}
      </section>

      <p className="legal-strip">
        이 활동은 법적 특허·침해 판정이 아니에요. 실제 권리 판단에는 별도의 정보와 전문 절차가 필요해요.
      </p>
    </main>
  );
}

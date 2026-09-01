interface IntroScreenProps {
  onStart: () => void;
}

const PRINCIPLES = [
  {
    number: "01",
    title: "발명과 특허는 같은 말이 아니에요.",
    body: "발명은 문제를 해결하는 새로운 생각이에요. 특허는 심사를 거쳐 주는 권리예요.",
  },
  {
    number: "02",
    title: "겉모습만 보고 정하지 않아요.",
    body: "하려는 일, 부품, 쓰는 방법, 해 본 결과를 함께 봐요.",
  },
  {
    number: "03",
    title: "오늘은 가상 자료만 비교해요.",
    body: "오늘은 실제 물건을 검색하지 않아요. 화면에 나온 자료만 봐요.",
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
            A와 B를 비교해요. 그다음 새 자료 C를 보고 생각을 고쳐요.
          </p>
          <button type="button" className="primary-button hero-button gi-pulse" onClick={onStart}>
            비교 활동 시작하기
          </button>
        </div>
        <div className="dossier-preview" aria-label="활동 흐름 미리보기">
          <div className="folder-tab">이번 사건 파일</div>
          <p className="dossier-caption">새 자료를 보면 생각을 적은 문장도 달라질 수 있어요.</p>
          <ol className="preview-steps">
            <li><span>A</span>발명품 A 살펴보기</li>
            <li><span>B</span>A와 B의 같은 점·다른 점 찾기</li>
            <li><span>C</span>새 자료 C를 보고 생각 고치기</li>
          </ol>
          <div className="scope-note">
            <span>기록 원칙</span>
            <strong>이 사건 자료에서 찾은 것만 써요.</strong>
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
        진짜 특허를 판정하는 활동은 아니에요. 실제 판단에는 더 많은 자료와 전문가의 도움이 필요해요.
      </p>
    </main>
  );
}

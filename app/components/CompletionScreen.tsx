interface CompletionScreenProps {
  completedCases: number;
  onRestart: () => void;
}

const LEARNINGS = [
  "목적이 같아도 부품과 작동 방법은 다를 수 있어요.",
  "새로운 점을 말할 때는 어떤 자료와 비교했는지 함께 밝혀요.",
  "자료가 부족하면 억지로 판단하지 않고 ‘아직 몰라요’라고 기록해요.",
];

export function CompletionScreen({ completedCases, onRestart }: CompletionScreenProps) {
  return (
    <main id="main-content" className="completion-main">
      <section className="completion-sheet" aria-labelledby="completion-title">
        <div className="completion-seal" aria-hidden="true">완료</div>
        <p className="step-kicker">탐정 활동 완료</p>
        <h1 id="completion-title" data-step-heading tabIndex={-1}>
          네 사건의 비교를 모두 마쳤어요!
        </h1>
        <p className="completion-count">{completedCases}개 사건 완료</p>
        <p className="completion-summary">
          발명품의 겉모습만 보지 않고, 목적·부품·사용 방법과 자료의 범위를 근거로 살펴봤어요.
        </p>

        <div className="completion-learning">
          <h2>오늘 익힌 세 가지 탐정 습관</h2>
          <ol>
            {LEARNINGS.map((learning) => <li key={learning}>{learning}</li>)}
          </ol>
        </div>

        <div className="completion-boundary">
          <strong>마지막 확인</strong>
          <p>이 활동은 가상 자료 비교 연습이며 실제 특허 가능성이나 침해 여부를 판단하지 않아요.</p>
        </div>

        <button type="button" className="primary-button" onClick={onRestart}>
          처음부터 다시 탐구하기
        </button>
      </section>
    </main>
  );
}

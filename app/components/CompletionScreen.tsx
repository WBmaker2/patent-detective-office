import { useEffect, useRef } from "react";

interface CompletionScreenProps {
  completedCases: number;
  onRestart: () => void;
}

const LEARNINGS = [
  "하려는 일이 같아도 부품은 다를 수 있어요.",
  "어떤 자료를 비교했는지 함께 써요.",
  "자료가 없으면 ‘아직 몰라요’라고 써요.",
];

export function CompletionScreen({ completedCases, onRestart }: CompletionScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    heading.focus({ preventScroll: true });
    if (typeof heading.scrollIntoView === "function") {
      heading.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  return (
    <main id="main-content" className="completion-main">
      <section className="completion-sheet" aria-labelledby="completion-title">
        <div className="completion-seal" aria-hidden="true">완료</div>
        <p className="step-kicker">탐정 활동 완료</p>
        <h1 ref={headingRef} id="completion-title" data-step-heading tabIndex={-1}>
          네 사건의 비교를 모두 마쳤어요!
        </h1>
        <p className="completion-count">{completedCases}개 사건 완료</p>
        <p className="completion-summary">
          겉모습만 보지 않았어요. 하려는 일·부품·쓰는 방법·해 본 결과를 함께 봤어요.
        </p>

        <div className="completion-learning">
          <h2>오늘 익힌 세 가지 탐정 습관</h2>
          <ol>
            {LEARNINGS.map((learning) => <li key={learning}>{learning}</li>)}
          </ol>
        </div>

        <div className="completion-boundary">
          <strong>마지막 확인</strong>
          <p>이 활동만으로 진짜 특허인지, 다른 특허를 따라 했는지 알 수 없어요.</p>
        </div>

        <button type="button" className="primary-button gi-pulse" onClick={onRestart}>
          처음부터 다시 탐구하기
        </button>
      </section>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import { CHANGELOG } from "../content/changelog";
import { PATENT_CASES } from "../content/cases";
import { AppHeader } from "./AppHeader";
import { CaseWorkspace } from "./CaseWorkspace";
import { CompletionScreen } from "./CompletionScreen";
import { InfoDialog } from "./InfoDialog";
import { IntroScreen } from "./IntroScreen";

export function DetectiveApp() {
  const [view, setView] = useState<"intro" | "cases" | "complete">("intro");
  const [caseIndex, setCaseIndex] = useState(0);
  const [dialog, setDialog] = useState<"guide" | "history" | null>(null);
  const caseData = PATENT_CASES[caseIndex];

  useEffect(() => {
    if (view === "intro") {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [view]);

  const completeCase = () => {
    if (caseIndex === PATENT_CASES.length - 1) {
      setView("complete");
      return;
    }
    setCaseIndex((current) => current + 1);
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">본문으로 바로가기</a>
      <AppHeader
        onGuide={() => setDialog("guide")}
        onHistory={() => setDialog("history")}
        caseLabel={view === "cases" ? caseData.title : undefined}
      />
      {view === "cases" ? (
        <CaseWorkspace
          key={caseData.id}
          caseData={caseData}
          caseIndex={caseIndex}
          totalCases={PATENT_CASES.length}
          onCaseComplete={completeCase}
        />
      ) : null}
      {view === "intro" ? <IntroScreen onStart={() => setView("cases")} /> : null}
      {view === "complete" ? (
        <CompletionScreen
          completedCases={PATENT_CASES.length}
          onRestart={() => {
            setCaseIndex(0);
            setView("intro");
          }}
        />
      ) : null}

      <InfoDialog title="활동 안내" open={dialog === "guide"} onClose={() => setDialog(null)}>
        <ol className="guide-list">
          <li>A와 B의 문제·하려는 일·부품·쓰는 방법을 살펴봐요.</li>
          <li>A와 B 자료에서 같은 점과 다른 점을 찾아 골라요.</li>
          <li>바뀐 부품과 직접 해 본 결과를 이어 봐요.</li>
          <li>C 자료를 보고 처음 생각을 다시 살펴봐요.</li>
        </ol>
        <p className="dialog-boundary">자료가 부족하면 “아직 몰라요”라고 기록해도 정상적으로 완료할 수 있어요.</p>
      </InfoDialog>

      <InfoDialog title="업데이트 내역" open={dialog === "history"} onClose={() => setDialog(null)}>
        <ul className="changelog-list">
          {CHANGELOG.map((item) => (
            <li key={item.version}>
              <div><strong>버전 {item.version}</strong><time>{item.date}</time></div>
              <p>{item.summary}</p>
            </li>
          ))}
        </ul>
      </InfoDialog>
    </div>
  );
}

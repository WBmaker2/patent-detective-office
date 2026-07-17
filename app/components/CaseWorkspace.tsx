"use client";

import { useEffect, useRef, useState } from "react";
import type { CaseRecord, PatentCase, ReferenceStatus } from "../domain/types";
import { ChoiceStep } from "./ChoiceStep";
import { ComparisonRecord } from "./ComparisonRecord";
import { InventionPanel } from "./InventionPanel";
import { ReferenceStep } from "./ReferenceStep";

interface CaseWorkspaceProps {
  caseData: PatentCase;
  caseIndex: number;
  totalCases: number;
  onCaseComplete: () => void;
}

const STAGE_LABELS = ["관찰", "공통점", "차이점", "효과", "추가 자료", "기록서"];

export function CaseWorkspace({ caseData, caseIndex, totalCases, onCaseComplete }: CaseWorkspaceProps) {
  const [stage, setStage] = useState(0);
  const [record, setRecord] = useState<CaseRecord>({ referenceDecisions: {} });
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const heading = mainRef.current?.querySelector<HTMLElement>("[data-step-heading]");
    if (!heading) return;

    heading.focus({ preventScroll: true });
    if (typeof heading.scrollIntoView === "function") {
      heading.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, [caseData.id, stage]);

  const updateReference = (promptId: string, status: ReferenceStatus) => {
    setRecord((current) => ({
      ...current,
      referenceDecisions: { ...current.referenceDecisions, [promptId]: status },
    }));
  };

  const finishCase = () => {
    if (caseIndex === totalCases - 1) {
      setStage(0);
      setRecord({ referenceDecisions: {} });
    }
    onCaseComplete();
  };

  return (
    <main id="main-content" className="workspace-main" ref={mainRef}>
      <div className="case-heading-row">
        <div>
          <p className="case-count">{caseIndex + 1} / {totalCases} 사건</p>
          <h1>{caseData.title}</h1>
          <p>{caseData.subtitle}</p>
        </div>
        <ol className="stage-track" aria-label="활동 단계">
          {STAGE_LABELS.map((label, index) => (
            <li
              key={label}
              aria-current={index === stage ? "step" : undefined}
              className={index === stage ? "current" : index < stage ? "done" : ""}
            >
              <span>{index + 1}</span>{label}
            </li>
          ))}
        </ol>
        <p className="stage-current-label" aria-live="polite">
          현재 단계: <strong>{STAGE_LABELS[stage]}</strong>
        </p>
      </div>

      {stage === 0 ? (
        <section className="observe-stage" aria-labelledby="observe-title">
          <div className="section-intro">
            <p className="step-kicker">1 · A와 B 관찰하기</p>
            <h2 id="observe-title" data-step-heading tabIndex={-1}>두 자료를 나란히 살펴보세요.</h2>
            <p>문제, 목적, 부품, 사용 방법, 가상 시험 관찰을 같은 종류끼리 비교해요.</p>
          </div>
          <div className="invention-grid">
            <InventionPanel invention={caseData.inventions[0]} />
            <InventionPanel invention={caseData.inventions[1]} />
          </div>
          <div className="scope-bar"><strong>현재 비교 범위</strong>A와 B 자료만 보고 있어요.</div>
          <div className="step-actions single"><button type="button" className="primary-button" onClick={() => setStage(1)}>공통점 찾기</button></div>
        </section>
      ) : null}

      {stage === 1 ? (
        <ChoiceStep stepLabel="2 · 공통점 찾기" group={caseData.shared} value={record.sharedId}
          onChange={(sharedId) => setRecord((current) => ({ ...current, sharedId }))}
          onBack={() => setStage(0)} onNext={() => setStage(2)} />
      ) : null}

      {stage === 2 ? (
        <ChoiceStep stepLabel="3 · 차이점 찾기" group={caseData.difference} value={record.differenceId}
          onChange={(differenceId) => setRecord((current) => ({ ...current, differenceId }))}
          onBack={() => setStage(1)} onNext={() => setStage(3)} />
      ) : null}

      {stage === 3 ? (
        <ChoiceStep stepLabel="3 · 변화와 효과 연결하기" group={caseData.effect} value={record.effectId}
          onChange={(effectId) => setRecord((current) => ({ ...current, effectId }))}
          onBack={() => setStage(2)} onNext={() => setStage(4)} />
      ) : null}

      {stage === 4 ? (
        <ReferenceStep invention={caseData.inventions[2]} prompts={caseData.referencePrompts}
          values={record.referenceDecisions} onChange={updateReference}
          onBack={() => setStage(3)} onNext={() => setStage(5)} />
      ) : null}

      {stage === 5 ? (
        <ComparisonRecord caseData={caseData} record={record} isLast={caseIndex === totalCases - 1}
          onBack={() => setStage(4)} onNextCase={finishCase} />
      ) : null}
    </main>
  );
}

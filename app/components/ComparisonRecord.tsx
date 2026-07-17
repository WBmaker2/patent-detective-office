import { buildScopeSentence } from "../domain/comparison";
import type { CaseRecord, PatentCase } from "../domain/types";

interface ComparisonRecordProps {
  caseData: PatentCase;
  record: CaseRecord;
  isLast: boolean;
  onNextCase: () => void;
  onBack: () => void;
}

function optionLabel(caseData: PatentCase, group: "shared" | "difference" | "effect", id?: string) {
  return caseData[group].options.find((option) => option.id === id)?.label ?? "선택한 기록 없음";
}

export function ComparisonRecord({ caseData, record, isLast, onNextCase, onBack }: ComparisonRecordProps) {
  return (
    <section className="record-sheet" aria-labelledby="record-title">
      <div className="record-stamp">자료 범위 확인</div>
      <p className="step-kicker">5 · 발명 비교 기록서</p>
      <h2 id="record-title" data-step-heading tabIndex={-1}>{caseData.title}</h2>
      <p className="fiction-notice">이 기록의 A·B·C는 모두 학습을 위해 만든 가상 발명품이에요.</p>

      <dl className="record-list">
        <div><dt>공통점 기록</dt><dd>{optionLabel(caseData, "shared", record.sharedId)}</dd></div>
        <div><dt>차이점 기록</dt><dd>{optionLabel(caseData, "difference", record.differenceId)}</dd></div>
        <div><dt>변화와 관찰 연결</dt><dd>{optionLabel(caseData, "effect", record.effectId)}</dd></div>
      </dl>

      <section className="scope-record" aria-labelledby="scope-record-title">
        <h3 id="scope-record-title">C까지 본 뒤의 범위 문장</h3>
        <ul>
          {caseData.referencePrompts.map((prompt) => {
            const status = record.referenceDecisions[prompt.id];
            return status ? <li key={prompt.id}>{buildScopeSentence(prompt.label, status)}</li> : null;
          })}
        </ul>
      </section>

      <div className="boundary-card">
        <strong>꼭 기억해요</strong>
        <p>이 기록만으로 특허 가능성이나 침해 여부는 판단할 수 없어요.</p>
        <p>실제 권리 판단에는 더 많은 자료, 공식 절차, 전문가의 검토가 필요해요.</p>
      </div>

      <div className="step-actions">
        <button type="button" className="secondary-button" onClick={onBack}>범위 기록 고치기</button>
        <button type="button" className="primary-button" onClick={onNextCase}>
          {isLast ? "전체 활동 마치기" : "다음 사건으로"}
        </button>
      </div>
    </section>
  );
}

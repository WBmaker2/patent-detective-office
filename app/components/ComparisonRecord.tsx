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
      <div className="record-stamp">자료 확인 완료</div>
      <p className="step-kicker">6 · 발명 비교 기록서</p>
      <h2 id="record-title" data-step-heading tabIndex={-1}>{caseData.title}</h2>
      <p className="fiction-notice">A·B·C는 공부를 위해 만든 가상 발명품이에요.</p>

      <dl className="record-list">
        <div><dt>같은 점</dt><dd>{optionLabel(caseData, "shared", record.sharedId)}</dd></div>
        <div><dt>다른 점</dt><dd>{optionLabel(caseData, "difference", record.differenceId)}</dd></div>
        <div><dt>바뀐 점과 결과</dt><dd>{optionLabel(caseData, "effect", record.effectId)}</dd></div>
      </dl>

      <section className="scope-record" aria-labelledby="scope-record-title">
        <h3 id="scope-record-title">C까지 보고 고친 문장</h3>
        <ul>
          {caseData.referencePrompts.map((prompt) => {
            const status = record.referenceDecisions[prompt.id];
            return status ? <li key={prompt.id}>{buildScopeSentence(prompt.label, status)}</li> : null;
          })}
        </ul>
      </section>

      <div className="boundary-card">
        <strong>꼭 기억해요</strong>
        <p>이 활동만으로 진짜 특허인지, 다른 특허를 따라 했는지 알 수 없어요.</p>
        <p>실제 특허·침해 판단에는 더 많은 자료, 공식 절차, 전문가의 검토가 필요해요.</p>
      </div>

      <div className="step-actions">
        <button type="button" className="secondary-button" onClick={onBack}>C 자료 다시 보기</button>
        <button type="button" className="primary-button gi-pulse" onClick={onNextCase}>
          {isLast ? "전체 활동 마치기" : "다음 사건으로"}
        </button>
      </div>
    </section>
  );
}

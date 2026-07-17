import { buildScopeSentence, REFERENCE_LABELS } from "../domain/comparison";
import type { ReferencePrompt, ReferenceStatus } from "../domain/types";
import { InventionPanel } from "./InventionPanel";
import type { Invention } from "../domain/types";

interface ReferenceStepProps {
  invention: Invention;
  prompts: ReferencePrompt[];
  values: Record<string, ReferenceStatus>;
  onChange: (promptId: string, status: ReferenceStatus) => void;
  onNext: () => void;
  onBack: () => void;
}

const STATUSES = Object.keys(REFERENCE_LABELS) as ReferenceStatus[];

export function ReferenceStep({ invention, prompts, values, onChange, onNext, onBack }: ReferenceStepProps) {
  const supportedCount = prompts.filter((prompt) => values[prompt.id] === prompt.status).length;
  const complete = supportedCount === prompts.length;

  return (
    <section className="reference-layout" aria-labelledby="reference-title">
      <div className="reference-intro">
        <p className="step-kicker">4 · 추가 자료로 범위 넓히기</p>
        <h2 id="reference-title" data-step-heading tabIndex={-1}>비교 자료가 하나 더 생겼어요.</h2>
        <p>처음 기록을 틀렸다고 지우지 않아요. C까지 본 뒤 더 정확한 범위 문장을 덧붙여요.</p>
      </div>
      <InventionPanel invention={invention} compact />
      <div className="reference-prompts">
        {prompts.map((prompt, index) => {
          const selected = values[prompt.id];
          return (
            <fieldset
              className={`reference-card ${selected ? (selected === prompt.status ? "supported" : "needs-review") : ""}`}
              key={prompt.id}
            >
              <legend><span>{index + 1}</span>{prompt.label}</legend>
              <p>{prompt.evidence}</p>
              <div className="status-buttons">
                {STATUSES.map((status) => (
                  <button
                    type="button"
                    aria-pressed={selected === status}
                    className={selected === status ? "selected" : ""}
                    key={status}
                    onClick={() => onChange(prompt.id, status)}
                  >
                    {REFERENCE_LABELS[status]}
                  </button>
                ))}
              </div>
              {selected ? (
                <p className={`scope-sentence ${selected === prompt.status ? "supported" : "review"}`} aria-live="polite">
                  {selected === prompt.status
                    ? buildScopeSentence(prompt.label, selected)
                    : "아직 기록서에 넣지 않아요. 위의 C 자료가 이 결론을 뒷받침하는지 한 번 더 확인해 보세요."}
                </p>
              ) : null}
            </fieldset>
          );
        })}
      </div>
      <div className={`reference-progress ${complete ? "complete" : ""}`} role="status" aria-live="polite">
        <div>
          <strong>확인한 근거 {supportedCount} / {prompts.length}</strong>
          <span>{complete ? "모든 근거를 확인했어요." : "C 자료와 맞는 문장을 찾아보세요."}</span>
        </div>
        <progress value={supportedCount} max={prompts.length} aria-label="추가 자료 근거 확인 진행률" />
      </div>
      <div className="step-actions">
        <button type="button" className="secondary-button" onClick={onBack}>이전 비교로</button>
        <button type="button" className="primary-button" disabled={!complete} onClick={onNext}>비교 기록서 만들기</button>
      </div>
    </section>
  );
}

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
  const complete = prompts.every((prompt) => values[prompt.id]);

  return (
    <section className="reference-layout" aria-labelledby="reference-title">
      <div className="reference-intro">
        <p className="step-kicker">4 · 추가 자료로 범위 넓히기</p>
        <h2 id="reference-title">비교 자료가 하나 더 생겼어요.</h2>
        <p>처음 기록을 틀렸다고 지우지 않아요. C까지 본 뒤 더 정확한 범위 문장을 덧붙여요.</p>
      </div>
      <InventionPanel invention={invention} compact />
      <div className="reference-prompts">
        {prompts.map((prompt, index) => {
          const selected = values[prompt.id];
          return (
            <fieldset className="reference-card" key={prompt.id}>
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
                    : "선택한 문장도 기록할 수 있어요. 위의 C 자료가 정말 그 결론을 뒷받침하는지 한 번 더 확인해 보세요."}
                </p>
              ) : null}
            </fieldset>
          );
        })}
      </div>
      <div className="step-actions">
        <button type="button" className="secondary-button" onClick={onBack}>이전 비교로</button>
        <button type="button" className="primary-button" disabled={!complete} onClick={onNext}>비교 기록서 만들기</button>
      </div>
    </section>
  );
}

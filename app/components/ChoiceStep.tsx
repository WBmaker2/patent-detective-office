import { evaluateChoice } from "../domain/comparison";
import type { ChoiceGroup } from "../domain/types";

interface ChoiceStepProps {
  stepLabel: string;
  group: ChoiceGroup;
  value?: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function ChoiceStep({ stepLabel, group, value, onChange, onNext, onBack }: ChoiceStepProps) {
  const feedback = value
    ? evaluateChoice(value, group.supportedId, group.supportedMessage)
    : null;
  const supported = feedback?.supported === true;

  return (
    <section className="choice-sheet" aria-labelledby="choice-heading">
      <p className="step-kicker">{stepLabel}</p>
      <h2 id="choice-heading" data-step-heading tabIndex={-1}>{group.question}</h2>
      <p className="step-hint">{group.hint}</p>
      <div className="choice-list" role="radiogroup" aria-label={group.question}>
        {group.options.map((option) => (
          <button
            type="button"
            role="radio"
            aria-checked={value === option.id}
            className={`choice-card ${value === option.id ? `selected ${supported ? "supported" : "needs-review"}` : ""}`}
            key={option.id}
            onClick={() => onChange(option.id)}
          >
            <span className="choice-dot" aria-hidden="true" />
            <span><strong>{option.label}</strong><small>{option.detail}</small></span>
          </button>
        ))}
      </div>
      <div className={`feedback-box ${supported ? "supported" : ""}`} role="status" aria-live="polite">
        {feedback ? feedback.message : "근거 카드를 하나 고르면 확인 문장이 나타나요."}
      </div>
      <div className="step-actions">
        <button type="button" className="secondary-button" onClick={onBack}>이전 자료 보기</button>
        <button type="button" className="primary-button" disabled={!supported} onClick={onNext}>다음 단계</button>
      </div>
    </section>
  );
}

import { evaluateChoice } from "../domain/comparison";
import type { ChoiceGroup } from "../domain/types";
import { EvidenceReview } from "./EvidenceReview";

interface ChoiceStepProps {
  stepLabel: string;
  group: ChoiceGroup;
  value?: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
  backLabel: string;
  nextLabel: string;
}

export function ChoiceStep({
  stepLabel,
  group,
  value,
  onChange,
  onNext,
  onBack,
  backLabel,
  nextLabel,
}: ChoiceStepProps) {
  const feedback = value
    ? evaluateChoice(value, group.supportedId, group.supportedMessage, group.reviewMessage)
    : null;
  const supported = feedback?.supported === true;

  return (
    <section className="choice-sheet" aria-labelledby="choice-heading">
      <p className="step-kicker">{stepLabel}</p>
      <p className="task-label">이번에 찾을 것</p>
      <h2 id="choice-heading" data-step-heading tabIndex={-1}>{group.question}</h2>
      <p className="step-hint">{group.hint}</p>
      <EvidenceReview rows={group.evidenceReview} />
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
            <span>
              <strong>{option.label}</strong>
              <small>{option.detail}</small>
              {value === option.id ? (
                <span className="choice-state">
                  {supported ? "근거 확인 완료" : "다시 살펴보기"}
                </span>
              ) : null}
            </span>
          </button>
        ))}
      </div>
      <div className={`feedback-box ${supported ? "supported" : ""}`} role="status" aria-live="polite">
        {feedback ? feedback.message : "답을 하나 고르면 바로 확인할 수 있어요."}
      </div>
      <div className="step-actions">
        <button type="button" className="secondary-button" onClick={onBack}>{backLabel}</button>
        <button type="button" className="primary-button gi-pulse" disabled={!supported} onClick={onNext}>{nextLabel}</button>
      </div>
    </section>
  );
}

import type { EvidenceReviewRow } from "../domain/types";

interface EvidenceReviewProps {
  rows: EvidenceReviewRow[];
}

export function EvidenceReview({ rows }: EvidenceReviewProps) {
  return (
    <section className="evidence-review" aria-label="자료 다시 보기">
      <div className="evidence-review-heading">
        <strong>자료 다시 보기</strong>
        <span>A와 B에서 답의 근거를 찾아요.</span>
      </div>
      <div className="evidence-review-rows">
        {rows.map((row) => (
          <div className="evidence-review-row" key={`${row.label}-${row.a}-${row.b}`}>
            <strong>{row.label}</strong>
            <p><span>A</span>{row.a}</p>
            <p><span>B</span>{row.b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

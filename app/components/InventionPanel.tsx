import type { Invention } from "../domain/types";
import { InventionDiagram } from "./InventionDiagram";

interface InventionPanelProps {
  invention: Invention;
  compact?: boolean;
}

export function InventionPanel({ invention, compact = false }: InventionPanelProps) {
  return (
    <article
      className={`invention-panel role-${invention.role.toLowerCase()} ${compact ? "compact" : ""}`}
      role="region"
      aria-label={`가상 발명품 ${invention.role} 자료`}
    >
      <div className="invention-heading">
        <span>가상 발명품 {invention.role}</span>
        <h3>{invention.name}</h3>
      </div>
      <InventionDiagram invention={invention} />
      <dl className="evidence-list">
        <div><dt>해결하려는 문제</dt><dd>{invention.problem}</dd></div>
        <div><dt>하려는 일(목적)</dt><dd>{invention.purpose}</dd></div>
        <div><dt>쓰는 방법</dt><dd>{invention.operation.join(" → ")}</dd></div>
        <div><dt>직접 해 본 결과</dt><dd>{invention.observations.join(" ")}</dd></div>
      </dl>
    </article>
  );
}

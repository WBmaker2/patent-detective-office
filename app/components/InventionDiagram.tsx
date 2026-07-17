import type { Invention } from "../domain/types";

interface InventionDiagramProps {
  invention: Invention;
}

export function InventionDiagram({ invention }: InventionDiagramProps) {
  return (
    <div className={`parts-diagram diagram-${invention.diagramStyle}`} aria-hidden="true">
      <div className="diagram-object">
        <span className="shape shape-one" />
        <span className="shape shape-two" />
        <span className="shape shape-three" />
      </div>
      <ol className="diagram-labels">
        {invention.parts.slice(0, 3).map((part, index) => (
          <li key={part}><span>{index + 1}</span>{part}</li>
        ))}
      </ol>
    </div>
  );
}

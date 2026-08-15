/* eslint-disable @next/next/no-img-element */
import type { Invention } from "../domain/types";

interface InventionDiagramProps {
  invention: Invention;
}

export function InventionDiagram({ invention }: InventionDiagramProps) {
  const pageBase =
    (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL ?? "/";
  const imagePath = invention.imagePath.startsWith("/")
    ? `${pageBase}${invention.imagePath.slice(1)}`
    : invention.imagePath;

  return (
    <figure className="parts-diagram">
      <div className="invention-visual-frame">
        <img
          className="invention-visual"
          src={imagePath}
          alt={invention.imageAlt}
          width={900}
          height={900}
          loading={invention.role === "C" ? "lazy" : "eager"}
          decoding="async"
        />
      </div>
      <figcaption className="diagram-caption">
        <strong>눈여겨볼 부품</strong>
        <ol className="diagram-labels">
          {invention.parts.slice(0, 3).map((part, index) => (
            <li key={part}><span>{index + 1}</span>{part}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

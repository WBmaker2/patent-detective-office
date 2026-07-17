export type InventionRole = "A" | "B" | "C";
export type CaseKind = "tutorial" | "main";
export type ReferenceStatus =
  | "also-seen"
  | "not-seen-in-set"
  | "insufficient";

export interface Invention {
  id: string;
  role: InventionRole;
  name: string;
  fictional: true;
  problem: string;
  purpose: string;
  parts: string[];
  operation: string[];
  observations: string[];
  imagePath: string;
  imageAlt: string;
}

export interface EvidenceOption {
  id: string;
  label: string;
  detail: string;
}

export interface EvidenceReviewRow {
  label: string;
  a: string;
  b: string;
}

export interface ChoiceGroup {
  question: string;
  hint: string;
  evidenceReview: EvidenceReviewRow[];
  reviewMessage: string;
  options: EvidenceOption[];
  supportedId: string;
  supportedMessage: string;
}

export interface ReferencePrompt {
  id: string;
  label: string;
  evidence: string;
  status: ReferenceStatus;
}

export interface PatentCase {
  id: string;
  kind: CaseKind;
  title: string;
  subtitle: string;
  inventions: [Invention, Invention, Invention];
  shared: ChoiceGroup;
  difference: ChoiceGroup;
  effect: ChoiceGroup;
  referencePrompts: ReferencePrompt[];
}

export interface CaseRecord {
  sharedId?: string;
  differenceId?: string;
  effectId?: string;
  referenceDecisions: Record<string, ReferenceStatus>;
}

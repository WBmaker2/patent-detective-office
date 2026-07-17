import type { ReferenceStatus } from "./types";

export interface ChoiceFeedback {
  supported: boolean;
  message: string;
}

export function evaluateChoice(
  selectedId: string,
  supportedId: string,
  supportedMessage = "두 자료에서 모두 확인했어요.",
  reviewMessage = "같은 종류의 자료를 한 번 더 나란히 살펴보세요.",
): ChoiceFeedback {
  if (selectedId === supportedId) {
    return { supported: true, message: supportedMessage };
  }

  return {
    supported: false,
    message: reviewMessage,
  };
}

export function buildScopeSentence(
  label: string,
  status: ReferenceStatus,
): string {
  if (status === "also-seen") {
    return `C에서도 확인했어요: ${label}.`;
  }
  if (status === "insufficient") {
    return `자료가 없어서 아직 몰라요: ${label}.`;
  }
  return `C에서는 못 찾았어요: ${label}.`;
}

export const REFERENCE_LABELS: Record<ReferenceStatus, string> = {
  "also-seen": "C에도 있어요",
  "not-seen-in-set": "C에서는 못 찾았어요",
  insufficient: "자료가 없어서 아직 몰라요",
};

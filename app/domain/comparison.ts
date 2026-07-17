import type { ReferenceStatus } from "./types";

export interface ChoiceFeedback {
  supported: boolean;
  message: string;
}

export function evaluateChoice(
  selectedId: string,
  supportedId: string,
  supportedMessage = "두 자료에서 모두 확인했어요.",
): ChoiceFeedback {
  if (selectedId === supportedId) {
    return { supported: true, message: supportedMessage };
  }

  return {
    supported: false,
    message: "좋은 관찰이에요. 두 발명품의 같은 종류 자료를 한 번 더 나란히 살펴보세요.",
  };
}

export function buildScopeSentence(
  label: string,
  status: ReferenceStatus,
): string {
  if (status === "also-seen") {
    return `추가 비교품 C에도 ${label} 특징이 있어요.`;
  }
  if (status === "insufficient") {
    return `${label}에 관한 자료가 부족해서 같은지 다른지 아직 몰라요.`;
  }
  return `이 사건 자료에서는 ${label} 특징을 아직 보지 못했어요.`;
}

export const REFERENCE_LABELS: Record<ReferenceStatus, string> = {
  "also-seen": "추가 비교품에도 있어요",
  "not-seen-in-set": "이 사건 자료에서는 아직 못 봤어요",
  insufficient: "자료가 부족해 아직 몰라요",
};

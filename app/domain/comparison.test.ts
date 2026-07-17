import { describe, expect, it } from "vitest";
import { buildScopeSentence, evaluateChoice } from "./comparison";

describe("comparison rules", () => {
  it("marks a reviewed choice as supported", () => {
    expect(evaluateChoice("shared-purpose", "shared-purpose")).toEqual({
      supported: true,
      message: "두 자료에서 모두 확인했어요.",
    });
  });

  it("keeps not-seen language inside the case evidence boundary", () => {
    expect(buildScopeSentence("회전 고리", "not-seen-in-set")).toBe(
      "이 사건 자료에서는 회전 고리 특징을 아직 보지 못했어요.",
    );
  });

  it("accepts uncertainty as a normal evidence result", () => {
    expect(buildScopeSentence("내부 스프링", "insufficient")).toBe(
      "내부 스프링에 관한 자료가 부족해서 같은지 다른지 아직 몰라요.",
    );
  });
});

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
      "C에서는 못 찾았어요: 회전 고리.",
    );
  });

  it("accepts uncertainty as a normal evidence result", () => {
    expect(buildScopeSentence("내부 스프링", "insufficient")).toBe(
      "자료가 없어서 아직 몰라요: 내부 스프링.",
    );
  });
});

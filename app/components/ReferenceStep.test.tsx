import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PATENT_CASES } from "../content/cases";
import { ReferenceStep } from "./ReferenceStep";

describe("ReferenceStep", () => {
  it("requires every C comparison to be supported before making the record", async () => {
    const user = userEvent.setup();
    const caseData = PATENT_CASES[0];
    const values: Record<string, "also-seen" | "not-seen-in-set" | "insufficient"> = {};
    const onChange = vi.fn((promptId, status) => {
      values[promptId] = status;
      rerenderStep();
    });
    const onNext = vi.fn();
    const view = render(<div />);

    function rerenderStep() {
      view.rerender(
        <ReferenceStep
          invention={caseData.inventions[2]}
          prompts={caseData.referencePrompts}
          values={values}
          onChange={onChange}
          onBack={vi.fn()}
          onNext={onNext}
        />,
      );
    }

    rerenderStep();
    const movingDivider = screen.getByRole("group", { name: /이동 칸막이/ });
    const pencilWidth = screen.getByRole("group", { name: /연필 길이에 맞춘 칸 너비/ });
    const spring = screen.getByRole("group", { name: /내부 스프링/ });

    await user.click(within(movingDivider).getByRole("button", { name: "자료가 부족해 아직 몰라요" }));
    await user.click(within(pencilWidth).getByRole("button", { name: "이 사건 자료에서는 아직 못 봤어요" }));
    await user.click(within(spring).getByRole("button", { name: "자료가 부족해 아직 몰라요" }));
    expect(screen.getByRole("button", { name: "비교 기록서 만들기" })).toBeDisabled();

    await user.click(within(movingDivider).getByRole("button", { name: "추가 비교품에도 있어요" }));
    expect(screen.getByRole("button", { name: "비교 기록서 만들기" })).toBeEnabled();
    expect(screen.getByText("확인한 근거 3 / 3")).toBeVisible();
  });
});

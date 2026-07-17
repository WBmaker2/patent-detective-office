import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CompletionScreen } from "./CompletionScreen";

describe("CompletionScreen", () => {
  it("summarizes the finished activity and can restart", async () => {
    const user = userEvent.setup();
    const onRestart = vi.fn();
    render(<CompletionScreen completedCases={4} onRestart={onRestart} />);

    expect(screen.getByRole("heading", { name: "네 사건의 비교를 모두 마쳤어요!" })).toBeVisible();
    expect(screen.getByText("4개 사건 완료")).toBeVisible();
    expect(screen.getByText(/하려는 일·부품·쓰는 방법/)).toBeVisible();
    expect(screen.getByText(/진짜 특허인지/)).toBeVisible();
    await user.click(screen.getByRole("button", { name: "처음부터 다시 탐구하기" }));
    expect(onRestart).toHaveBeenCalledOnce();
  });
});

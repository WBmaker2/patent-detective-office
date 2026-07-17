import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "../page";

describe("choice step for younger students", () => {
  it("shows the exact evidence to review and names the next action", async () => {
    const user = userEvent.setup();
    render(<Home />);

    await user.click(screen.getByRole("button", { name: "비교 활동 시작하기" }));
    await user.click(screen.getByRole("button", { name: "공통점 찾기" }));

    expect(screen.getByRole("region", { name: "자료 다시 보기" })).toHaveTextContent("하려는 일");
    await user.click(screen.getByRole("radio", { name: /공구를 들고 이동해요/ }));
    expect(screen.getByRole("status")).toHaveTextContent("‘하려는 일’ 칸을 다시 보세요");
    expect(screen.getByRole("button", { name: "차이점 찾으러 가기" })).toBeDisabled();
  });
});

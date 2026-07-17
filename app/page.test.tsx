import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("student activity", () => {
  it("starts with clear fictional and legal boundaries", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "본문으로 바로가기" })).toHaveAttribute("href", "#main-content");
    expect(screen.getByRole("heading", { name: "특허 탐정사무소" })).toBeVisible();
    expect(screen.getByText("가상 발명품 비교 연구실")).toBeVisible();
    expect(screen.getByText(/진짜 특허를 판정하는 활동은 아니에요/)).toBeVisible();
  });

  it("keeps the next step locked until the evidence is supported", async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.click(screen.getByRole("button", { name: "비교 활동 시작하기" }));
    await user.click(screen.getByRole("button", { name: "공통점 찾기" }));

    await user.click(screen.getByRole("radio", { name: /공구를 들고 이동해요/ }));
    expect(screen.getByRole("button", { name: "차이점 찾으러 가기" })).toBeDisabled();

    await user.click(screen.getByRole("radio", { name: /여러 물건을 칸으로 나누어 정리해요/ }));
    expect(screen.getByRole("button", { name: "차이점 찾으러 가기" })).toBeEnabled();
  });

  it("moves from the introduction into the tutorial observation", async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.click(screen.getByRole("button", { name: "비교 활동 시작하기" }));
    expect(screen.getByRole("heading", { level: 1, name: /칸을 바꾸는 연필 정리통/ })).toBeVisible();
    expect(screen.getByRole("region", { name: "가상 발명품 A 자료" })).toBeVisible();
    expect(screen.getByRole("region", { name: "가상 발명품 B 자료" })).toBeVisible();
    expect(screen.getAllByText("하려는 일(목적)")).toHaveLength(2);
    expect(screen.getAllByText("직접 해 본 결과")).toHaveLength(2);
  });

  it("opens the update history as an accessible dialog", async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.click(screen.getByRole("button", { name: "업데이트 내역 열기" }));
    expect(screen.getByRole("dialog", { name: "업데이트 내역" })).toBeVisible();
    expect(screen.getByText("버전 1.3.0")).toBeVisible();
    expect(screen.getByText("2026-07-18")).toBeVisible();
    expect(screen.getAllByText("2026-07-17")).toHaveLength(3);
  });

  it("closes an information dialog with Escape", async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.click(screen.getByRole("button", { name: "업데이트 내역 열기" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "업데이트 내역" })).not.toBeInTheDocument();
  });

  it("completes the tutorial through the evidence range record", async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.click(screen.getByRole("button", { name: "비교 활동 시작하기" }));
    await user.click(screen.getByRole("button", { name: "공통점 찾기" }));
    await user.click(screen.getByRole("radio", { name: /여러 물건을 칸으로 나누어 정리해요/ }));
    await user.click(screen.getByRole("button", { name: "차이점 찾으러 가기" }));
    await user.click(screen.getByRole("radio", { name: /A는 고정, B는 홈에 끼워 옮겨요/ }));
    await user.click(screen.getByRole("button", { name: "결과 찾으러 가기" }));
    await user.click(screen.getByRole("radio", { name: /학용품 길이에 맞춰 칸 너비를 바꿀 수 있었어요/ }));
    await user.click(screen.getByRole("button", { name: "추가 자료 C 보기" }));

    const alsoSeen = screen.getAllByRole("button", { name: "C에도 있어요" });
    const notSeen = screen.getAllByRole("button", { name: "C에서는 못 찾았어요" });
    const insufficient = screen.getAllByRole("button", { name: "자료가 없어서 아직 몰라요" });
    await user.click(alsoSeen[0]);
    await user.click(notSeen[1]);
    await user.click(insufficient[2]);
    await user.click(screen.getByRole("button", { name: "비교 기록서 만들기" }));

    expect(screen.getByRole("heading", { level: 2, name: /칸을 바꾸는 연필 정리통/ })).toBeVisible();
    expect(screen.getByText(/이 활동만으로 진짜 특허인지/)).toBeVisible();
  });
});

import { describe, expect, it } from "vitest";
import { PATENT_CASES } from "./cases";

const prohibitedVerdicts = /특허 합격|침해했|베꼈|모방품|유사도\s*\d/;

describe("fictional case bank", () => {
  it("contains one tutorial and three main cases", () => {
    expect(PATENT_CASES).toHaveLength(4);
    expect(PATENT_CASES.filter((item) => item.kind === "tutorial")).toHaveLength(1);
  });

  it("keeps every case to exactly three fictional inventions", () => {
    for (const caseData of PATENT_CASES) {
      expect(caseData.inventions.map((item) => item.role)).toEqual(["A", "B", "C"]);
      expect(caseData.inventions.every((item) => item.fictional)).toBe(true);
    }
  });

  it("never stores a legal verdict in student content", () => {
    expect(JSON.stringify(PATENT_CASES)).not.toMatch(prohibitedVerdicts);
  });

  it("offers all three reference evidence states", () => {
    const statuses = new Set(
      PATENT_CASES.flatMap((item) => item.referencePrompts.map((prompt) => prompt.status)),
    );
    expect(statuses).toEqual(new Set(["also-seen", "not-seen-in-set", "insufficient"]));
  });

  it("provides a distinct educational illustration and alt text for every invention", () => {
    const inventions = PATENT_CASES.flatMap((item) => item.inventions);
    const imagePaths = inventions.map((item) => item.imagePath);

    expect(new Set(imagePaths).size).toBe(inventions.length);
    for (const invention of inventions) {
      expect(invention.imagePath).toMatch(/^\/inventions\/[a-z0-9-]+\.jpg$/);
      expect(invention.imageAlt.length).toBeGreaterThan(20);
      expect(invention.imageAlt).toContain(invention.name);
    }
  });

  it("gives every choice step a short evidence review and a concrete retry message", () => {
    for (const caseData of PATENT_CASES) {
      for (const group of [caseData.shared, caseData.difference, caseData.effect]) {
        expect(group.evidenceReview.length).toBeGreaterThan(0);
        expect(group.evidenceReview.every((row) => row.label && row.a && row.b)).toBe(true);
        expect(group.reviewMessage).toMatch(/다시 보세요/);
      }
    }
  });
});

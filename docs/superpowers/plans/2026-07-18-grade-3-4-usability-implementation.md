# 특허 탐정사무소 3~4학년 사용성 개선 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 초등학교 3~4학년 학생이 쉬운 문장과 화면 안의 근거를 보고 네 사건을 스스로 끝낼 수 있도록 기존 앱을 개선하고 공개 배포합니다.

**Architecture:** 기존 React 컴포넌트와 사건 데이터 구조를 유지하되, 각 선택 문제 데이터에 A·B 근거 요약과 문제별 재검토 문장을 추가합니다. `ChoiceStep`은 이 데이터를 읽어 근거 상자와 구체적 피드백을 표시하고, 나머지 화면은 쉬운 용어와 짧은 행동 문장으로 바꿉니다.

**Tech Stack:** React 19, TypeScript 5.9, CSS, Vitest, React Testing Library, vinext, Sites

## Global Constraints

- 대상 독자는 초등학교 3~4학년입니다.
- 쉬운 표현을 먼저 쓰고 필요한 핵심 용어만 괄호로 덧붙입니다.
- 한 문장에는 한 가지 행동이나 사실만 담습니다.
- 기존 가상 발명품 이미지, 정답 잠금, 키보드 초점 이동, 법적 경계를 유지합니다.
- 모든 파일은 500줄 미만으로 유지합니다.
- 업데이트 내역에 `2026-07-18`, `1.3.0`을 추가합니다.
- 자동 검사와 데스크톱·390×844 모바일 실사용 검증을 통과한 소스만 공개 배포합니다.

---

### Task 1: 선택 문제의 근거 데이터 계약 추가

**Files:**
- Modify: `app/domain/types.ts`
- Modify: `app/content/cases.ts`
- Modify: `app/content/cases.test.ts`

**Interfaces:**
- Produces: `EvidenceReviewRow { label: string; a: string; b: string }`
- Produces: `ChoiceGroup.evidenceReview: EvidenceReviewRow[]`
- Produces: `ChoiceGroup.reviewMessage: string`
- Consumes: 기존 `ChoiceGroup.question`, `hint`, `options`, `supportedId`, `supportedMessage`

- [ ] **Step 1: 실패하는 콘텐츠 테스트 작성**

```ts
it("gives every choice step a short evidence review and a concrete retry message", () => {
  for (const caseData of PATENT_CASES) {
    for (const group of [caseData.shared, caseData.difference, caseData.effect]) {
      expect(group.evidenceReview.length).toBeGreaterThan(0);
      expect(group.evidenceReview.every((row) => row.label && row.a && row.b)).toBe(true);
      expect(group.reviewMessage).toMatch(/다시 보세요/);
    }
  }
});
```

- [ ] **Step 2: 테스트가 새 데이터 부재로 실패하는지 확인**

Run: `npm test -- --run app/content/cases.test.ts`

Expected: `evidenceReview` 또는 `reviewMessage`가 없어서 FAIL.

- [ ] **Step 3: 타입 계약과 네 사건 데이터를 구현**

```ts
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
```

각 그룹에 다음 근거와 재검토 문장을 정확히 넣습니다.

| 사건·단계 | 근거 행 | 재검토 문장 |
| --- | --- | --- |
| 안내·공통점 | 하려는 일 / `여러 학용품을 칸으로 나누어 정리해요.` / 같은 문장 | `A와 B의 ‘하려는 일’ 칸을 다시 보세요.` |
| 안내·차이점 | 칸막이 / `바닥에 붙어 있어요.` / `홈에서 빼서 옮겨요.` | `A와 B의 칸막이가 바닥과 어떻게 이어졌는지 다시 보세요.` |
| 안내·결과 | 쓰는 방법 / `맞는 고정 칸에 넣어요.` / `칸막이를 다른 홈에 끼워요.`; 해 본 결과 / `칸 너비가 그대로예요.` / `칸 너비를 바꿀 수 있어요.` | `B의 ‘쓰는 방법’과 ‘직접 해 본 결과’를 다시 보세요.` |
| 사건1·공통점 | 부품 / `뚜껑과 구멍 1개` / `뚜껑과 구멍 2개` | `A와 B에서 물이 나오는 부분을 다시 보세요.` |
| 사건1·차이점 | 쓰는 방법 / `뚜껑을 열고 기울여요.` / `고리를 돌려 구멍을 고른 뒤 기울여요.` | `B가 구멍을 고르는 방법을 다시 보세요.` |
| 사건1·결과 | 해 본 결과 / `물줄기 굵기가 비슷해요.` / `가는 줄기와 굵은 줄기를 고를 수 있어요.` | `B의 구멍 크기와 물줄기 결과를 다시 보세요.` |
| 사건2·공통점 | 하려는 일 / `가방을 바닥에서 떨어뜨려요.` / 같은 문장 | `A와 B의 ‘하려는 일’ 칸을 다시 보세요.` |
| 사건2·차이점 | 갈고리 / `고정되어 있어요.` / `회전축으로 접혀요.` | `B의 갈고리가 책상과 이어진 부분을 다시 보세요.` |
| 사건2·결과 | 해 본 결과 / `쓰지 않을 때도 튀어나와요.` / `책상 아래로 접혀 들어가요.` | `B를 쓰지 않을 때의 모습을 다시 보세요.` |
| 사건3·공통점 | 부품 / `받침판과 집게 2개` / `받침판과 집게 2개` | `A와 B에서 종이를 잡는 부품을 다시 보세요.` |
| 사건3·차이점 | 쓰는 방법 / `두 집게를 따로 눌러요.` / `레버 한 번으로 두 집게를 올려요.` | `B의 레버와 두 집게 사이를 다시 보세요.` |
| 사건3·결과 | 해 본 결과 / `두 번 눌러 두 집게를 열어요.` / `한 번 눌러 두 집게가 함께 열려요.` | `몇 번 눌렀고 몇 개의 집게가 움직였는지 다시 보세요.` |

- [ ] **Step 4: 콘텐츠 테스트 통과 확인**

Run: `npm test -- --run app/content/cases.test.ts`

Expected: PASS.

### Task 2: 선택 화면에 근거 다시 보기와 목적형 이동 추가

**Files:**
- Create: `app/components/EvidenceReview.tsx`
- Create: `app/components/ChoiceStep.test.tsx`
- Modify: `app/components/ChoiceStep.tsx`
- Modify: `app/components/CaseWorkspace.tsx`
- Modify: `app/domain/comparison.ts`
- Modify: `app/styles/workspace.css`
- Modify: `app/styles/responsive.css`

**Interfaces:**
- Consumes: `ChoiceGroup.evidenceReview`, `ChoiceGroup.reviewMessage`
- Produces: `EvidenceReview({ rows }: { rows: EvidenceReviewRow[] })`
- Produces: `ChoiceStep.backLabel: string`, `ChoiceStep.nextLabel: string`

- [ ] **Step 1: 실패하는 선택 화면 테스트 작성**

```tsx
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
```

- [ ] **Step 2: 새 근거 상자와 버튼이 없어 실패하는지 확인**

Run: `npm test -- --run app/components/ChoiceStep.test.tsx`

Expected: `자료 다시 보기` region 또는 `차이점 찾으러 가기` 버튼을 찾지 못해 FAIL.

- [ ] **Step 3: `EvidenceReview`와 선택 화면 상태 문구 구현**

```tsx
export function EvidenceReview({ rows }: { rows: EvidenceReviewRow[] }) {
  return (
    <section className="evidence-review" aria-label="자료 다시 보기">
      <strong>자료 다시 보기</strong>
      {rows.map((row) => (
        <div className="evidence-review-row" key={row.label}>
          <span>{row.label}</span><p><b>A</b>{row.a}</p><p><b>B</b>{row.b}</p>
        </div>
      ))}
    </section>
  );
}
```

`ChoiceStep`은 질문 위에 `이번에 찾을 것`, 질문 아래에 `EvidenceReview`, 선택 카드 아래에 `다시 살펴보기` 또는 `근거 확인 완료`를 표시합니다. 오답일 때는 `group.reviewMessage`를 사용합니다.

- [ ] **Step 4: 단계별 버튼 문구와 번호를 통일**

```tsx
<ChoiceStep stepLabel="2 · 공통점 찾기" backLabel="A·B 자료 다시 보기" nextLabel="차이점 찾으러 가기" />
<ChoiceStep stepLabel="3 · 차이점 찾기" backLabel="공통점으로 돌아가기" nextLabel="결과 찾으러 가기" />
<ChoiceStep stepLabel="4 · 결과 찾기" backLabel="차이점으로 돌아가기" nextLabel="추가 자료 C 보기" />
```

단계 트랙의 `효과`는 `결과`로 바꿉니다.

- [ ] **Step 5: 데스크톱·모바일 근거 상자 스타일 구현**

```css
.evidence-review-row { display:grid; grid-template-columns:8rem 1fr 1fr; gap:.75rem; }
@media (max-width: 720px) {
  .evidence-review-row { grid-template-columns:1fr; }
}
```

- [ ] **Step 6: 선택 화면 테스트와 기존 페이지 테스트 통과 확인**

Run: `npm test -- --run app/components/ChoiceStep.test.tsx app/page.test.tsx`

Expected: PASS.

### Task 3: 첫 화면·자료 카드·C 단계·기록서 문장 단순화

**Files:**
- Modify: `app/components/IntroScreen.tsx`
- Modify: `app/components/InventionPanel.tsx`
- Modify: `app/components/ReferenceStep.tsx`
- Modify: `app/components/ComparisonRecord.tsx`
- Modify: `app/components/CompletionScreen.tsx`
- Modify: `app/domain/comparison.ts`
- Modify: `app/content/cases.ts`
- Modify: `app/page.test.tsx`
- Modify: `app/components/ReferenceStep.test.tsx`
- Modify: `app/components/CompletionScreen.test.tsx`

**Interfaces:**
- Consumes: 기존 `Invention`과 `ReferenceStatus`
- Produces: 쉬운 자료 항목명과 C 상태 문장

- [ ] **Step 1: 실패하는 쉬운 문장 테스트 작성**

```tsx
expect(screen.getByText("하려는 일(목적)")).toBeVisible();
expect(screen.getByText("직접 해 본 결과")).toBeVisible();
expect(screen.getByText(/진짜 특허를 판정하는 활동은 아니에요/)).toBeVisible();
```

`ReferenceStep.test.tsx`에서는 `C에도 있어요`, `C에서는 못 찾았어요`, `자료가 없어서 아직 몰라요`, `3개 중 2개 확인`을 검증합니다.

- [ ] **Step 2: 기존 어려운 문장 때문에 실패하는지 확인**

Run: `npm test -- --run app/page.test.tsx app/components/ReferenceStep.test.tsx app/components/CompletionScreen.test.tsx`

Expected: 새 쉬운 문장을 찾지 못해 FAIL.

- [ ] **Step 3: 화면 공통 문구를 정확히 교체**

```ts
export const REFERENCE_LABELS = {
  "also-seen": "C에도 있어요",
  "not-seen-in-set": "C에서는 못 찾았어요",
  insufficient: "자료가 없어서 아직 몰라요",
} as const;
```

자료 카드 항목은 `해결하려는 문제`, `하려는 일(목적)`, `쓰는 방법`, `직접 해 본 결과`로 바꿉니다. 첫 화면의 요약은 `A와 B를 비교해요. 그다음 새 자료 C를 보고 생각을 고쳐요.`로 바꿉니다. 법률 안내는 `진짜 특허를 판정하는 활동은 아니에요.`를 첫 문장으로 둡니다.

- [ ] **Step 4: 사건 콘텐츠의 어려운 낱말을 쉬운 표현으로 교체**

`연결 방식`은 `부품이 이어진 방법`, `구조`는 문맥에 따라 `부품 모습` 또는 `이어진 방법`, `관찰`은 `해 본 결과`, `명시된`은 `나온`, `제공되지 않았어요`는 `자료에 없어요`, `내구성`은 `오래 써도 튼튼한지`로 바꿉니다.

- [ ] **Step 5: 기록서·완료 화면을 짧은 문장으로 교체**

기록서 제목 `C까지 본 뒤의 범위 문장`은 `C까지 보고 고친 문장`, 법률 설명은 `이 활동만으로 진짜 특허인지, 다른 특허를 따라 했는지 알 수 없어요.`로 바꿉니다. 완료 습관은 각각 한 문장 25자 안팎으로 줄입니다.

- [ ] **Step 6: 쉬운 문장 테스트 통과 확인**

Run: `npm test -- --run app/page.test.tsx app/components/ReferenceStep.test.tsx app/components/CompletionScreen.test.tsx`

Expected: PASS.

### Task 4: 업데이트 내역과 회귀 검증

**Files:**
- Modify: `app/content/changelog.ts`
- Modify: `docs/superpowers/plans/2026-07-18-grade-3-4-usability-implementation.md`

**Interfaces:**
- Produces: `CHANGELOG[0]` 버전 `1.3.0`

- [ ] **Step 1: 업데이트 내역 테스트를 1.3.0 기준으로 수정**

```tsx
expect(screen.getByText("버전 1.3.0")).toBeVisible();
```

- [ ] **Step 2: 새 버전 부재로 실패하는지 확인**

Run: `npm test -- --run app/page.test.tsx`

Expected: `버전 1.3.0`을 찾지 못해 FAIL.

- [ ] **Step 3: 업데이트 내역 추가**

```ts
{
  date: "2026-07-18",
  version: "1.3.0",
  summary: "3~4학년이 이해하기 쉬운 말로 바꾸고, 문제 화면에서 A와 B의 근거를 바로 다시 볼 수 있게 했어요.",
}
```

- [ ] **Step 4: 전체 자동 검증 실행**

Run: `npm test -- --run`

Expected: 모든 Vitest PASS.

Run: `npm run lint`

Expected: exit 0.

Run: `npm run build`

Expected: `Build complete`와 exit 0.

Run: `node --test tests/rendered-html.test.mjs`

Expected: 2 tests PASS.

- [ ] **Step 5: 파일 크기와 작업 트리 검토**

Run: `wc -l app/components/*.tsx app/content/*.ts app/domain/*.ts app/styles/*.css`

Expected: 개별 파일 500줄 미만.

Run: `git diff --check`

Expected: 출력 없음.

### Task 5: 학생 관점 브라우저 검증과 공개 배포

**Files:**
- Verify: `http://localhost:<printed-port>/`
- Verify: `.openai/hosting.json`

**Interfaces:**
- Consumes: 검증 완료된 현재 Git HEAD와 Sites 프로젝트 ID
- Produces: 공개 Sites URL

- [ ] **Step 1: 데스크톱 실사용 검증**

첫 화면 → 안내 사건 관찰 → 공통점 오답 → 구체적 재검토 문장 → 정답 → 차이점 → 결과 → C 자료 3개 확인 → 기록서까지 진행합니다. 근거 상자, 목적형 버튼, 정답 잠금, 단계 초점을 확인합니다.

- [ ] **Step 2: 390×844 모바일 실사용 검증**

근거 상자의 A·B 카드가 위아래로 쌓이고, 상태 버튼과 진행 문장이 가로로 넘치지 않으며, 콘솔 오류가 없는지 확인합니다.

- [ ] **Step 3: 검증 소스 커밋과 Sites 원격 푸시**

```bash
git add app docs/superpowers/plans/2026-07-18-grade-3-4-usability-implementation.md
git commit -m "feat: simplify patent detective for grades 3 and 4"
```

Sites 단기 쓰기 자격으로 현재 HEAD를 `main`에 푸시합니다.

- [ ] **Step 4: 사이트 버전 저장과 공개 배포**

`package-site.sh`로 현재 HEAD의 빌드를 묶고, 전체 커밋 SHA로 한 버전을 저장합니다. 사용자가 명시적으로 승인한 공개 범위로 그 버전을 배포합니다.

- [ ] **Step 5: 배포 상태와 공개 접속 검증**

배포 상태가 `succeeded`가 될 때까지 확인하고, 최종 URL에서 제목·쉬운 첫 문장·본문 바로가기 링크를 확인합니다.

# 특허 탐정사무소 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 초등 5~6학년 학생이 가상 발명품 A·B·C의 공통점과 차이점, 구조 변화와 예상 효과, 비교 자료의 한계를 근거와 함께 기록하는 서버 없는 교육용 웹앱을 구현합니다.

**Architecture:** Sites의 React·TypeScript 정적 앱을 사용하며, 사건 데이터와 판정 규칙은 UI에서 분리한 순수 모듈로 구성합니다. 학생 진행 상태는 React 메모리에만 두고, 외부 API·로그인·영구 저장·실제 특허 검색은 사용하지 않습니다.

**Tech Stack:** React, TypeScript, Vite/vinext Sites runtime, CSS, Vitest, Testing Library

## Global Constraints

- 모든 발명품과 사건은 가상 자료이며 실제 특허·제품·회사·발명자와 연결하지 않습니다.
- 앱은 특허 등록 가능성, 신규성, 진보성, 권리범위, 침해 여부를 판단하지 않습니다.
- 학생 결과에 점수, 특허증, 유사도 비율, 원조·모방 판단을 표시하지 않습니다.
- 새로움 관련 문장에는 반드시 `이 사건 자료에서는`이라는 비교 범위를 넣습니다.
- 이름, 학급, 사진, 음성, 자유 발명 아이디어를 입력하거나 저장하지 않습니다.
- 한 코드 파일은 500줄을 넘기지 않습니다.
- 화면에 `업데이트 내역` 버튼과 2026-07-17 최초 개발 기록을 둡니다.

---

### Task 1: 프로젝트 기반과 도메인 계약

**Files:**
- Create: `app/domain/types.ts`
- Create: `app/domain/comparison.ts`
- Create: `app/domain/comparison.test.ts`
- Create: `app/content/cases.ts`
- Create: `app/content/content.test.ts`
- Modify: `package.json`

**Interfaces:**
- Produces: `evaluateComparison(caseData, sharedId, differenceId, effectId)`와 `buildScopeSentence(caseData, referenceId, status)`
- Produces: `PATENT_CASES` 정적 사건 배열과 공개 콘텐츠 불변식 검사

- [ ] **Step 1: 판정 규칙과 금지 표현을 검증하는 실패 테스트를 작성합니다.**

```ts
expect(buildScopeSentence(caseData, 'rotating-ring', 'not-seen-in-set'))
  .toContain('이 사건 자료에서는');
expect(JSON.stringify(PATENT_CASES)).not.toMatch(/특허 합격|침해했|베꼈|유사도/);
```

- [ ] **Step 2: 해당 테스트를 실행해 구현 모듈이 없어 실패하는지 확인합니다.**

Run: `npm test -- --run app/domain/comparison.test.ts app/content/content.test.ts`

Expected: FAIL because the domain and content modules do not exist yet.

- [ ] **Step 3: 최소 도메인 타입, 결정적 판정 함수, 안내 사건 1개와 본 사건 3개를 구현합니다.**

```ts
export type ReferenceStatus = 'also-seen' | 'not-seen-in-set' | 'insufficient';
export function buildScopeSentence(label: string, status: ReferenceStatus): string {
  if (status === 'also-seen') return `추가 비교품 C에도 ${label} 특징이 있어요.`;
  if (status === 'insufficient') return `${label}에 관한 자료가 부족해서 아직 몰라요.`;
  return `이 사건 자료에서는 ${label} 특징을 아직 보지 못했어요.`;
}
```

- [ ] **Step 4: 도메인·콘텐츠 테스트를 다시 실행해 통과하는지 확인합니다.**

Run: `npm test -- --run app/domain/comparison.test.ts app/content/content.test.ts`

Expected: PASS.

### Task 2: 학생 활동 상태와 핵심 화면

**Files:**
- Create: `app/components/IntroScreen.tsx`
- Create: `app/components/CaseWorkspace.tsx`
- Create: `app/components/InventionPanel.tsx`
- Create: `app/components/EvidenceStep.tsx`
- Create: `app/components/ScopeStep.tsx`
- Create: `app/components/ComparisonRecord.tsx`
- Create: `app/components/UpdateHistoryDialog.tsx`
- Create: `app/state/useDetectiveSession.ts`
- Create: `app/page.test.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `PATENT_CASES`, `evaluateComparison`, `buildScopeSentence`
- Produces: 입장 → A·B 관찰 → 근거 선택 → 효과 연결 → C 공개 → 범위 수정 → 기록서 흐름

- [ ] **Step 1: 학생 핵심 흐름의 실패 테스트를 작성합니다.**

```tsx
render(<Page />);
expect(screen.getByRole('heading', { name: '특허 탐정사무소' })).toBeVisible();
await user.click(screen.getByRole('button', { name: '비교 활동 시작하기' }));
expect(screen.getByText(/가상 발명품 A와 B/)).toBeVisible();
```

- [ ] **Step 2: 화면 테스트를 실행해 아직 버튼과 흐름이 없어 실패하는지 확인합니다.**

Run: `npm test -- --run app/page.test.tsx`

Expected: FAIL because the product page has not been implemented.

- [ ] **Step 3: 메모리 기반 세션 상태와 각 단계를 담당하는 작은 컴포넌트를 구현합니다.**

```ts
type Stage = 'intro' | 'observe' | 'compare' | 'effect' | 'reference' | 'record';
const [stage, setStage] = useState<Stage>('intro');
```

- [ ] **Step 4: 화면 테스트와 전체 단위 테스트를 실행합니다.**

Run: `npm test -- --run`

Expected: PASS.

### Task 3: 시각 시스템, 접근성, 반응형 레이아웃

**Files:**
- Create: `app/components/InventionDiagram.tsx`
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Create: `app/accessibility.test.tsx`

**Interfaces:**
- Consumes: 발명품의 부품·사용·효과 텍스트 데이터
- Produces: 번호·도형·텍스트를 함께 쓰는 부품도, 320px 이상 반응형 비교 화면, 키보드 포커스와 모션 감소 지원

- [ ] **Step 1: 이름 있는 버튼, 대화상자, 텍스트 대체 자료를 확인하는 실패 테스트를 작성합니다.**

```tsx
expect(screen.getByRole('button', { name: '업데이트 내역 열기' })).toBeVisible();
expect(screen.getByRole('region', { name: /부품 설명/ })).toBeVisible();
```

- [ ] **Step 2: 접근성 테스트가 요구 요소 부재로 실패하는지 확인합니다.**

Run: `npm test -- --run app/accessibility.test.tsx`

Expected: FAIL.

- [ ] **Step 3: 탐정 기록지 모티프의 따뜻한 종이색, 남색, 청록 포인트로 시각 시스템을 구현합니다.**

```css
:root { --ink: #18324a; --paper: #fffaf0; --accent: #087e8b; --warning: #d97706; }
button, [role='button'] { min-height: 44px; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; } }
```

- [ ] **Step 4: 접근성 테스트와 전체 테스트를 다시 실행합니다.**

Run: `npm test -- --run`

Expected: PASS.

### Task 4: 메타데이터, 업데이트 내역, 최종 검증과 배포

**Files:**
- Create: `app/content/changelog.ts`
- Create: `public/og.png`
- Modify: `app/layout.tsx`
- Modify: `README.md`

**Interfaces:**
- Produces: 2026-07-17 최초 개발 이력, 사이트 전용 제목·설명·소셜 미리보기, 교사용 법적 경계 안내

- [ ] **Step 1: 업데이트 이력과 메타데이터가 표시되는지 테스트를 작성하고 실패를 확인합니다.**

Run: `npm test -- --run`

Expected: FAIL until changelog and metadata are wired.

- [ ] **Step 2: 업데이트 내역과 사이트 전용 메타데이터를 구현합니다.**

```ts
export const CHANGELOG = [{ date: '2026-07-17', version: '1.0.0', summary: '가상 발명품 비교 활동을 처음 만들었어요.' }];
```

- [ ] **Step 3: 모든 테스트와 배포 빌드를 새로 실행합니다.**

Run: `npm test -- --run && npm run build`

Expected: all tests pass and build exits with code 0.

- [ ] **Step 4: 금지 표현·영구 저장·500줄 초과 파일을 점검합니다.**

Run: `rg -n '특허 합격|침해했|베꼈|유사도|localStorage|sessionStorage|indexedDB' app && find app -type f \( -name '*.ts' -o -name '*.tsx' -o -name '*.css' \) -print0 | xargs -0 wc -l`

Expected: no prohibited product verdicts or storage calls; every code file remains under 500 lines.

- [ ] **Step 5: Sites에 배포하고 공개 주소에서 첫 화면이 응답하는지 확인합니다.**

Expected: deployed URL opens the finished site and the development server is stopped after hosting.

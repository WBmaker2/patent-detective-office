interface AppHeaderProps {
  onGuide: () => void;
  onHistory: () => void;
  caseLabel?: string;
}

export function AppHeader({ onGuide, onHistory, caseLabel }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="brand-lockup">
        <span className="brand-mark" aria-hidden="true">특</span>
        <div>
          <p className="brand-title">특허 탐정사무소</p>
          <p className="brand-subtitle">가상 발명품 비교 연구실</p>
        </div>
      </div>
      {caseLabel ? <p className="current-case">{caseLabel}</p> : null}
      <nav className="utility-nav" aria-label="도움말 메뉴">
        <button type="button" className="utility-button" onClick={onGuide}>
          활동 안내
        </button>
        <button
          type="button"
          className="utility-button"
          aria-label="업데이트 내역 열기"
          onClick={onHistory}
        >
          업데이트 내역
        </button>
      </nav>
    </header>
  );
}

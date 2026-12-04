import { Link, NavLink } from 'react-router';

/** 예제 어드민 화면(Pages) 주소. 배포하면 같은 사이트의 /pages/, 개발 중에는 playground 개발 서버. */
export const pagesUrl = import.meta.env.DEV ? 'http://localhost:5174/' : `${import.meta.env.BASE_URL}pages/`;
import { Configurator } from './Configurator';
import { SearchDialog } from './SearchDialog';
import type { ThemeState } from './theme';

export function Logo() {
  return (
    <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="var(--kb-color-primary)" />
      <path d="M9 9h4v14H9zM15 9h8v4h-8zM15 15h8v4h-8zM15 21h8v2h-8z" fill="#fff" />
    </svg>
  );
}

export function Header({
  theme,
  onThemeChange,
  onMenu,
  menuOpen,
}: {
  theme: ThemeState;
  onThemeChange: (t: ThemeState) => void;
  onMenu?: () => void;
  menuOpen?: boolean;
}) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        {onMenu && (
          <button
            type="button"
            className="header-icon-button menu-button"
            aria-expanded={menuOpen}
            aria-controls="kb-sidebar"
            onClick={onMenu}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="sr-only">메뉴</span>
          </button>
        )}
        <Link to="/" className="brand">
          <Logo />
          <span>kbiz-ui</span>
          <span className="brand-tag">가칭</span>
        </Link>
        <nav aria-label="주 메뉴" className="main-nav">
          <NavLink to="/docs/introduction">가이드</NavLink>
          <NavLink to="/docs/button">컴포넌트</NavLink>
          {/* 예제 어드민 화면은 별도 앱이라 새로 고침되는 일반 링크로 연다. */}
          <a href={pagesUrl}>Pages</a>
        </nav>
        <div className="header-actions">
          <SearchDialog />
          <Configurator theme={theme} onChange={onThemeChange} />
          <a className="header-icon-button" href="https://github.com/Frontlab-kr/kbiz-ui">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8"
              />
            </svg>
            <span className="sr-only">GitHub 저장소</span>
          </a>
        </div>
      </div>
    </header>
  );
}

import { Badge, Dropdown } from '@kbiz-ui/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { docsUrl, Link, navigate } from '../router';
import { icons } from './icons';
import { isActive, menu } from './menu';
import './layout.css';

/**
 * 어드민 공통 틀: 본문 바로가기, 왼쪽 메뉴, 위쪽 막대, 본문.
 * 화면 제목(h1)은 각 화면의 PageHeader가 맡는다.
 */
export function AdminLayout({ path, children }: { path: string; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // 화면이 바뀌면 좁은 화면의 메뉴를 닫고, 본문 맨 위로 올린다.
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
    if (first.current) first.current = false;
    else mainRef.current?.focus({ preventScroll: true });
  }, [path]);

  return (
    <div className="admin">
      <a className="skip-link" href="#content" onClick={(e) => (e.preventDefault(), mainRef.current?.focus())}>
        본문 바로가기
      </a>

      <aside className={`admin-side${menuOpen ? ' is-open' : ''}`} id="admin-menu">
        <Link to="/" className="admin-brand">
          <span className="admin-logo" aria-hidden="true">
            K
          </span>
          <span>
            kbiz 어드민
            <span className="admin-brand-sub">예제 화면</span>
          </span>
        </Link>
        <nav aria-label="주 메뉴" className="admin-nav">
          {menu.map((group) => (
            <div key={group.label || 'home'} className="admin-nav-group">
              {group.label && (
                <p className="admin-nav-title" id={`menu-${group.label}`}>
                  {group.label}
                </p>
              )}
              <ul aria-labelledby={group.label ? `menu-${group.label}` : undefined}>
                {group.items.map((item) => {
                  const active = isActive(item, path);
                  return (
                    <li key={item.path}>
                      <Link to={item.path} className={`admin-nav-link${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                        {icons[item.icon]}
                        {item.label}
                        {item.path === '/inquiries' && (
                          <Badge count={3} className="admin-nav-badge" label="답변 대기 3건" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      {menuOpen && <div className="admin-dim" onClick={() => setMenuOpen(false)} aria-hidden="true" />}

      <div className="admin-body">
        <header className="admin-top">
          <button
            type="button"
            className="admin-menu-button"
            aria-expanded={menuOpen}
            aria-controls="admin-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {icons.menu}
            <span className="sr-only">메뉴</span>
          </button>
          <a className="admin-docs-link" href={docsUrl}>
            <span aria-hidden="true">←</span> kbiz-ui 문서 홈
          </a>
          <div className="admin-top-right">
            <span className="admin-env">개발</span>
            <Dropdown
              menu={{
                items: [
                  { key: 'me', label: '내 정보' },
                  { key: 'password', label: '비밀번호 변경' },
                  { type: 'divider' },
                  { key: 'logout', label: '로그아웃', danger: true },
                ],
                onClick: ({ key }) => {
                  if (key === 'logout') navigate('/login');
                  else if (key === 'me') navigate('/me');
                  else if (key === 'password') navigate('/me/password');
                },
              }}
            >
              <button type="button" className="admin-user">
                <span className="admin-avatar" aria-hidden="true">
                  홍
                </span>
                <span className="admin-user-name">홍길동</span>
                <span className="admin-user-role">최고 관리자</span>
              </button>
            </Dropdown>
          </div>
        </header>
        <main id="content" ref={mainRef} tabIndex={-1} className="admin-main">
          {children}
        </main>
      </div>
    </div>
  );
}

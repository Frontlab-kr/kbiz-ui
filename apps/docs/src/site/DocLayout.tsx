import { ArrowBack, ArrowForward } from '@kbiz-ui/icons';
import { Suspense, useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { docs, findDoc } from '../content/registry';
import { NotFound } from '../pages/NotFound';
import { Planned } from '../pages/Planned';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { ThemeState } from './theme';
import { Toc } from './Toc';

export function DocLayout({ theme, onThemeChange }: { theme: ThemeState; onThemeChange: (t: ThemeState) => void }) {
  const { slug } = useParams();
  const { hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const doc = findDoc(slug);

  useEffect(() => {
    document.title = doc ? `${doc.title} — kbiz-ui` : 'kbiz-ui';
    if (!hash) window.scrollTo(0, 0);
  }, [slug]);

  // 앵커 주소로 들어오면 lazy 페이지가 그려진 뒤 해당 위치로 이동한다.
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 100);
    return () => window.clearTimeout(t);
  }, [hash, slug]);

  const readyDocs = docs.filter((d) => d.status === 'ready');
  const index = readyDocs.findIndex((d) => d.slug === slug);
  const prev = index > 0 ? readyDocs[index - 1] : undefined;
  const next = index >= 0 ? readyDocs[index + 1] : undefined;
  const Page = doc?.page;

  return (
    <>
      <a href="#kb-main" className="skip-link">
        본문 바로가기
      </a>
      <Header theme={theme} onThemeChange={onThemeChange} onMenu={() => setMenuOpen((v) => !v)} menuOpen={menuOpen} />
      <div className="doc-shell">
        <Sidebar open={menuOpen} onNavigate={() => setMenuOpen(false)} />
        <main id="kb-main" className="doc-main" tabIndex={-1}>
          <article className="doc-article">
            {!doc && <NotFound />}
            {doc && (
              <>
                <p className="breadcrumb">
                  {doc.group}
                  {doc.status === 'planned' && <span className="badge">예정</span>}
                </p>
                <h1>{doc.title}</h1>
                <p className="lead">{doc.description}</p>
                {/* 맨 위 대표 예제 안의 제목(h3 등)이 h1 바로 다음에 오지 않게 보이지 않는 h2를 둔다. */}
                {Page && <h2 className="sr-only">대표 예제</h2>}
                {Page ? (
                  <Suspense fallback={<p className="loading">불러오는 중…</p>}>
                    <Page />
                  </Suspense>
                ) : (
                  <Planned doc={doc} />
                )}
              </>
            )}
            {(prev || next) && (
              <nav className="pager" aria-label="이전·다음 문서">
                {prev ? (
                  <Link to={`/docs/${prev.slug}`} className="pager-prev">
                    <ArrowBack className="pager-icon" />
                    <span className="pager-text">
                      <span>이전</span>
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link to={`/docs/${next.slug}`} className="pager-next">
                    <span className="pager-text">
                      <span>다음</span>
                      {next.title}
                    </span>
                    <ArrowForward className="pager-icon" />
                  </Link>
                )}
              </nav>
            )}
          </article>
          <Toc />
        </main>
      </div>
    </>
  );
}

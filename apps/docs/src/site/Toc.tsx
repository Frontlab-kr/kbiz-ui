import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

interface Heading {
  id: string;
  text: string;
  level: number;
}

/** 오른쪽 "이 페이지" 목차. 본문의 h2·h3에서 만든다. */
export function Toc() {
  const { pathname } = useLocation();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    // lazy 페이지가 그려진 뒤 제목을 모은다.
    const article = document.querySelector('.doc-article');
    if (!article) return;
    const collect = () =>
      setHeadings(
        Array.from(article.querySelectorAll<HTMLHeadingElement>('h2[id], h3[id]')).map((h) => ({
          id: h.id,
          text: h.textContent ?? '',
          level: h.tagName === 'H2' ? 2 : 3,
        })),
      );
    collect();
    const mo = new MutationObserver(collect);
    mo.observe(article, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (headings.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-64px 0px -70% 0px' },
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav className="toc" aria-label="이 페이지 목차">
      <p className="toc-title">이 페이지</p>
      <ul>
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? 'toc-sub' : undefined}>
            <a href={`#${h.id}`} aria-current={active === h.id ? 'location' : undefined}>
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

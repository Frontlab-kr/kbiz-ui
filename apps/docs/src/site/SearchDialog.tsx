import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { docs } from '../content/registry';

/** ⌘K / Ctrl+K 로 여는 문서 검색 */
export function SearchDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const open = () => {
    setQuery('');
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? docs.filter((d) => `${d.title} ${d.description} ${d.keywords ?? ''} ${d.group}`.toLowerCase().includes(q))
      : docs.filter((d) => d.status === 'ready');
    return list.slice(0, 12);
  }, [query]);

  const go = (slug: string) => {
    close();
    navigate(`/docs/${slug}`);
  };

  const focusItem = (index: number) => {
    const items = listRef.current?.querySelectorAll<HTMLButtonElement>('button');
    if (!items || items.length === 0) return;
    items[(index + items.length) % items.length]?.focus();
  };

  return (
    <>
      <button type="button" className="search-trigger" onClick={open}>
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span>검색</span>
        <kbd aria-hidden="true">⌘K</kbd>
      </button>
      <dialog
        ref={dialogRef}
        className="search-dialog"
        aria-label="문서 검색"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="search-box">
          <input
            ref={inputRef}
            type="search"
            value={query}
            placeholder="컴포넌트·가이드 검색 (예: 금액, 그리드, 밀도)"
            aria-label="검색어"
            aria-controls="kb-search-results"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                focusItem(0);
              } else if (e.key === 'Enter' && results[0]) {
                go(results[0].slug);
              }
            }}
          />
          <p className="sr-only" aria-live="polite">
            검색 결과 {results.length}건
          </p>
        </div>
        <ul id="kb-search-results" ref={listRef} className="search-results">
          {results.map((d, i) => (
            <li key={d.slug}>
              <button
                type="button"
                onClick={() => go(d.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    focusItem(i + 1);
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (i === 0) inputRef.current?.focus();
                    else focusItem(i - 1);
                  }
                }}
              >
                <span className="search-title">
                  {d.title}
                  {d.status === 'planned' && <span className="badge">예정</span>}
                </span>
                <span className="search-desc">
                  {d.group} · {d.description}
                </span>
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="search-empty">결과가 없습니다.</li>}
        </ul>
      </dialog>
    </>
  );
}

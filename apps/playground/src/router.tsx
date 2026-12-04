import { useEffect, useState, type AnchorHTMLAttributes } from 'react';

/**
 * 예제용 아주 작은 해시 라우터. GitHub Pages 같은 정적 호스팅에서도 새로고침이 되도록 `#/경로`를 쓴다.
 * 실제 프로젝트에서는 React Router 같은 라우터를 쓰면 된다.
 */
function readPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : '/';
}

export function useRoute() {
  const [path, setPath] = useState(readPath);
  useEffect(() => {
    const onChange = () => setPath(readPath());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}

/** 문서 사이트 홈. 배포하면 같은 사이트의 상위 주소(/kbiz-ui/), 개발 중에는 문서 개발 서버. */
export const docsUrl = import.meta.env.DEV ? 'http://localhost:5175/' : import.meta.env.BASE_URL.replace(/pages\/$/, '');

export function navigate(path: string) {
  window.location.hash = path;
}

/** `/notices/:id` 같은 패턴과 경로를 맞춰 보고 맞으면 매개변수를 돌려준다. */
export function match(pattern: string, path: string): Record<string, string> | null {
  const p = pattern.split('/').filter(Boolean);
  const s = path.split('?')[0]!.split('/').filter(Boolean);
  if (p.length !== s.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i]!.startsWith(':')) params[p[i]!.slice(1)] = decodeURIComponent(s[i]!);
    else if (p[i] !== s[i]) return null;
  }
  return params;
}

export function Link({ to, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  return <a href={`#${to}`} {...rest} />;
}

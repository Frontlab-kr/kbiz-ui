import { Link } from 'react-router';
import type { DocEntry } from '../content/registry';

export function Planned({ doc }: { doc: DocEntry }) {
  return (
    <div className="callout">
      <p>
        <strong>{doc.title}</strong>은(는) 1단계 개발 범위에 들어 있으며 아직 만들지 않았습니다.
      </p>
      <p>
        진행 상황은 <a href="https://github.com/Frontlab-kr/kbiz-ui">GitHub 저장소</a>에서 볼 수 있습니다. 지금 쓸 수 있는 컴포넌트는{' '}
        <Link to="/docs/button">Button</Link>입니다.
      </p>
    </div>
  );
}

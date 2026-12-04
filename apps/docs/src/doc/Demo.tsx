import { useId, useState, type ReactNode } from 'react';
import { CodeBlock } from './CodeBlock';

export interface DemoProps {
  /** 예제 소스. `import src from './examples/Basic.tsx?raw'`로 가져와 미리보기와 코드가 항상 같게 한다. */
  code: string;
  /** 코드 블록의 이름(접근성). */
  label: string;
  children: ReactNode;
  /** 처음부터 코드를 펼친다. */
  defaultOpen?: boolean;
  /** 미리보기 영역 정렬. */
  align?: 'center' | 'start';
}

/** 미리보기 + 코드 보기/복사. */
export function Demo({ code, label, children, defaultOpen = false, align = 'center' }: DemoProps) {
  const [open, setOpen] = useState(defaultOpen);
  const codeId = useId();

  return (
    <div className="demo">
      <div className={`demo-preview demo-preview--${align}`}>{children}</div>
      <div className="demo-toolbar">
        <span className="demo-tag">미리보기</span>
        <button
          type="button"
          className="demo-toggle"
          aria-expanded={open}
          aria-controls={codeId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '코드 접기' : '코드 보기'}
        </button>
      </div>
      <div id={codeId} hidden={!open}>
        <CodeBlock code={code} label={label} />
      </div>
    </div>
  );
}

import { Highlight, type PrismTheme } from 'prism-react-renderer';
import { useState } from 'react';

/** 밝은 배경(#f7f8fa)에서 모든 색이 4.5:1 이상인 코드 색. */
const theme: PrismTheme = {
  plain: { color: '#1f2937', backgroundColor: 'transparent' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#5b6472', fontStyle: 'italic' } },
    { types: ['keyword', 'selector', 'important', 'atrule'], style: { color: '#a3226a' } },
    { types: ['string', 'char', 'attr-value', 'template-string'], style: { color: '#1b6b33' } },
    { types: ['function', 'class-name', 'maybe-class-name'], style: { color: '#1f4fb8' } },
    { types: ['tag'], style: { color: '#1f4fb8' } },
    { types: ['attr-name', 'property'], style: { color: '#8a4b00' } },
    { types: ['number', 'boolean', 'constant'], style: { color: '#9a3412' } },
    { types: ['punctuation', 'operator'], style: { color: '#4b5563' } },
  ],
};

export interface CodeBlockProps {
  code: string;
  language?: 'tsx' | 'ts' | 'css' | 'bash' | 'html';
  /** 화면 읽기 프로그램용 이름. 예: "Button 기본 예제 코드" */
  label?: string;
}

export function CodeBlock({ code, language = 'tsx', label = '코드' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const text = code.trimEnd();

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="code-block">
      <button type="button" className="code-copy" onClick={copy} aria-label={`${label} 복사`}>
        {copied ? '복사됨' : '복사'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? '클립보드에 복사했습니다' : ''}
      </span>
      <Highlight code={text} language={language} theme={theme}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre className={className} style={style} tabIndex={0} aria-label={label}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}

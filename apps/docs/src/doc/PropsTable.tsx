import type { ComponentType } from 'react';

interface DocgenProp {
  name: string;
  required: boolean;
  description: string;
  defaultValue: { value: unknown } | null;
  type: { name: string; value?: Array<{ value: string }>; raw?: string };
}

interface DocgenInfo {
  displayName: string;
  description: string;
  props: Record<string, DocgenProp>;
}

/** 설명의 `코드` 표기를 <code>로 바꾼다. */
function InlineCode({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((part, i) =>
        part.startsWith('`') && part.endsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> : part,
      )}
    </>
  );
}

function typeLabel(type: DocgenProp['type']): string {
  if (type.name === 'enum' && type.value) return type.value.map((v) => v.value).join(' | ');
  return type.raw ?? type.name;
}

/** 컴포넌트 타입(JSDoc 포함)에서 자동으로 만든 props 표. */
export function PropsTable({ component, element = 'button' }: { component: ComponentType<never>; element?: string | null }) {
  const info = (component as unknown as { __docgenInfo?: DocgenInfo }).__docgenInfo;
  if (!info) return <p>props 정보를 불러오지 못했습니다.</p>;

  const props = Object.values(info.props).sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="table-wrap" role="region" aria-label={`${info.displayName} props`} tabIndex={0}>
      <table className="doc-table">
        <thead>
          <tr>
            <th scope="col">이름</th>
            <th scope="col">타입</th>
            <th scope="col">기본값</th>
            <th scope="col">설명</th>
          </tr>
        </thead>
        <tbody>
          {props.map((p) => (
            <tr key={p.name}>
              <th scope="row">
                <code>{p.name}</code>
                {p.required && <span className="required" aria-label="필수">*</span>}
              </th>
              <td>
                <code className="type">{typeLabel(p.type)}</code>
              </td>
              <td>{p.defaultValue ? <code>{String(p.defaultValue.value)}</code> : '-'}</td>
              <td>
                <InlineCode text={p.description.replace(/@default.*$/s, '').trim() || '-'} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {element && (
        <p className="table-note">
          위 props 외에 <code>&lt;{element}&gt;</code>의 기본 HTML 속성(<code>aria-*</code>, <code>on*</code> 이벤트 등)을 모두 받습니다.
        </p>
      )}
    </div>
  );
}

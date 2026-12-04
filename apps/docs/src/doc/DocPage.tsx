import type { ReactNode } from 'react';

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="doc-section" aria-labelledby={id}>
      <h2 id={id}>
        <a href={`#${id}`} className="anchor">
          {title}
        </a>
      </h2>
      {children}
    </section>
  );
}

export function SubSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div className="doc-subsection">
      <h3 id={id}>
        <a href={`#${id}`} className="anchor">
          {title}
        </a>
      </h3>
      {children}
    </div>
  );
}

/** 키보드 조작 표 */
export function KeyTable({ rows }: { rows: Array<[string, string]> }) {
  return (
    <div className="table-wrap">
      <table className="doc-table">
        <thead>
          <tr>
            <th scope="col">키</th>
            <th scope="col">동작</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([key, action]) => (
            <tr key={key}>
              <th scope="row">
                {key.split(' + ').map((k, i) => (
                  <span key={k}>
                    {i > 0 && ' + '}
                    <kbd>{k}</kbd>
                  </span>
                ))}
              </th>
              <td>{action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

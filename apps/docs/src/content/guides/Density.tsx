import { Button } from '@kbiz-ui/react';
import { density } from '@kbiz-ui/tokens';
import { CodeBlock } from '../../doc/CodeBlock';
import { Section } from '../../doc/DocPage';

const labels: Record<string, string> = {
  controlHeight: '입력·버튼 높이',
  controlHeightSm: '작은 크기 높이',
  controlHeightLg: '큰 크기 높이',
  controlPaddingX: '좌우 안쪽 여백',
  controlFontSize: '입력 글자 크기',
  gridRowHeight: '그리드 행 높이',
  gridHeaderHeight: '그리드 머리 높이',
  gap: '요소 간격',
};

export default function Density() {
  return (
    <>
      <Section id="usage" title="사용법">
        <p>
          화면이나 영역에 <code>data-density="compact"</code>를 붙이면 그 안의 컴포넌트가 촘촘해집니다. 그리드가 많은 화면은 촘촘하게, 입력 폼
          위주 화면은 기본을 권장합니다.
        </p>
        <CodeBlock language="html" label="밀도 지정 코드" code={`<main data-density="compact">…</main>`} />
      </Section>
      <Section id="compare" title="비교">
        <div className="density-compare">
          {(['default', 'compact'] as const).map((d) => (
            <div key={d} data-density={d} className="density-box">
              <p className="density-label">{d === 'default' ? '기본' : '촘촘하게'}</p>
              <div className="row">
                <Button type="primary">조회</Button>
                <Button>저장</Button>
                <Button danger>삭제</Button>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="values" title="값">
        <div className="table-wrap">
          <table className="doc-table">
            <thead>
              <tr>
                <th scope="col">CSS 변수</th>
                <th scope="col">용도</th>
                <th scope="col">기본</th>
                <th scope="col">촘촘하게</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(density.default).map((k) => (
                <tr key={k}>
                  <th scope="row">
                    <code>--kb-size-{k.replace(/([A-Z])/g, '-$1').toLowerCase()}</code>
                  </th>
                  <td>{labels[k]}</td>
                  <td>{density.default[k as keyof typeof density.default]}</td>
                  <td>{density.compact[k as keyof typeof density.compact]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}

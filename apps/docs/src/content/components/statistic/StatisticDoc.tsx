import { Statistic } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Dashboard from './examples/Dashboard';
import dashboardSrc from './examples/Dashboard.tsx?raw';
import Format from './examples/Format';
import formatSrc from './examples/Format.tsx?raw';
import Loading from './examples/Loading';
import loadingSrc from './examples/Loading.tsx?raw';
import Trend from './examples/Trend';
import trendSrc from './examples/Trend.tsx?raw';

export default function StatisticDoc() {
  return (
    <>
      <Demo code={dashboardSrc} label="대표 예제 코드">
        <Dashboard />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Statistic } from '@kbiz-ui/react';`} />
        <p>
          대시보드 위쪽의 KPI 숫자(오늘 주문·매출·처리율)를 보여 줍니다. <code>value</code>에 숫자를 주면 천 단위 콤마가 들어가고,{' '}
          <code>suffix</code>로 '원'·'건'·'명' 같은 단위를 붙입니다. 여러 개를 나란히 둘 때는 <Link to="/docs/card">Card</Link>에 하나씩
          넣습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="format" title="단위·소수점">
          <p>
            <code>precision</code>으로 소수 자릿수를 맞추고, <code>prefix</code>·<code>suffix</code>로 기호와 단위를 붙입니다. 만 원
            단위처럼 직접 표시를 만들려면 <code>formatter</code>를 씁니다.
          </p>
          <Demo code={formatSrc} label="단위·소수점 예제 코드">
            <Format />
          </Demo>
        </SubSection>
        <SubSection id="trend" title="증감 표시">
          <p>
            <code>trend</code>로 비교 기간 대비 증감을 보여 줍니다. 업무 화면 관습대로 증가는 초록, 감소는 빨강입니다. 반품률·미처리
            건수처럼 낮을수록 좋은 지표는 <code>trendColor="inverse"</code>로 색을 뒤집습니다. 값이 0이면 회색으로 "변동 없음"입니다.
          </p>
          <Demo code={trendSrc} label="증감 표시 예제 코드">
            <Trend />
          </Demo>
        </SubSection>
        <SubSection id="dashboard" title="대시보드 KPI 줄">
          <p>회색 화면 바탕 위에 흰 Card를 테두리 없이 놓아 면으로 구분합니다.</p>
          <Demo code={dashboardSrc} label="대시보드 예제 코드">
            <Dashboard />
          </Demo>
        </SubSection>
        <SubSection id="loading" title="불러오는 중">
          <p>
            <code>loading</code>이면 값 자리에 자리표시가 나오고 증감은 숨깁니다. 움직임 줄이기 설정에서는 깜박이지 않습니다.
          </p>
          <Demo code={loadingSrc} label="불러오는 중 예제 코드">
            <Loading />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>제목 → 값 → 증감 순서로 읽힙니다. 예: "오늘 주문 1,284건 전일 대비 12.5% 증가".</li>
          <li>
            증감 화살표(▲▼)는 장식(<code>aria-hidden</code>)이고, 대신 "증가"·"감소"·"변동 없음"을 숨은 글자로 읽습니다. 색만으로 좋고
            나쁨을 전하지 않습니다.
          </li>
          <li>
            불러오는 중에는 <code>aria-busy="true"</code>와 "불러오는 중" 글자를 둡니다.
          </li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <SubSection id="api-statistic" title="Statistic">
          <PropsTable component={Statistic} element={null} />
        </SubSection>
        <SubSection id="api-statistictrend" title="StatisticTrend">
          <ul>
            <li>
              <code>value</code>: 증감 값(양수 증가, 음수 감소, 0 변동 없음) · <code>label</code>: 비교 기준(예: '전일 대비') ·{' '}
              <code>suffix</code>: 단위 (기본 '%')
            </li>
          </ul>
        </SubSection>
      </Section>
    </>
  );
}

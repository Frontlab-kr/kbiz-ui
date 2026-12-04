import { Link } from 'react-router';
import { Section } from '../../doc/DocPage';

export default function Introduction() {
  return (
    <>
      <Section id="why" title="왜 만드나요">
        <p>
          Ant Design, PrimeReact 같은 범용 라이브러리는 훌륭하지만, 국내 SI·대기업 사내 시스템의 화면 관습과는 거리가 있습니다. 조회조건 영역,
          행 상태(I/U/D)로 저장하는 그리드, 목록-상세 화면을 만들 때마다 같은 코드를 다시 짜게 됩니다.
        </p>
        <p>
          kbiz-ui는 <strong>웹스퀘어·넥사크로로 만들던 업무 화면을 React로 옮기는 프로젝트</strong>를 위한 디자인 시스템입니다. 범용성보다
          업무 화면에 바로 맞는 것을 우선합니다.
        </p>
      </Section>
      <Section id="principles" title="원칙">
        <ul>
          <li>
            <strong>고밀도</strong> — 화면 하나에 정보를 많이 담습니다. <Link to="/docs/density">밀도</Link>를 화면 단위로 바꿀 수 있습니다.
          </li>
          <li>
            <strong>키보드 우선</strong> — Tab 순서, Enter로 조회, 그리드 셀 키보드 이동·편집을 기본으로 지원합니다.
          </li>
          <li>
            <strong>한글 타이포</strong> — 단어 단위 줄바꿈, 한글에 맞는 행간, 고정폭 숫자, 금액 우측 정렬.
          </li>
          <li>
            <strong>한국 표기 관습</strong> — <code>YYYY.MM.DD</code> 날짜, 원화 콤마, 요일·오전/오후 한국어.
          </li>
          <li>
            <strong>접근성</strong> — KWCAG를 기준으로 합니다. 자세한 내용은 <Link to="/docs/accessibility">접근성</Link>에 있습니다.
          </li>
          <li>
            <strong>납품 환경</strong> — 망분리 환경에서 외부 CDN 없이 동작합니다. 폰트와 아이콘을 패키지에 포함합니다.
          </li>
        </ul>
      </Section>
      <Section id="scope" title="1단계 범위">
        <p>
          목표는 <strong>조회조건 + 그리드 + 목록-상세 업무 화면 하나를 이 시스템만으로 완성</strong>하는 것입니다. 왼쪽 메뉴에서{' '}
          <span className="badge">예정</span> 표시가 있는 항목이 1단계에서 만들 컴포넌트입니다.
        </p>
        <p>조직도·결재선 팝업, MDI 멀티탭, 셀 병합·트리 그리드, 다국어는 2단계로 미룹니다.</p>
      </Section>
      <Section id="stack" title="기술 스택">
        <ul>
          <li>React 18 이상, TypeScript</li>
          <li>CSS 변수 토큰 + CSS Modules — 사용하는 쪽에 Tailwind 같은 도구를 강요하지 않습니다.</li>
          <li>접근성 기반: Radix UI primitives</li>
          <li>그리드: TanStack Table 위에 한국식 기능을 얹습니다.</li>
        </ul>
      </Section>
    </>
  );
}

import { Section } from '../../doc/DocPage';

export default function Accessibility() {
  return (
    <>
      <Section id="standard" title="기준">
        <p>
          KWCAG(한국형 웹 콘텐츠 접근성 지침)를 기준으로 합니다. 공공기관과 대기업 납품에서 요구하는 수준이며, 국제 기준인 WCAG 2.1 AA와도
          대부분 겹칩니다.
        </p>
      </Section>
      <Section id="rules" title="지키는 것">
        <ul>
          <li>
            <strong>명도 대비</strong> — 글자와 배경은 4.5:1 이상. 토큰의 색 조합은 테스트로 검사합니다.
          </li>
          <li>
            <strong>키보드</strong> — 모든 기능을 키보드로 쓸 수 있고, 포커스가 눈에 보입니다(2px 테두리).
          </li>
          <li>
            <strong>이름</strong> — 아이콘만 있는 버튼에는 <code>aria-label</code>이 필수입니다. 없으면 테스트에서 걸러집니다.
          </li>
          <li>
            <strong>상태 전달</strong> — 처리 중(<code>aria-busy</code>), 비활성, 오류를 화면 읽기 프로그램에 알립니다.
          </li>
          <li>
            <strong>움직임 줄이기</strong> — 운영체제에서 동작 줄이기를 켜면 애니메이션을 느리게 합니다.
          </li>
        </ul>
      </Section>
      <Section id="testing" title="검사 방법">
        <ul>
          <li>컴포넌트마다 axe-core로 자동 검사하는 테스트를 둡니다.</li>
          <li>토큰 테스트가 기본 테마의 글자·배경 색 조합 13쌍이 4.5:1 이상인지 확인합니다.</li>
          <li>이 문서 사이트의 예제를 실제 브라우저에서 axe로 검사합니다(색대비 포함).</li>
        </ul>
      </Section>
    </>
  );
}

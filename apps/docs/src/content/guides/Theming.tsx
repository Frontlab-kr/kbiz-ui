import { Button } from '@kbiz-ui/react';
import { CodeBlock } from '../../doc/CodeBlock';
import { Section } from '../../doc/DocPage';
import { brandPresets, loadTheme, presetToCss } from '../../site/theme';

export default function Theming() {
  const current = brandPresets.find((p) => p.id === loadTheme().brand) ?? brandPresets[0]!;
  return (
    <>
      <Section id="brand" title="브랜드 색 바꾸기">
        <p>
          컴포넌트는 의미 색 변수만 참조합니다. 앱 CSS에서 주 색 변수 몇 개만 덮어쓰면 회사 브랜드 색이 적용됩니다. 머리글의 <strong>테마</strong>
          패널에서 바꿔 보면 이 사이트 전체가 바뀝니다.
        </p>
        <div className="row demo-inline">
          <Button type="primary">조회</Button>
          <Button>저장</Button>
          <Button type="link">상세 보기</Button>
        </div>
        <p>지금 선택한 색({current.name})을 CSS로 쓰면 다음과 같습니다.</p>
        <CodeBlock language="css" label="브랜드 색 CSS" code={presetToCss(current)} />
      </Section>
      <Section id="contrast" title="명도 대비 지키기">
        <p>
          주 색 위에는 흰 글자가 올라가고, 주 색은 링크 글자로도 쓰입니다. 그래서 <strong>주 색과 흰색의 대비가 4.5:1 이상</strong>이어야 합니다.
          밝은 노랑·주황·하늘색 계열 브랜드 색은 그대로 쓰면 기준에 못 미치므로, 같은 계열의 더 진한 색을 주 색으로 쓰세요.
        </p>
        <p>
          hover·active는 주 색보다 한두 단계 진하게, <code>primary-subtle</code>은 아주 연하게 잡습니다. 이 사이트의 프리셋은 모두 기준을
          통과합니다.
        </p>
      </Section>
      <Section id="scope" title="영역별 테마">
        <p>CSS 변수는 상속되므로 특정 영역에만 다른 색을 줄 수도 있습니다.</p>
        <CodeBlock
          language="css"
          label="영역별 테마 CSS"
          code={`.admin-area {
  --kb-color-primary: #2b3a67;
  --kb-color-primary-hover: #223055;
  --kb-color-primary-active: #1a2543;
}`}
        />
      </Section>
    </>
  );
}

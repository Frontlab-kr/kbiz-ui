import { Badge } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Attached from './examples/Attached';
import attachedSrc from './examples/Attached.tsx?raw';
import Overflow from './examples/Overflow';
import overflowSrc from './examples/Overflow.tsx?raw';
import SideMenu from './examples/SideMenu';
import sideMenuSrc from './examples/SideMenu.tsx?raw';
import Standalone from './examples/Standalone';
import standaloneSrc from './examples/Standalone.tsx?raw';
import StatusDot from './examples/StatusDot';
import statusDotSrc from './examples/StatusDot.tsx?raw';

export default function BadgeDoc() {
  return (
    <>
      <Demo code={attachedSrc} label="버튼 배지 예제 코드">
        <Attached />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Badge } from '@kbiz-ui/react';`} />
        <p>
          <code>children</code>이 있으면 그 오른쪽 위에 겹쳐 붙고, 없으면 글자 옆에 줄 안 요소로 놓입니다. <code>count</code>가 <code>overflowCount</code>
          (기본 99)를 넘으면 <code>99+</code>로 줄입니다. 0은 <code>showZero</code>일 때만 보입니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="attached" title="버튼에 붙이기">
          <p>
            배지 숫자는 화면 낭독기에 따로 읽히지 않으므로, 버튼 이름(<code>label</code>)에 개수를 넣고 Badge의 <code>label</code>은 빈 문자열로 둡니다.
            <code>dot</code>은 숫자 없이 새 소식이 있다는 것만 보여 줍니다.
          </p>
          <Demo code={attachedSrc} label="버튼 배지 예제 코드">
            <Attached />
          </Demo>
        </SubSection>
        <SubSection id="standalone" title="글자 옆에 두기">
          <Demo code={standaloneSrc} label="단독 배지 예제 코드" align="start">
            <Standalone />
          </Demo>
        </SubSection>
        <SubSection id="side-menu" title="메뉴 옆 미처리 건수">
          <p>
            링크 안에 배지를 두면 <code>label</code>이 링크 이름에 함께 읽힙니다(예: "결재 대기 미처리 5건"). 0건이면 배지가 사라지므로 메뉴 이름만
            읽힙니다.
          </p>
          <Demo code={sideMenuSrc} label="메뉴 건수 예제 코드" align="start">
            <SideMenu />
          </Demo>
        </SubSection>
        <SubSection id="overflow" title="최대치 줄이기·0 보이기">
          <p>
            보이는 숫자는 <code>overflowCount</code>(기본 99)를 넘으면 <code>99+</code>로 줄지만, <code>label</code>에는 실제 건수를 넣어 화면 낭독기
            사용자도 정확한 수를 듣게 합니다. 건수가 큰 화면은 기준을 <code>999</code>처럼 올립니다.
          </p>
          <Demo code={overflowSrc} label="최대치 예제 코드" align="start">
            <Overflow />
          </Demo>
        </SubSection>
        <SubSection id="status-dot" title="상태 점과 글자">
          <p>
            <code>dot</code>을 단독으로 두면 상태 점이 됩니다. 점은 읽히지 않고 색만으로는 뜻을 알 수 없으므로, 상태 글자를 반드시 옆에 씁니다.
          </p>
          <Demo code={statusDotSrc} label="상태 점 예제 코드" align="start">
            <StatusDot />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>보이는 숫자는 장식(<code>aria-hidden</code>)이고, 읽히는 글은 숨긴 글자로 따로 둡니다.</li>
          <li>
            <code>label</code>을 주면 그 글을 읽습니다(예: <code>"새 알림 3건"</code>). 주지 않으면 숫자만 읽고, <code>dot</code>은 읽지 않습니다.
          </li>
          <li>
            버튼에 붙일 때는 버튼 이름에 개수를 넣는 편이 낫습니다. 숨긴 글자는 버튼 바깥에 있어 버튼 이름에 포함되지 않기 때문입니다.
          </li>
          <li>
            <code>99+</code>처럼 줄여 보일 때도 <code>label</code>에는 실제 건수를 넣습니다. 0건이라 배지가 사라지면 숨긴 글자도 함께 사라집니다.
          </li>
          <li>색(빨강·파랑·회색)만으로 뜻을 전하지 않습니다. 점 배지는 상태 글자와 함께 씁니다.</li>
          <li>배지는 빨강 바탕에 흰 글자(4.5:1 이상)이며, 숫자는 고정폭 숫자로 표시합니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Badge} element={null} />
      </Section>
    </>
  );
}

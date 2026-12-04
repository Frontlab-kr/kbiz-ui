import { Tabs } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Card from './examples/Card';
import cardSrc from './examples/Card.tsx?raw';
import Controlled from './examples/Controlled';
import controlledSrc from './examples/Controlled.tsx?raw';
import Editable from './examples/Editable';
import editableSrc from './examples/Editable.tsx?raw';
import Small from './examples/Small';
import smallSrc from './examples/Small.tsx?raw';

export default function TabsDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <div style={{ width: '100%', maxWidth: 560 }}>
          <Basic />
        </div>
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Tabs } from '@kbiz-ui/react';`} />
        <p>
          Ant Design처럼 <code>items</code>로 탭을 정의합니다. 각 항목은 <code>key</code>, <code>label</code>, <code>children</code>, <code>disabled</code>를
          가집니다. 선택되지 않은 탭의 내용은 그리지 않습니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <p>상세 화면의 정보 묶음을 나눌 때 씁니다. 비활성 탭은 키보드 이동에서도 건너뜁니다.</p>
          <Demo code={basicSrc} label="기본 예제 코드">
            <div style={{ width: '100%', maxWidth: 560 }}>
              <Basic />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="controlled" title="제어·오른쪽 버튼">
          <p>
            <code>activeKey</code>와 <code>onChange</code>로 선택을 직접 관리합니다. 탭을 바꿀 때 조회가 일어나는 화면은{' '}
            <code>activationMode="manual"</code>로 화살표 키 이동만으로는 선택되지 않게 합니다. <code>tabBarExtraContent</code>는 탭 줄 오른쪽에
            놓입니다.
          </p>
          <Demo code={controlledSrc} label="제어 예제 코드">
            <div style={{ width: '100%', maxWidth: 560 }}>
              <Controlled />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="card" title="카드형">
          <p>
            <code>type="card"</code>는 탭을 카드 모양으로 그립니다. 상세 영역이 테두리 상자 안에 있을 때 어울립니다.
          </p>
          <Demo code={cardSrc} label="카드형 예제 코드">
            <div style={{ width: '100%', maxWidth: 560 }}>
              <Card />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="editable" title="닫기·추가 (여러 화면 열기)">
          <p>
            <code>type="editable-card"</code>는 탭마다 닫기 버튼과 추가(+) 버튼을 둡니다. 메뉴를 누를 때마다 화면을 탭으로 여는 업무 시스템에 씁니다.
            닫거나 추가하면 <code>onEdit(key, 'remove' | 'add')</code>가 불리므로 <code>items</code>를 직접 고칩니다. 열린 탭을 닫으면 이웃 탭으로{' '}
            <code>onChange</code>가 먼저 불립니다. 닫으면 안 되는 탭은 <code>closable: false</code>로 둡니다.
          </p>
          <Demo code={editableSrc} label="닫기·추가 예제 코드">
            <div style={{ width: '100%', maxWidth: 560 }}>
              <Editable />
            </div>
          </Demo>
        </SubSection>
        <SubSection id="small" title="작은 크기">
          <Demo code={smallSrc} label="작은 크기 예제 코드">
            <div style={{ width: '100%', maxWidth: 560 }}>
              <Small />
            </div>
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          WAI-ARIA 탭 패턴(<code>tablist</code>, <code>tab</code>, <code>tabpanel</code>)을 따릅니다. 탭 목록에 제목이 없으면 <code>aria-label</code>을 줍니다.
        </p>
        <KeyTable
          rows={[
            ['Tab', '선택된 탭으로 들어오고, 한 번 더 누르면 탭 내용으로 이동합니다.'],
            ['← / →', '이전·다음 탭으로 이동합니다(끝에서 처음으로 돌아감).'],
            ['Home / End', '첫 탭·마지막 탭으로 이동합니다.'],
            ['Enter / Space', '`manual` 모드에서 포커스한 탭을 선택합니다.'],
            ['Delete / Backspace', '닫을 수 있는 탭을 닫습니다. 포커스는 이웃 탭으로 옮겨집니다.'],
          ]}
        />
        <p>
          닫기 버튼은 마우스용입니다. <code>tablist</code> 안에는 탭만 둘 수 있으므로 닫기 버튼은 접근성 트리에서 빼고, 키보드·화면 낭독기 사용자는
          탭에서 Delete로 닫습니다(탭에 <code>aria-keyshortcuts="Delete"</code>로 알림). 추가 버튼은 탭 목록 밖의 일반 버튼입니다.
        </p>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Tabs} element={null} />
      </Section>
    </>
  );
}

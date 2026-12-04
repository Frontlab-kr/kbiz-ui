import { Popconfirm } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Danger from './examples/Danger';
import dangerSrc from './examples/Danger.tsx?raw';

export default function PopconfirmDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Popconfirm } from '@kbiz-ui/react';`} />
        <p>
          버튼 옆에 바로 뜨는 짧은 확인입니다. 확인 문구 한 줄과 확인·취소 버튼만 있으면 될 때 씁니다. 내용이 길거나 입력을 받아야 하면{' '}
          <Link to="/docs/dialog">Dialog</Link>를 씁니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="기본">
          <Demo code={basicSrc} label="기본 예제 코드">
            <Basic />
          </Demo>
        </SubSection>
        <SubSection id="danger" title="삭제 확인·서버 처리">
          <p>
            <code>okType="danger"</code>면 확인 버튼이 빨간색이 되고, 실수로 Enter를 눌러도 실행되지 않도록 취소 버튼에 포커스가 갑니다.{' '}
            <code>onConfirm</code>이 Promise를 돌려주면 끝날 때까지 확인 버튼에 처리 중을 표시하고, 실패(reject)하면 창을 열어 둡니다.
          </p>
          <Demo code={dangerSrc} label="삭제 확인 예제 코드">
            <Danger />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          확인 창은 <code>role="alertdialog"</code>이고, 확인 문구가 이름(<code>aria-labelledby</code>), 설명이 설명(<code>aria-describedby</code>)으로 연결되어
          열리자마자 화면 낭독기가 읽습니다.
        </p>
        <KeyTable
          rows={[
            ['Enter / Space', '트리거에서 확인 창을 엽니다. 창 안에서는 포커스된 버튼을 누릅니다.'],
            ['Tab', '취소·확인 버튼 사이를 이동합니다.'],
            ['Esc', '취소하고 닫습니다(`onCancel`). 트리거로 돌아갑니다.'],
          ]}
        />
        <ul>
          <li>열리면 확인 버튼(위험 동작이면 취소 버튼)에 포커스가 갑니다.</li>
          <li>처리 중에는 Esc·바깥 클릭으로 닫히지 않습니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Popconfirm} element={null} />
      </Section>
    </>
  );
}

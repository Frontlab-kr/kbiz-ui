import { Spin } from '@kbiz-ui/react';
import { Link } from 'react-router';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Wrapper from './examples/Wrapper';
import wrapperSrc from './examples/Wrapper.tsx?raw';
import CardLoading from './examples/CardLoading';
import cardLoadingSrc from './examples/CardLoading.tsx?raw';
import Delay from './examples/Delay';
import delaySrc from './examples/Delay.tsx?raw';
import FullScreen from './examples/FullScreen';
import fullScreenSrc from './examples/FullScreen.tsx?raw';

export default function SpinDoc() {
  return (
    <>
      <Demo code={basicSrc} label="대표 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="가져오기 코드" code={`import { Spin } from '@kbiz-ui/react';`} />
        <p>
          혼자 쓰면 회전 아이콘만, 내용을 감싸면 내용 위에 덮어 "불러오는 중"을 표시합니다. 버튼 안 로딩은 Button의 <code>loading</code>, 그리드는
          DataGrid의 <code>loading</code>을 씁니다. 모양이 정해진 영역은 <Link to="/docs/skeleton">Skeleton</Link>이 덜 어수선합니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="wrapper" title="내용 덮기">
          <p>
            <code>delay</code>(ms)보다 빨리 끝나면 표시하지 않아 빠른 응답에서 화면이 깜박이지 않습니다. 덮는 동안 아래 내용은 클릭되지 않습니다.
          </p>
          <Demo code={wrapperSrc} label="내용 덮기 예제 코드" align="start">
            <Wrapper />
          </Demo>
        </SubSection>
        <SubSection id="card" title="카드 영역 로딩">
          <p>
            대시보드처럼 영역마다 따로 불러오면 카드 본문마다 Spin을 감쌉니다. 덮이는 곳이 작으므로 <code>size="small"</code>을 쓰고, 다른 카드는 그대로 볼 수
            있습니다.
          </p>
          <Demo code={cardLoadingSrc} label="카드 영역 로딩 예제 코드">
            <CardLoading />
          </Demo>
        </SubSection>
        <SubSection id="delay" title="늦을 때만 표시(delay)">
          <p>
            내용을 감싸지 않고 혼자 쓸 때도 <code>spinning</code>과 <code>delay</code>를 쓸 수 있습니다. 빠른 조회는 아이콘 없이 결과만 바뀌고, 0.5초를
            넘길 때만 아이콘이 나타납니다.
          </p>
          <Demo code={delaySrc} label="지연 표시 예제 코드" align="start">
            <Delay />
          </Demo>
        </SubSection>
        <SubSection id="full" title="업무 영역 전체 덮기">
          <p>
            월 마감처럼 끝날 때까지 다른 일을 하면 안 되는 처리는 본문 영역 전체를 감싸고 <code>size="large"</code>와 <code>tip</code>으로 무엇을 하는 중인지
            적습니다. 시간이 오래 걸리고 진행률을 알 수 있으면 <Link to="/docs/progress">Progress</Link>를 함께 보여 줍니다.
          </p>
          <Demo code={fullScreenSrc} label="전체 덮기 예제 코드" align="start">
            <FullScreen />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <ul>
          <li>
            표시되는 동안 <code>role="status"</code>로 "불러오는 중"(또는 <code>tip</code>)을 알립니다. 감싼 내용에는 <code>aria-busy="true"</code>를
            답니다.
          </li>
          <li>움직임 줄이기 설정을 켠 사용자에게는 회전을 느리게 합니다.</li>
          <li>
            덮인 내용은 마우스로 누를 수 없지만 키보드 포커스는 막지 않습니다. 처리 중에 다시 실행되면 안 되는 버튼은 <code>loading</code>으로 막습니다.
            <code>disabled</code>로 막으면 누른 버튼에서 포커스가 빠져 나갑니다.
          </li>
          <li>
            <code>tip</code>에는 “11월 마감 처리 중”처럼 무엇을 하는지 적습니다. 끝난 결과(“마감을 끝냈습니다”)는 Spin이 사라지면서 읽히지 않으므로 따로{' '}
            <code>role="status"</code> 영역에 알립니다.
          </li>
          <li>한 화면에 여러 Spin이 동시에 돌면 “불러오는 중”이 여러 번 읽힙니다. 꼭 필요한 영역에만 씁니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={Spin} element={null} />
      </Section>
    </>
  );
}

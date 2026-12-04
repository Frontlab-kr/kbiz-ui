import { ToastProvider } from '@kbiz-ui/react';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Types from './examples/Types';
import typesSrc from './examples/Types.tsx?raw';
import Update from './examples/Update';
import updateSrc from './examples/Update.tsx?raw';
import Action from './examples/Action';
import actionSrc from './examples/Action.tsx?raw';

const setupSrc = `import { ToastProvider, useToast } from '@kbiz-ui/react';

// 앱 최상위
<ToastProvider>
  <App />
</ToastProvider>

// 화면 안
const toast = useToast();
toast.success('저장했습니다.');
toast.error('저장하지 못했습니다.', { description: '네트워크 연결을 확인하세요.' });`;

export default function ToastDoc() {
  return (
    <>
      <Demo code={typesSrc} label="대표 예제 코드">
        <Types />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="사용 코드" code={setupSrc} />
        <p>
          <code>toast(메시지, 옵션)</code> 또는 <code>toast.success</code>·<code>error</code>·<code>warning</code>·<code>info</code>로 띄웁니다. 반환한 id를{' '}
          <code>toast.dismiss(id)</code>에 주면 닫습니다.
        </p>
        <p>
          알림은 화면 위쪽 가운데에 쌓입니다. 업무 화면 오른쪽 아래는 그리드 합계·페이지 이동이 있어 가리지 않도록 했습니다. 일반 알림은 3초, 오류는 6초 뒤에
          닫히며, 마우스를 올리거나 포커스가 있으면 멈춥니다.
        </p>
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="types" title="종류">
          <p>색만으로 구분하지 않도록 아이콘과 함께, 화면 읽기 프로그램에는 "완료:", "오류:" 같은 종류 이름을 먼저 읽어 줍니다.</p>
          <Demo code={typesSrc} label="종류 예제 코드">
            <Types />
          </Demo>
        </SubSection>
        <SubSection id="update" title="내용 바꾸기">
          <p>
            같은 <code>key</code>로 다시 띄우면 새로 쌓지 않고 내용을 바꿉니다. "저장 중" → "저장 완료"처럼 씁니다.
          </p>
          <Demo code={updateSrc} label="내용 바꾸기 예제 코드">
            <Update />
          </Demo>
        </SubSection>
        <SubSection id="action" title="실행 버튼·계속 표시">
          <p><code>action</code>으로 "실행 취소" 같은 버튼을 넣습니다. 누르면 알림이 닫힙니다. <code>duration: 0</code>이면 닫을 때까지 남고, <code>toast.dismiss(key)</code>로 코드에서 닫습니다. 알림은 사라질 수 있으므로 같은 동작을 화면 다른 곳에서도 할 수 있게 하고, 그 방법을 <code>altText</code>로 알려 줍니다.</p>
          <Demo code={actionSrc} label="실행 버튼 예제 코드">
            <Action />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          알림 내용은 라이브 영역으로 읽힙니다. 오류는 하던 일을 끊고 바로(<code>assertive</code>), 나머지는 하던 일이 끝난 뒤(<code>polite</code>) 읽습니다.
        </p>
        <KeyTable
          rows={[
            ['F8', '알림 영역으로 포커스를 옮깁니다.'],
            ['Tab', '알림 안의 실행 버튼·닫기 버튼으로 이동합니다.'],
            ['Esc', '포커스한 알림을 닫습니다.'],
          ]}
        />
        <ul>
          <li>사용자가 꼭 읽어야 하는 내용(저장 실패로 입력을 고쳐야 함 등)은 알림만으로 알리지 말고 화면에도 남깁니다.</li>
          <li>닫기 버튼의 이름은 "알림 닫기"입니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <SubSection id="api-provider" title="ToastProvider">
          <PropsTable component={ToastProvider} element={null} />
        </SubSection>
        <SubSection id="api-options" title="toast 옵션">
        <div className="table-wrap" role="region" aria-label="toast 옵션" tabIndex={0}>
          <table className="doc-table">
            <thead>
              <tr>
                <th scope="col">이름</th>
                <th scope="col">타입</th>
                <th scope="col">기본값</th>
                <th scope="col">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <code>type</code>
                </th>
                <td>
                  <code className="type">success | error | warning | info</code>
                </td>
                <td>
                  <code>info</code>
                </td>
                <td>종류. 색과 아이콘, 읽어 주는 방식이 달라집니다.</td>
              </tr>
              <tr>
                <th scope="row">
                  <code>description</code>
                </th>
                <td>
                  <code className="type">ReactNode</code>
                </td>
                <td>-</td>
                <td>제목 아래 보조 설명</td>
              </tr>
              <tr>
                <th scope="row">
                  <code>duration</code>
                </th>
                <td>
                  <code className="type">number</code>
                </td>
                <td>
                  <code>3000</code> (오류 <code>6000</code>)
                </td>
                <td>자동으로 닫히기까지의 시간(ms). <code>0</code>이면 닫을 때까지 남습니다.</td>
              </tr>
              <tr>
                <th scope="row">
                  <code>key</code>
                </th>
                <td>
                  <code className="type">string</code>
                </td>
                <td>-</td>
                <td>같은 key로 다시 띄우면 내용을 바꿉니다. <code>toast.dismiss(key)</code>로 닫습니다.</td>
              </tr>
              <tr>
                <th scope="row">
                  <code>action</code>
                </th>
                <td>
                  <code className="type">{'{ label, onClick, altText? }'}</code>
                </td>
                <td>-</td>
                <td>알림 안의 실행 버튼. 누르면 알림이 닫힙니다.</td>
              </tr>
              <tr>
                <th scope="row">
                  <code>onClose</code>
                </th>
                <td>
                  <code className="type">{'() => void'}</code>
                </td>
                <td>-</td>
                <td>알림이 닫힐 때</td>
              </tr>
            </tbody>
          </table>
        </div>
        </SubSection>
      </Section>
    </>
  );
}

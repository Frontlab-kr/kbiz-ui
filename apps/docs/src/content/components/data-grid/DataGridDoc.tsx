import { DataGrid } from '@kbiz-ui/grid';
import { CodeBlock } from '../../../doc/CodeBlock';
import { Demo } from '../../../doc/Demo';
import { KeyTable, Section, SubSection } from '../../../doc/DocPage';
import { PropsTable } from '../../../doc/PropsTable';
import Basic from './examples/Basic';
import basicSrc from './examples/Basic.tsx?raw';
import Editing from './examples/Editing';
import editingSrc from './examples/Editing.tsx?raw';
import Excel from './examples/Excel';
import excelSrc from './examples/Excel.tsx?raw';
import Virtual from './examples/Virtual';
import virtualSrc from './examples/Virtual.tsx?raw';
import dataSrc from './examples/data.ts?raw';

const installSrc = `pnpm add @kbiz-ui/grid @kbiz-ui/react @kbiz-ui/tokens`;
const importSrc = `import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import '@kbiz-ui/grid/styles.css';`;

const saveSrc = `const grid = useRef<DataGridRef<Customer>>(null);

async function save() {
  if (grid.current.validate().length) return;      // 필수·검사 오류가 있으면 첫 칸으로 이동
  const { created, updated, deleted } = grid.current.getChanges();
  await api.saveCustomers({ created, updated, deleted });
  grid.current.commit();                            // 저장 완료: 상태 표시를 지운다
}`;

const apiRows: Array<[string, string]> = [
  ['getChanges()', '신규·수정·삭제 행을 { created, updated, deleted }로 나눠 준다'],
  ['hasChanges()', '저장하지 않은 변경이 있는지'],
  ['addRow(data?, { at })', '행을 추가하고 첫 편집 칸으로 포커스를 옮긴다. 키를 돌려준다'],
  ['deleteRows(keys?)', '체크한 행(또는 키) 삭제. 신규 행은 바로 빠지고 나머지는 삭제(D) 표시'],
  ['restoreRows(keys?)', '삭제 표시를 되돌린다'],
  ['updateRow(key, patch)', '행 값을 바꾼다(상세 폼 연결)'],
  ['commit()', '저장 완료 처리. 현재 값을 원본으로 삼는다'],
  ['revert()', '모든 변경을 취소한다'],
  ['validate()', '필수·검사 함수로 확인하고 오류 목록을 돌려준다'],
  ['getData() · getRows()', '현재 데이터 · 상태를 포함한 행'],
  ['getSelectedRows() · setSelectedKeys(keys)', '체크한 행 읽기·바꾸기'],
  ['focusCell(rowKey, columnKey)', '칸으로 포커스를 옮긴다'],
  ['exportExcel(options?)', 'xlsx 파일로 내려받는다(다단 헤더 병합, 숫자·날짜 형식 유지)'],
  ['importExcel(file, options?)', 'xlsx를 읽어 신규 행으로 넣는다. 머리글을 열 제목과 맞춘다'],
];

export default function DataGridDoc() {
  return (
    <>
      <Demo code={basicSrc} align="start" label="기본 그리드 예제 코드">
        <Basic />
      </Demo>

      <Section id="usage" title="사용법">
        <CodeBlock label="설치 명령" code={installSrc} language="bash" />
        <CodeBlock label="가져오기 코드" code={importSrc} />
        <p>
          TanStack Table 위에 SI 화면에서 쓰는 기능을 얹었습니다. 열은 <code>columns</code> 배열로 정의하고, 저장·삭제 같은 동작은 <code>ref</code>의 메서드로
          합니다. 행 상태(신규 I·수정 U·삭제 D)를 그리드가 기억하므로 저장할 때 변경 행만 꺼내 보내면 됩니다.
        </p>
        <CodeBlock label="저장 흐름 코드" code={saveSrc} />
      </Section>

      <Section id="examples" title="예제">
        <SubSection id="basic" title="다단 헤더·고정·합계">
          <p>
            <code>children</code>로 다단 헤더를, <code>fixed</code>로 왼쪽·오른쪽 고정을, <code>summary</code>로 합계 행을 만듭니다. 헤더를 누르면 정렬하고
            (Shift를 누르면 여러 열), 헤더 경계를 끌면 너비가 바뀝니다(두 번 누르면 원래대로).
          </p>
          <Demo code={basicSrc} align="start" label="다단 헤더 예제 코드">
            <Basic />
          </Demo>
          <CodeBlock label="예제 데이터와 열 정의" code={dataSrc} />
        </SubSection>
        <SubSection id="editing" title="편집과 행 상태">
          <p>
            <code>editable</code>인 칸은 글자를 치거나 Enter·F2·두 번 누르기로 편집합니다. 값을 바꾸면 상태 열에 <strong>수정</strong>, 추가한 행은{' '}
            <strong>신규</strong>, 삭제한 행은 <strong>삭제</strong>로 표시되고 줄이 그어집니다. 값을 원래대로 돌리면 수정 표시도 사라집니다. 거래처명을 비우고
            저장을 눌러 보세요.
          </p>
          <Demo code={editingSrc} align="start" label="편집 예제 코드">
            <Editing />
          </Demo>
        </SubSection>
        <SubSection id="virtual" title="가상 스크롤 (5만 건)">
          <p>
            행이 <code>virtualThreshold</code>(기본 100)보다 많으면 보이는 행만 그립니다. 5만 건도 스크롤과 키보드 이동이 끊기지 않습니다. 합계는 전체 행으로
            계산합니다.
          </p>
          <Demo code={virtualSrc} align="start" label="가상 스크롤 예제 코드">
            <Virtual />
          </Demo>
        </SubSection>
        <SubSection id="excel" title="엑셀 다운로드·업로드">
          <p>
            외부 라이브러리 없이 브라우저 기능만으로 xlsx를 만들고 읽습니다(망분리 환경에서도 동작). 다운로드는 다단 헤더를 병합하고 숫자는 천 단위 형식,
            날짜는 엑셀 날짜로 저장합니다. 업로드는 첫 줄의 머리글을 열 제목과 맞춰 신규 행으로 넣습니다. 다운로드한 파일을 다시 올려 보세요.
          </p>
          <Demo code={excelSrc} align="start" label="엑셀 예제 코드">
            <Excel />
          </Demo>
        </SubSection>
      </Section>

      <Section id="accessibility" title="접근성">
        <p>
          WAI-ARIA <code>grid</code> 패턴을 따릅니다. 그리드 전체가 Tab 한 번에 들어오고, 안에서는 방향키로 칸을 옮깁니다. 정렬 상태는{' '}
          <code>aria-sort</code>, 행 수는 <code>aria-rowcount</code>로 알려 주므로 가상 스크롤 중에도 전체 건수를 읽습니다.
        </p>
        <KeyTable
          rows={[
            ['방향키', '칸 이동 (Ctrl과 함께 누르면 끝까지)'],
            ['Home / End', '행의 처음·끝 칸 (Ctrl과 함께 누르면 첫 행·마지막 행)'],
            ['PageUp / PageDown', '한 화면만큼 이동'],
            ['Enter / F2', '편집 시작. 편집 중 Enter는 확정 후 아래 칸으로'],
            ['글자 입력', '바로 편집 시작(한글 포함)'],
            ['Tab / Shift+Tab', '편집 중: 확정 후 오른쪽·왼쪽 칸으로'],
            ['Esc', '편집 취소'],
            ['Delete', '칸 값 지우기'],
            ['Space', '행 체크(선택 열이 있을 때) · 체크 열 값 바꾸기'],
            ['헤더에서 Enter', '정렬 (Shift와 함께 누르면 여러 열)'],
            ['헤더에서 Alt + ← / →', '열 너비 줄이기·늘리기'],
          ]}
        />
        <ul>
          <li>행 상태는 색만이 아니라 "신규·수정·삭제" 글자로 보여 줍니다.</li>
          <li>필수 열 헤더의 *는 화면 읽기 프로그램에 "(필수)"로 읽힙니다. 오류 칸은 aria-invalid와 오류 문구를 가집니다.</li>
          <li>그리드 이름은 <code>aria-label</code>이나 <code>aria-labelledby</code>로 꼭 줍니다.</li>
        </ul>
      </Section>

      <Section id="api" title="API">
        <PropsTable component={DataGrid as never} element={null} />
        <SubSection id="ref-api" title="ref 메서드">
        <div className="table-wrap" role="region" aria-label="DataGrid ref 메서드" tabIndex={0}>
          <table className="doc-table">
            <thead>
              <tr>
                <th scope="col">메서드</th>
                <th scope="col">설명</th>
              </tr>
            </thead>
            <tbody>
              {apiRows.map(([name, desc]) => (
                <tr key={name}>
                  <th scope="row">
                    <code>{name}</code>
                  </th>
                  <td>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </SubSection>
      </Section>
    </>
  );
}

import { Pagination } from '@kbiz-ui/react';
import { useState } from 'react';

/** 목록 화면 아래에 흔히 두는 구성: 전체 건수 + 페이지 + 페이지당 건수 + 바로 가기 */
export default function Full() {
  const [state, setState] = useState({ page: 1, size: 20 });
  return (
    <Pagination
      current={state.page}
      pageSize={state.size}
      total={1234}
      showTotal
      showSizeChanger
      pageSizeOptions={[20, 50, 100]}
      showQuickJumper
      onChange={(page, size) => setState({ page, size })}
    />
  );
}

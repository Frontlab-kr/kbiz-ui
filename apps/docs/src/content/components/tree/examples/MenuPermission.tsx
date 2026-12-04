import { Tree, type TreeNode } from '@kbiz-ui/react';
import { useState } from 'react';

const menus: TreeNode[] = [
  {
    key: 'sys',
    title: '시스템 관리',
    children: [
      { key: 'sys-user', title: '사용자 관리' },
      { key: 'sys-role', title: '권한 그룹 관리' },
      { key: 'sys-code', title: '공통코드 관리' },
      { key: 'sys-log', title: '접속 기록 조회(관리자 전용)', disabled: true },
    ],
  },
  {
    key: 'sales',
    title: '영업 관리',
    children: [
      { key: 'sales-client', title: '거래처 관리' },
      {
        key: 'sales-order',
        title: '수주 관리',
        children: [
          { key: 'sales-order-reg', title: '수주 등록' },
          { key: 'sales-order-list', title: '수주 현황' },
        ],
      },
    ],
  },
  { key: 'board', title: '공지사항' },
];

export default function MenuPermission() {
  const [checked, setChecked] = useState<string[]>(['sales-order-list', 'board']);
  const [half, setHalf] = useState<string[]>([]);
  return (
    <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'minmax(260px, 340px) 1fr', alignItems: 'start' }}>
      <Tree
        aria-label="메뉴 권한"
        treeData={menus}
        checkable
        selectable={false}
        defaultExpandAll
        showLine
        checkedKeys={checked}
        onCheck={(keys, info) => {
          setChecked(keys);
          setHalf(info.halfCheckedKeys);
        }}
      />
      <dl style={{ margin: 0, display: 'grid', gap: 4 }}>
        <dt>체크된 키 ({checked.length})</dt>
        <dd style={{ margin: 0 }}>
          <code>{checked.join(', ') || '없음'}</code>
        </dd>
        <dt>일부 선택된 키</dt>
        <dd style={{ margin: 0 }}>
          <code>{half.join(', ') || '없음'}</code>
        </dd>
      </dl>
    </div>
  );
}

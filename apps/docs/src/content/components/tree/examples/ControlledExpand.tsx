import { Button, Tree, type TreeNode } from '@kbiz-ui/react';
import { useState } from 'react';

const accounts: TreeNode[] = [
  {
    key: '1',
    title: '자산',
    children: [
      { key: '11', title: '유동자산', children: [{ key: '111', title: '현금및현금성자산' }, { key: '112', title: '매출채권' }] },
      { key: '12', title: '비유동자산', children: [{ key: '121', title: '유형자산' }, { key: '122', title: '무형자산' }] },
    ],
  },
  {
    key: '2',
    title: '부채',
    children: [
      { key: '21', title: '유동부채', children: [{ key: '211', title: '매입채무' }] },
      { key: '22', title: '비유동부채' },
    ],
  },
  { key: '3', title: '자본' },
];

const parents = ['1', '11', '12', '2', '21'];

export default function ControlledExpand() {
  const [expanded, setExpanded] = useState<string[]>(['1']);
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="small" onClick={() => setExpanded(parents)}>
          모두 펼치기
        </Button>
        <Button size="small" onClick={() => setExpanded([])}>
          모두 접기
        </Button>
      </div>
      <Tree aria-label="계정과목" treeData={accounts} expandedKeys={expanded} onExpand={setExpanded} />
    </div>
  );
}

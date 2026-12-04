import { Tree, type TreeNode } from '@kbiz-ui/react';

const codes: TreeNode[] = [
  {
    key: 'A',
    title: '자재',
    children: [
      { key: 'A01', title: '원자재', children: [{ key: 'A0101', title: '철강' }, { key: 'A0102', title: '합성수지' }] },
      { key: 'A02', title: '부자재' },
    ],
  },
  {
    key: 'B',
    title: '제품',
    children: [
      { key: 'B01', title: '완제품' },
      { key: 'B02', title: '반제품' },
    ],
  },
  { key: 'C', title: '소모품' },
  { key: 'Z', title: '폐기 분류(사용 안 함)', disabled: true },
];

export default function Basic() {
  return <Tree aria-label="품목 분류" treeData={codes} defaultExpandedKeys={['A', 'A01']} style={{ maxWidth: 320 }} />;
}

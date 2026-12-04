import { Tree, type TreeNode } from '@kbiz-ui/react';
import { useState } from 'react';

const Folder = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h3l1.5 1.5h4.5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

const org: TreeNode[] = [
  {
    key: 'ceo',
    title: '대표이사',
    icon: <Folder />,
    children: [
      {
        key: 'mgmt',
        title: '경영지원본부',
        icon: <Folder />,
        children: [
          { key: 'hr', title: '인사팀', icon: <Folder /> },
          { key: 'fin', title: '재무팀', icon: <Folder /> },
          { key: 'ga', title: '총무팀', icon: <Folder /> },
        ],
      },
      {
        key: 'sales',
        title: '영업본부',
        icon: <Folder />,
        children: [
          { key: 's1', title: '국내영업1팀', icon: <Folder /> },
          { key: 's2', title: '국내영업2팀', icon: <Folder /> },
          { key: 's3', title: '해외영업팀', icon: <Folder /> },
        ],
      },
      { key: 'rnd', title: '기술연구소', icon: <Folder /> },
    ],
  },
];

const names: Record<string, string> = {
  ceo: '대표이사',
  mgmt: '경영지원본부',
  hr: '인사팀',
  fin: '재무팀',
  ga: '총무팀',
  sales: '영업본부',
  s1: '국내영업1팀',
  s2: '국내영업2팀',
  s3: '해외영업팀',
  rnd: '기술연구소',
};

export default function Organization() {
  const [dept, setDept] = useState<string[]>(['s1']);
  return (
    <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'minmax(240px, 300px) 1fr', alignItems: 'start' }}>
      <Tree aria-label="부서 조직도" treeData={org} defaultExpandAll height={260} selectedKeys={dept} onSelect={setDept} />
      <p style={{ margin: 0 }}>
        선택한 부서: <strong>{dept[0] ? names[dept[0]] : '없음'}</strong>
      </p>
    </div>
  );
}

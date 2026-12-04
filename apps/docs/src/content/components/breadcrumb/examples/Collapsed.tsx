import { Breadcrumb, Dropdown, IconButton } from '@kbiz-ui/react';
import { MoreHoriz } from '@kbiz-ui/icons';
import { useState } from 'react';

const path = ['홈', '생산관리', '품질관리', '수입검사', '검사 기준', '검사 항목 상세'];

/** 경로가 길면 처음과 마지막 두 단계만 보이고, 가운데는 "…" 메뉴로 접는다. */
export default function Collapsed() {
  const [moved, setMoved] = useState('없음');
  const hidden = path.slice(1, -2);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Breadcrumb
        items={[
          { title: path[0], href: '#collapsed' },
          {
            title: (
              <Dropdown menu={{ items: hidden.map((name) => ({ key: name, label: name })), onClick: ({ key }) => setMoved(key) }}>
                <IconButton size="small" label={`숨긴 경로 ${hidden.length}단계 보기`} icon={<MoreHoriz size={16} />} />
              </Dropdown>
            ),
          },
          { title: path[path.length - 2], href: '#collapsed' },
          { title: path[path.length - 1] },
        ]}
      />
      <p style={{ margin: 0 }}>메뉴에서 고른 경로: {moved}</p>
    </div>
  );
}

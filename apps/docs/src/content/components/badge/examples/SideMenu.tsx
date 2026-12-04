import { Badge } from '@kbiz-ui/react';

const menus = [
  { name: '결재 대기', count: 5, href: '#side-menu' },
  { name: '반려 문서', count: 0, href: '#side-menu' },
  { name: '문의 접수', count: 23, href: '#side-menu' },
  { name: '배송 지연', count: 2, href: '#side-menu' },
];

/** 링크 안에 배지를 두면 숨긴 글자(label)가 링크 이름에 함께 읽힌다. 예: "결재 대기 미처리 5건" */
export default function SideMenu() {
  return (
    <nav aria-label="업무 메뉴" style={{ width: 220 }}>
      <ul style={{ display: 'grid', gap: 2, margin: 0, padding: 0, listStyle: 'none' }}>
        {menus.map((m) => (
          <li key={m.name}>
            <a
              href={m.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                borderRadius: 'var(--kb-radius-md)',
                color: 'var(--kb-color-text)',
                textDecoration: 'none',
              }}
            >
              {m.name}
              {/* 0건이면 배지가 사라진다(showZero를 주지 않음). */}
              <Badge count={m.count} label={`미처리 ${m.count}건`} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

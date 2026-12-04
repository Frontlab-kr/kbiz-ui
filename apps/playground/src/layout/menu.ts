import type { icons } from './icons';

export interface MenuItem {
  label: string;
  path: string;
  icon: keyof typeof icons;
}

export interface MenuGroup {
  label: string;
  items: MenuItem[];
}

/** 왼쪽 메뉴. 그룹 이름은 화면 머리의 현재 위치(브레드크럼) 첫 칸으로도 쓴다. */
export const menu: MenuGroup[] = [
  { label: '', items: [{ label: '대시보드', path: '/', icon: 'dashboard' }] },
  {
    label: '회원·주문',
    items: [
      { label: '회원 관리', path: '/members', icon: 'users' },
      { label: '주문 관리', path: '/orders', icon: 'order' },
      { label: '거래처 관리', path: '/customers', icon: 'building' },
    ],
  },
  {
    label: '상품·정산',
    items: [
      { label: '상품 관리', path: '/products', icon: 'product' },
      { label: '정산 관리', path: '/settlements', icon: 'settlement' },
    ],
  },
  {
    label: '고객 지원',
    items: [
      { label: '공지사항', path: '/notices', icon: 'notice' },
      { label: '1:1 문의', path: '/inquiries', icon: 'inquiry' },
    ],
  },
  {
    label: '시스템',
    items: [
      { label: '공통코드 관리', path: '/codes', icon: 'code' },
      { label: '관리자·권한 관리', path: '/admins', icon: 'shield' },
      { label: '접속 이력', path: '/access-logs', icon: 'history' },
    ],
  },
  {
    label: '오류 화면',
    items: [
      { label: '권한 없음 (403)', path: '/error/403', icon: 'lock' },
      { label: '페이지 없음 (404)', path: '/error/404', icon: 'search' },
      { label: '서버 오류 (500)', path: '/error/500', icon: 'error' },
    ],
  },
];

export function isActive(item: MenuItem, path: string) {
  const p = path.split('?')[0]!;
  return item.path === '/' ? p === '/' : p === item.path || p.startsWith(`${item.path}/`);
}

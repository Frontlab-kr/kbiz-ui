import { ToastProvider } from '@kbiz-ui/react';
import { useEffect } from 'react';
import { AdminLayout } from './layout/AdminLayout';
import { AccessLogPage } from './pages/AccessLogPage';
import { AdminPage } from './pages/AdminPage';
import { CodePage } from './pages/CodePage';
import { CustomerPage } from './pages/CustomerPage';
import { DashboardPage } from './pages/DashboardPage';
import { InquiryPage } from './pages/InquiryPage';
import { LoginPage } from './pages/LoginPage';
import { MemberPage } from './pages/MemberPage';
import { MyPage } from './pages/MyPage';
import { NoticeDetailPage } from './pages/notices/NoticeDetailPage';
import { NoticeFormPage } from './pages/notices/NoticeFormPage';
import { NoticeListPage } from './pages/notices/NoticeListPage';
import { OrderPage } from './pages/OrderPage';
import { ProductPage } from './pages/ProductPage';
import { SettlementPage } from './pages/SettlementPage';
import { SignupPage } from './pages/SignupPage';
import type { Page } from './routes';
import { match, useRoute } from './router';

interface Route {
  path: string;
  title: string;
  page: Page;
  /** 왼쪽 메뉴 없이 화면만 보여 준다(로그인·회원가입). */
  bare?: boolean;
}

const routes: Route[] = [
  { path: '/login', title: '로그인', page: LoginPage, bare: true },
  { path: '/signup', title: '관리자 계정 신청', page: SignupPage, bare: true },
  { path: '/', title: '대시보드', page: DashboardPage },
  { path: '/members', title: '회원 관리', page: MemberPage },
  { path: '/orders', title: '주문 관리', page: OrderPage },
  { path: '/customers', title: '거래처 관리', page: CustomerPage },
  { path: '/products', title: '상품 관리', page: ProductPage },
  { path: '/settlements', title: '정산 관리', page: SettlementPage },
  { path: '/notices', title: '공지사항', page: NoticeListPage },
  { path: '/notices/new', title: '공지사항 등록', page: NoticeFormPage },
  { path: '/notices/:id/edit', title: '공지사항 수정', page: NoticeFormPage },
  { path: '/notices/:id', title: '공지사항', page: NoticeDetailPage },
  { path: '/inquiries', title: '1:1 문의 관리', page: InquiryPage },
  { path: '/codes', title: '공통코드 관리', page: CodePage },
  { path: '/admins', title: '관리자·권한 관리', page: AdminPage },
  { path: '/access-logs', title: '접속 이력', page: AccessLogPage },
  { path: '/me', title: '내 정보', page: MyPage },
  { path: '/me/password', title: '비밀번호 변경', page: MyPage },
];

function resolve(path: string) {
  for (const route of routes) {
    const params = match(route.path, path);
    if (params) return { route, params };
  }
  return null;
}

function NotFound() {
  return (
    <div className="not-found">
      <h1>화면을 찾을 수 없습니다</h1>
      <p>
        주소를 확인하거나 <a href="#/">대시보드</a>로 이동하세요.
      </p>
    </div>
  );
}

export function App() {
  const path = useRoute();
  const found = resolve(path);

  useEffect(() => {
    document.title = `${found?.route.title ?? '찾을 수 없음'} — kbiz 어드민 예제`;
  }, [found?.route.title]);

  if (found?.route.bare) {
    const Bare = found.route.page;
    return (
      <ToastProvider>
        <Bare key={path} params={found.params} />
      </ToastProvider>
    );
  }

  const Current = found?.route.page;
  return (
    <ToastProvider>
      <AdminLayout path={path}>{Current ? <Current key={path} params={found!.params} /> : <NotFound />}</AdminLayout>
    </ToastProvider>
  );
}

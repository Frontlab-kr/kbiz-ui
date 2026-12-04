import { Button } from '@kbiz-ui/react';
import { useEffect } from 'react';
import { Link } from 'react-router';
import { componentCount, readyCount } from '../content/registry';
import { Header } from '../site/Header';
import type { ThemeState } from '../site/theme';

/** 설계 원칙 카드의 아이콘(16px 선 아이콘). */
const icons: Record<string, string> = {
  density: 'M2.5 3.5h11M2.5 6.5h11M2.5 9.5h11M2.5 12.5h11',
  keyboard: 'M2 4.5h12v7H2zM4.5 7h1M7.5 7h1M10.5 7h1M5 9.5h6',
  type: 'M3 3.5h10M8 3.5v9M5.5 12.5h5',
  locale: 'M2.5 3.5h11v10h-11zM2.5 6.5h11M5.5 2v3M10.5 2v3',
  a11y: 'M8 2.5a1.25 1.25 0 1 0 0 .01M3 5.5l5 1 5-1M8 6.5v3l-2.5 4.5M8 9.5l2.5 4.5',
  offline: 'M8 2l5 2v4c0 3-2.2 5.2-5 6-2.8-.8-5-3-5-6V4zM5.75 8l1.6 1.6 3-3.2',
};

const features = [
  { icon: 'density', title: '고밀도', body: '입력·버튼 높이 32px, 촘촘하게 28px. 한 화면에 조회조건과 그리드를 함께 담습니다.' },
  { icon: 'keyboard', title: '키보드 우선', body: 'Tab 순서, Enter로 조회, 그리드 셀 이동·편집. 마우스 없이 입력하는 업무 사용자를 위해 설계합니다.' },
  { icon: 'type', title: '한글 타이포', body: 'Pretendard, 단어 단위 줄바꿈(keep-all), 고정폭 숫자, 금액 우측 정렬.' },
  { icon: 'locale', title: '한국 표기 관습', body: 'YYYY.MM.DD 날짜, 원화 콤마, 요일·오전/오후 한국어 표기.' },
  { icon: 'a11y', title: 'KWCAG 접근성', body: '명도 대비 4.5:1, 키보드 조작, 화면 읽기 프로그램 지원. 공공·대기업 납품 요건을 기준으로 합니다.' },
  { icon: 'offline', title: '망분리 환경', body: '폰트·아이콘을 패키지에 포함하고 런타임 외부 요청이 없습니다. 외부 CDN 없이 동작합니다.' },
];

const rows = [
  { flag: 'I', code: 'C-1042', name: '(주)한빛상사', biz: '214-86-12345', amount: '12,500,000', date: '2026.12.03' },
  { flag: 'U', code: 'C-1038', name: '대성물산(주)', biz: '101-81-54321', amount: '3,280,000', date: '2026.12.01' },
  { flag: '', code: 'C-1031', name: '새봄유통', biz: '305-12-67890', amount: '870,000', date: '2026.11.28' },
  { flag: 'D', code: 'C-1027', name: '(주)동해기계', biz: '612-87-11223', amount: '45,000,000', date: '2026.11.25' },
];

const flagLabel: Record<string, string> = { I: '신규', U: '수정', D: '삭제' };

export function Home({ theme, onThemeChange }: { theme: ThemeState; onThemeChange: (t: ThemeState) => void }) {
  useEffect(() => {
    document.title = 'kbiz-ui — 한국 업무 화면 디자인 시스템';
  }, []);

  return (
    <>
      <a href="#kb-main" className="skip-link">
        본문 바로가기
      </a>
      <Header theme={theme} onThemeChange={onThemeChange} />
      <main id="kb-main" className="home" tabIndex={-1}>
        <section className="hero">
          <p className="hero-badge">
            <code>@kbiz-ui</code> 개발 중 · 컴포넌트 {readyCount}/{componentCount}
          </p>
          <h1>
            한국 업무 화면을 위한
            <br />
            <span className="hero-accent">React 디자인 시스템</span>
          </h1>
          <p className="hero-lead">
            조회조건, 그리드, 목록-상세. 웹스퀘어·넥사크로로 만들던 사내 업무 화면을 React로 옮길 때 바로 쓰는 컴포넌트와 패턴입니다.
          </p>
          <div className="hero-actions">
            <Link to="/docs/introduction" className="cta cta--primary">
              시작하기
            </Link>
            <Link to="/docs/button" className="cta">
              컴포넌트 보기
            </Link>
            {/* 예제 화면은 배포할 때 같은 사이트의 /playground/에 함께 올린다. */}
            <a href={`${import.meta.env.BASE_URL}playground/`} className="cta">
              예제 화면: 거래처 관리
            </a>
          </div>
        </section>

        <section className="showcase" aria-labelledby="showcase-title">
          <div className="mock-window">
            <div className="mock-titlebar" aria-hidden="true">
              <span className="mock-dots">
                <span />
                <span />
                <span />
              </span>
              <span className="mock-url">erp.example.co.kr/sales/customers</span>
            </div>
            <div className="mock" data-density={theme.density}>
              <div className="mock-head">
                <div>
                  <p className="mock-crumb">영업관리 › 기준정보</p>
                  <h2 id="showcase-title">거래처 관리</h2>
                </div>
                <div className="mock-actions">
                  <Button type="primary">조회</Button>
                  <Button>신규</Button>
                  <Button>저장</Button>
                  <Button danger>삭제</Button>
                  <Button>엑셀</Button>
                </div>
              </div>
              <dl className="mock-search">
                <div>
                  <dt>거래처명</dt>
                  <dd>한빛</dd>
                </div>
                <div>
                  <dt>사업자번호</dt>
                  <dd>214-86-12345</dd>
                </div>
                <div>
                  <dt>등록일</dt>
                  <dd>2026.11.01 ~ 2026.12.04</dd>
                </div>
              </dl>
              <div className="table-wrap" role="region" aria-label="거래처 목록 (모형)" tabIndex={0}>
                <table className="mock-grid">
                  <caption className="sr-only">거래처 목록 (모형)</caption>
                  <thead>
                    <tr>
                      <th scope="col">상태</th>
                      <th scope="col">코드</th>
                      <th scope="col">거래처명</th>
                      <th scope="col">사업자번호</th>
                      <th scope="col" className="num">
                        여신한도(원)
                      </th>
                      <th scope="col">등록일</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.code} className={r.flag ? `row-${r.flag}` : undefined}>
                        <td>{r.flag && <span className={`flag flag-${r.flag}`}>{flagLabel[r.flag]}</span>}</td>
                        <td>{r.code}</td>
                        <td>{r.name}</td>
                        <td className="tabular">{r.biz}</td>
                        <td className="num tabular">{r.amount}</td>
                        <td className="tabular">{r.date}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" colSpan={4}>
                        합계
                      </th>
                      <td className="num tabular">61,650,000</td>
                      <td />
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
          <p className="showcase-note">
            버튼은 실제 컴포넌트이고, 조회조건과 표는 디자인 토큰으로 그린 모형입니다. 실제 그리드·조회조건으로 만든 화면은{' '}
            <a href={`${import.meta.env.BASE_URL}playground/`}>예제 화면</a>에서 볼 수 있습니다. 머리글의 <strong>테마</strong>에서 브랜드 색과 밀도를
            바꿔 보세요.
          </p>
        </section>

        <section className="features" aria-labelledby="features-title">
          <h2 id="features-title">설계 원칙</h2>
          <ul>
            {features.map((f) => (
              <li key={f.title}>
                <span className="feature-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" focusable="false">
                    <path d={icons[f.icon]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="packages" aria-labelledby="packages-title">
          <h2 id="packages-title">패키지</h2>
          <div className="table-wrap">
            <table className="doc-table">
              <thead>
                <tr>
                  <th scope="col">패키지</th>
                  <th scope="col">내용</th>
                  <th scope="col">상태</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><code>@kbiz-ui/tokens</code></th>
                  <td>색·간격·타이포·밀도 토큰(CSS 변수), Pretendard 포함</td>
                  <td>
                    <span className="status-pill">사용 가능</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row"><code>@kbiz-ui/react</code></th>
                  <td>기본 컴포넌트 (버튼·입력·선택·날짜·시간·표시·피드백·탐색·오버레이 등)</td>
                  <td>
                    <span className="status-pill">사용 가능</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row"><code>@kbiz-ui/grid</code></th>
                  <td>업무용 그리드 (TanStack Table 기반, 행 상태·편집·합계·가상 스크롤·엑셀)</td>
                  <td>
                    <span className="status-pill">사용 가능</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row"><code>@kbiz-ui/patterns</code></th>
                  <td>조회조건·목록-상세·마스터-디테일 화면 패턴</td>
                  <td>
                    <span className="status-pill">사용 가능</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <p>kbiz-ui (가칭) · MIT 라이선스 · Pretendard 폰트는 SIL OFL 1.1</p>
      </footer>
    </>
  );
}

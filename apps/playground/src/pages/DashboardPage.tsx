import { PageHeader } from '@kbiz-ui/patterns';
import { Badge, Card, Progress, Segmented, Skeleton, Tag } from '@kbiz-ui/react';
import { useEffect, useState } from 'react';
import { getDashboard, type Dashboard, type DailySales, type Period, type Stat } from '../mock/dashboard';
import { Link } from '../router';
import type { PageProps } from '../routes';
import './dashboard.css';

const periodOptions = [
  { value: 'today', label: '오늘' },
  { value: 'week', label: '이번 주' },
  { value: 'month', label: '이번 달' },
];
const compareText: Record<Period, string> = { today: '전일 대비', week: '지난주 대비', month: '지난달 대비' };

const won = (n: number) => n.toLocaleString('ko-KR');
const mmdd = (date: string) => `${date.slice(5, 7)}.${date.slice(8, 10)}`;
/** 차트 축용 짧은 금액(만 원 단위) */
const man = (n: number) => `${Math.round(n / 10_000).toLocaleString('ko-KR')}만`;

function StatTile({ stat, period }: { stat: Stat; period: Period }) {
  const up = stat.delta >= 0;
  return (
    <li className="dash-stat">
      <p className="dash-stat-label">{stat.label}</p>
      <p className="dash-stat-value">
        {won(stat.value)}
        <span className="dash-stat-unit">{stat.unit}</span>
      </p>
      {/* 색만으로 증감을 구분하지 않도록 ▲▼ 기호와 숨은 글자를 함께 둔다. */}
      <p className={`dash-stat-delta ${up ? 'dash-up' : 'dash-down'}`}>
        {compareText[period]}{' '}
        <span aria-hidden="true">{up ? '▲' : '▼'}</span>
        <span className="sr-only">{up ? '증가' : '감소'}</span> {Math.abs(stat.delta)}%
      </p>
    </li>
  );
}

function SalesChart({ data }: { data: DailySales[] }) {
  const W = 640;
  const H = 220;
  const pad = { top: 12, right: 8, bottom: 28, left: 48 };
  const max = Math.ceil(Math.max(...data.map((d) => d.amount)) / 5_000_000) * 5_000_000;
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;
  const slot = innerW / data.length;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((r) => r * max);
  const total = data.reduce((a, d) => a + d.amount, 0);
  const top = data.reduce((a, d) => (d.amount > a.amount ? d : a));
  const summary = `최근 14일(${mmdd(data[0]!.date)}~${mmdd(data.at(-1)!.date)}) 일별 매출. 합계 ${won(total)}원, 하루 평균 ${won(Math.round(total / data.length))}원, 가장 높은 날은 ${mmdd(top.date)} ${won(top.amount)}원.`;

  return (
    <>
      <svg className="dash-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={summary}>
        {ticks.map((t) => {
          const y = pad.top + innerH - (t / max) * innerH;
          return (
            <g key={t}>
              <line x1={pad.left} x2={W - pad.right} y1={y} y2={y} className="dash-chart-grid" />
              <text x={pad.left - 6} y={y + 4} textAnchor="end" className="dash-chart-axis">
                {man(t)}
              </text>
            </g>
          );
        })}
        {data.map((d, i) => {
          const h = (d.amount / max) * innerH;
          const x = pad.left + i * slot + slot * 0.2;
          return (
            <g key={d.date}>
              <rect x={x} y={pad.top + innerH - h} width={slot * 0.6} height={h} rx={3} className="dash-chart-bar">
                <title>{`${mmdd(d.date)} ${won(d.amount)}원`}</title>
              </rect>
              {i % 2 === 1 && (
                <text x={x + slot * 0.3} y={H - 8} textAnchor="middle" className="dash-chart-axis">
                  {mmdd(d.date)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {/* 차트를 볼 수 없는 사용자를 위해 같은 값을 표로도 제공한다. */}
      <details className="dash-chart-table">
        <summary>표로 보기</summary>
        <table className="dash-table">
          <caption className="sr-only">최근 14일 일별 매출</caption>
          <thead>
            <tr>
              <th scope="col">날짜</th>
              <th scope="col" className="dash-num">
                매출(원)
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.date}>
                <td>{d.date.replaceAll('-', '.')}</td>
                <td className="dash-num">{won(d.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}

export function DashboardPage(_props: PageProps) {
  const [period, setPeriod] = useState<Period>('today');
  const [data, setData] = useState<Dashboard | null>(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    void getDashboard(period).then((d) => alive && setData(d));
    return () => {
      alive = false;
    };
  }, [period]);

  const orderTotal = data?.orderStatus.reduce((a, s) => a + s.count, 0) ?? 0;

  return (
    <div className="page">
      <PageHeader
        title="대시보드"
        description="운영 현황을 한눈에 확인합니다."
        extra={<Segmented aria-label="조회 기간" options={periodOptions} value={period} onChange={(v) => setPeriod(v as Period)} />}
      />

      <section aria-labelledby="dash-stats-title">
        <h2 id="dash-stats-title" className="sr-only">
          주요 지표
        </h2>
        {data ? (
          <ul className="dash-stats">
            {data.stats.map((s) => (
              <StatTile key={s.key} stat={s} period={period} />
            ))}
          </ul>
        ) : (
          <div className="dash-stats">
            {Array.from({ length: 4 }, (_, i) => (
              <Skeleton key={i} className="dash-stat" rows={1} />
            ))}
          </div>
        )}
      </section>

      <div className="dash-grid">
        <Card title="일별 매출" headingLevel={2} className="dash-wide" extra={<span className="dash-muted">최근 14일</span>}>
          {data ? <SalesChart data={data.daily} /> : <Skeleton />}
        </Card>

        <Card title="처리 대기" headingLevel={2}>
          {data ? (
            <ul className="dash-list">
              {data.pending.map((t) => (
                <li key={t.label}>
                  <Link to={t.to} className="dash-link">
                    {t.label}
                    <Badge count={t.count} showZero color={t.count ? 'danger' : 'default'} label={`${t.count}건`} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Skeleton />
          )}
        </Card>

        <Card title="주문 상태 현황" headingLevel={2} extra={data && <span className="dash-muted">전체 {won(orderTotal)}건</span>}>
          {data ? (
            <ul className="dash-status">
              {data.orderStatus.map((s) => (
                <li key={s.key}>
                  <span className="dash-status-label" id={`dash-status-${s.key}`}>
                    {s.label}
                  </span>
                  <span className="dash-status-count">{won(s.count)}건</span>
                  <Progress
                    size="small"
                    aria-labelledby={`dash-status-${s.key}`}
                    percent={orderTotal ? Math.round((s.count / orderTotal) * 1000) / 10 : 0}
                    className="dash-status-bar"
                  />
                </li>
              ))}
            </ul>
          ) : (
            <Skeleton />
          )}
        </Card>

        <Card title="최근 공지" headingLevel={2} extra={<Link to="/notices">전체 보기</Link>}>
          {data ? (
            <ul className="dash-list">
              {data.notices.map((n) => (
                <li key={n.id}>
                  <Link to={`/notices/${n.id}`} className="dash-link">
                    <span className="dash-ellipsis">
                      {n.important && (
                        <Tag color="danger" className="dash-tag">
                          중요
                        </Tag>
                      )}
                      {n.title}
                    </span>
                    <span className="dash-muted">{n.date.replaceAll('-', '.')}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Skeleton />
          )}
        </Card>

        <Card title="최근 가입 회원" headingLevel={2} extra={<Link to="/members">회원 관리</Link>}>
          {data ? (
            <table className="dash-table">
              <caption className="sr-only">최근 가입 회원 5명</caption>
              <thead>
                <tr>
                  <th scope="col" className="dash-col-name">이름</th>
                  <th scope="col">이메일</th>
                  <th scope="col" className="dash-col-sm">등급</th>
                  <th scope="col" className="dash-col-sm">가입일</th>
                </tr>
              </thead>
              <tbody>
                {data.members.map((m) => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td className="dash-ellipsis">{m.email}</td>
                    <td>{m.grade}</td>
                    <td>{mmdd(m.joined)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <Skeleton />
          )}
        </Card>
      </div>
    </div>
  );
}

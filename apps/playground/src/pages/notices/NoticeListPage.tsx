import { PageHeader } from '@kbiz-ui/patterns';
import { Button, Card, Checkbox, Empty, Pagination, Popconfirm, SearchInput, Select, Spin, Tag, useToast } from '@kbiz-ui/react';
import { useEffect, useState } from 'react';
import { categoryOptions, deleteNotices, isNew, listNotices, searchFieldOptions, type Notice, type NoticeListResult } from '../../mock/notices';
import { Link, navigate, useRoute } from '../../router';
import type { PageProps } from '../../routes';
import { readListState, toQueryString, type NoticeListState } from './noticeQuery';
import './notices.css';
import { EditSquare } from '@kbiz-ui/icons';

const PAGE_SIZE = 10;

function ClipIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M10.5 4.5 5.8 9.2a1.5 1.5 0 0 0 2.1 2.1l5-5a3 3 0 0 0-4.2-4.2l-5 5a4.5 4.5 0 0 0 6.4 6.4l4.2-4.2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function NoticeListPage(_props: PageProps) {
  const toast = useToast();
  const path = useRoute();
  const state = readListState(path);
  const qs = toQueryString(state);

  // 검색 입력은 [검색]을 누르기 전까지 화면 안에만 둔다.
  const [field, setField] = useState(state.field);
  const [keyword, setKeyword] = useState(state.q);
  const [result, setResult] = useState<NoticeListResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [reload, setReload] = useState(0);

  const go = (patch: Partial<NoticeListState>) => navigate(`/notices${toQueryString({ ...state, ...patch })}`);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    listNotices({ field: state.field, keyword: state.q, category: state.category, page: state.page, pageSize: PAGE_SIZE })
      .then((r) => alive && setResult(r))
      .finally(() => alive && setLoading(false));
    setSelected([]);
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qs, reload]);

  // 뒤로 가기로 주소가 바뀌면 입력칸도 맞춘다.
  useEffect(() => {
    setField(state.field);
    setKeyword(state.q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qs]);

  const rows: Array<{ n: Notice; pinnedRow: boolean; no?: number }> = result
    ? [
        ...result.pinned.map((n) => ({ n, pinnedRow: true })),
        ...result.items.map((n, i) => ({ n, pinnedRow: false, no: result.total - (state.page - 1) * PAGE_SIZE - i })),
      ]
    : [];
  const ids = [...new Set(rows.map((r) => r.n.id))];
  const allChecked = ids.length > 0 && ids.every((id) => selected.includes(id));
  const toggle = (id: number, on: boolean) => setSelected((s) => (on ? [...s, id] : s.filter((x) => x !== id)));

  const removeSelected = async () => {
    await deleteNotices(selected);
    toast.success(`${selected.length}건을 삭제했습니다.`);
    setReload((n) => n + 1);
  };

  return (
    <div className="page">
      <PageHeader
        title="공지사항"
        breadcrumb={['고객 지원', '공지사항']}
        description="회원에게 보이는 공지를 등록하고 관리합니다."
        extra={
          <Button icon={<EditSquare />} type="primary" onClick={() => navigate('/notices/new')}>
            글쓰기
          </Button>
        }
      />

      <Card bodyPadding={false}>
        <div className="notice-toolbar">
          <p className="notice-total" role="status">
            전체 <strong>{(result?.total ?? 0).toLocaleString('ko-KR')}</strong>건
          </p>
          <div className="notice-search">
            <Select
              aria-label="분류"
              options={categoryOptions}
              value={state.category}
              onChange={(v) => go({ category: v, page: 1 })}
              placeholder="전체 분류"
              allowClear
              style={{ width: 120 }}
            />
            <Select aria-label="검색 구분" options={searchFieldOptions} value={field} onChange={(v) => setField(v ?? 'title')} style={{ width: 120 }} />
            <SearchInput
              aria-label="검색어"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onSearch={(v) => go({ field, q: v.trim(), page: 1 })}
              placeholder="검색어 입력"
              allowClear
              style={{ width: 220 }}
            />
          </div>
        </div>

        <Spin spinning={loading}>
          {rows.length === 0 && !loading ? (
            <Empty description={state.q || state.category ? '조건에 맞는 공지가 없습니다.' : '등록된 공지가 없습니다.'} />
          ) : (
            <div className="notice-table-wrap">
              <table className="notice-table" aria-busy={loading}>
                <caption className="sr-only">공지사항 목록. 번호, 분류, 제목, 작성자, 등록일, 조회수, 노출 여부 순입니다.</caption>
                <colgroup>
                  <col style={{ width: 44 }} />
                  <col style={{ width: 72 }} />
                  <col style={{ width: 80 }} />
                  <col />
                  <col style={{ width: 120 }} />
                  <col style={{ width: 110 }} />
                  <col style={{ width: 80 }} />
                  <col style={{ width: 80 }} />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">
                      <Checkbox
                        aria-label="이 페이지 전체 선택"
                        checked={allChecked}
                        indeterminate={!allChecked && selected.length > 0}
                        onChange={(on) => setSelected(on ? ids : [])}
                      />
                    </th>
                    <th scope="col">번호</th>
                    <th scope="col">분류</th>
                    <th scope="col">제목</th>
                    <th scope="col">작성자</th>
                    <th scope="col">등록일</th>
                    <th scope="col">조회수</th>
                    <th scope="col">노출</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ n, pinnedRow, no }) => (
                    <tr key={`${pinnedRow ? 'p' : 'r'}-${n.id}`} className={pinnedRow ? 'notice-pinned' : undefined}>
                      <td>
                        <Checkbox aria-label={`${n.title} 선택`} checked={selected.includes(n.id)} onChange={(on) => toggle(n.id, on)} />
                      </td>
                      <td>{pinnedRow ? <Tag color="primary">공지</Tag> : no}</td>
                      <td>{n.category}</td>
                      <th scope="row" className="notice-title-cell">
                        <Link to={`/notices/${n.id}${qs}`} className="notice-title-link">
                          {n.title}
                        </Link>
                        {n.files.length > 0 && (
                          <span className="notice-clip">
                            <ClipIcon />
                            <span className="sr-only">첨부 있음</span>
                          </span>
                        )}
                        {isNew(n) && (
                          <span className="notice-new">
                            <span aria-hidden="true">N</span>
                            <span className="sr-only">새 글</span>
                          </span>
                        )}
                      </th>
                      <td>{n.author}</td>
                      <td className="notice-num">{n.createdAt.replaceAll('-', '.')}</td>
                      <td className="notice-num">{n.views.toLocaleString('ko-KR')}</td>
                      <td>{n.visible ? <Tag color="success">노출</Tag> : <Tag>숨김</Tag>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Spin>

        <div className="notice-footer">
          <Popconfirm
            title={`선택한 ${selected.length}건을 삭제할까요?`}
            description="삭제한 공지는 되돌릴 수 없습니다."
            okText="삭제"
            okType="danger"
            placement="top"
            disabled={selected.length === 0}
            onConfirm={removeSelected}
          >
            <Button danger disabled={selected.length === 0}>
              선택 삭제{selected.length > 0 ? ` (${selected.length})` : ''}
            </Button>
          </Popconfirm>
          <Pagination current={state.page} pageSize={PAGE_SIZE} total={result?.total ?? 0} onChange={(p) => go({ page: p })} hideOnSinglePage />
        </div>
      </Card>
    </div>
  );
}

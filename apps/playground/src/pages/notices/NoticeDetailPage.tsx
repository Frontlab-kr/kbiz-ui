import { PageHeader } from '@kbiz-ui/patterns';
import { Button, Card, Dialog, Empty, Skeleton, Tag, useToast } from '@kbiz-ui/react';
import { useEffect, useState } from 'react';
import { deleteNotices, formatSize, getNotice, type Notice } from '../../mock/notices';
import { Link, navigate, useRoute } from '../../router';
import type { PageProps } from '../../routes';
import { queryOf } from './noticeQuery';
import './notices.css';
import { Delete, Edit, List } from '@kbiz-ui/icons';

type Loaded = { notice: Notice; prev: Notice | null; next: Notice | null } | null;

export function NoticeDetailPage({ params }: PageProps) {
  const toast = useToast();
  const id = Number(params.id);
  // 목록에서 넘어온 쿼리(?page=2 …)를 그대로 들고 다니다가 [목록]으로 돌아갈 때 쓴다.
  const qs = queryOf(useRoute());
  const [data, setData] = useState<Loaded | undefined>(undefined);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let alive = true;
    setData(undefined);
    void getNotice(id).then((r) => alive && setData(r));
    return () => {
      alive = false;
    };
  }, [id]);

  const toList = () => navigate(`/notices${qs}`);

  const header = (title: string) => <PageHeader title={title} breadcrumb={['고객 지원', { label: '공지사항', href: `#/notices${qs}` }, '상세']} />;

  if (data === undefined) {
    return (
      <div className="page">
        {header('공지사항 상세')}
        <Card>
          <Skeleton title rows={6} />
        </Card>
      </div>
    );
  }

  if (data === null) {
    return (
      <div className="page">
        {header('공지사항 상세')}
        <Card>
          <Empty description="공지를 찾을 수 없습니다. 삭제되었거나 주소가 잘못되었습니다.">
            <Button icon={<List />} onClick={toList}>목록</Button>
          </Empty>
        </Card>
      </div>
    );
  }

  const { notice: n, prev, next } = data;

  const remove = async () => {
    setDeleting(true);
    try {
      await deleteNotices([n.id]);
      toast.success('공지를 삭제했습니다.');
      toList();
    } finally {
      setDeleting(false);
      setConfirmOpen(false);
    }
  };

  return (
    <div className="page">
      {header('공지사항 상세')}

      <Card>
        <article className="notice-article" aria-labelledby="notice-article-title">
          <header className="notice-article-head">
            <div className="notice-article-tags">
              <Tag color="info">{n.category}</Tag>
              {n.pinned && <Tag color="primary">상단 고정</Tag>}
              {!n.visible && <Tag>숨김</Tag>}
            </div>
            <h2 id="notice-article-title" className="notice-article-title">
              {n.title}
            </h2>
            <dl className="notice-meta">
              <div>
                <dt>작성자</dt>
                <dd>{n.author}</dd>
              </div>
              <div>
                <dt>등록일</dt>
                <dd>{n.createdAt.replaceAll('-', '.')}</dd>
              </div>
              <div>
                <dt>조회수</dt>
                <dd>{n.views.toLocaleString('ko-KR')}</dd>
              </div>
              {(n.period[0] || n.period[1]) && (
                <div>
                  <dt>게시 기간</dt>
                  <dd>
                    {n.period[0]?.replaceAll('-', '.') ?? ''} ~ {n.period[1]?.replaceAll('-', '.') ?? ''}
                  </dd>
                </div>
              )}
            </dl>
          </header>

          <div className="notice-body">
            {n.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {n.files.length > 0 && (
            <section className="notice-files" aria-labelledby="notice-files-title">
              <h3 id="notice-files-title">첨부 파일 {n.files.length}개</h3>
              <ul>
                {n.files.map((f) => (
                  <li key={f.name}>
                    {/* 예제라 실제로 내려받지 않는다. 실제로는 파일 주소를 href에 넣는다. */}
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        toast.info(`${f.name} 내려받기를 시작합니다.`, { description: '예제 화면이라 실제 파일은 내려받지 않습니다.' });
                      }}
                    >
                      {f.name}
                    </a>
                    <span className="notice-file-size">{formatSize(f.size)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <table className="notice-nav">
          <caption className="sr-only">이전글·다음글</caption>
          <tbody>
            <tr>
              <th scope="row">다음글</th>
              <td>{next ? <Link to={`/notices/${next.id}${qs}`}>{next.title}</Link> : <span className="notice-muted">다음글이 없습니다.</span>}</td>
            </tr>
            <tr>
              <th scope="row">이전글</th>
              <td>{prev ? <Link to={`/notices/${prev.id}${qs}`}>{prev.title}</Link> : <span className="notice-muted">이전글이 없습니다.</span>}</td>
            </tr>
          </tbody>
        </table>

        <div className="notice-actions">
          <Button icon={<List />} onClick={toList}>목록</Button>
          <div className="notice-actions-right">
            <Button icon={<Delete />} danger onClick={() => setConfirmOpen(true)}>
              삭제
            </Button>
            <Button icon={<Edit />} type="primary" onClick={() => navigate(`/notices/${n.id}/edit${qs}`)}>
              수정
            </Button>
          </div>
        </div>
      </Card>

      <Dialog
        open={confirmOpen}
        title="공지 삭제"
        description={`"${n.title}" 공지를 삭제할까요? 삭제한 뒤에는 되돌릴 수 없습니다.`}
        okText="삭제"
        okDanger
        confirmLoading={deleting}
        onOk={() => void remove()}
        onClose={() => setConfirmOpen(false)}
        width={400}
      />
    </div>
  );
}

import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { ListDetail, PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import {
  Button,
  DateRangePicker,
  Descriptions,
  Dialog,
  FormField,
  Input,
  Segmented,
  Select,
  Tag,
  Textarea,
  useToast,
} from '@kbiz-ui/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  answerInquiry,
  answerTemplates,
  DELAY_HOURS,
  isDelayed,
  searchInquiries,
  typeOptions,
  type Inquiry,
  type InquiryQuery,
} from '../mock/inquiries';
import { Link } from '../router';
import type { PageProps } from '../routes';
import './inquiry.css';
import { Edit } from '@kbiz-ui/icons';

type StatusFilter = 'all' | 'waiting' | 'answered';

const emptyQuery: InquiryQuery = { period: [null, null], type: null, keyword: '' };

/** 상태는 색과 글자를 함께 보인다. 오래 기다린 문의는 "지연" 태그를 덧붙인다. */
function StatusTags({ row }: { row: Inquiry }) {
  return (
    <span className="inq-tags">
      {row.status === 'waiting' ? <Tag color="warning">답변 대기</Tag> : <Tag color="success">답변 완료</Tag>}
      {isDelayed(row) && <Tag color="danger">지연</Tag>}
    </span>
  );
}

const columns: GridColumn<Inquiry>[] = [
  { key: 'id', title: '접수번호', width: 90 },
  { key: 'type', title: '유형', width: 76 },
  { key: 'title', title: '제목', width: 180 },
  { key: 'member', title: '회원', width: 70 },
  { key: 'createdAt', title: '접수일시', width: 120 },
  { key: 'status', title: '상태', width: 130, render: (_v, row) => <StatusTags row={row} /> },
];

export function InquiryPage(_props: PageProps) {
  const toast = useToast();
  const [query, setQuery] = useState<InquiryQuery>(emptyQuery);
  const grid = useRef<DataGridRef<Inquiry>>(null);
  // all: 조회 결과(다시 조회할 때만 바뀐다). answered: 이 화면에서 답변해 바뀐 행.
  // 그리드는 data가 바뀌면 첫 행·첫 페이지로 돌아가므로, 한 행만 바뀔 때는 data 대신 ref.updateRow로 고친다.
  const [all, setAll] = useState<Inquiry[]>([]);
  const [answered, setAnswered] = useState<Record<string, Inquiry>>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<StatusFilter>('all');
  const [currentId, setCurrentId] = useState<string | null>(null);

  // 답변 작성 상태
  const [template, setTemplate] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof InquiryQuery>(key: K, value: InquiryQuery[K]) => setQuery((q) => ({ ...q, [key]: value }));

  const search = async () => {
    setLoading(true);
    try {
      const result = await searchInquiries(query);
      setAll(result);
      setAnswered({});
      toast.info(`${result.length.toLocaleString()}건을 조회했습니다.`, { key: 'search' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const merged = useMemo(() => all.map((r) => answered[r.id] ?? r), [all, answered]);
  const counts = {
    all: merged.length,
    waiting: merged.filter((r) => r.status === 'waiting').length,
    answered: merged.filter((r) => r.status === 'answered').length,
  };
  // 상태 탭을 바꿀 때만 목록을 다시 거른다(답변 직후에는 고른 행이 그대로 남도록).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const rows = useMemo(() => (status === 'all' ? all : merged.filter((r) => r.status === status)), [all, status]);
  const current = merged.find((r) => r.id === currentId) ?? null;

  // 다른 문의를 고르면 작성 중이던 답변을 비운다.
  useEffect(() => {
    setTemplate(null);
    setDraft('');
    setEditing(false);
  }, [currentId]);

  const requestSubmit = () => {
    if (!draft.trim()) {
      toast.warning('답변 내용을 입력하세요.');
      document.getElementById('inq-answer')?.focus();
      return;
    }
    setConfirmOpen(true);
  };

  const submit = async () => {
    if (!current) return;
    const wasEditing = editing;
    setSaving(true);
    try {
      const updated = await answerInquiry(current.id, draft.trim());
      setAnswered((m) => ({ ...m, [updated.id]: updated }));
      grid.current?.updateRow(updated.id, updated);
      grid.current?.commit();
      setEditing(false);
      toast.success(wasEditing ? '답변을 수정했습니다.' : '답변을 등록했습니다.', { description: `${updated.member} 님에게 알림 메일이 발송됩니다(예제).` });
    } finally {
      setSaving(false);
      setConfirmOpen(false);
    }
  };

  const answerForm = (
    <div className="inq-answer-form">
      <FormField label="답변 템플릿" help="자주 쓰는 답변을 고르면 아래 내용에 채워집니다.">
        <Select
          options={answerTemplates.map(({ value, label }) => ({ value, label }))}
          value={template}
          placeholder="템플릿 선택"
          allowClear
          onChange={(v) => {
            setTemplate(v);
            const t = answerTemplates.find((a) => a.value === v);
            if (t) setDraft(t.text);
          }}
        />
      </FormField>
      <FormField label="답변 내용" required htmlFor="inq-answer">
        <Textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={7} showCount maxLength={2000} />
      </FormField>
      <div className="inq-answer-actions">
        {editing && <Button onClick={() => setEditing(false)}>취소</Button>}
        <Button type="primary" onClick={requestSubmit}>
          {editing ? '답변 수정' : '답변 등록'}
        </Button>
      </div>
    </div>
  );

  const detail = !current ? (
    <p className="empty">목록에서 문의를 고르세요.</p>
  ) : (
    <div className="inq-detail">
      <section aria-labelledby="inq-question-title">
        <h3 id="inq-question-title" className="inq-heading">
          {current.title}
        </h3>
        <Descriptions
          aria-label="문의 정보"
          column={2}
          size="small"
          labelWidth={72}
          items={[
            { label: '접수번호', children: current.id },
            { label: '상태', children: <StatusTags row={current} /> },
            { label: '유형', children: current.type },
            { label: '접수일시', children: current.createdAt },
            { label: '작성자', children: `${current.member} (${current.email})`, span: 2 },
            {
              label: '주문번호',
              children: current.orderNo ? <Link to="/orders">{current.orderNo}</Link> : '없음',
            },
            { label: '첨부', children: current.files.length ? current.files.join(', ') : '없음' },
          ]}
        />
        <div className="inq-content">{current.content}</div>
      </section>

      <section aria-labelledby="inq-answer-title" className="inq-answer">
        <h3 id="inq-answer-title" className="inq-heading">
          답변
        </h3>
        {current.status === 'waiting' || editing ? (
          answerForm
        ) : (
          <>
            <div className="inq-content inq-content-answer">{current.answer?.content}</div>
            <div className="inq-answer-meta">
              <span>
                {current.answer?.answeredBy} · {current.answer?.answeredAt}
              </span>
              <Button icon={<Edit />}
                size="small"
                onClick={() => {
                  setDraft(current.answer?.content ?? '');
                  setEditing(true);
                }}
              >
                수정
              </Button>
            </div>
          </>
        )}
      </section>
    </div>
  );

  return (
    <div className="page">
      <PageHeader title="1:1 문의 관리" breadcrumb={['고객 지원', '1:1 문의 관리']} description={`접수 후 ${DELAY_HOURS}시간이 지나도록 답변하지 않은 문의는 "지연"으로 표시됩니다.`} />

      <SearchPanel aria-label="문의 조회조건" columns={3} onSearch={() => void search()} onReset={() => setQuery(emptyQuery)} loading={loading}>
        <SearchPanel.Item span={2}>
          <FormField label="접수일" layout="horizontal" labelWidth={64}>
            <DateRangePicker value={query.period} onChange={(v) => set('period', v)} />
          </FormField>
        </SearchPanel.Item>
        <FormField label="문의 유형" layout="horizontal" labelWidth={64}>
          <Select options={typeOptions} value={query.type} onChange={(v) => set('type', v)} placeholder="전체" allowClear />
        </FormField>
        <FormField label="검색어" layout="horizontal" labelWidth={64}>
          <Input value={query.keyword} onChange={(e) => set('keyword', e.target.value)} placeholder="제목·회원·접수번호" allowClear />
        </FormField>
      </SearchPanel>

      <div className="inq-status-bar">
        <Segmented
          aria-label="답변 상태"
          value={status}
          onChange={(v) => setStatus(v as StatusFilter)}
          options={[
            { value: 'all', label: `전체 ${counts.all}` },
            { value: 'waiting', label: `답변 대기 ${counts.waiting}` },
            { value: 'answered', label: `답변 완료 ${counts.answered}` },
          ]}
        />
      </div>

      <ListDetail
        listTitle="문의 목록"
        listCount={rows.length}
        list={
          <DataGrid
            ref={grid}
            aria-label="문의 목록"
            columns={columns}
            data={rows}
            rowKey="id"
            loading={loading}
            height={560}
            emptyText="조건에 맞는 문의가 없습니다."
            pagination={{ pageSize: 20 }}
            onActiveRowChange={(_row, key) => key && setCurrentId(key)}
          />
        }
        detailTitle="문의 상세"
        detail={detail}
        listWidth="56%"
      />

      <Dialog
        open={confirmOpen}
        title={editing ? '답변 수정' : '답변 등록'}
        description={editing ? '수정한 답변을 저장할까요?' : '답변을 등록하면 회원에게 알림이 가고 상태가 "답변 완료"로 바뀝니다. 등록할까요?'}
        okText={editing ? '수정' : '등록'}
        confirmLoading={saving}
        onOk={() => void submit()}
        onClose={() => setConfirmOpen(false)}
        width={400}
      />
    </div>
  );
}

import { PageHeader } from '@kbiz-ui/patterns';
import {
  Button,
  Card,
  DateRangePicker,
  Dialog,
  Empty,
  FormField,
  Input,
  RadioGroup,
  Select,
  Skeleton,
  Switch,
  Textarea,
  Upload,
  useToast,
  type DateRange,
  type UploadFile,
} from '@kbiz-ui/react';
import { useEffect, useState } from 'react';
import { categoryOptions, getNotice, saveNotice } from '../../mock/notices';
import { navigate, useRoute } from '../../router';
import type { PageProps } from '../../routes';
import { queryOf } from './noticeQuery';
import './notices.css';
import { List } from '@kbiz-ui/icons';

interface Form {
  category: string | null;
  title: string;
  pinned: boolean;
  visible: 'Y' | 'N';
  period: DateRange;
  body: string;
  files: UploadFile[];
}

type Errors = Partial<Record<'category' | 'title' | 'body' | 'period', string>>;

const emptyForm: Form = { category: null, title: '', pinned: false, visible: 'Y', period: [null, null], body: '', files: [] };

/** 오류가 있으면 이 순서로 첫 칸에 포커스를 옮긴다. 값은 FormField htmlFor(= 입력 요소 id). */
const fieldIds = { category: 'notice-category', title: 'notice-title', period: 'notice-period', body: 'notice-body' } as const;

function validate(f: Form): Errors {
  const e: Errors = {};
  if (!f.category) e.category = '분류를 고르세요.';
  if (!f.title.trim()) e.title = '제목을 입력하세요.';
  if (f.period[0] && f.period[1] && f.period[0] > f.period[1]) e.period = '시작일이 종료일보다 늦습니다.';
  if (!f.body.trim()) e.body = '본문을 입력하세요.';
  return e;
}

export function NoticeFormPage({ params }: PageProps) {
  const toast = useToast();
  const qs = queryOf(useRoute());
  const editId = params.id ? Number(params.id) : undefined;
  const isEdit = editId !== undefined;

  const [initial, setInitial] = useState<Form | null | undefined>(isEdit ? undefined : emptyForm);
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);

  // 수정 모드: 기존 값을 채운다.
  useEffect(() => {
    if (editId === undefined) {
      setInitial(emptyForm);
      setForm(emptyForm);
      return;
    }
    let alive = true;
    void getNotice(editId).then((r) => {
      if (!alive) return;
      if (!r) return setInitial(null);
      const n = r.notice;
      const loaded: Form = {
        category: n.category,
        title: n.title,
        pinned: n.pinned,
        visible: n.visible ? 'Y' : 'N',
        period: n.period,
        body: n.body.join('\n\n'),
        // 서버에 이미 있는 파일. 실제로는 url에 내려받기 주소를 넣는다.
        files: n.files.map((f, i) => ({ uid: `old-${i}`, name: f.name, size: f.size })),
      };
      setInitial(loaded);
      setForm(loaded);
    });
    return () => {
      alive = false;
    };
  }, [editId]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const dirty = !!initial && JSON.stringify({ ...form, files: form.files.map((f) => f.uid) }) !== JSON.stringify({ ...initial, files: initial.files.map((f) => f.uid) });
  const backTo = isEdit ? `/notices/${editId}${qs}` : `/notices${qs}`;
  const cancel = () => (dirty ? setLeaveOpen(true) : navigate(backTo));

  const submit = async () => {
    const e = validate(form);
    setErrors(e);
    const first = (Object.keys(fieldIds) as Array<keyof typeof fieldIds>).find((k) => e[k]);
    if (first) {
      toast.error(`입력 오류 ${Object.values(e).filter(Boolean).length}건`, { description: e[first] });
      // 오류 표시가 그려진 뒤에 포커스를 옮긴다.
      requestAnimationFrame(() => document.getElementById(fieldIds[first])?.focus());
      return;
    }
    setSaving(true);
    try {
      const id = await saveNotice(
        {
          category: form.category!,
          title: form.title.trim(),
          pinned: form.pinned,
          visible: form.visible === 'Y',
          period: form.period,
          body: form.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
          files: form.files.map((f) => ({ name: f.name, size: f.size ?? 0 })),
        },
        editId,
      );
      toast.success(isEdit ? '수정했습니다.' : '등록했습니다.');
      navigate(`/notices/${id}${qs}`);
    } finally {
      setSaving(false);
    }
  };

  const title = isEdit ? '공지사항 수정' : '공지사항 등록';
  const header = (
    <PageHeader title={title} breadcrumb={['고객 지원', { label: '공지사항', href: `#/notices${qs}` }, isEdit ? '수정' : '등록']} />
  );

  if (initial === undefined || initial === null) {
    return (
      <div className="page">
        {header}
        <Card>
          {initial === undefined ? (
            <Skeleton title rows={8} />
          ) : (
            <Empty description="수정할 공지를 찾을 수 없습니다.">
              <Button icon={<List />} onClick={() => navigate(`/notices${qs}`)}>목록</Button>
            </Empty>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="page">
      {header}

      <form
        className="notice-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <Card title="공지 내용" headingLevel={2}>
          <div className="notice-form-grid">
            <FormField label="분류" required htmlFor={fieldIds.category} error={errors.category}>
              <Select options={categoryOptions} value={form.category} onChange={(v) => set('category', v)} placeholder="분류 선택" />
            </FormField>
            <FormField label="노출 여부">
              <RadioGroup
                direction="horizontal"
                options={[
                  { value: 'Y', label: '노출' },
                  { value: 'N', label: '숨김' },
                ]}
                value={form.visible}
                onChange={(v) => set('visible', v as Form['visible'])}
              />
            </FormField>
            <FormField label="상단 고정" help="켜면 목록 맨 위에 공지 표시로 보입니다.">
              <Switch checked={form.pinned} onChange={(v) => set('pinned', v)}>
                {form.pinned ? '고정' : '고정 안 함'}
              </Switch>
            </FormField>
            <FormField label="게시 기간" htmlFor={fieldIds.period} error={errors.period} help="비워 두면 기간 없이 계속 게시합니다.">
              <DateRangePicker value={form.period} onChange={(v) => set('period', v)} />
            </FormField>
          </div>

          <div className="notice-form-stack">
            <FormField label="제목" required htmlFor={fieldIds.title} error={errors.title}>
              <Input value={form.title} onChange={(e) => set('title', e.target.value)} maxLength={100} showCount placeholder="제목을 입력하세요" />
            </FormField>
            <FormField
              label="본문"
              required
              htmlFor={fieldIds.body}
              error={errors.body}
              help="빈 줄로 문단을 나눕니다. 실제 프로젝트에서는 이 자리에 웹 에디터를 넣습니다."
            >
              <Textarea value={form.body} onChange={(e) => set('body', e.target.value)} autoSize={{ minRows: 8, maxRows: 20 }} showCount maxLength={5000} />
            </FormField>
            <FormField label="첨부 파일" help="최대 5개, 파일당 10MB까지">
              <Upload drag multiple maxCount={5} maxSize={10 * 1024 * 1024} fileList={form.files} onChange={(list) => set('files', list)} />
            </FormField>
          </div>
        </Card>

        <div className="notice-actions">
          <Button onClick={cancel}>취소</Button>
          <Button type="primary" htmlType="submit" loading={saving}>
            {isEdit ? '수정' : '등록'}
          </Button>
        </div>
      </form>

      <Dialog
        open={leaveOpen}
        title="작성 취소"
        description="저장하지 않은 변경이 있습니다. 나가면 입력한 내용이 사라집니다."
        okText="나가기"
        cancelText="계속 작성"
        okDanger
        onOk={() => {
          setLeaveOpen(false);
          navigate(backTo);
        }}
        onClose={() => setLeaveOpen(false)}
        width={400}
      />
    </div>
  );
}

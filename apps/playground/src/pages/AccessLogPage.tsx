import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import {
  addDays,
  Alert,
  Button,
  Card,
  Combobox,
  DateRangePicker,
  Dialog,
  FormField,
  Input,
  Select,
  Tag,
  type TagColor,
  Textarea,
  todayISO,
  useToast,
} from '@kbiz-ui/react';
import { useEffect, useRef, useState } from 'react';
import { type AccessLog, type AccessLogQuery, admins, kindLabel, kindOptions, type LogKind, logExcelDownload, searchAccessLogs } from '../mock/accessLogs';
import type { PageProps } from '../routes';
import './log.css';
import { Download } from '@kbiz-ui/icons';

const initialQuery = (): AccessLogQuery => ({ period: [addDays(todayISO(), -7), todayISO()], admin: null, kind: null, ip: '' });
const adminOptions = admins.map((a) => ({ value: a.id, label: `${a.name} (${a.id})` }));
const kindColor: Record<LogKind, TagColor> = {
  login: 'success',
  logout: 'default',
  loginFail: 'danger',
  privacyView: 'warning',
  excel: 'info',
  permission: 'primary',
};

const columns: GridColumn<AccessLog>[] = [
  { key: 'at', title: '일시', width: 170, align: 'center' },
  { key: 'adminId', title: '관리자 아이디', width: 110 },
  { key: 'adminName', title: '이름', width: 80 },
  { key: 'kind', title: '구분', width: 110, type: 'select', options: kindOptions, render: (v) => <Tag color={kindColor[v as LogKind]}>{kindLabel[v as LogKind]}</Tag> },
  { key: 'ip', title: '접속 IP', width: 120 },
  { key: 'menu', title: '화면/메뉴', width: 190 },
  { key: 'detail', title: '상세 내용', width: 230 },
  { key: 'reason', title: '사유', width: 160 },
];

export function AccessLogPage(_props: PageProps) {
  const toast = useToast();
  const grid = useRef<DataGridRef<AccessLog>>(null);
  const [query, setQuery] = useState<AccessLogQuery>(initialQuery);
  const [periodError, setPeriodError] = useState<string>();
  const [rows, setRows] = useState<AccessLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [excelOpen, setExcelOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [reasonError, setReasonError] = useState<string>();
  const [downloading, setDownloading] = useState(false);

  const set = <K extends keyof AccessLogQuery>(key: K, value: AccessLogQuery[K]) => setQuery((q) => ({ ...q, [key]: value }));

  const search = async (q = query) => {
    if (!q.period[0] || !q.period[1]) {
      setPeriodError('조회 기간을 입력하세요.');
      return;
    }
    setPeriodError(undefined);
    setLoading(true);
    try {
      const result = await searchAccessLogs(q);
      setRows(result);
      toast.info(`${result.length.toLocaleString()}건을 조회했습니다.`, { key: 'search' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openExcel = () => {
    if (!rows.length) {
      toast.warning('내려받을 기록이 없습니다.');
      return;
    }
    setReason('');
    setReasonError(undefined);
    setExcelOpen(true);
  };

  const download = async () => {
    if (!reason.trim()) {
      setReasonError('다운로드 사유를 입력하세요.');
      return;
    }
    setDownloading(true);
    try {
      await logExcelDownload(rows.length, reason);
      await grid.current!.exportExcel({ fileName: '접속이력', sheetName: '접속이력' });
      setExcelOpen(false);
      toast.success('엑셀 파일을 내려받았습니다.', { description: '다운로드 사유가 접속 이력에 기록됩니다.' });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="접속 이력"
        breadcrumb={['시스템', '접속 이력']}
        description="관리자의 로그인·개인정보 조회·다운로드 기록을 확인합니다."
        extra={<Button icon={<Download />} onClick={openExcel}>엑셀 다운로드</Button>}
      />

      <Alert
        type="info"
        title="개인정보 접속 기록 보관 안내"
        description="개인정보보호법에 따라 개인정보처리시스템의 접속 기록을 1년 이상 보관하며, 기록은 수정하거나 삭제할 수 없습니다."
      />

      <SearchPanel
        aria-label="접속 이력 조회조건"
        onSearch={() => void search()}
        onReset={() => {
          const q = initialQuery();
          setQuery(q);
          setPeriodError(undefined);
        }}
        loading={loading}
      >
        <SearchPanel.Item span={2}>
          <FormField label="기간" required error={periodError} layout="horizontal" labelWidth={72}>
            <DateRangePicker
              value={query.period}
              onChange={(v) => {
                set('period', v);
                if (v[0] && v[1]) setPeriodError(undefined);
              }}
              status={periodError ? 'error' : undefined}
            />
          </FormField>
        </SearchPanel.Item>
        <FormField label="관리자" layout="horizontal" labelWidth={72}>
          <Combobox options={adminOptions} value={query.admin} onChange={(v) => set('admin', v)} placeholder="전체" allowClear />
        </FormField>
        <FormField label="구분" layout="horizontal" labelWidth={72}>
          <Select options={kindOptions} value={query.kind} onChange={(v) => set('kind', v)} placeholder="전체" allowClear />
        </FormField>
        <FormField label="접속 IP" layout="horizontal" labelWidth={72}>
          <Input value={query.ip} onChange={(e) => set('ip', e.target.value)} placeholder="예: 10.0.1" inputMode="decimal" allowClear />
        </FormField>
      </SearchPanel>

      <Card title={`접속 기록 (${rows.length.toLocaleString()}건)`} headingLevel={2} bodyPadding={false} className="log-card">
        <DataGrid
          ref={grid}
          aria-label="접속 기록"
          columns={columns}
          data={rows}
          rowKey={(r) => String(r.id)}
          rowNumber
          loading={loading}
          height={560}
          emptyText="조건에 맞는 접속 기록이 없습니다."
          pagination={{ defaultPageSize: 50, showQuickJumper: true }}
        />
      </Card>

      <Dialog
        open={excelOpen}
        title="엑셀 다운로드 사유"
        description={`조회한 접속 기록 ${rows.length.toLocaleString()}건을 내려받습니다. 개인정보가 담긴 파일이므로 사유를 남겨야 합니다.`}
        okText="다운로드"
        confirmLoading={downloading}
        maskClosable={false}
        onClose={() => setExcelOpen(false)}
        onOk={download}
        width={440}
      >
        <FormField label="다운로드 사유" required error={reasonError}>
          <Textarea
            rows={3}
            maxLength={200}
            showCount
            placeholder="예: 분기 개인정보 접속 기록 점검"
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setReasonError(undefined);
            }}
          />
        </FormField>
      </Dialog>
    </div>
  );
}

import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { Add, Delete, Download, Save } from '@kbiz-ui/icons';
import { PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import {
  Button,
  Card,
  Checkbox,
  DateRangePicker,
  Dialog,
  Drawer,
  FormField,
  Input,
  NumberInput,
  Select,
  Switch,
  Tag,
  type TagColor,
  Textarea,
  todayISO,
  Upload,
  type UploadFile,
  useToast,
} from '@kbiz-ui/react';
import { useEffect, useRef, useState } from 'react';
import {
  categoryOptions,
  LOW_STOCK,
  nextProductCode,
  type Product,
  type ProductQuery,
  type SaleStatus,
  saveProducts,
  searchProducts,
  statusLabel,
  statusOptions,
} from '../mock/products';
import type { PageProps } from '../routes';
import './product.css';

const emptyQuery: ProductQuery = { keyword: '', category: null, status: null, period: [null, null], lowStock: false };
const statusColor: Record<SaleStatus, TagColor> = { onSale: 'success', soldOut: 'danger', stopped: 'default' };
const won = (n: number) => `${n.toLocaleString()}원`;

const columns: GridColumn<Product>[] = [
  { key: 'code', title: '상품코드', width: 96, fixed: 'left', align: 'center' },
  { key: 'name', title: '상품명', width: 200, fixed: 'left', editable: true, required: true },
  { key: 'category', title: '카테고리', width: 90, type: 'select', options: categoryOptions, editable: true, required: true },
  { key: 'brand', title: '브랜드', width: 80 },
  {
    title: '가격',
    children: [
      {
        key: 'price',
        title: '판매가',
        width: 110,
        type: 'number',
        editable: true,
        required: true,
        validator: (v) => (Number(v) < 100 ? '판매가는 100원 이상이어야 합니다.' : undefined),
      },
      { key: 'cost', title: '원가', width: 100, type: 'number' },
      {
        key: 'margin',
        title: '마진율',
        width: 76,
        align: 'right',
        exportValue: (_v, r) => (r.price ? Math.round(((r.price - r.cost) / r.price) * 1000) / 10 : 0),
        render: (_v, r) => (r.price ? `${(((r.price - r.cost) / r.price) * 100).toFixed(1)}%` : '-'),
      },
    ],
  },
  {
    key: 'stock',
    title: '재고',
    width: 86,
    type: 'number',
    editable: true,
    summary: 'sum',
    render: (v) => {
      const n = Number(v);
      return n < LOW_STOCK ? <span className="product-low">{n.toLocaleString()}<span className="sr-only"> (재고 부족)</span></span> : n.toLocaleString();
    },
  },
  {
    key: 'status',
    title: '판매상태',
    width: 100,
    type: 'select',
    options: statusOptions,
    editable: true,
    render: (v) => <Tag color={statusColor[v as SaleStatus]}>{statusLabel[v as SaleStatus]}</Tag>,
    exportValue: (v) => statusLabel[v as SaleStatus],
  },
  { key: 'visible', title: '노출', width: 60, type: 'checkbox', editable: true },
  { key: 'createdAt', title: '등록일', width: 104, type: 'date', align: 'center' },
];

interface Form {
  name: string;
  category: string | null;
  brand: string;
  price: number | null;
  cost: number | null;
  stock: number | null;
  visible: boolean;
  description: string;
  images: UploadFile[];
}
const emptyForm: Form = { name: '', category: null, brand: '', price: null, cost: null, stock: 0, visible: true, description: '', images: [] };

export function ProductPage(_props: PageProps) {
  const toast = useToast();
  const grid = useRef<DataGridRef<Product>>(null);
  const [query, setQuery] = useState<ProductQuery>(emptyQuery);
  const [rows, setRows] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [selected, setSelected] = useState(0);
  const [bulkStatus, setBulkStatus] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [confirm, setConfirm] = useState<null | { title: string; description: string; okText: string; danger?: boolean; onOk: () => void | Promise<void> }>(null);
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof ProductQuery>(key: K, value: ProductQuery[K]) => setQuery((q) => ({ ...q, [key]: value }));
  const setF = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const runSearch = async (q = query) => {
    setLoading(true);
    try {
      const result = await searchProducts(q);
      setRows(result);
      setDirty(false);
      setSelected(0);
      toast.info(`${result.length.toLocaleString()}건을 조회했습니다.`, { key: 'search' });
    } finally {
      setLoading(false);
    }
  };

  const search = () => {
    if (dirty) {
      setConfirm({ title: '다시 조회', description: '저장하지 않은 변경이 있습니다. 버리고 다시 조회할까요?', okText: '조회', onOk: () => runSearch() });
    } else void runSearch();
  };

  useEffect(() => {
    void runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyBulk = () => {
    const g = grid.current!;
    const keys = g.getSelectedKeys();
    if (!keys.length) return toast.warning('상태를 바꿀 상품을 체크하세요.');
    if (!bulkStatus) return toast.warning('바꿀 판매상태를 고르세요.');
    keys.forEach((k) => g.updateRow(k, { status: bulkStatus as SaleStatus }));
    toast.info(`${keys.length}건을 ${statusLabel[bulkStatus as SaleStatus]}(으)로 바꿨습니다. 저장해야 반영됩니다.`);
  };

  const remove = () => {
    const keys = grid.current!.getSelectedKeys();
    if (!keys.length) return toast.warning('삭제할 상품을 체크하세요.');
    setConfirm({
      title: '삭제',
      description: `체크한 ${keys.length}건을 삭제 표시합니다. 저장해야 반영됩니다.`,
      okText: '삭제',
      danger: true,
      onOk: () => grid.current!.deleteRows(),
    });
  };

  const save = () => {
    const g = grid.current!;
    if (!g.hasChanges()) return toast.info('저장할 변경이 없습니다.');
    const errs = g.validate();
    if (errs.length) return toast.error(`입력 오류 ${errs.length}건`, { description: errs[0]!.message });
    const { created, updated, deleted } = g.getChanges();
    setConfirm({
      title: '저장',
      description: `신규 ${created.length}건, 수정 ${updated.length}건, 삭제 ${deleted.length}건을 저장할까요?`,
      okText: '저장',
      onOk: async () => {
        await saveProducts({ created, updated, deleted });
        g.commit();
        setDirty(false);
        toast.success('저장했습니다.');
      },
    });
  };

  const openForm = () => {
    setForm(emptyForm);
    setErrors({});
    setFormOpen(true);
  };

  const submitForm = async () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = '상품명을 입력하세요.';
    if (!form.category) e.category = '카테고리를 고르세요.';
    if (form.price == null || form.price < 100) e.price = '판매가는 100원 이상 입력하세요.';
    if (form.cost != null && form.price != null && form.cost > form.price) e.cost = '원가가 판매가보다 큽니다.';
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      const product: Product = {
        code: nextProductCode(),
        name: form.name.trim(),
        category: form.category!,
        brand: form.brand.trim() || '-',
        price: form.price!,
        cost: form.cost ?? 0,
        stock: form.stock ?? 0,
        status: (form.stock ?? 0) > 0 ? 'onSale' : 'soldOut',
        visible: form.visible,
        createdAt: todayISO(),
      };
      await saveProducts({ created: [product], updated: [], deleted: [] });
      setRows((r) => [product, ...r]);
      setFormOpen(false);
      toast.success('상품을 등록했습니다.', { description: `${product.code} ${product.name}` });
    } finally {
      setBusy(false);
    }
  };

  const margin = form.price && form.cost != null ? ((form.price - form.cost) / form.price) * 100 : null;

  return (
    <div className="page">
      <PageHeader
        title="상품 관리"
        breadcrumb={['상품·정산', '상품 관리']}
        description="판매가·재고·판매상태를 목록에서 바로 고치고 한 번에 저장합니다."
        extra={
          <>
            <Button icon={<Download />} onClick={() => grid.current!.exportExcel({ fileName: '상품목록', sheetName: '상품' })}>
              엑셀 다운로드
            </Button>
            <Button icon={<Add />} type="primary" onClick={openForm}>
              상품 등록
            </Button>
          </>
        }
      />

      <SearchPanel aria-label="상품 조회조건" onSearch={search} onReset={() => setQuery(emptyQuery)} loading={loading}>
        <FormField label="검색어" layout="horizontal" labelWidth={72}>
          <Input value={query.keyword} onChange={(e) => set('keyword', e.target.value)} placeholder="상품명 또는 코드" allowClear />
        </FormField>
        <FormField label="카테고리" layout="horizontal" labelWidth={72}>
          <Select options={categoryOptions} value={query.category} onChange={(v) => set('category', v)} placeholder="전체" allowClear />
        </FormField>
        <FormField label="판매상태" layout="horizontal" labelWidth={72}>
          <Select options={statusOptions} value={query.status} onChange={(v) => set('status', v)} placeholder="전체" allowClear />
        </FormField>
        <SearchPanel.Item span={2}>
          <FormField label="등록일" layout="horizontal" labelWidth={72}>
            <DateRangePicker value={query.period} onChange={(v) => set('period', v)} />
          </FormField>
        </SearchPanel.Item>
        <FormField label="재고" layout="horizontal" labelWidth={72}>
          <Checkbox checked={query.lowStock} onChange={(v) => set('lowStock', v)}>
            {LOW_STOCK}개 미만만
          </Checkbox>
        </FormField>
      </SearchPanel>

      <Card
        title={`상품 목록 (${rows.length.toLocaleString()}건)`}
        headingLevel={2}
        bodyPadding={false}
        extra={
          <div className="product-actions">
            {dirty && <span className="product-dirty">저장하지 않은 변경 있음</span>}
            <span className="product-bulk">
              <Select
                aria-label="일괄 변경할 판매상태"
                size="small"
                options={statusOptions}
                value={bulkStatus}
                onChange={setBulkStatus}
                placeholder="판매상태 선택"
                style={{ width: 132 }}
              />
              <Button size="small" onClick={applyBulk} disabled={!selected}>
                체크한 {selected || ''}건 일괄 변경
              </Button>
            </span>
            <Button size="small" icon={<Delete />} danger onClick={remove}>
              삭제
            </Button>
            <Button size="small" icon={<Save />} type="primary" onClick={save}>
              저장
            </Button>
          </div>
        }
      >
        <DataGrid
          ref={grid}
          aria-label="상품 목록"
          columns={columns}
          data={rows}
          rowKey="code"
          rowSelection
          summary
          filterable
          loading={loading}
          height={560}
          emptyText="조건에 맞는 상품이 없습니다."
          pagination={{ defaultPageSize: 50, showSizeChanger: true, pageSizeOptions: [20, 50, 100] }}
          onRowsChange={(all) => setDirty(all.some((r) => r.status))}
          onSelectionChange={(keys) => setSelected(keys.length)}
        />
      </Card>

      <Drawer
        open={formOpen}
        title="상품 등록"
        description="* 표시는 꼭 입력해야 합니다."
        width={520}
        maskClosable={false}
        onClose={() => setFormOpen(false)}
        footer={
          <>
            <Button onClick={() => setFormOpen(false)}>취소</Button>
            <Button type="primary" loading={busy} onClick={() => void submitForm()}>
              등록
            </Button>
          </>
        }
      >
        <div className="product-form">
          <FormField label="상품명" required error={errors.name}>
            <Input value={form.name} onChange={(e) => setF('name', e.target.value)} maxLength={60} showCount placeholder="예: 무선 청소기 2세대" />
          </FormField>
          <div className="product-form-row">
            <FormField label="카테고리" required error={errors.category}>
              <Select options={categoryOptions} value={form.category} onChange={(v) => setF('category', v)} placeholder="선택" />
            </FormField>
            <FormField label="브랜드">
              <Input value={form.brand} onChange={(e) => setF('brand', e.target.value)} />
            </FormField>
          </div>
          <div className="product-form-row">
            <FormField label="판매가" required error={errors.price}>
              <NumberInput value={form.price} onChange={(v) => setF('price', v)} min={0} suffix="원" />
            </FormField>
            <FormField label="원가" error={errors.cost} help={margin != null && !errors.cost ? `마진율 ${margin.toFixed(1)}%` : undefined}>
              <NumberInput value={form.cost} onChange={(v) => setF('cost', v)} min={0} suffix="원" />
            </FormField>
          </div>
          <div className="product-form-row">
            <FormField label="재고">
              <NumberInput value={form.stock} onChange={(v) => setF('stock', v)} min={0} suffix="개" />
            </FormField>
            <FormField label="노출">
              <Switch checked={form.visible} onChange={(v) => setF('visible', v)}>
                {form.visible ? '노출' : '숨김'}
              </Switch>
            </FormField>
          </div>
          <FormField label="상품 이미지" help="JPG·PNG, 한 장에 5MB까지 최대 5장">
            <Upload
              accept="image/jpeg,image/png"
              multiple
              maxCount={5}
              maxSize={5 * 1024 * 1024}
              drag
              fileList={form.images}
              onChange={(list) => setF('images', list)}
              onReject={(msgs) => toast.warning(msgs[0]!)}
            />
          </FormField>
          <FormField label="상품 설명">
            <Textarea rows={4} maxLength={1000} showCount value={form.description} onChange={(e) => setF('description', e.target.value)} />
          </FormField>
          {form.price != null && form.price >= 100 && <p className="product-preview">판매가 {won(form.price)} 상품으로 등록합니다.</p>}
        </div>
      </Drawer>

      <Dialog
        open={!!confirm}
        title={confirm?.title ?? ''}
        description={confirm?.description}
        okText={confirm?.okText}
        okDanger={confirm?.danger}
        confirmLoading={busy}
        onClose={() => setConfirm(null)}
        onOk={async () => {
          if (!confirm) return;
          setBusy(true);
          try {
            await confirm.onOk();
          } finally {
            setBusy(false);
            setConfirm(null);
          }
        }}
        width={400}
      />
    </div>
  );
}

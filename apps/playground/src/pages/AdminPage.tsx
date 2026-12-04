import { DataGrid, type DataGridRef, type GridColumn } from '@kbiz-ui/grid';
import { PageHeader, SearchPanel } from '@kbiz-ui/patterns';
import { Alert, Button, Card, Checkbox, Dialog, FormField, Input, Popconfirm, Select, Switch, Tabs, Tag, Textarea, useToast } from '@kbiz-ui/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  actions,
  changeAdminStatus,
  depts,
  emptyPerms,
  fetchPermissions,
  fetchRoles,
  menuGroups,
  resetPassword,
  saveAdmin,
  savePermissions,
  searchAdmins,
  statusLabels,
  SUPER_ROLE,
  type Action,
  type Admin,
  type AdminQuery,
  type AdminStatus,
  type MenuPerm,
  type PermMap,
  type Role,
} from '../mock/admins';
import type { PageProps } from '../routes';
import './admin.css';
import { Add, Edit, Save } from '@kbiz-ui/icons';

type Confirm = { title: string; description: string; okText: string; onOk: () => void };

export function AdminPage(_props: PageProps) {
  const [tab, setTab] = useState('accounts');
  const [permDirty, setPermDirty] = useState(false);
  const [confirm, setConfirm] = useState<Confirm | null>(null);

  // 권한 표에 저장하지 않은 변경이 있으면 탭을 옮기기 전에 묻는다.
  const changeTab = (key: string) => {
    if (tab === 'perms' && permDirty) {
      setConfirm({
        title: '저장하지 않은 변경이 있습니다',
        description: '다른 탭으로 옮기면 메뉴 권한 변경이 사라집니다. 계속할까요?',
        okText: '버리고 이동',
        onOk: () => {
          setPermDirty(false);
          setTab(key);
        },
      });
    } else setTab(key);
  };

  return (
    <div className="page">
      <PageHeader title="관리자·권한 관리" breadcrumb={['시스템', '관리자·권한 관리']} description="관리자 계정을 등록·승인하고, 역할마다 메뉴 권한을 정합니다." />
      <Tabs
        aria-label="관리자·권한 관리"
        activeKey={tab}
        onChange={changeTab}
        items={[
          { key: 'accounts', label: '관리자 계정', children: <AccountTab /> },
          { key: 'perms', label: '역할별 메뉴 권한', children: <PermissionTab onDirtyChange={setPermDirty} /> },
        ]}
      />
      <Dialog
        open={!!confirm}
        title={confirm?.title ?? ''}
        description={confirm?.description}
        okText={confirm?.okText}
        okDanger
        onClose={() => setConfirm(null)}
        onOk={() => {
          confirm?.onOk();
          setConfirm(null);
        }}
        width={400}
      />
    </div>
  );
}

/* ───────────── 관리자 계정 ───────────── */

const statusColor: Record<AdminStatus, 'success' | 'danger' | 'default' | 'warning'> = { ACTIVE: 'success', LOCKED: 'danger', EXPIRED: 'default', PENDING: 'warning' };
const statusOptions = (Object.keys(statusLabels) as AdminStatus[]).map((s) => ({ value: s, label: statusLabels[s] }));
const deptOptions = depts.map((d) => ({ value: d, label: d }));
const emptyQuery: AdminQuery = { keyword: '', role: null, status: null };
const PW_DAYS = 90;
const daysSince = (d: string) => Math.floor((Date.now() - new Date(d).getTime()) / 86_400_000);

type Form = Omit<Admin, 'allowIps'> & { ips: string };
const blankForm = (): Form => ({ loginId: '', name: '', email: '', phone: '', dept: depts[0]!, role: 'VIEW', status: 'ACTIVE', lastLogin: '', pwChangedAt: '', ips: '', useYn: true });

function AccountTab() {
  const toast = useToast();
  const grid = useRef<DataGridRef<Admin>>(null);
  const [query, setQuery] = useState(emptyQuery);
  const [rows, setRows] = useState<Admin[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Admin[]>([]);
  const [form, setForm] = useState<{ isNew: boolean; data: Form } | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [saving, setSaving] = useState(false);

  const roleOptions = roles.map((r) => ({ value: r.id, label: r.name }));
  const roleName = (id: string) => roles.find((r) => r.id === id)?.name ?? id;

  const search = async (q = query) => {
    setLoading(true);
    try {
      setRows(await searchAdmins(q));
      setSelected([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchRoles().then(setRoles);
    void search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columns = useMemo<GridColumn<Admin>[]>(
    () => [
      { key: 'loginId', title: '아이디', width: 100, fixed: 'left' },
      { key: 'name', title: '이름', width: 80, fixed: 'left' },
      { key: 'dept', title: '부서', width: 100 },
      { key: 'role', title: '역할', width: 110, render: (v) => <Tag color={v === SUPER_ROLE ? 'primary' : 'default'}>{roleName(String(v))}</Tag> },
      { key: 'status', title: '상태', width: 90, align: 'center', render: (v) => <Tag color={statusColor[v as AdminStatus]}>{statusLabels[v as AdminStatus]}</Tag> },
      { key: 'lastLogin', title: '최근 로그인', width: 140, render: (v) => (v ? String(v).replaceAll('-', '.') : '-') },
      {
        key: 'pwChangedAt',
        title: '비밀번호 변경일',
        width: 170,
        render: (v) => (
          <span className="admin-pw">
            {String(v).replaceAll('-', '.')}
            {daysSince(String(v)) > PW_DAYS && <Tag color="warning">변경 필요</Tag>}
          </span>
        ),
      },
      { key: 'allowIps', title: '접속 허용 IP', width: 220, sortable: false, render: (v) => ((v as string[]).length ? (v as string[]).join(', ') : '제한 없음') },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [roles],
  );

  const pending = rows.filter((r) => r.status === 'PENDING').length;
  const ids = (status?: AdminStatus) => selected.filter((r) => !status || r.status === status).map((r) => r.loginId);
  const locked = ids('LOCKED');
  const waiting = ids('PENDING');

  const run = async (work: Promise<void>, message: string) => {
    await work;
    toast.success(message);
    await search();
  };

  const openForm = (row?: Admin) => {
    setErrors({});
    setForm(row ? { isNew: false, data: { ...row, ips: row.allowIps.join('\n') } } : { isNew: true, data: blankForm() });
  };
  const setField = <K extends keyof Form>(key: K, value: Form[K]) => form && setForm({ ...form, data: { ...form.data, [key]: value } });

  const submit = async () => {
    if (!form) return;
    const d = form.data;
    const ips = d.ips.split('\n').map((s) => s.trim()).filter(Boolean);
    const next: typeof errors = {};
    if (!/^[a-z][a-z0-9]{3,19}$/.test(d.loginId)) next.loginId = '영문 소문자로 시작하는 영문 소문자·숫자 4~20자로 입력하세요.';
    if (!d.name.trim()) next.name = '이름을 입력하세요.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) next.email = '이메일 형식이 아닙니다.';
    if (d.phone && !/^01\d-\d{3,4}-\d{4}$/.test(d.phone)) next.phone = '010-0000-0000 형식으로 입력하세요.';
    const badIp = ips.find((ip) => !/^\d{1,3}(\.\d{1,3}){3}(\/\d{1,2})?$/.test(ip));
    if (badIp) next.ips = `IP 형식이 아닙니다: ${badIp}`;
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      const { ips: _ips, ...rest } = d;
      await saveAdmin({ ...rest, allowIps: ips }, form.isNew);
      toast.success(form.isNew ? '관리자를 등록했습니다.' : '수정했습니다.');
      setForm(null);
      await search();
    } catch (err) {
      setErrors({ loginId: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  const f = form?.data;
  return (
    <div className="admin-tab">
      <SearchPanel aria-label="관리자 조회조건" columns={3} onSearch={() => void search()} onReset={() => setQuery(emptyQuery)} loading={loading}>
        <FormField label="이름·아이디" layout="horizontal" labelWidth={80}>
          <Input value={query.keyword} onChange={(e) => setQuery({ ...query, keyword: e.target.value })} allowClear />
        </FormField>
        <FormField label="역할" layout="horizontal" labelWidth={80}>
          <Select options={roleOptions} value={query.role} onChange={(v) => setQuery({ ...query, role: v })} placeholder="전체" allowClear />
        </FormField>
        <FormField label="상태" layout="horizontal" labelWidth={80}>
          <Select options={statusOptions} value={query.status} onChange={(v) => setQuery({ ...query, status: v })} placeholder="전체" allowClear />
        </FormField>
      </SearchPanel>

      {pending > 0 && (
        <Alert
          type="warning"
          showIcon
          title={`승인 대기 계정이 ${pending}건 있습니다.`}
          description="개발·운영 계정 신청을 확인하고 승인하거나 반려하세요."
          action={
            <Button
              size="small"
              onClick={() => {
                const q = { ...emptyQuery, status: 'PENDING' };
                setQuery(q);
                void search(q);
              }}
            >
              승인 대기만 보기
            </Button>
          }
        />
      )}

      <Card
        title="관리자 목록"
        headingLevel={2}
        size="small"
        extra={
          <div className="admin-tools">
            <Popconfirm title={`${waiting.length}건을 승인할까요?`} disabled={!waiting.length} onConfirm={() => run(changeAdminStatus(waiting, 'approve'), '승인했습니다.')}>
              <Button size="small" disabled={!waiting.length}>승인</Button>
            </Popconfirm>
            <Popconfirm title={`${waiting.length}건을 반려할까요?`} description="반려하면 신청 계정이 삭제됩니다." okType="danger" disabled={!waiting.length} onConfirm={() => run(changeAdminStatus(waiting, 'reject'), '반려했습니다.')}>
              <Button size="small" danger disabled={!waiting.length}>반려</Button>
            </Popconfirm>
            <Popconfirm title={`${locked.length}건의 잠금을 해제할까요?`} disabled={!locked.length} onConfirm={() => run(changeAdminStatus(locked, 'unlock'), '잠금을 해제했습니다.')}>
              <Button size="small" disabled={!locked.length}>잠금 해제</Button>
            </Popconfirm>
            <Popconfirm
              title={`${selected.length}명의 비밀번호를 초기화할까요?`}
              description="임시 비밀번호를 등록된 이메일로 보냅니다."
              disabled={!selected.length}
              onConfirm={() => run(resetPassword(ids()), '임시 비밀번호를 이메일로 보냈습니다.')}
            >
              <Button size="small" disabled={!selected.length}>비밀번호 초기화</Button>
            </Popconfirm>
            <Button icon={<Edit />} size="small" onClick={() => grid.current && openForm(grid.current.getSelectedRows()[0])} disabled={selected.length !== 1}>
              수정
            </Button>
            <Button icon={<Add />} size="small" type="primary" onClick={() => openForm()}>
              신규 등록
            </Button>
          </div>
        }
      >
        <DataGrid
          ref={grid}
          aria-label="관리자 목록"
          columns={columns}
          data={rows}
          rowKey="loginId"
          rowSelection
          rowNumber
          loading={loading}
          height={440}
          emptyText="조건에 맞는 관리자가 없습니다."
          onSelectionChange={(_, r) => setSelected(r)}
          onRowDoubleClick={(row) => openForm(row)}
        />
        <p className="admin-help">행을 체크한 뒤 위 버튼을 누르세요. 행을 두 번 누르면 수정 창이 열립니다.</p>
      </Card>

      <Dialog
        open={!!form}
        title={form?.isNew ? '관리자 신규 등록' : '관리자 수정'}
        okText={form?.isNew ? '등록' : '저장'}
        confirmLoading={saving}
        onClose={() => setForm(null)}
        onOk={() => void submit()}
        width={520}
      >
        {f && (
          <div className="admin-form">
            <FormField label="아이디" required error={errors.loginId} help={form.isNew ? '영문 소문자·숫자 4~20자' : undefined}>
              <Input value={f.loginId} onChange={(e) => setField('loginId', e.target.value)} readOnly={!form.isNew} autoComplete="off" />
            </FormField>
            <FormField label="이름" required error={errors.name}>
              <Input value={f.name} onChange={(e) => setField('name', e.target.value)} />
            </FormField>
            <FormField label="이메일" required error={errors.email}>
              <Input type="email" value={f.email} onChange={(e) => setField('email', e.target.value)} />
            </FormField>
            <FormField label="휴대전화" error={errors.phone}>
              <Input value={f.phone} onChange={(e) => setField('phone', e.target.value)} inputMode="tel" placeholder="010-0000-0000" />
            </FormField>
            <FormField label="부서">
              <Select options={deptOptions} value={f.dept} onChange={(v) => setField('dept', v ?? '')} />
            </FormField>
            <FormField label="역할" required>
              <Select options={roleOptions} value={f.role} onChange={(v) => setField('role', v ?? 'VIEW')} />
            </FormField>
            <FormField label="접속 허용 IP" error={errors.ips} help="한 줄에 하나씩. 대역은 10.0.0.0/24처럼 씁니다. 비우면 제한하지 않습니다." className="admin-form-wide">
              <Textarea value={f.ips} onChange={(e) => setField('ips', e.target.value)} rows={3} />
            </FormField>
            <FormField label="사용 여부">
              <Switch checked={f.useYn} onChange={(v) => setField('useYn', v)}>
                {f.useYn ? '사용' : '미사용'}
              </Switch>
            </FormField>
          </div>
        )}
      </Dialog>
    </div>
  );
}

/* ───────────── 역할별 메뉴 권한 ───────────── */

const allMenus = menuGroups.flatMap((g) => g.menus);

/** 조회를 끄면 나머지도 끄고, 나머지를 켜면 조회도 켠다. */
function applyRule(p: MenuPerm, action: Action, on: boolean): MenuPerm {
  if (action === 'read' && !on) return Object.fromEntries(actions.map((a) => [a.key, false])) as MenuPerm;
  return { ...p, [action]: on, ...(on ? { read: true } : {}) };
}

function PermissionTab({ onDirtyChange }: { onDirtyChange: (dirty: boolean) => void }) {
  const toast = useToast();
  const [roles, setRoles] = useState<Role[]>([]);
  const [perms, setPerms] = useState<PermMap>({});
  const [saved, setSaved] = useState('');
  const [roleId, setRoleId] = useState(SUPER_ROLE);
  const [newRole, setNewRole] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const data = await fetchPermissions();
    setRoles(data.roles);
    setPerms(data.perms);
    setSaved(JSON.stringify(data));
  };
  useEffect(() => {
    void load();
  }, []);

  const dirty = !!saved && JSON.stringify({ roles, perms }) !== saved;
  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange]);
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  const role = roles.find((r) => r.id === roleId);
  const readOnly = roleId === SUPER_ROLE;
  const table = perms[roleId] ?? {};

  const update = (fn: (t: Record<string, MenuPerm>) => Record<string, MenuPerm>) => setPerms((p) => ({ ...p, [roleId]: fn(p[roleId]!) }));
  const setCell = (menu: string, action: Action, on: boolean) => update((t) => ({ ...t, [menu]: applyRule(t[menu]!, action, on) }));
  const setRow = (menu: string, on: boolean) => update((t) => ({ ...t, [menu]: Object.fromEntries(actions.map((a) => [a.key, on])) as MenuPerm }));
  const setColumn = (action: Action, on: boolean) => update((t) => Object.fromEntries(Object.entries(t).map(([k, p]) => [k, applyRule(p, action, on)])));

  const state = (values: boolean[]) => ({ checked: values.length > 0 && values.every(Boolean), indeterminate: values.some(Boolean) && !values.every(Boolean) });

  const addRole = () => {
    const name = newRole.trim();
    if (!name) return void toast.warning('역할 이름을 입력하세요.');
    if (roles.some((r) => r.name === name)) return void toast.warning('같은 이름의 역할이 있습니다.');
    const id = `ROLE_${Date.now().toString(36).toUpperCase()}`;
    setRoles([...roles, { id, name }]);
    setPerms({ ...perms, [id]: emptyPerms() });
    setRoleId(id);
    setNewRole('');
  };

  const save = async () => {
    setSaving(true);
    try {
      await savePermissions({ roles, perms });
      setSaved(JSON.stringify({ roles, perms }));
      toast.success('메뉴 권한을 저장했습니다.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-perm">
      <Card title="역할" headingLevel={2} size="small" className="admin-perm-side">
        <ul className="admin-perm-roles">
          {roles.map((r) => (
            <li key={r.id}>
              <button type="button" className="admin-perm-role" aria-current={r.id === roleId ? 'true' : undefined} onClick={() => setRoleId(r.id)}>
                {r.name}
                {!r.system && <span className="admin-perm-new">추가</span>}
              </button>
            </li>
          ))}
        </ul>
        <form
          className="admin-perm-add"
          onSubmit={(e) => {
            e.preventDefault();
            addRole();
          }}
        >
          <FormField label="새 역할 이름">
            <Input value={newRole} onChange={(e) => setNewRole(e.target.value)} placeholder="예: 마케팅 담당" maxLength={20} />
          </FormField>
          <Button htmlType="submit" size="small">
            역할 추가
          </Button>
        </form>
      </Card>

      <Card
        title={`${role?.name ?? ''} 메뉴 권한`}
        headingLevel={2}
        size="small"
        extra={
          <div className="admin-tools">
            {dirty && <span className="dirty">저장하지 않은 변경 있음</span>}
            <Button size="small" onClick={() => void load()} disabled={!dirty}>
              되돌리기
            </Button>
            <Button icon={<Save />} size="small" type="primary" onClick={() => void save()} disabled={!dirty} loading={saving}>
              저장
            </Button>
          </div>
        }
      >
        {readOnly && <Alert type="info" showIcon title="최고 관리자는 모든 메뉴의 모든 권한을 가지며 바꿀 수 없습니다." className="admin-perm-alert" />}
        <div className="admin-perm-scroll">
          <table className="admin-perm-table">
            <caption className="sr-only">
              {role?.name} 역할의 메뉴별 권한. 조회를 끄면 그 메뉴의 다른 권한도 꺼지고, 다른 권한을 켜면 조회도 켜집니다.
            </caption>
            <thead>
              <tr>
                <th scope="col">메뉴</th>
                {actions.map((a) => (
                  <th scope="col" key={a.key}>
                    <Checkbox {...state(allMenus.map((m) => !!table[m.key]?.[a.key]))} disabled={readOnly} onChange={(on) => setColumn(a.key, on)} aria-label={`${a.label} 열 전체`}>
                      {a.label}
                    </Checkbox>
                  </th>
                ))}
                <th scope="col">행 전체</th>
              </tr>
            </thead>
            {menuGroups.map((g) => (
              <tbody key={g.name}>
                <tr className="admin-perm-group">
                  <th scope="rowgroup" colSpan={actions.length + 2}>
                    {g.name}
                  </th>
                </tr>
                {g.menus.map((m) => {
                  const p = table[m.key];
                  if (!p) return null;
                  return (
                    <tr key={m.key}>
                      <th scope="row">{m.name}</th>
                      {actions.map((a) => (
                        <td key={a.key}>
                          <Checkbox checked={p[a.key]} disabled={readOnly} onChange={(on) => setCell(m.key, a.key, on)} aria-label={`${m.name} ${a.label}`} />
                        </td>
                      ))}
                      <td>
                        <Checkbox {...state(actions.map((a) => p[a.key]))} disabled={readOnly} onChange={(on) => setRow(m.key, on)} aria-label={`${m.name} 전체`} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            ))}
          </table>
        </div>
      </Card>
    </div>
  );
}

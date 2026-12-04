import { PageHeader } from '@kbiz-ui/patterns';
import { Alert, Button, Card, Descriptions, FormField, Input, PasswordInput, Switch, Tabs, Tag, useToast } from '@kbiz-ui/react';
import { useState } from 'react';
import { navigate, useRoute } from '../router';
import type { PageProps } from '../routes';
import './my.css';

const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms));

/** 비밀번호 규칙. 화면에 목록으로 보여 주고 입력할 때마다 충족 여부를 바꾼다. */
const rules: { id: string; label: string; test: (pw: string, ctx: { id: string; current: string }) => boolean }[] = [
  { id: 'len', label: '8자 이상 20자 이하', test: (pw) => pw.length >= 8 && pw.length <= 20 },
  { id: 'mix', label: '영문·숫자·특수문자 중 3가지 이상', test: (pw) => [/[a-zA-Z]/, /\d/, /[^a-zA-Z\d]/].filter((r) => r.test(pw)).length >= 3 },
  { id: 'seq', label: '같은 문자 3번 이상 연속 금지', test: (pw) => !!pw && !/(.)\1\1/.test(pw) },
  { id: 'id', label: '아이디 포함 금지', test: (pw, c) => !!pw && !pw.toLowerCase().includes(c.id) },
  { id: 'old', label: '현재 비밀번호와 다르게', test: (pw, c) => !!pw && pw !== c.current },
];

const me = { id: 'admin01', name: '홍길동', dept: '플랫폼운영팀', role: '최고 관리자', email: 'admin01@example.com', phone: '010-1234-5678', joined: '2024.03.02', lastLogin: '2026.12.04 09:12 (10.0.1.24)', pwChanged: '2026.09.01' };

function ProfileTab() {
  const toast = useToast();
  const [email, setEmail] = useState(me.email);
  const [phone, setPhone] = useState(me.phone);
  const [notify, setNotify] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
  const [saving, setSaving] = useState(false);

  const save = async () => {
    const e: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = '이메일 형식이 아닙니다. 예: name@example.com';
    if (!/^01\d-?\d{3,4}-?\d{4}$/.test(phone)) e.phone = '휴대전화 번호 형식이 아닙니다. 예: 010-1234-5678';
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    await wait();
    setSaving(false);
    toast.success('내 정보를 저장했습니다.');
  };

  return (
    <div className="my-grid">
      <Card title="계정" headingLevel={2}>
        <Descriptions
          column={1}
          labelWidth={110}
          items={[
            { label: '아이디', children: me.id },
            { label: '이름', children: me.name },
            { label: '소속', children: me.dept },
            { label: '권한', children: <Tag color="primary">{me.role}</Tag> },
            { label: '가입일', children: me.joined },
            { label: '최근 로그인', children: me.lastLogin },
          ]}
        />
        <p className="my-note">이름·소속·권한은 시스템 관리자에게 요청해 바꿀 수 있습니다.</p>
      </Card>

      <Card
        title="연락처"
        headingLevel={2}
        extra={
          <Button type="primary" size="small" loading={saving} onClick={() => void save()}>
            저장
          </Button>
        }
      >
        <form
          className="my-form"
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
          noValidate
        >
          <FormField label="이메일" required error={errors.email}>
            <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </FormField>
          <FormField label="휴대전화" required error={errors.phone} help="본인 확인·로그인 인증번호를 받습니다.">
            <Input type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </FormField>
          <FormField label="알림">
            <Switch checked={notify} onChange={setNotify}>
              승인 요청·장애 알림을 이메일로 받기
            </Switch>
          </FormField>
        </form>
      </Card>
    </div>
  );
}

function PasswordTab() {
  const toast = useToast();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{ current?: string; next?: string; confirm?: string }>({});
  const [saving, setSaving] = useState(false);
  const ctx = { id: me.id, current };
  const passed = rules.map((r) => r.test(next, ctx));

  const submit = async () => {
    const e: typeof errors = {};
    if (!current) e.current = '현재 비밀번호를 입력하세요.';
    if (!next) e.next = '새 비밀번호를 입력하세요.';
    else if (passed.some((p) => !p)) e.next = '비밀번호 규칙을 모두 지켜야 합니다.';
    if (next && confirm !== next) e.confirm = '새 비밀번호와 같지 않습니다.';
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    await wait(600);
    setSaving(false);
    if (current !== 'kbiz1234!') {
      setErrors({ current: '현재 비밀번호가 맞지 않습니다. (예제 비밀번호: kbiz1234!)' });
      return;
    }
    setCurrent('');
    setNext('');
    setConfirm('');
    toast.success('비밀번호를 바꿨습니다.', { description: '다른 기기에서는 다시 로그인해야 합니다.' });
  };

  return (
    <div className="my-grid">
      <Card title="비밀번호 변경" headingLevel={2}>
        <Alert type="warning" title="비밀번호를 바꾼 지 90일이 지났습니다." description={`마지막 변경일: ${me.pwChanged}. 개인정보 보호를 위해 90일마다 바꿔 주세요.`} />
        <form
          className="my-form my-form--spaced"
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
          noValidate
        >
          {/* 비밀번호 관리자가 계정을 알 수 있게 아이디를 숨겨 둔다. */}
          <input type="text" name="username" autoComplete="username" value={me.id} readOnly hidden />
          <FormField label="현재 비밀번호" required error={errors.current}>
            <PasswordInput autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} />
          </FormField>
          <FormField label="새 비밀번호" required error={errors.next} help="아래 규칙을 모두 지켜야 합니다.">
            <PasswordInput autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} aria-describedby="pw-rules" />
          </FormField>
          <FormField label="새 비밀번호 확인" required error={errors.confirm}>
            <PasswordInput autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </FormField>
          <div className="my-actions">
            <Button type="primary" htmlType="submit" loading={saving}>
              비밀번호 변경
            </Button>
          </div>
        </form>
      </Card>

      <Card title="비밀번호 규칙" headingLevel={2}>
        <ul id="pw-rules" className="my-rules" aria-label="비밀번호 규칙 충족 여부">
          {rules.map((r, i) => (
            <li key={r.id} className={passed[i] ? 'is-ok' : undefined}>
              <span className="my-rule-mark" aria-hidden="true">
                {passed[i] ? '✓' : '·'}
              </span>
              {r.label}
              <span className="sr-only">{passed[i] ? ' (충족)' : ' (미충족)'}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export function MyPage(_props: PageProps) {
  const path = useRoute();
  const tab = path.startsWith('/me/password') ? 'password' : 'profile';
  return (
    <div className="page">
      <PageHeader title="내 정보" breadcrumb={['계정', '내 정보']} description="연락처와 비밀번호를 관리합니다." />
      <Tabs
        activeKey={tab}
        onChange={(k) => navigate(k === 'password' ? '/me/password' : '/me')}
        items={[
          { key: 'profile', label: '내 정보', children: <ProfileTab /> },
          { key: 'password', label: '비밀번호 변경', children: <PasswordTab /> },
        ]}
      />
    </div>
  );
}

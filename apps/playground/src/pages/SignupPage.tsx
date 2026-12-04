import { Alert, Button, Checkbox, FormField, Input, PasswordInput, Select, Steps, Textarea, useToast } from '@kbiz-ui/react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { checkUserId, departmentOptions, submitSignup } from '../mock/signup';
import { Link, navigate } from '../router';
import type { PageProps } from '../routes';
import './signup.css';

const terms = [
  {
    key: 'service',
    required: true,
    title: '서비스 이용약관',
    body: '제1조(목적) 이 약관은 회사가 제공하는 관리자 서비스의 이용 조건과 절차를 정합니다.\n제2조(계정) 관리자 계정은 본인만 사용해야 하며 다른 사람에게 빌려주거나 공유할 수 없습니다.\n제3조(권한) 계정 권한은 소속 부서와 업무에 필요한 범위로 부여되며, 승인권자가 변경·회수할 수 있습니다.\n제4조(기록) 로그인과 주요 작업 내역은 보안 점검을 위해 기록·보관됩니다.\n(예제 문구입니다.)',
  },
  {
    key: 'privacy',
    required: true,
    title: '개인정보 수집·이용',
    body: '수집 항목: 이름, 아이디, 이메일, 휴대전화, 소속 부서\n수집 목적: 관리자 계정 발급·승인 안내, 본인 확인\n보유 기간: 계정 삭제 시까지(관계 법령에 따라 보존이 필요한 경우 그 기간)\n동의를 거부할 수 있으나, 거부하면 계정을 신청할 수 없습니다.\n(예제 문구입니다.)',
  },
  {
    key: 'marketing',
    required: false,
    title: '서비스 개선 안내 수신',
    body: '새 기능·점검 일정 같은 안내를 이메일로 받습니다. 동의하지 않아도 계정 신청에는 영향이 없습니다.\n(예제 문구입니다.)',
  },
] as const;

type TermKey = (typeof terms)[number]['key'];

interface Form {
  name: string;
  userId: string;
  password: string;
  passwordConfirm: string;
  email: string;
  phone: string;
  department: string | null;
  reason: string;
}
type Errors = Partial<Record<keyof Form, string>>;

const emptyForm: Form = { name: '', userId: '', password: '', passwordConfirm: '', email: '', phone: '', department: null, reason: '' };
const PASSWORD_RULE = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

/** 숫자만 남기고 010-0000-0000 모양으로 맞춘다. */
const formatPhone = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
};

function validate(f: Form, idChecked: boolean): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = '이름을 입력하세요.';
  if (!/^[a-z0-9]{4,20}$/.test(f.userId)) e.userId = '아이디는 영문 소문자·숫자 4~20자로 입력하세요.';
  else if (!idChecked) e.userId = '아이디 중복 확인을 하세요.';
  if (!PASSWORD_RULE.test(f.password)) e.password = '영문·숫자·특수문자를 모두 넣어 8자 이상으로 입력하세요.';
  if (!f.passwordConfirm) e.passwordConfirm = '비밀번호를 한 번 더 입력하세요.';
  else if (f.password !== f.passwordConfirm) e.passwordConfirm = '비밀번호가 일치하지 않습니다.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = '이메일 형식이 올바르지 않습니다. 예: name@example.com';
  if (!/^01\d-\d{3,4}-\d{4}$/.test(f.phone)) e.phone = '휴대전화 번호를 입력하세요. 예: 010-0000-0000';
  if (!f.department) e.department = '소속 부서를 고르세요.';
  if (f.reason.trim().length < 10) e.reason = '신청 사유를 10자 이상 입력하세요.';
  return e;
}

export function SignupPage(_props: PageProps) {
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [agree, setAgree] = useState<Record<TermKey, boolean>>({ service: false, privacy: false, marketing: false });
  const [agreeError, setAgreeError] = useState(false);
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [idChecked, setIdChecked] = useState(false);
  const [checking, setChecking] = useState(false);
  const [saving, setSaving] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // 단계가 바뀌면 그 단계 제목으로 포커스를 옮겨 화면 낭독기가 새 내용을 읽게 한다.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus();
  }, [step]);

  const allAgreed = terms.every((t) => agree[t.key]);
  const someAgreed = terms.some((t) => agree[t.key]);
  const requiredAgreed = terms.every((t) => !t.required || agree[t.key]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (key === 'userId') setIdChecked(false);
    // 한 번 '다음'을 누른 뒤에는 고칠 때마다 다시 검사한다.
    if (submitted) setErrors(validate(next, key === 'userId' ? false : idChecked));
  };

  const checkId = async () => {
    if (!/^[a-z0-9]{4,20}$/.test(form.userId)) {
      setErrors((e) => ({ ...e, userId: '아이디는 영문 소문자·숫자 4~20자로 입력하세요.' }));
      return;
    }
    setChecking(true);
    const ok = await checkUserId(form.userId);
    setChecking(false);
    setIdChecked(ok);
    setErrors((e) => ({ ...e, userId: ok ? undefined : '이미 사용 중인 아이디입니다. 다른 아이디를 입력하세요.' }));
    if (ok) toast.success('사용할 수 있는 아이디입니다.');
  };

  const goInfo = () => {
    if (!requiredAgreed) {
      setAgreeError(true);
      return;
    }
    setAgreeError(false);
    setStep(1);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(form, idChecked);
    setErrors(errs);
    const firstKey = Object.keys(errs)[0];
    if (firstKey) {
      document.getElementById(`signup-${firstKey}`)?.focus();
      return;
    }
    setSaving(true);
    await submitSignup({ ...form, agreeMarketing: agree.marketing });
    setSaving(false);
    setStep(2);
  };

  const field = { layout: 'horizontal' as const, labelWidth: 112 };

  return (
    <main className="signup-wrap">
      <div className="signup-card">
        <p className="signup-brand">kbiz 어드민</p>
        <h1 className="signup-title">관리자 계정 신청</h1>
        <Steps
          className="signup-steps"
          aria-label="신청 단계"
          current={step}
          size="small"
          items={[{ title: '약관 동의' }, { title: '정보 입력' }, { title: '신청 완료' }]}
        />

        {step === 0 && (
          <section aria-labelledby="signup-step-title">
            <h2 id="signup-step-title" ref={heading} tabIndex={-1} className="signup-step-title">
              약관 동의
            </h2>
            <div className="signup-all">
              <Checkbox
                checked={allAgreed}
                indeterminate={someAgreed && !allAgreed}
                onChange={(v) => setAgree({ service: v, privacy: v, marketing: v })}
              >
                전체 동의(선택 항목 포함)
              </Checkbox>
            </div>
            <ul className="signup-terms">
              {terms.map((t) => (
                <li key={t.key}>
                  <Checkbox checked={agree[t.key]} required={t.required} onChange={(v) => setAgree((a) => ({ ...a, [t.key]: v }))}>
                    <span className={t.required ? 'signup-req' : 'signup-opt'}>[{t.required ? '필수' : '선택'}]</span> {t.title} 동의
                  </Checkbox>
                  {/* 스크롤 상자는 키보드로도 스크롤할 수 있게 tabIndex를 준다. */}
                  <div className="signup-term-body" tabIndex={0} role="region" aria-label={`${t.title} 전문`}>
                    {t.body}
                  </div>
                </li>
              ))}
            </ul>
            {agreeError && !requiredAgreed && (
              <Alert live type="error" className="signup-alert" description="필수 약관에 모두 동의해야 다음 단계로 갈 수 있습니다." />
            )}
            <div className="signup-actions">
              <Button onClick={() => navigate('/login')}>취소</Button>
              <Button type="primary" onClick={goInfo}>
                다음
              </Button>
            </div>
          </section>
        )}

        {step === 1 && (
          <section aria-labelledby="signup-step-title">
            <h2 id="signup-step-title" ref={heading} tabIndex={-1} className="signup-step-title">
              정보 입력
            </h2>
            <p className="signup-note">
              <span aria-hidden="true">*</span> 표시는 필수 항목입니다.
            </p>
            <form className="signup-form" onSubmit={submit} noValidate>
              <FormField label="이름" required error={errors.name} htmlFor="signup-name" {...field}>
                <Input id="signup-name" value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
              </FormField>
              <FormField
                label="아이디"
                required
                error={errors.userId}
                help={errors.userId ? undefined : idChecked ? '사용할 수 있는 아이디입니다.' : '영문 소문자·숫자 4~20자. 예제에서 admin, test는 사용 중입니다.'}
                htmlFor="signup-userId"
                {...field}
              >
                <div className="signup-inline">
                  <Input id="signup-userId" value={form.userId} onChange={(e) => set('userId', e.target.value.toLowerCase())} autoComplete="username" />
                  <Button onClick={checkId} loading={checking}>
                    중복 확인
                  </Button>
                </div>
              </FormField>
              <FormField label="비밀번호" required error={errors.password} help={errors.password ? undefined : "영문·숫자·특수문자를 모두 넣어 8자 이상"} htmlFor="signup-password" {...field}>
                <PasswordInput id="signup-password" value={form.password} onChange={(e) => set('password', e.target.value)} autoComplete="new-password" />
              </FormField>
              <FormField label="비밀번호 확인" required error={errors.passwordConfirm} htmlFor="signup-passwordConfirm" {...field}>
                <PasswordInput
                  id="signup-passwordConfirm"
                  value={form.passwordConfirm}
                  onChange={(e) => set('passwordConfirm', e.target.value)}
                  autoComplete="new-password"
                />
              </FormField>
              <FormField label="이메일" required error={errors.email} help="승인 결과를 이 주소로 알려 드립니다." htmlFor="signup-email" {...field}>
                <Input id="signup-email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="name@example.com" autoComplete="email" />
              </FormField>
              <FormField label="휴대전화" required error={errors.phone} htmlFor="signup-phone" {...field}>
                <Input
                  id="signup-phone"
                  value={form.phone}
                  onChange={(e) => set('phone', formatPhone(e.target.value))}
                  inputMode="tel"
                  placeholder="010-0000-0000"
                  autoComplete="tel"
                />
              </FormField>
              <FormField label="소속 부서" required error={errors.department} htmlFor="signup-department" {...field}>
                <Select id="signup-department" options={departmentOptions} value={form.department} onChange={(v) => set('department', v)} placeholder="선택" />
              </FormField>
              <FormField label="신청 사유" required error={errors.reason} htmlFor="signup-reason" {...field}>
                <Textarea
                  id="signup-reason"
                  value={form.reason}
                  onChange={(e) => set('reason', e.target.value)}
                  rows={4}
                  showCount
                  maxLength={300}
                  placeholder="담당 업무와 필요한 메뉴를 적어 주세요."
                />
              </FormField>
              <div className="signup-actions">
                <Button onClick={() => setStep(0)}>이전</Button>
                <Button type="primary" htmlType="submit" loading={saving}>
                  신청
                </Button>
              </div>
            </form>
          </section>
        )}

        {step === 2 && (
          <section aria-labelledby="signup-step-title" className="signup-done">
            <h2 id="signup-step-title" ref={heading} tabIndex={-1} className="signup-step-title">
              신청이 접수되었습니다
            </h2>
            <p>
              시스템 관리자가 신청 내용을 확인한 뒤 승인합니다.
              <br />
              승인 결과는 <strong>{form.email}</strong>(으)로 알려 드립니다.
            </p>
            <Button type="primary" onClick={() => navigate('/login')}>
              로그인으로
            </Button>
          </section>
        )}

        {step < 2 && (
          <p className="signup-foot">
            이미 계정이 있나요? <Link to="/login">로그인</Link>
          </p>
        )}
      </div>
    </main>
  );
}

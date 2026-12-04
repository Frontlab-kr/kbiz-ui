import { Alert, Button, Checkbox, FormField, Input, PasswordInput, useToast } from '@kbiz-ui/react';
import { useState, type FormEvent } from 'react';
import { docsUrl, Link, navigate } from '../router';
import type { PageProps } from '../routes';
import './login.css';

const SAVED_ID_KEY = 'playground-saved-id';
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * 로그인 예제. 실제 인증은 하지 않는다(비밀번호를 저장·전송하지 않음).
 * 아이디를 "lock"으로 넣으면 계정 잠김 안내를, 그 밖의 값은 로딩 후 대시보드로 이동한다.
 */
export function LoginPage(_props: PageProps) {
  const toast = useToast();
  const [userId, setUserId] = useState(() => localStorage.getItem(SAVED_ID_KEY) ?? '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(() => !!localStorage.getItem(SAVED_ID_KEY));
  const [errors, setErrors] = useState<{ userId?: string; password?: string }>({});
  const [locked, setLocked] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next = {
      userId: userId.trim() ? undefined : '아이디를 입력하세요.',
      password: password ? undefined : '비밀번호를 입력하세요.',
    };
    setErrors(next);
    setLocked(false);
    if (next.userId || next.password) {
      // 첫 번째 오류 칸으로 포커스를 옮긴다.
      document.getElementById(next.userId ? 'login-id' : 'login-password')?.focus();
      return;
    }
    setLoading(true);
    await wait(700);
    setLoading(false);
    if (userId.trim() === 'lock') {
      setLocked(true);
      return;
    }
    if (remember) localStorage.setItem(SAVED_ID_KEY, userId.trim());
    else localStorage.removeItem(SAVED_ID_KEY);
    navigate('/');
  };

  return (
    <div className="login-wrap">
      <main className="login-card">
        <p className="login-brand">
          <span className="login-logo" aria-hidden="true">
            k
          </span>
          kbiz 어드민
        </p>
        <h1 className="login-title">관리자 로그인</h1>
        <p className="login-desc">관리자 계정으로 로그인하세요. 예제 화면이라 아무 값이나 넣으면 들어갑니다.</p>

        {locked && (
          <Alert
            live
            type="error"
            className="login-alert"
            title="계정이 잠겼습니다"
            description="비밀번호를 5회 잘못 입력해 계정이 잠겼습니다. 시스템 관리자에게 잠금 해제를 요청하세요."
          />
        )}

        <form className="login-form" onSubmit={submit} noValidate>
          <FormField label="아이디" required error={errors.userId} htmlFor="login-id">
            <Input
              id="login-id"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              autoComplete="username"
              placeholder="아이디"
              autoFocus
            />
          </FormField>
          <FormField label="비밀번호" required error={errors.password} htmlFor="login-password">
            <PasswordInput
              id="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="비밀번호"
            />
          </FormField>
          <Checkbox checked={remember} onChange={setRemember}>
            아이디 저장
          </Checkbox>
          <Button type="primary" htmlType="submit" size="large" block loading={loading}>
            로그인
          </Button>
        </form>

        <ul className="login-links">
          <li>
            <a
              href="#/login"
              onClick={(e) => {
                e.preventDefault();
                toast.info('비밀번호 찾기는 예제에서 제공하지 않습니다.', {
                  description: '실제 화면에서는 등록된 이메일로 재설정 링크를 보냅니다.',
                });
              }}
            >
              비밀번호 찾기
            </a>
          </li>
          <li>
            <Link to="/signup">관리자 계정 신청</Link>
          </li>
        </ul>
      </main>
      <footer className="login-footer">
        © 2026 kbiz-ui. 예제용 화면입니다. <a href={docsUrl}>문서 홈으로</a>
      </footer>
    </div>
  );
}

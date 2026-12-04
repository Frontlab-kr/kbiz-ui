import { FormField, PasswordInput } from '@kbiz-ui/react';

export default function Password() {
  return (
    <div style={{ maxWidth: 360 }}>
      <FormField label="비밀번호" required help="영문·숫자·특수문자를 섞어 8자 이상">
        <PasswordInput autoComplete="new-password" />
      </FormField>
    </div>
  );
}

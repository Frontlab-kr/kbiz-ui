import { Button, Result } from '@kbiz-ui/react';
import { navigate, useRoute } from '../router';
import type { PageProps } from '../routes';

type Code = '403' | '404' | '500';

const content: Record<Code, { subTitle: string; detail?: string }> = {
  '403': { subTitle: '이 화면을 볼 권한이 없습니다. 권한이 필요하면 시스템 관리자에게 요청하세요.' },
  '404': { subTitle: '주소가 바뀌었거나 삭제된 화면입니다. 주소를 다시 확인하세요.' },
  '500': { subTitle: '일시적인 오류로 요청을 처리하지 못했습니다. 잠시 뒤 다시 시도하세요.', detail: '오류 번호 ERR-20261204-8F3A · 문의 시 이 번호를 알려 주세요.' },
};

/** 권한 없음·페이지 없음·서버 오류 화면. 없는 주소로 들어오면 404를 보여 준다. */
export function ErrorPage({ params }: PageProps) {
  const path = useRoute();
  const code = (params.code as Code | undefined) ?? (path.startsWith('/error/') ? (path.slice(7) as Code) : '404');
  const c = content[code] ?? content['404'];
  return (
    <div className="page">
      <Result
        status={code in content ? code : '404'}
        headingLevel={1}
        subTitle={c.subTitle}
        extra={
          <>
            {code === '500' ? <Button onClick={() => window.location.reload()}>다시 시도</Button> : <Button onClick={() => history.back()}>이전 화면</Button>}
            <Button type="primary" onClick={() => navigate('/')}>
              대시보드로 이동
            </Button>
          </>
        }
      >
        {c.detail}
      </Result>
    </div>
  );
}

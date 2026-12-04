import { Button, Descriptions, Drawer, FormField, Textarea } from '@kbiz-ui/react';
import { useState } from 'react';

/** 결재 서랍. 하단 영역에 반려·승인을 두고, 반려는 의견을 필수로 받는다. */
export default function Approval() {
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string>();
  const [result, setResult] = useState('대기');

  const close = () => {
    setOpen(false);
    setComment('');
    setError(undefined);
  };
  const decide = (kind: '승인' | '반려') => {
    if (kind === '반려' && !comment.trim()) {
      setError('반려 사유를 입력하세요.');
      return;
    }
    setResult(kind);
    close();
  };

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button onClick={() => setOpen(true)}>구매 요청 결재</Button>
      <span>결재 결과: {result}</span>
      <Drawer
        open={open}
        onClose={close}
        title="구매 요청 결재 — PR-2612-0007"
        width={440}
        maskClosable={false}
        footer={
          <>
            <Button danger onClick={() => decide('반려')}>
              반려
            </Button>
            <Button type="primary" onClick={() => decide('승인')}>
              승인
            </Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 16 }}>
          <Descriptions
            column={1}
            size="small"
            items={[
              { key: 'req', label: '요청자', children: '이서연 (구매팀)' },
              { key: 'item', label: '품목', children: '노트북 14인치 외 2건' },
              { key: 'amount', label: '요청 금액', children: '4,860,000원' },
              { key: 'due', label: '납기 희망일', children: '2026.12.18(금)' },
            ]}
          />
          <FormField label="결재 의견" error={error} help="반려할 때는 사유가 필요합니다.">
            <Textarea
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                setError(undefined);
              }}
              rows={3}
            />
          </FormField>
        </div>
      </Drawer>
    </div>
  );
}

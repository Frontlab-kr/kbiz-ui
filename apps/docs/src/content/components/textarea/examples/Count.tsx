import { Textarea } from '@kbiz-ui/react';

export default function Count() {
  return <Textarea aria-label="반려 사유" showCount maxLength={200} rows={4} defaultValue="납기일 변경 요청" style={{ maxWidth: 480 }} />;
}

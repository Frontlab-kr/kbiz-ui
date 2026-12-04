import { Button } from '@kbiz-ui/react';
import { useState } from 'react';

export default function BasicDemo() {
  const [count, setCount] = useState(0);
  return (
    <div className="row">
      <Button onClick={() => setCount((c) => c + 1)}>저장</Button>
      <span role="status">{count > 0 ? `${count}번 저장했습니다` : ''}</span>
    </div>
  );
}

import { Switch } from '@kbiz-ui/react';
import { useState } from 'react';

export default function Basic() {
  const [on, setOn] = useState(true);
  return (
    <Switch checked={on} onChange={setOn}>
      메일 알림 {on ? '켜짐' : '꺼짐'}
    </Switch>
  );
}

import { Descriptions } from '@kbiz-ui/react';

/** 테두리 없이 쓰면 "라벨: 값" 모양이 된다. 확인 팝업의 요약에 알맞다. */
export default function Borderless() {
  return (
    <Descriptions
      aria-label="삭제할 거래처"
      bordered={false}
      column={1}
      items={[
        { label: '거래처명', children: '(주)한빛상사' },
        { label: '미수금', children: '0원' },
        { label: '최근 거래일', children: '2026.11.28' },
      ]}
    />
  );
}

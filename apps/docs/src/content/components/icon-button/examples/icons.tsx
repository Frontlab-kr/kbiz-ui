/** 예제용 아이콘 (장식이라 aria-hidden) */
const base = { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true, focusable: false } as const;
const stroke = { stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const PlusIcon = (
  <svg {...base}>
    <path d="M8 3v10M3 8h10" {...stroke} />
  </svg>
);
export const MinusIcon = (
  <svg {...base}>
    <path d="M3 8h10" {...stroke} />
  </svg>
);
export const RefreshIcon = (
  <svg {...base}>
    <path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.8h-2.8" {...stroke} />
  </svg>
);
export const DownloadIcon = (
  <svg {...base}>
    <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" {...stroke} />
  </svg>
);
export const TrashIcon = (
  <svg {...base}>
    <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 9h5.8l.6-9" {...stroke} />
  </svg>
);

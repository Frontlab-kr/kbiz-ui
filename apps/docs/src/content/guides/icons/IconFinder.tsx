import * as Icons from '@kbiz-ui/icons';
import { iconCatalog } from '@kbiz-ui/icons/catalog';
import { Button, SearchInput, Switch, useToast } from '@kbiz-ui/react';
import { useDeferredValue, useMemo, useState, type ComponentType } from 'react';

const PAGE = 120;
const lookup = Icons as unknown as Record<string, ComponentType<{ size?: number }>>;

/** 아이콘 찾기: 이름으로 걸러 보고, 누르면 import 문을 복사한다. */
export function IconFinder() {
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [fill, setFill] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const q = useDeferredValue(query.trim().toLowerCase().replace(/\s+/g, '_'));
  const matched = useMemo(() => (q ? iconCatalog.filter(([name, id]) => name.includes(q) || id.toLowerCase().includes(q)) : iconCatalog), [q]);
  const shown = matched.slice(0, limit);

  const copy = async (id: string) => {
    const text = `import { ${id} } from '@kbiz-ui/icons';`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${id} 가져오기 코드를 복사했습니다.`, { key: 'icon-copy' });
    } catch {
      toast.info(text, { key: 'icon-copy' });
    }
  };

  return (
    <div className="icon-finder">
      <div className="icon-finder-bar">
        <SearchInput
          aria-label="아이콘 이름 검색"
          placeholder="영문 이름으로 검색 (예: search, delete, file)"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(PAGE);
          }}
          allowClear
          style={{ maxWidth: 360 }}
        />
        <Switch checked={fill} onChange={setFill}>
          채움
        </Switch>
        <span className="icon-finder-count" aria-live="polite">
          {matched.length.toLocaleString('ko-KR')}개
        </span>
      </div>
      {shown.length === 0 ? (
        <p className="icon-finder-empty">"{query}"에 맞는 아이콘이 없습니다. 영문 이름으로 찾아 보세요.</p>
      ) : (
        <ul className="icon-finder-grid" aria-label="아이콘 목록">
          {shown.map(([name, id]) => {
            const exportName = fill && lookup[`${id}Fill`] ? `${id}Fill` : id;
            const Icon = lookup[exportName];
            if (!Icon) return null;
            return (
              <li key={name}>
                <button type="button" className="icon-finder-item" onClick={() => void copy(exportName)} title={`${exportName} 가져오기 코드 복사`}>
                  <Icon size={24} />
                  <span>{exportName}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {matched.length > shown.length && (
        <div className="icon-finder-more">
          <Button onClick={() => setLimit((l) => l + PAGE * 2)}>더 보기 ({(matched.length - shown.length).toLocaleString('ko-KR')}개 남음)</Button>
        </div>
      )}
    </div>
  );
}

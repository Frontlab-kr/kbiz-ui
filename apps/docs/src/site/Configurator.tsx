import { useEffect, useId, useRef, useState } from 'react';
import { applyTheme, brandPresets, type ThemeState } from './theme';

/** 머리글의 "테마" 패널: 브랜드 색과 밀도를 바로 바꿔 본다. */
export function Configurator({ theme, onChange }: { theme: ThemeState; onChange: (t: ThemeState) => void }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const update = (next: Partial<ThemeState>) => {
    const t = { ...theme, ...next };
    applyTheme(t);
    onChange(t);
  };

  return (
    <div className="configurator" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="header-icon-button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
        </svg>
        <span>테마</span>
      </button>
      <div id={panelId} className="configurator-panel" hidden={!open}>
        <fieldset>
          <legend>브랜드 색</legend>
          <div className="swatches">
            {brandPresets.map((p) => (
              <label key={p.id} className="swatch" title={p.name}>
                <input
                  type="radio"
                  name="kb-brand"
                  value={p.id}
                  checked={theme.brand === p.id}
                  onChange={() => update({ brand: p.id })}
                />
                <span className="swatch-color" style={{ background: p.primary }} aria-hidden="true" />
                <span className="sr-only">{p.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>밀도</legend>
          <div className="segmented">
            {(
              [
                ['default', '기본 32px'],
                ['compact', '촘촘하게 28px'],
              ] as const
            ).map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="kb-density"
                  value={value}
                  checked={theme.density === value}
                  onChange={() => update({ density: value })}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="configurator-note">CSS 변수만 바꿔 적용합니다. 설정은 이 브라우저에 저장됩니다.</p>
      </div>
    </div>
  );
}

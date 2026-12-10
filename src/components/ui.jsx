// Lucian UX/UI Prompt #416, #424, #470 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useStore } from '../store.jsx';

export const Ruby = ({ k, r }) => <ruby lang="ja">{k}<rt>{r}</rt></ruby>;

export function ExList({ ex }) {
  if (!ex) return <p className="muted" style={{ margin: '10px 0 0', fontSize: '.85rem' }}>Từ cơ bản nên chưa soạn câu mẫu.</p>;
  return (
    <ul className="ex">
      {ex.map(([j, v]) => <li key={j}><span lang="ja">{j}</span><span>{v}</span></li>)}
    </ul>
  );
}

// #416 Tabs: thanh chọn dạng viên, ô trắng trượt theo lựa chọn
export function Seg({ options, value, onChange, label, compact }) {
  const ref = useRef(null);
  const prev = useRef(null);
  useLayoutEffect(() => {
    const root = ref.current;
    const i = options.findIndex((o) => o.value === value);
    const b = root.querySelectorAll('.u416-tab')[i];
    if (!b) return;
    const l = b.offsetLeft, r = root.clientWidth - l - b.offsetWidth;
    // Cạnh phía trước đi trước, cạnh phía sau theo sau một nhịp
    const fwd = prev.current == null || i > prev.current;
    root.style.setProperty('--tl', fwd ? '.6s' : '.45s');
    root.style.setProperty('--tr', fwd ? '.45s' : '.6s');
    root.style.setProperty('--l', l + 'px');
    root.style.setProperty('--r', r + 'px');
    prev.current = i;
    // Đo lại khi chữ (font web) tải xong hoặc khung đổi cỡ, để ô chọn khớp đúng nút
    const fit = () => { const x = root.querySelectorAll('.u416-tab')[i]; if (!x) return; root.style.setProperty('--l', x.offsetLeft + 'px'); root.style.setProperty('--r', root.clientWidth - x.offsetLeft - x.offsetWidth + 'px'); };
    const ro = new ResizeObserver(fit);
    root.querySelectorAll('.u416-tab').forEach((x) => ro.observe(x));
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [value, options]);
  const onKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = options.findIndex((o) => o.value === value);
    const n = options[(i + d + options.length) % options.length];
    onChange(n.value);
    requestAnimationFrame(() => ref.current.querySelectorAll('.u416-tab')[options.indexOf(n)]?.focus());
  };
  return (
    <div className={'ux u416-tl' + (compact ? ' compact' : '')} role="tablist" aria-label={label} ref={ref} onKeyDown={onKey}>
      <span className="u416-th" aria-hidden="true" />
      {options.map((o) => (
        <button key={o.value} type="button" role="tab" className="u416-tab" aria-selected={o.value === value}
          tabIndex={o.value === value ? 0 : -1} onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
    </div>
  );
}

// #424 Accordion: mỗi dòng mở ra phần chi tiết, mỗi lúc mở một dòng
export function AccList({ items, render, head, aside, onOpen }) {
  const [open, setOpen] = useState(null);
  return (
    <ul className="ux u424-ls list">
      {items.map((it) => {
        const id = it.key;
        const on = open === id;
        return (
          <li key={id} className={'u424-it' + (on ? ' open' : '')}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button type="button" className="u424-q" aria-expanded={on} onClick={() => { if (!on) onOpen?.(it); setOpen(on ? null : id); }}>
                {head(it)}<i className="u424-pm" aria-hidden="true" />
              </button>
              {aside && aside(it)}
            </div>
            <div className="u424-a" inert={on ? undefined : ''}><div><div className="u424-body">{on && render(it)}</div></div></div>
          </li>
        );
      })}
    </ul>
  );
}

// #470 Undo: viên thông báo kèm nút Hoàn tác, vòng đếm ngược 5 giây
const LIFE = 5000, C = 2 * Math.PI * 9;
export function UndoToast() {
  const { toast, setToast, undo } = useStore();
  const [left, setLeft] = useState(LIFE);
  const paused = useRef(false);
  useEffect(() => {
    if (!toast) return;
    let raf = 0, last = performance.now(), rest = LIFE;
    setLeft(LIFE);
    const tick = (now) => {
      if (!paused.current) rest -= Math.min(100, now - last);
      last = now;
      setLeft(rest);
      if (rest <= 0) { setToast(null); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [toast, setToast]);
  const f = Math.max(0, left / LIFE);
  return (
    <div className={'ux u470-undo' + (toast ? ' is-on' : '')} aria-hidden={!toast}
      onPointerEnter={() => { paused.current = true; }} onPointerLeave={() => { paused.current = false; }}>
      <span className="u470-rg" aria-hidden="true">
        <svg viewBox="0 0 22 22"><circle className="bg" cx="11" cy="11" r="9" /><circle className="fg" cx="11" cy="11" r="9" style={{ strokeDasharray: `${(C * f).toFixed(2)} ${C.toFixed(2)}` }} /></svg>
        <b>{Math.max(1, Math.ceil(left / 1000))}</b>
      </span>
      <span className="u470-msg" role="status">{toast?.msg}</span>
      <button type="button" className="u470-btn" tabIndex={toast ? 0 : -1} onClick={undo}
        onFocus={() => { paused.current = true; }} onBlur={() => { paused.current = false; }}>
        Hoàn tác
        <svg className="u470-ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3.5 2 6l2.5 2.5" /><path d="M2.5 6h7a4 4 0 0 1 0 8H7" /></svg>
      </button>
    </div>
  );
}

export function Sheet({ kicker, onClose, children }) {
  const card = useRef(null), close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') close.current(); };
    // Chạm ra ngoài bảng thì đóng bảng, không cần bấm X
    const down = (e) => { if (card.current && !card.current.contains(e.target)) close.current(); };
    window.addEventListener('keydown', k);
    document.addEventListener('pointerdown', down);
    return () => { window.removeEventListener('keydown', k); document.removeEventListener('pointerdown', down); };
  }, []);
  return (
    <div className="sheet">
      <div className="card ux" role="dialog" aria-label={kicker} ref={card}>
        <div className="grab" aria-hidden="true" />
        <div className="sh-top"><span className="kick">{kicker}</span>
          <button className="icon-btn" onClick={onClose} aria-label="Đóng"><Icon n="x" /></button></div>
        {children}
      </div>
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder }) {
  return (
    <div className="search">
      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6" /><path d="M14 14l4 4" /></svg>
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      {value && <button className="clear" onClick={() => onChange('')} aria-label="Xoá chữ tìm">✕</button>}
    </div>
  );
}

const PATHS = {
  home: <path d="M4 11l8-6.5 8 6.5v8.5a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />,
  doc: <><path d="M6.5 3.5h8l4 4v13h-12z" /><path d="M9.5 12h6M9.5 16h6" /></>,
  bars: <path d="M5.5 19.5v-6M10 19.5v-12M14.5 19.5v-9M19 19.5v-4" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  rows: <path d="M4 6h16M4 12h16M4 18h16" />,
  down: <path d="M6.5 9.5l5.5 5.5 5.5-5.5" />,
  scan: <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" />,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  paste: <><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M9 4V3h6v1" /></>,
  spark: <path d="M12 3.5l1.9 6.6 6.6 1.9-6.6 1.9-1.9 6.6-1.9-6.6-6.6-1.9 6.6-1.9z" />,
  book: <><path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z" /><path d="M12 6v13.5" /></>,
  wave: <path d="M3 12h2M7 8v8M11 4v16M15 7v10M19 10v4M21 12h0" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  star: <path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" />,
  pen: <><path d="M14.5 4.5l5 5L10 19H5v-5z" /><path d="M4 21h16" /></>,
  list: <path d="M5 5h14M5 10h14M5 15h9M5 20h6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" /></>,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  back: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  pause: <path d="M8.5 5.5v13M15.5 5.5v13" />,
  loop: <><path d="M4 11V9a3 3 0 0 1 3-3h12l-3-3" /><path d="M20 13v2a3 3 0 0 1-3 3H5l3 3" /></>,
  speed: <><path d="M4.5 17a8 8 0 1 1 15 0" /><path d="M12 13l4-4" /></>,
  more: <><circle cx="5" cy="12" r="1.2" /><circle cx="12" cy="12" r="1.2" /><circle cx="19" cy="12" r="1.2" /></>,
  tv: <><rect x="3" y="6" width="18" height="12.5" rx="2.5" /><path d="M8.5 2.5L12 6l3.5-3.5M8 21h8" /></>,
};
export const Icon = ({ n }) => <svg viewBox="0 0 24 24" aria-hidden="true">{PATHS[n]}</svg>;

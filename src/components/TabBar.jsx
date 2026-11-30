// Lucian UX/UI Prompt #041 Notched bottom tab bar · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#041
import { useEffect, useRef } from 'react';
import { Icon } from './ui.jsx';

export default function TabBar({ tabs, value, onChange }) {
  const root = useRef(null);
  const st = useRef({ x: 0, v: 0, target: 0, raf: 0, init: false });

  useEffect(() => {
    const el = root.current;
    const btns = [...el.querySelectorAll('.u041-tab')];
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = st.current;
    const center = (b) => b.parentNode.offsetLeft + b.offsetWidth / 2;
    const place = (x) => el.style.setProperty('--x', x.toFixed(2) + 'px');
    const step = () => {
      const a = (s.target - s.x) * 0.16 - s.v * 0.42;
      s.v += a; s.x += s.v; place(s.x);
      if (Math.abs(s.target - s.x) > 0.3 || Math.abs(s.v) > 0.3) s.raf = requestAnimationFrame(step);
      else { s.x = s.target; s.v = 0; place(s.x); s.raf = 0; }
    };
    const go = (jump) => {
      const i = tabs.findIndex((t) => t.id === value);
      el.classList.toggle('is-none', i < 0);
      if (i < 0) return;
      s.target = center(btns[i]);
      if (jump || rm || !s.init) { s.x = s.target; place(s.x); s.init = true; return; }
      if (!s.raf) s.raf = requestAnimationFrame(step);
    };
    go(false);
    const onResize = () => go(true);
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); cancelAnimationFrame(s.raf); s.raf = 0; };
  }, [value, tabs]);

  const onKey = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + tabs.length) % tabs.length;
    onChange(tabs[n].id);
    root.current.querySelectorAll('.u041-tab')[n].focus();
  };

  return (
    <nav className="tabbar" aria-label="Các mục chính">
      <div className="ux u041" ref={root}>
        <span className="u041-shadow" aria-hidden="true" />
        <div className="u041-bar" aria-hidden="true" />
        <span className="u041-bub" aria-hidden="true" />
        <ul className="u041-tabs" role="tablist">
          {tabs.map((t, i) => (
            <li role="none" key={t.id}>
              <button className="u041-tab" type="button" role="tab" aria-selected={t.id === value}
                tabIndex={t.id === value || (i === 0 && !tabs.some((x) => x.id === value)) ? 0 : -1} onClick={() => onChange(t.id)} onKeyDown={(e) => onKey(e, i)}>
                <span className="u041-ic" aria-hidden="true"><Icon n={t.icon} /></span>
                {t.badge ? <em className="u041-bd" aria-label={`${t.badge} mục đến hạn ôn`}>{t.badge}</em> : null}
                <span className="u041-lab">{t.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

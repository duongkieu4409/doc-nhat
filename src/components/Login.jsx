// Lucian UX/UI Prompt #403 Email sign-in form · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#403
import { useRef, useState } from 'react';
import { login, loginError } from '../lib/firebase.js';

function Field({ id, label, type, value, onChange, err, auto, children, inRef }) {
  const [focus, setFocus] = useState(false);
  const cls = ['u403-f', children ? 'u403-pw' : '', focus ? 'is-f' : '', focus || value ? 'is-up' : '', err ? 'is-err is-shake' : ''].join(' ');
  return (
    <div className={cls}>
      <input id={id} ref={inRef} className="u403-in" type={type} value={value} autoComplete={auto} spellCheck="false"
        aria-invalid={err || undefined} aria-describedby={err ? 'login-msg' : undefined}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} onChange={(e) => onChange(e.target.value)} />
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export default function Login() {
  const [em, setEm] = useState('');
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null); // { field, msg, n }
  const pwRef = useRef(null), emRef = useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!/\S+@\S+\.\S+/.test(em)) { setErr({ field: 'em', msg: 'Email chưa đúng định dạng', n: Date.now() }); emRef.current?.focus(); return; }
    if (!pw) { setErr({ field: 'pw', msg: 'Nhập mật khẩu', n: Date.now() }); pwRef.current?.focus(); return; }
    setBusy(true); setErr(null);
    try { await login(em, pw); }
    catch (x) { setBusy(false); setErr({ field: 'pw', msg: loginError(x), n: Date.now() }); setTimeout(() => pwRef.current?.focus(), 0); }
  };

  return (
    <main className="login">
      <div className="box">
        <h1><span>読</span>Đọc Nhật Mỗi Ngày</h1>
        <p className="lead">Đăng nhập bằng tài khoản được cấp để mở sổ đọc của bạn.</p>
        <form className="ux u403-form" noValidate onSubmit={submit}>
          <Field id="login-em" label="Email" type="email" auto="username"
            value={em} onChange={(v) => { setEm(v); if (err) setErr(null); }} err={err?.field === 'em'} inRef={emRef} />
          <Field id="login-pw" label="Mật khẩu" type={show ? 'text' : 'password'} auto="current-password"
            value={pw} onChange={(v) => { setPw(v); if (err) setErr(null); }} err={err?.field === 'pw'} inRef={pwRef}>
            <button type="button" className="u403-eye" aria-label={show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} aria-pressed={show} onClick={() => setShow(!show)}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><g className="lid"><path d="M2 10s3-5.2 8-5.2S18 10 18 10s-3 5.2-8 5.2S2 10 2 10z" /><circle cx="10" cy="10" r="2.4" /></g><g className="lash"><path d="M3 10.4c2 2.4 4.4 3.4 7 3.4s5-1 7-3.4M6 13l-1 1.6M10 14v1.8M14 13l1 1.6" /></g></svg>
            </button>
          </Field>
          <p id="login-msg" className={'u403-msg' + (err ? ' is-on' : '')} aria-live="polite">{err?.msg || ''}</p>
          <button type="submit" className={'u403-go' + (busy ? ' is-busy' : '')} aria-busy={busy}>
            <span>Đăng nhập</span><i aria-hidden="true" />
          </button>
        </form>
        <p className="note">Chưa có tài khoản? Nhờ người quản lý web cấp email và mật khẩu.</p>
      </div>
    </main>
  );
}

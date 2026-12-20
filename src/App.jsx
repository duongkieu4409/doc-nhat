import { useEffect, useState } from 'react';
import { useStore } from './store.jsx';
import { cloudOn } from './lib/firebase.js';
import { byId } from './lib/text.js';
import { isDue } from './lib/srs.js';
import TabBar from './components/TabBar.jsx';
import Login from './components/Login.jsx';
import { UndoToast, Icon } from './components/ui.jsx';
import Reader from './views/Reader.jsx';
import { Library, Words, Sents, Grammar, Done } from './views/Lists.jsx';
import Flashcards from './views/Flashcards.jsx';
import Settings from './views/Settings.jsx';
import Lookup from './views/Lookup.jsx';
import Pronounce from './views/Pronounce.jsx';
import Watch from './views/Watch.jsx';
import Quet from './views/Quet.jsx';
import TuVungPdf from './views/TuVungPdf.jsx';
import DangBai from './views/DangBai.jsx';
import CauTD from './views/CauTD.jsx';
import Bjt from './views/Bjt.jsx';

const TITLES = { read: 'Đọc bài', words: 'Từ đang học', sents: 'Câu đã tô', gram: 'Ngữ pháp văn nói', done: 'Đã thuộc', am: 'Luyện phát âm', xem: 'Xem video', quet: 'Quét video', pdf: 'Từ vựng PDF', dang: 'Bài đăng', cau: 'Câu thông dụng', bjt: 'Luyện thi BJT', set: 'Cài đặt', tra: 'Tra từ' };
const SUB = ['set', 'tra'];
const TIC = { read: 'book', xem: 'tv', quet: 'scan', pdf: 'doc', dang: 'spark', cau: 'rows', bjt: 'bars', words: 'star', sents: 'pen', gram: 'list', done: 'check', am: 'wave', set: 'gear', tra: 'search' }; // trang phụ: có nút quay lại, không thuộc thanh tab

// Địa chỉ dạng #words, #read/p1 để nút Quay lại của điện thoại hoạt động đúng
function parseHash() {
  const h = location.hash.replace('#', '');
  const tab = h.split(/[/-]/)[0], pid = h.slice(tab.length + 1) || null;
  return { tab: TITLES[tab] ? tab : 'read', pid: tab === 'read' ? (pid && byId(pid) ? pid : null) : tab === 'xem' || tab === 'cau' ? pid : null };
}

function useTheme(settings) {
  const pal = settings?.mau || 'cham', mode = settings?.mode || 'auto';
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = pal === 'night' || pal === 'cham' || mode === 'dark' || (mode === 'auto' && mq.matches);
      document.documentElement.dataset.palette = pal;
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--ux-page').trim());
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [pal, mode]);
}

export default function App() {
  const { S, user, ready, syncErr } = useStore();
  useTheme(S.settings);
  const [route, setRoute] = useState(parseHash);
  const [fc, setFc] = useState(null);
  const [focusG, setFocusG] = useState(null);
  const [q, setQ] = useState('');

  useEffect(() => {
    const on = () => { setRoute(parseHash()); setFc(null); window.scrollTo(0, 0); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const go = (tab, pid) => { location.hash = pid ? `${tab}-${pid}` : tab; };

  if (cloudOn && user === undefined) return <main className="login"><p className="muted">Đang mở sổ đọc…</p></main>;
  if (cloudOn && !user) return <Login />;
  if (!ready) return <main className="login"><p className="muted">Đang tải dữ liệu…</p></main>;

  const dueW = Object.values(S.words).filter((w) => w.st === 'learn' && isDue(w)).length;
  const dueH = S.hls.filter((h) => h.st === 'learn' && isDue(h)).length;
  const tabs = [
    { id: 'read', label: 'Đọc', icon: 'book' },
    { id: 'xem', label: 'Xem', icon: 'tv' },
    { id: 'quet', label: 'Quét', icon: 'scan' },
    { id: 'pdf', label: 'PDF', icon: 'doc' },
    { id: 'cau', label: 'Câu TD', icon: 'rows' },
    { id: 'bjt', label: 'BJT', icon: 'bars' },
    { id: 'dang', label: 'Bài đăng', icon: 'spark' },
    { id: 'words', label: 'Từ', icon: 'star', badge: dueW },
    { id: 'sents', label: 'Câu', icon: 'pen', badge: dueH },
    { id: 'gram', label: 'Ngữ pháp', icon: 'list' },
    { id: 'am', label: 'Phát âm', icon: 'wave' },
  ];
  const onReview = (kind, st, onlyDue) => setFc({ kind, st, onlyDue });
  const onOpenHl = (h) => { if (h.pid.startsWith('v-')) { go('xem', h.pid.slice(2)); return; } if (h.pid.startsWith('c-')) { go('cau', h.pid.split('-')[1]); return; } setFocusG(h.a); go('read', h.pid); };
  const passage = route.pid && route.tab !== 'cau' ? byId(route.pid) : null;

  // Thanh bên (màn hình rộng): đủ các mục, kèm số mục đến hạn ôn
  const side = [{ id: 'read', label: 'Đọc bài', icon: 'home' }, { id: 'xem', label: 'Xem video', icon: 'tv' }, { id: 'quet', label: 'Quét video', icon: 'scan' }, { id: 'pdf', label: 'Từ vựng PDF', icon: 'doc' }, { id: 'cau', label: 'Câu thông dụng', icon: 'rows' }, { id: 'bjt', label: 'BJT', icon: 'bars' }, { id: 'dang', label: 'Bài đăng', icon: 'spark' }, { id: 'words', label: 'Từ vựng', icon: 'star', badge: dueW },
    { id: 'sents', label: 'Câu đã tô', icon: 'pen', badge: dueH }, { id: 'gram', label: 'Ngữ pháp', icon: 'list' }, { id: 'done', label: 'Đã thuộc', icon: 'check' },
    { id: 'am', label: 'Phát âm', icon: 'wave' }, { id: 'set', label: 'Cài đặt', icon: 'gear' }];
  const nRead = Object.keys(S.read || {}).filter((k) => S.read[k]).length;
  const onSearch = (v) => { setQ(v); if (route.tab !== 'read' || route.pid) go('read'); };

  return (
    <>
      <aside className="side" aria-label="Thanh bên">
        <a className="brand" href="#read"><span className="logo"><Icon n="book" /></span><span><b>Đọc Nhật Mỗi Ngày</b><small>Đọc tiếng Nhật N5 đến N1</small></span></a>
        <nav>
          {side.map((t) => (
            <button key={t.id} className={'nav' + (route.tab === t.id ? ' on' : '')} aria-current={route.tab === t.id ? 'page' : undefined} onClick={() => { if (t.id === 'read') setQ(''); go(t.id); }}>
              <Icon n={t.icon} /><span>{t.label}</span>{t.badge ? <em>{t.badge}</em> : null}
            </button>
          ))}
        </nav>
        <div className="daily">
          <b>Học mỗi ngày</b><span>Đã đọc xong {nRead} bài. Dán link video ở mục Quét để có bài mới.</span>
          <svg viewBox="0 0 220 96" aria-hidden="true"><path d="M0 96 64 40l22 14 34-34 100 76z" fill="#1F2A45" /><path d="M110 30l10-10 10 10-5 3-5-4-4 5z" fill="#DCE3F2" /><path d="M150 56h44M156 62h32" stroke="#C5463B" strokeWidth="5" /><path d="M160 60v36M184 60v36" stroke="#A9382F" strokeWidth="4" /><g fill="#E7A7B7"><circle cx="26" cy="62" r="6" /><circle cx="14" cy="74" r="5" /><circle cx="38" cy="78" r="4" /><circle cx="24" cy="86" r="5" /></g></svg>
        </div>
      </aside>
      <div className="app">
        <div className="gtop">
          <label className="gsearch"><Icon n="search" /><input type="search" placeholder="Tìm bài đọc, chủ đề…" value={q} onChange={(e) => onSearch(e.target.value)} aria-label="Tìm bài đọc" /></label>
          <a className="gpill" href="https://gemini.google.com/app" target="_blank" rel="noreferrer" aria-label="Mở Google Gemini"><Icon n="spark" /><span>Google Gemini</span></a>
          <button className="gav" onClick={() => go('set')} aria-label="Tài khoản và cài đặt">{(user?.email || 'K')[0].toUpperCase()}</button>
        </div>
        <header className="top">
          <div className="lead">{(SUB.includes(route.tab) || (route.tab === 'xem' && route.pid)) && <button className="icon-btn" onClick={() => (history.length > 1 ? history.back() : go(route.tab === 'xem' ? 'xem' : 'read'))} aria-label="Quay lại"><Icon n="back" /></button>}{!(route.tab === 'read' && passage) && !(route.tab === 'xem' && route.pid) && <span className="ph-ic" aria-hidden="true"><Icon n={TIC[route.tab]} /></span>}<div><h1>{TITLES[route.tab]}</h1>{route.tab === 'read' && !passage && <span className="sub">Bài đọc tiếng Nhật đời thường · N5 đến N1</span>}</div></div>
          {!SUB.includes(route.tab) && <div className="top-acts"><button className="top-btn" onClick={() => go('tra')}><Icon n="search" /><span>Tra từ</span></button><button className="top-btn" onClick={() => go('set')}><Icon n="gear" /><span>Cài đặt</span></button></div>}
        </header>
        {syncErr && <p className="sync-warn">Chưa lưu được lên tài khoản. Dữ liệu vẫn nằm trên máy và sẽ lưu lại khi có mạng.</p>}
        <main className={passage || route.tab === "xem" && route.pid ? "rd" : undefined}>
          {route.tab === 'read' && (passage
            ? <Reader key={passage.id} p={passage} focusG={focusG} onBack={() => { setFocusG(null); go('read'); }} onNext={(id) => { setFocusG(null); go('read', id); window.scrollTo(0, 0); }} />
            : <Library q={q} onOpen={(id) => go('read', id)} />)}
          {route.tab === 'words' && <Words onReview={onReview} />}
          {route.tab === 'sents' && <Sents onReview={onReview} onOpenHl={onOpenHl} />}
          {route.tab === 'gram' && <Grammar onReview={onReview} />}
          {route.tab === 'done' && <Done onReview={onReview} onOpenHl={onOpenHl} />}
          {route.tab === 'am' && <Pronounce />}
          {route.tab === 'xem' && <Watch key={route.pid || ''} vid={route.pid} onOpen={(id) => go('xem', id)} />}
          {route.tab === 'quet' && <Quet onOpen={(id) => go('xem', id)} />}
          {route.tab === 'pdf' && <TuVungPdf />}
          {route.tab === 'dang' && <DangBai />}
          {route.tab === 'cau' && <CauTD mo={route.pid} onMo={(id) => go('cau', id)} />}
          {route.tab === 'bjt' && <Bjt />}
          {route.tab === 'set' && <Settings />}
          {route.tab === 'tra' && <Lookup onOpen={(id) => go('read', id)} />}
        </main>
      </div>
      {!(route.tab === 'xem' && route.pid) && <TabBar tabs={tabs} value={route.tab} onChange={(t) => go(t)} />}
      <UndoToast />
      {fc && <Flashcards {...fc} onClose={() => setFc(null)} />}
    </>
  );
}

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

const TITLES = { read: 'Đọc bài', words: 'Từ đang học', sents: 'Câu đã tô', gram: 'Ngữ pháp văn nói', done: 'Đã thuộc', am: 'Luyện phát âm', xem: 'Xem video', set: 'Cài đặt', tra: 'Tra từ' };
const SUB = ['set', 'tra']; // trang phụ: có nút quay lại, không thuộc thanh tab

// Địa chỉ dạng #words, #read/p1 để nút Quay lại của điện thoại hoạt động đúng
function parseHash() {
  const h = location.hash.replace('#', '');
  const tab = h.split(/[/-]/)[0], pid = h.slice(tab.length + 1) || null;
  return { tab: TITLES[tab] ? tab : 'read', pid: tab === 'read' ? (pid && byId(pid) ? pid : null) : tab === 'xem' ? pid : null };
}

function useTheme(settings) {
  const pal = settings?.palette || 'washi', mode = settings?.mode || 'auto';
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = pal === 'night' || mode === 'dark' || (mode === 'auto' && mq.matches);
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
    { id: 'words', label: 'Từ', icon: 'star', badge: dueW },
    { id: 'sents', label: 'Câu', icon: 'pen', badge: dueH },
    { id: 'gram', label: 'Ngữ pháp', icon: 'list' },
    { id: 'done', label: 'Thuộc', icon: 'check' },
    { id: 'am', label: 'Phát âm', icon: 'wave' },
  ];
  const onReview = (kind, st, onlyDue) => setFc({ kind, st, onlyDue });
  const onOpenHl = (h) => { if (h.pid.startsWith('v-')) { go('xem', h.pid.slice(2)); return; } setFocusG(h.a); go('read', h.pid); };
  const passage = route.pid ? byId(route.pid) : null;

  return (
    <>
      <div className="app">
        <header className="top">
          <div className="lead">{(SUB.includes(route.tab) || (route.tab === 'xem' && route.pid)) && <button className="icon-btn" onClick={() => (history.length > 1 ? history.back() : go(route.tab === 'xem' ? 'xem' : 'read'))} aria-label="Quay lại"><Icon n="back" /></button>}<div><h1>{TITLES[route.tab]}</h1>{route.tab === 'read' && !passage && <span className="sub">Bài đọc tiếng Nhật đời thường · N5 đến N1</span>}</div></div>
          {!SUB.includes(route.tab) && <div className="top-acts"><button className="top-btn" onClick={() => go('tra')}><Icon n="search" /><span>Tra từ</span></button><button className="top-btn" onClick={() => go('set')}><Icon n="gear" /><span>Cài đặt</span></button></div>}
        </header>
        {syncErr && <p className="sync-warn">Chưa lưu được lên tài khoản. Dữ liệu vẫn nằm trên máy và sẽ lưu lại khi có mạng.</p>}
        <main>
          {route.tab === 'read' && (passage
            ? <Reader key={passage.id} p={passage} focusG={focusG} onBack={() => { setFocusG(null); go('read'); }} onNext={(id) => { setFocusG(null); go('read', id); window.scrollTo(0, 0); }} />
            : <Library onOpen={(id) => go('read', id)} />)}
          {route.tab === 'words' && <Words onReview={onReview} />}
          {route.tab === 'sents' && <Sents onReview={onReview} onOpenHl={onOpenHl} />}
          {route.tab === 'gram' && <Grammar onReview={onReview} />}
          {route.tab === 'done' && <Done onReview={onReview} onOpenHl={onOpenHl} />}
          {route.tab === 'am' && <Pronounce />}
          {route.tab === 'xem' && <Watch key={route.pid || ''} vid={route.pid} onOpen={(id) => go('xem', id)} />}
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

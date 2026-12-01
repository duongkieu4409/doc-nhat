import { useStore } from '../store.jsx';
import { useActions } from '../actions.js';
import { cloudOn, logout } from '../lib/firebase.js';
import { Seg } from '../components/ui.jsx';
import { PASSAGES } from '../lib/text.js';
import { speak, VOICES, voiceOf } from '../lib/speech.js';
import Nguon from '../components/Nguon.jsx';

// Câu nghe thử: câu đầu của bài đầu tiên
const SAMPLE = PASSAGES[0] ? PASSAGES[0].toks.slice(PASSAGES[0].sents[0].start, PASSAGES[0].sents[0].end).map((t) => t.s).join('') : 'こんにちは。';

const PALS = [
  { id: 'washi', name: 'Sổ giấy washi', note: 'Giấy nhạt, màu chàm', sw: ['#ECEEEA', '#2E4D84', '#FFE14D'] },
  { id: 'mono', name: 'Trắng đen', note: 'Tối giản, xanh rêu', sw: ['#FFFFFF', '#141414', '#3D5A40'] },
  { id: 'night', name: 'Đọc đêm', note: 'Nền tối ấm', sw: ['#1B1713', '#EDE3D3', '#D9A55B'] },
];

export default function Settings() {
  const { S, user, syncErr } = useStore();
  const A = useActions();
  const st = S.settings || {};
  const pal = st.palette || 'washi', mode = st.mode || 'auto';
  const count = (o, s) => Object.values(o).filter((x) => x.st === s).length;
  return (
    <>
      <section className="set-sec">
        <h2>Chủ đề màu</h2>
        <div className="pal">
          {PALS.map((p) => (
            <button key={p.id} aria-pressed={pal === p.id} onClick={() => A.setSetting('palette', p.id)}>
              <span className="sw" aria-hidden="true">{p.sw.map((c) => <i key={c} style={{ background: c }} />)}</span>
              <b>{p.name}</b><small>{p.note}</small>
            </button>
          ))}
        </div>
        <p className="lbl">Độ sáng</p>
        {pal === 'night' ? <p className="muted" style={{ margin: 0, fontSize: '.88rem' }}>Chủ đề Đọc đêm luôn dùng nền tối.</p> : (
          <Seg label="Độ sáng" value={mode} onChange={(v) => A.setSetting('mode', v)}
            options={[{ value: 'auto', label: 'Theo máy' }, { value: 'light', label: 'Sáng' }, { value: 'dark', label: 'Tối' }]} />
        )}
      </section>

      <section className="set-sec">
        <h2>Giọng đọc</h2>
        <div className="pal voices">
          {VOICES.map((v) => (
            <button key={v.id} aria-pressed={voiceOf(st.ttsVoice).id === v.id}
              onClick={() => { A.setSetting('ttsVoice', v.id); speak(SAMPLE, { rate: st.ttsRate ?? 1, volume: st.ttsVol ?? 1, voice: v.id }); }}>
              <b>{v.name}</b><small>{v.note}</small>
            </button>
          ))}
        </div>
        <p className="muted" style={{ margin: '8px 0 0', fontSize: '.85rem' }}>Bấm một giọng để chọn và nghe thử. Tốc độ và âm lượng chỉnh ở thanh Nghe cả bài trong mỗi bài đọc.</p>
      </section>

      <section className="set-sec">
        <h2>Nguồn bài truyền hình</h2>
        <Nguon />
      </section>

      <section className="set-sec">
        <h2>Tiến độ</h2>
        <div className="stats">
          <div><b>{Object.keys(S.read).length}/{PASSAGES.length}</b><span>bài đã đọc</span></div>
          <div><b>{count(S.words, 'learn')}</b><span>từ đang học</span></div>
          <div><b>{count(S.words, 'done') + S.hls.filter((h) => h.st === 'done').length + count(S.gram, 'done')}</b><span>mục đã thuộc</span></div>
        </div>
      </section>

      <section className="set-sec">
        <h2>Tài khoản</h2>
        {cloudOn && user ? (<>
          <p style={{ margin: 0 }}>{user.email}</p>
          <p className="muted" style={{ margin: '4px 0 0', fontSize: '.85rem' }}>{syncErr ? 'Chưa lưu được lên tài khoản, sẽ thử lại khi có mạng.' : 'Dữ liệu được lưu trên tài khoản, mở máy khác vẫn thấy.'}</p>
          <div className="acts"><button className="btn danger" onClick={logout}>Đăng xuất</button></div>
        </>) : (
          <p className="muted" style={{ margin: 0, fontSize: '.88rem' }}>Web chưa nối với tài khoản, dữ liệu đang lưu trên máy này. Xem hướng dẫn trong file HUONG-DAN.md để bật đăng nhập.</p>
        )}
      </section>
    </>
  );
}

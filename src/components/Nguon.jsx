import { useState } from 'react';

// Nguồn bài truyền hình: mỗi nguồn là một file nguon/*.md trong kho GitHub (dòng 1 là link, sau đó là ghi chú)
const REPO = 'duongkieu4409/doc-nhat';
const RAW = import.meta.glob('../../nguon/*.md', { query: '?raw', import: 'default', eager: true });
const LIST = Object.entries(RAW)
  .map(([p, txt]) => ({ file: p.split('/').pop(), lines: String(txt).trim().split('\n') }))
  .filter((x) => !x.file.startsWith('_'))
  .map((x) => ({ file: x.file, url: x.lines[0].trim(), note: x.lines.slice(1).join(' ').trim() }))
  .sort((a, b) => b.file.localeCompare(a.file));

const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } };

export default function Nguon() {
  const [url, setUrl] = useState('');
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');
  const ok = /^https?:\/\/\S+\.\S+/.test(url.trim());
  const add = () => {
    const d = new Date(), z = (n) => String(n).padStart(2, '0');
    const name = `nguon/${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}.md`;
    const value = url.trim() + '\n' + note.trim() + '\n';
    window.open(`https://github.com/${REPO}/new/main?filename=${encodeURIComponent(name)}&value=${encodeURIComponent(value)}`, '_blank', 'noopener');
    setMsg('Trên trang GitHub vừa mở, bấm "Commit changes" để lưu. Khoảng 2 phút sau nguồn hiện trong danh sách này.');
    setUrl(''); setNote('');
  };
  return (<>
    <p className="muted" style={{ margin: '0 0 10px', fontSize: '.85rem' }}>
      Dán link chương trình (YouTube, trang web...) để các lượt soạn bài truyền hình lấy chủ đề và kiểu nói. Bài vẫn được viết mới, không chép lời thoại trong nguồn.
    </p>
    <label className="fld"><span>Link</span><input type="url" inputMode="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.youtube.com/..." /></label>
    <label className="fld"><span>Ghi chú (không bắt buộc)</span><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ví dụ: phỏng vấn người đi đường về món ăn quê" /></label>
    <div className="acts"><button className="btn accent" disabled={!ok} onClick={add}>Thêm nguồn</button></div>
    {msg && <p className="note">{msg}</p>}
    {LIST.length > 0 ? (
      <ul className="hist" style={{ marginTop: 12 }}>
        {LIST.map((x) => (
          <li key={x.file}>
            <a className="hist-w" href={x.url} target="_blank" rel="noopener noreferrer">
              <span>{host(x.url)}</span><small>{x.note || x.url}</small>
            </a>
            <a className="icon-btn" aria-label="Xoá nguồn này" href={`https://github.com/${REPO}/delete/main/nguon/${x.file}`} target="_blank" rel="noopener noreferrer">✕</a>
          </li>
        ))}
      </ul>
    ) : <p className="muted" style={{ fontSize: '.85rem' }}>Chưa có nguồn nào.</p>}
  </>);
}

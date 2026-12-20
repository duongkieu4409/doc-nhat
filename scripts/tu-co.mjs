// In các từ web đã có nghĩa (kho từ, bài đọc, video) dạng JSON, để scripts/tach.py biết từ nào còn thiếu
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src/data');
const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
const co = new Set(Object.keys((await imp('vocab.js')).V));
for (const f of fs.readdirSync(path.join(root, 'bai')).filter((f) => f.endsWith('.js'))) Object.keys((await imp('bai/' + f)).default?.vocab || {}).forEach((k) => co.add(k));
for (const f of fs.readdirSync(path.join(root, 'video')).filter((f) => f.endsWith('.json'))) Object.keys(JSON.parse(fs.readFileSync(path.join(root, 'video', f), 'utf8')).vocab || {}).forEach((k) => co.add(k));
process.stdout.write(JSON.stringify([...co]));

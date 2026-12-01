// Kết nối Firebase. Chưa điền cấu hình trong file .env thì web chạy chế độ lưu trên máy.
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';

const cfg = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const cloudOn = Boolean(cfg.apiKey && cfg.projectId);

let auth = null, db = null;
if (cloudOn) {
  const app = initializeApp(cfg);
  auth = getAuth(app);
  db = getFirestore(app);
}

export const watchUser = (cb) => (auth ? onAuthStateChanged(auth, cb) : (cb(null), () => {}));
export const login = (email, pw) => signInWithEmailAndPassword(auth, email.trim(), pw);
export const logout = () => (auth ? signOut(auth) : Promise.resolve());

export async function loadCloud(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}
export const saveCloud = (uid, data) => setDoc(doc(db, 'users', uid), data);
// Gửi danh sách từ đã tra để lượt soạn bài sau dùng viết đoạn văn
export const sendWords = (uid, words) => setDoc(doc(db, 'tuChoSoan', uid), { words, ts: Date.now() });

export function loginError(e) {
  const c = e?.code || '';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found')) return 'Email hoặc mật khẩu chưa đúng';
  if (c.includes('invalid-email')) return 'Email chưa đúng định dạng';
  if (c.includes('too-many-requests')) return 'Thử sai nhiều lần, đợi vài phút rồi thử lại';
  if (c.includes('network')) return 'Không có mạng, kiểm tra kết nối rồi thử lại';
  return 'Chưa đăng nhập được, thử lại sau';
}

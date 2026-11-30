// Lịch ôn kiểu hộp Leitner: nhớ thì lên hộp, quên thì về hộp 0
const DAY = 86400000;
const GAPS = [0, 1, 3, 7, 14, 30, 60]; // số ngày chờ theo từng hộp

export function review(item, remembered, now = Date.now()) {
  const box = remembered ? Math.min((item.box || 0) + 1, GAPS.length - 1) : 0;
  const due = remembered ? now + GAPS[box] * DAY : now + 10 * 60000;
  return { ...item, box, due };
}

export const isDue = (item, now = Date.now()) => !item.due || item.due <= now;

export function dueLabel(item, now = Date.now()) {
  if (isDue(item, now)) return 'Đến hạn ôn';
  const d = Math.ceil((item.due - now) / DAY);
  return d <= 1 ? 'Ôn lại ngày mai' : `Ôn lại sau ${d} ngày`;
}

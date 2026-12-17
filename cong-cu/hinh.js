// Đọc hinh.txt và đổi emoji ra tên tệp Twemoji (mã Unicode viết thường nối bằng '-', bỏ FE0F nếu không có ZWJ).
const fs = require('fs'), path = require('path');
const maHinh = e => [...(e.includes('\u200d') ? e : e.replace(/\ufe0f/g, ''))].map(c => c.codePointAt(0).toString(16)).join('-');
function docHinh() {
  const ra = {};
  for (const l of fs.readFileSync(path.join(__dirname, 'hinh.txt'), 'utf8').split('\n')) {
    if (!l.trim() || l.startsWith('#')) continue;
    const [w, e, canh] = l.split('|');
    if (!canh) throw new Error('Thiếu cảnh: ' + l);
    ra[w] = { e: e.trim().split(/\s+/), canh: canh.trim() };
  }
  return ra;
}
module.exports = { maHinh, docHinh };

// Đọc danh sách từ, chữ chính thức theo cấp (đề cương HSK 3.0, 2025) dùng chung cho các công cụ.
const fs = require('fs'), path = require('path');
const doc = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const CAP = ['1', '2', '3', '4', '5', '6', '7-9'];
const CAP_ZH = { 一: '1', 二: '2', 三: '3', 四: '4', 五: '5', 六: '6', 七: '7-9' };
let GOC = null;
// Mỗi từ: w (chữ hiện ra), khoa (tên phân biệt trong cấp: có số hoặc phiên âm khi trùng chữ), py, loai
function docTuGoc(cap) {
  if (!GOC) {
    GOC = {}; for (const c of CAP) GOC[c] = [];
    for (const l of doc('hsk-tu.tsv').trim().split('\n').slice(1)) {
      const [, ma, py, loai, , ten] = l.split('\t');
      GOC[CAP_ZH[ten[0]]].push({ ma, w: ma.replace(/\d/g, ''), py: py.split('/')[0].trim(), loai: loai.replace(/[、，]?（[^）]*）/g, '') });
    }
    for (const c of CAP) {
      const dem = {}; for (const t of GOC[c]) dem[t.ma] = (dem[t.ma] || 0) + 1;
      for (const t of GOC[c]) t.khoa = dem[t.ma] > 1 ? `${t.ma}(${t.py})` : t.ma;
    }
  }
  return GOC[cap];
}
const docChuGoc = cap => doc('hsk-chu.tsv').trim().split('\n').map(l => l.split('\t')).filter(c => c[0] === 'HSK' + cap).map(c => c[1].trim());
// nghia-sua.txt: phần "## cấp", trong đó "từ=nghĩa | từ=nghĩa"
function docNghiaSua(cap) {
  const ra = {}; let c = '';
  for (const l of doc('nghia-sua.txt').split('\n')) {
    if (l.startsWith('## ')) { c = l.slice(3).trim(); continue; }
    if (l.startsWith('#') || (c === '7' ? '7-9' : c) !== cap) continue;
    for (const m of l.split(' | ')) { const i = m.indexOf('='); if (i > 0) ra[m.slice(0, i).trim()] = m.slice(i + 1).trim(); }
  }
  return ra;
}
module.exports = { doc, CAP, docTuGoc, docChuGoc, docNghiaSua };

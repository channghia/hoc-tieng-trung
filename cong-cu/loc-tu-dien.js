// Lấy nghĩa tiếng Việt cho từ HSK4 trở lên từ từ điển CVDICT (github.com/ph0ngp/CVDICT, CC BY-SA 4.0), rút gọn cho vừa thẻ từ,
// rồi ghi ra nghia-4.txt … nghia-7-9.txt ("từ|nghĩa"). Nghĩa soạn tay trong nghia-sua.txt được ưu tiên.
// Chạy: node cong-cu/loc-tu-dien.js <đường dẫn CVDICT.u8>
const fs = require('fs'), path = require('path');
const { docTuGoc, docNghiaSua, CAP } = require('./cap.js');
if (!process.argv[2]) throw new Error('Thiếu đường dẫn CVDICT.u8, xem chú thích đầu tệp');
const TD = {};
for (const l of fs.readFileSync(process.argv[2], 'utf8').split('\n')) {
  const m = l.match(/^(\S+) (\S+) \[(.*?)\] \/(.*)\/\s*$/);
  if (m) (TD[m[2]] = TD[m[2]] || []).push({ py: m[3], nghia: m[4] });
}
const DAU = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 };
// "guòqù" → ['guoqu', '44'] để so với "guo4 qu5"
const tach = py => { let a = '', t = ''; for (const c of py.toLowerCase().normalize('NFD')) if (DAU[c]) t += DAU[c]; else if (/[a-z]/.test(c)) a += c; else if (c === '\u0308') a += '~'; return [a, t]; };
const tachSo = py => { let a = '', t = ''; for (const c of py.toLowerCase().replace(/u:/g, 'u~')) if (/[1-4]/.test(c)) t += c; else if (/[a-z~]/.test(c)) a += c; return [a, t]; };

function rutGon(nghia, loai) {
  const ra = [];
  for (let s of nghia.split('/').flatMap(x => x.split(/;\s*/))) {
    s = s.replace(/[\u4e00-\u9fff]+\|([\u4e00-\u9fff]+)/g, '$1').replace(/\[[^\]]*\]/g, '').trim();
    if (!s || /^LT:/.test(s) || /^(biến thể|dạng (viết|cổ|cũ)|cách viết|cũng (viết|đọc|phát|được)|viết tắt|xem |phiên âm|bộ Kangxi|bộ thủ|\(cũ\)|\(cổ\)|\(văn học\)|\(tiếng địa phương\)|\(phương ngữ\)|\(Đài Loan\)|\(Trung Hoa Dân Quốc\)|\(từ cũ\)|\(từ lóng)/i.test(s)) continue;
    if (/^họ [A-ZĐ]/.test(s) || /[\u4e00-\u9fff]/.test(s)) continue;
    s = s.replace(/\((ví dụ|vd|v\.v|tức|tức là|đối với|về |của |nghĩa đen|nghĩa bóng|bóng|đen|thành ngữ|danh từ|động từ|tính từ|trạng từ|từ mượn|khẩu ngữ|thông tục|thường|cũng)[^)]*\)/gi, '')
      .replace(/^(nghĩa bóng|nghĩa đen|bóng|đen|thành ngữ):\s*/i, '').replace(/\([^)]{26,}\)/g, '').replace(/^một cách /, '').replace(/^\(thành ngữ\)\s*/i, '').replace(/\s+/g, ' ').replace(/ ([,;.])/g, '$1').replace(/^[,;. ]+|[,;. ]+$/g, '').trim();
    if (!s || ra.some(x => x.toLowerCase() === s.toLowerCase())) continue;
    ra.push(s);
  }
  // Từ chỉ là động từ/tính từ thì bỏ các nghĩa danh từ hóa "sự …", "việc …"
  const loc = /名/.test(loai) ? ra : ra.filter((s, i) => !/^(sự|việc) /.test(s) || !ra.some((x, j) => j !== i && !/^(sự|việc) /.test(x)));
  const out = []; let dai = 0;
  for (const s of loc) { if (out.length && (out.length >= 2 || dai + s.length > 34)) break; out.push(s); dai += s.length + 2; }
  return out.join('; ');
}

const thieu = [];
for (const cap of CAP.filter(c => !['1', '2', '3'].includes(c))) {
  const sua = docNghiaSua(cap), dong = [];
  for (const t of docTuGoc(cap)) {
    let n = sua[t.khoa] || sua[t.w];
    if (!n) {
      const [a, th] = tach(t.py), ds = (TD[t.w] || TD[t.w.replace(/儿$/, '')] || []).slice();
      const diem = e => { const [b, tb] = tachSo(e.py); return (b === a ? 4 : 0) + (tb === th ? 2 : 0) + (/^[a-z]/.test(e.py) ? 1 : 0); };
      ds.sort((x, y) => diem(y) - diem(x));
      for (const e of ds) { n = rutGon(e.nghia, t.loai); if (n) break; }
    }
    if (!n) thieu.push(cap + ' ' + t.khoa + ' ' + t.py);
    dong.push(t.khoa + '|' + (n || '?'));
  }
  fs.writeFileSync(path.join(__dirname, `nghia-${cap}.txt`), `# Nghĩa từ HSK${cap}. Tạo bởi loc-tu-dien.js; muốn sửa thì thêm vào nghia-sua.txt.\n` + dong.join('\n') + '\n');
}
console.log('thiếu', thieu.length, thieu.join(', '));

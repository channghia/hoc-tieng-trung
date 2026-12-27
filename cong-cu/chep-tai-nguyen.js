// Chép hình Twemoji và dữ liệu thứ tự nét (Hanzi Writer) cần dùng vào repo, để app chạy không cần mạng ngoài.
// Chạy: npm pack @twemoji/svg hanzi-writer-data hanzi-writer, giải nén, rồi
//   node cong-cu/chep-tai-nguyen.js <thư mục @twemoji/svg> <thư mục hanzi-writer-data> <thư mục hanzi-writer>
const fs = require('fs'), path = require('path');
const [twe, net, hw] = process.argv.slice(2);
if (!twe || !net || !hw) throw new Error('Thiếu đường dẫn, xem chú thích đầu tệp');
const goc = path.join(__dirname, '..');
const { maHinh, docHinh } = require('./hinh.js');

const { doc, CAP, docTuGoc, docChuGoc } = require('./cap.js');

// Hình: mọi emoji trong hinh.txt (HSK1), tu-2.txt, tu-3.txt
fs.mkdirSync(path.join(goc, 'hinh'), { recursive: true });
const ma = new Set(Object.values(docHinh()).flatMap(h => h.e.map(maHinh)));
for (const f of ['tu-2.txt', 'tu-3.txt']) for (const l of doc(f).split('\n')) if (l.includes('|') && !l.startsWith('#')) l.split('|')[2].trim().split(/\s+/).forEach(e => ma.add(maHinh(e)));
for (const m of ma) fs.copyFileSync(path.join(twe, m + '.svg'), path.join(goc, 'hinh', m + '.svg'));
fs.copyFileSync(path.join(twe, 'license'), path.join(goc, 'hinh', 'LICENSE-twemoji-code'));

// Nét chữ: mọi chữ Hán trong nghia.txt và danh sách từ, chữ chính thức của mọi cấp
fs.mkdirSync(path.join(goc, 'lib', 'net'), { recursive: true });
const chu = new Set([...doc('nghia.txt') + CAP.map(c => docTuGoc(c).map(t => t.w).join('') + docChuGoc(c).join('')).join('')].filter(c => /[\u4e00-\u9fff]/.test(c)));
for (const c of chu) fs.copyFileSync(path.join(net, c + '.json'), path.join(goc, 'lib', 'net', c + '.json'));
fs.copyFileSync(path.join(net, 'ARPHICPL.TXT'), path.join(goc, 'lib', 'net', 'ARPHICPL.TXT'));
fs.copyFileSync(path.join(hw, 'dist', 'hanzi-writer.min.js'), path.join(goc, 'lib', 'hanzi-writer.min.js'));
console.log('hình', ma.size, 'chữ', chu.size);

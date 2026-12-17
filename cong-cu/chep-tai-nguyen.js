// Chép hình Twemoji và dữ liệu thứ tự nét (Hanzi Writer) cần dùng vào repo, để app chạy không cần mạng ngoài.
// Chạy: npm pack @twemoji/svg hanzi-writer-data hanzi-writer, giải nén, rồi
//   node cong-cu/chep-tai-nguyen.js <thư mục @twemoji/svg> <thư mục hanzi-writer-data> <thư mục hanzi-writer>
const fs = require('fs'), path = require('path');
const [twe, net, hw] = process.argv.slice(2);
if (!twe || !net || !hw) throw new Error('Thiếu đường dẫn, xem chú thích đầu tệp');
const goc = path.join(__dirname, '..');
const { maHinh, docHinh } = require('./hinh.js');

// Hình: mọi emoji trong hinh.txt
fs.mkdirSync(path.join(goc, 'hinh'), { recursive: true });
const ma = new Set(Object.values(docHinh()).flatMap(h => h.e.map(maHinh)));
for (const m of ma) fs.copyFileSync(path.join(twe, m + '.svg'), path.join(goc, 'hinh', m + '.svg'));
fs.copyFileSync(path.join(twe, 'license'), path.join(goc, 'hinh', 'LICENSE-twemoji-code'));

// Nét chữ: mọi chữ Hán trong nghia.txt và danh sách chữ chính thức
fs.mkdirSync(path.join(goc, 'lib', 'net'), { recursive: true });
const chu = new Set([...fs.readFileSync(path.join(__dirname, 'nghia.txt'), 'utf8') + fs.readFileSync(path.join(__dirname, 'hsk1-chu.tsv'), 'utf8')].filter(c => /[\u4e00-\u9fff]/.test(c)));
for (const c of chu) fs.copyFileSync(path.join(net, c + '.json'), path.join(goc, 'lib', 'net', c + '.json'));
fs.copyFileSync(path.join(net, 'ARPHICPL.TXT'), path.join(goc, 'lib', 'net', 'ARPHICPL.TXT'));
fs.copyFileSync(path.join(hw, 'dist', 'hanzi-writer.min.js'), path.join(goc, 'lib', 'hanzi-writer.min.js'));
console.log('hình', ma.size, 'chữ', chu.size);

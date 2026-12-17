// Vẽ tranh cảnh nhớ cho cả 300 từ ra thư mục tranh/ (mỗi từ một tệp SVG).
// Chạy: node cong-cu/ve-tranh.js   (rồi chạy lại tao-du-lieu.js để app biết từ nào có tranh)
const fs = require('fs'), path = require('path');
const T = Object.assign({}, require('./tranh/bai-01-04.js'), require('./tranh/bai-05-08.js'), require('./tranh/bai-09-14.js'));
const ra = path.join(__dirname, '../tranh');
fs.mkdirSync(ra, { recursive: true });
const tu = fs.readFileSync(path.join(__dirname, 'nghia.txt'), 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => l.split('|')[0]);
const thieu = tu.filter(w => !T[w]);
if (thieu.length) console.warn('Chưa có tranh:', thieu.join(' '));
for (const w of tu) if (T[w]) fs.writeFileSync(path.join(ra, w + '.svg'), T[w]);
console.log('tranh', tu.length - thieu.length, '/', tu.length);

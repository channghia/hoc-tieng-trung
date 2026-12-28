// Tra âm Hán Việt của một chữ theo đúng âm đọc (lib/han-viet.json). Dùng chung cho tao-cap.js và tao-kinh.js.
const fs = require('fs'), path = require('path');
const HV = JSON.parse(fs.readFileSync(path.join(__dirname, '../lib/han-viet.json'), 'utf8'));
const bo = p => p.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC');   // bỏ dấu thanh
const DAU = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 };
const thanhCua = s => { for (const c of s.normalize('NFD')) if (DAU[c]) return DAU[c]; return 5; };
const HV_SUA = { 离: 'ly', 着: 'trước', 痹: 'tý', 妈: 'ma', 儿: 'nhi', 喝: 'hát', 听: 'thính', 冷: 'lãnh', 觉: 'giác', 姐: 'tỷ', 几: 'kỷ', 去: 'khứ', 哪: 'na', 读: 'độc', 子: 'tử', 正: 'chính', 司: 'ti' };
function hanViet1(c, sy) {
  if (HV_SUA[c]) return HV_SUA[c];
  const e = HV[c]; if (!e) return '';
  const k = bo(sy || '').replace(/ü/g, 'u:') + thanhCua(sy || '');
  return (e[k] || e['*'] || Object.values(e)[0] || '').split('/')[0];
}
module.exports = { HV, bo, thanhCua, hanViet1 };

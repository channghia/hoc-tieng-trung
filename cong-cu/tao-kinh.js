// Tạo ../kinh/<mã>.js và ../kinh/muc-luc.js cho phần Bài tốt nghiệp.
// Nguồn trong cong-cu/kinh/: mỗi dòng "số | chữ Hán | nghĩa | chú giải", "## tên | âm Hán Việt" mở một chương lớn.
// Riêng Luận Ngữ: chữ Hán nằm ở luan-ngu-goc.txt, luan-ngu.txt chỉ có "số | nghĩa | chú giải".
// Chú giải cách nhau bằng "; ": "chữ(pinyin): giải thích" áp âm đọc cho mọi lần chữ đó xuất hiện trong đoạn,
// "chữ2(pinyin)" chỉ áp cho lần thứ hai; không có phần giải thích thì chỉ dùng để sửa âm đọc.
// Chạy: node cong-cu/tao-kinh.js [--soat]   (--soat: in bảng chữ đa âm để soát)
const fs = require('fs'), path = require('path');
const pinyinPro = require('../lib/pinyin-pro.js');
const { HV, bo, thanhCua, hanViet1 } = require('./han-viet.js');
const NGUON = path.join(__dirname, 'kinh'), RA = path.join(__dirname, '../kinh');

const KINH = [
  { ma: 'thanh-tinh-kinh', ten: '清静经', hv: 'Thanh Tĩnh Kinh', day: '太上老君说常清静经', gt: 'Kinh Đạo giáo ngắn nhất ở đây, về giữ lòng trong và yên.', nguon: 'Bản thường tụng, đối chiếu Đạo Tạng (Kanripo KR5c0001).' },
  { ma: 'cuu-kho-kinh', ten: '救苦妙经', hv: 'Cứu Khổ Diệu Kinh', day: '太上洞玄灵宝救苦妙经', gt: 'Kinh Thái Ất Cứu Khổ Thiên Tôn thường tụng trong khoá lễ tối của Đạo giáo.', nguon: 'Bản Đạo Tạng (Kanripo KR5b0058), 泥丸 và vài chữ theo bản tụng.' },
  { ma: 'ho-than-kinh', ten: '太一救苦护身妙经', hv: 'Thái Ất Cứu Khổ Hộ Thân Diệu Kinh', day: '太一救苦护身妙经', gt: 'Kể việc Thái Ất Cứu Khổ Thiên Tôn hoá thân cứu đời, văn xuôi dài hơn.', nguon: 'Bản Đạo Tạng (Kanripo KR5b0035).' },
  { ma: 'cam-ung-thien', ten: '太上感应篇', hv: 'Thái Thượng Cảm Ứng Thiên', day: '太上感应篇', gt: 'Sách khuyên thiện: việc nên làm, việc phải tránh. Rất nhiều chữ khó.', nguon: 'Bản thông dụng, đối chiếu Đạo Tạng (Kanripo KR5f0001).' },
  { ma: 'dao-duc-kinh', ten: '道德经', hv: 'Đạo Đức Kinh', day: '道德经', gt: 'Đủ 81 chương của Lão Tử.', nguon: 'Bản thông dụng theo Vương Bật, đối chiếu Kanripo KR5c0073.' },
  { ma: 'luan-ngu', ten: '论语', hv: 'Luận Ngữ', day: '论语', gt: 'Đủ 20 thiên, 512 đoạn.', nguon: 'Bản chính văn Kanripo KR1h0004, đổi sang chữ giản thể.' },
];

const laHan = c => /\p{Script=Han}/u.test(c);
const tach = l => l.split(' | ').map(x => x.trim());

/* ===== Âm đọc ===== */
// Âm văn ngôn mặc định, khác cách đọc hiện đại hoặc hay bị pinyin-pro đọc sai
const MAC_DINH = { 子: 'zǐ', 地: 'dì', 得: 'dé', 的: 'dì', 着: 'zhuó', 了: 'liǎo', 谁: 'shuí', 都: 'dū', 还: 'huán', 曰: 'yuē', 夫: 'fū', 父: 'fù', 上: 'shàng', 下: 'xià', 头: 'tóu', 不: 'bù', 一: 'yī', 哉: 'zāi', 乎: 'hū', 焉: 'yān', 也: 'yě', 矣: 'yǐ', 耳: 'ěr', 吾: 'wú', 与: 'yǔ', 长: 'cháng', 恶: 'è', 好: 'hǎo', 乐: 'lè', 说: 'shuō', 行: 'xíng', 知: 'zhī', 王: 'wáng', 见: 'jiàn', 亡: 'wáng', 女: 'nǚ', 弟: 'dì', 识: 'shí', 血: 'xuè', 生: 'shēng', 人: 'rén', 明: 'míng', 来: 'lái', 气: 'qì', 友: 'yǒu', 数: 'shù', 食: 'shí', 度: 'dù', 难: 'nán', 相: 'xiāng', 处: 'chǔ', 语: 'yǔ', 衣: 'yī', 中: 'zhōng', 应: 'yìng', 重: 'zhòng', 将: 'jiāng', 降: 'jiàng', 分: 'fēn', 朝: 'cháo', 省: 'xǐng', 为: 'wéi', 正: 'zhèng', 过: 'guò', 教: 'jiào', 空: 'kōng', 量: 'liàng', 乘: 'chéng', 大: 'dà', 裳: 'cháng', 率: 'shuài', 服: 'fú', 爪: 'zhǎo', 钻: 'zuān', 占: 'zhān', 治: 'zhì', 听: 'tīng', 若: 'ruò', 可: 'kě', 名: 'míng', 朴: 'pǔ', 差: 'chā', 当: 'dāng', 少: 'shǎo', 胜: 'shèng', 强: 'qiáng', 几: 'jǐ', 和: 'hé', 奇: 'qí', 藏: 'cáng', 屏: 'bǐng', 殷: 'yīn', 参: 'shēn', 种: 'zhǒng', 吓: 'xià', 车: 'chē', 便: 'biàn', 冠: 'guān', 传: 'chuán', 予: 'yú', 𫐐: 'ní', 𫐄: 'yuè', 䯄: 'guā', 𬶍: 'tuó', 𫄨: 'chī' };
// Âm Hán Việt sửa tay cho chữ thông giả, chữ đa âm và chữ giản thể gộp nhiều chữ. Khoá là "chữ" hoặc "chữ+pinyin"
const HV_KINH = Object.fromEntries('曾:tằng 说yuè:duyệt 大tài:thái 恶wū:ô 有yòu:hựu 斗dǒu:đẩu 斗dòu:đấu 乐yào:nhạo 亡wú:vô 号háo:hào 孙xùn:tốn 遗kuì:quỹ 归kuì:quỹ 知zhì:trí 比bì:tỵ 费bì:bí 被pī:phi 乡xiàng:hướng 陈zhèn:trận 告gù:cốc 齐zī:tư 齐zhāi:trai 适shì:thích 适dí:đích 万:vạn 共gǒng:củng 绳:thằng 绳mǐn:mẫn 宁:ninh 期jī:cơ 貉hé:hạc 切qiē:thiết 诅:trớ 丑:xú 叶:diệp 广:quảng 发fèi:phế 歙:hấp 卷juǎn:quyển 缭:liêu 陶yáo:dao 阴ān:am 谅liáng:lương 莫mù:mộ 杀shài:sái 佛bì:bật 繟:xiển 少shào:thiếu 少shǎo:thiểu 适kuò:quát 秘:bí 洁:khiết 埏:duyên'.split(' ').map(x => x.split(':')));
const doChu = {};
const cachDoc = c => doChu[c] || (doChu[c] = pinyinPro.pinyin(c, { multiple: true, type: 'array' }));
// Tách pinyin của một mục chú giải thành từng âm tiết
function amTiet(tu, py, noi) {
  const cs = [...tu].filter(laHan), theoCach = py.trim().split(/[\s,]+/);
  if (theoCach.length === cs.length) return theoCach;
  const src = [...py.normalize('NFC').replace(/[\s’'-]/g, '')], tran = src.map(bo).join('');
  const thu = (i, k) => {
    if (i === cs.length) return k === src.length ? [] : null;
    for (const d of [...new Set([...cachDoc(cs[i]), MAC_DINH[cs[i]] || ''].filter(Boolean).map(x => bo(x).replace(/v/g, 'ü')))].sort((a, b) => b.length - a.length))
      if (tran.startsWith(d, k)) { const s = thu(i + 1, k + d.length); if (s) return [src.slice(k, k + d.length).join(''), ...s]; }
    return null;
  };
  const a = thu(0, 0);
  if (!a) loi.push(`${noi}: không tách được phiên âm ${tu} (${py})`);
  return a || [];
}
function docChuGiai(s, zh, noi) {
  const han = [...zh].filter(laHan).join(''), sua = [], cg = [];
  for (const m of (s || '').split(/;\s+/).filter(Boolean)) {
    const k = m.match(/^([\p{Script=Han}…、，, ]+?)(\d+)?(?:\s*\(([^)]*)\)([\p{Script=Han}]*))?(?::\s*(.*))?$/su);
    if (!k) { cg.push(['', '', m]); continue; }
    const [, tu, lan, py, duoi, gt] = k;
    const goc = [...tu].filter(laHan).join('');
    if (py) sua.push({ tu: goc, lan: +lan || 0, sy: amTiet(goc, py, noi) });
    if (gt) cg.push([tu.trim() + (duoi || '') + (lan ? ` (lần ${lan})` : ''), py || '', gt]);
    if (py && !han.includes(goc)) loi.push(`${noi}: chú âm "${m}" không có trong đoạn`);
    if (!py && gt && !tu.split(/[…、，, ]+/).some(t => han.includes(t))) lech.push(`${noi}: ${m}`);
  }
  return { sua, cg };
}
const loi = [], lech = [], bang = {};
function phienAm(zh, sua, noi) {
  const cs = [...zh], vt = cs.map((c, i) => laHan(c) ? i : -1).filter(i => i >= 0), han = vt.map(i => cs[i]);
  const may = pinyinPro.pinyin(han.join(''), { type: 'array', toneSandhi: false });
  const sy = han.map((c, i) => MAC_DINH[c] || cachDoc(c)[1] && may.length === han.length && may[i] || cachDoc(c)[0]), nguon = han.map(() => 'máy');
  const xep = sua.filter(s => s.sy.length).sort((a, b) => !!a.lan - !!b.lan || a.tu.length - b.tu.length);   // cụm dài và lần cụ thể ghi đè sau
  for (const s of xep) {
    const t = [...s.tu]; let n = 0;
    for (let i = 0; i + t.length <= han.length; i++) if (t.every((c, k) => han[i + k] === c) && (!s.lan || ++n === s.lan)) t.forEach((_, k) => { sy[i + k] = s.sy[k]; nguon[i + k] = 'chú'; });
    if (s.lan && n < s.lan) loi.push(`${noi}: ${s.tu} không có lần thứ ${s.lan}`);
  }
  // Họ Tăng trong tên người: 曾子, 曾晳 đọc zēng, không phải céng (từng)
  han.forEach((c, i) => { if (c === '曾' && nguon[i] === 'máy' && /[子晳]/.test(han[i + 1] || '')) { sy[i] = 'zēng'; } });
  // Biến điệu của 不 và 一, chỉ trong cùng một nhịp (không qua dấu câu)
  han.forEach((c, i) => {
    const lien = i + 1 < han.length && vt[i + 1] === vt[i] + 1, sau = lien ? thanhCua(sy[i + 1]) : 0;
    if (c === '不' && nguon[i] === 'máy') sy[i] = sau === 4 ? 'bú' : 'bù';
    if (c === '一' && nguon[i] === 'máy' && lien && !/[第十其三二九正太抱得闻问]/.test(han[i - 1] || '') && !/[二三四五六七八九十曰者]/.test(han[i + 1]) && !(han[i + 1] === '生' && han[i + 2] === '二')) sy[i] = sau === 4 ? 'yí' : 'yì';
    if (cachDoc(c).length > 1) { const k = c + ' ' + sy[i], b = bang[k] = bang[k] || []; b.push([noi, han.slice(Math.max(0, i - 3), i).join('') + '[' + c + ']' + han.slice(i + 1, i + 4).join(''), nguon[i]]); }
  });
  return sy;
}

/* ===== Chia câu để nói: 6 đến 16 chữ, cắt ở dấu câu ===== */
function chiaCau(zh) {
  const ve = zh.match(/[^，。？！；：、]*[，。？！；：、]+[”’》]*|[^，。？！；：、]+$/g), ra = [];
  const dem = s => [...s].filter(laHan).length, manh = s => /[。？！；][”’》]*$/.test(s);
  let nay = '';
  for (const v of ve) {
    if (nay && (dem(nay) + dem(v) > 16 || (manh(nay) && dem(nay) >= 6))) { ra.push(nay); nay = ''; }
    nay += v;
  }
  if (nay) { if (ra.length && dem(nay) < 4 && dem(ra[ra.length - 1]) + dem(nay) <= 18) ra[ra.length - 1] += nay; else ra.push(nay); }
  return ra;
}

/* ===== Đọc nguồn, ghi dữ liệu ===== */
const goc = new Map(fs.readFileSync(path.join(NGUON, 'luan-ngu-goc.txt'), 'utf8').split('\n').filter(l => /^\d/.test(l)).map(tach));
fs.mkdirSync(RA, { recursive: true });
const mucLuc = [], thieuHV = new Set(), tatCa = new Set();
for (const K of KINH) {
  const chuong = [], doan = [];
  for (const l of fs.readFileSync(path.join(NGUON, K.ma + '.txt'), 'utf8').split('\n')) {
    if (l.startsWith('## ')) { const [ten, hv] = tach(l.slice(3)); chuong.push([ten.replace(/^\d+\s*/, ''), hv || '']); continue; }
    if (!/^\d/.test(l)) continue;
    const o = tach(l);
    if (K.ma === 'luan-ngu') { if (!goc.has(o[0])) throw new Error('Luận Ngữ thiếu ' + o[0]); o.splice(1, 0, goc.get(o[0])); }
    if (o.length < 3 || o.length > 4) throw new Error(`${K.ma} ${o[0]}: sai số cột`);
    const [so, zh, nghia, chu] = o, noi = K.ma + ' ' + so, { sua, cg } = docChuGiai(chu, zh, noi);
    const sy = phienAm(zh, sua, noi), hv = [], han = [...zh].filter(laHan); let i = 0;
    for (const c of zh) if (laHan(c)) { tatCa.add(c); const h = c === '曾' && /[子晳]/.test(han[i + 1] || '') ? 'tăng' : HV_KINH[c + sy[i]] || HV_KINH[c] || hanViet1(c, sy[i]); i++; if (!h) thieuHV.add(c + ' ' + sy[i - 1]); hv.push(h || '?'); }
    let k = 0;
    const cau = chiaCau(zh).map(z => { const n = [...z].filter(laHan).length, r = [z, sy.slice(k, k + n).join(' '), hv.slice(k, k + n).join(' ')]; k += n; return r; });
    if (k !== sy.length || cau.map(x => x[0]).join('') !== zh) throw new Error(noi + ': chia câu lệch');
    doan.push([so, Math.max(0, chuong.length - 1), cau, nghia, cg]);
  }
  if (K.ma === 'luan-ngu' && doan.length !== goc.size) throw new Error('Luận Ngữ thiếu đoạn');
  const soChu = doan.reduce((n, d) => n + d[2].reduce((m, c) => m + c[1].split(' ').length, 0), 0);
  fs.writeFileSync(path.join(RA, K.ma + '.js'), `// Tạo tự động bằng cong-cu/tao-kinh.js, đừng sửa tay\nnapKinh(${JSON.stringify(K.ma)},${JSON.stringify({ chuong, doan })});\n`);
  mucLuc.push({ ...K, doan: doan.length, chu: soChu });
}
if (loi.length) { console.error('LỖI CẦN SỬA:\n' + loi.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(RA, 'muc-luc.js'), `// Tạo tự động bằng cong-cu/tao-kinh.js, đừng sửa tay\nwindow.KINH_DS=${JSON.stringify(mucLuc)};\n`);
console.log(mucLuc.map(k => `${k.hv}: ${k.doan} đoạn, ${k.chu} chữ`).join('\n'), '\nchữ khác nhau', tatCa.size, 'thiếu nét', [...tatCa].filter(c => !fs.existsSync(path.join(__dirname, '../lib/net', c + '.json'))).length);
if (thieuHV.size) console.log('Thiếu âm Hán Việt:', [...thieuHV].join(', '));
if (lech.length) console.log('Chú giải không khớp chữ trong đoạn:\n' + lech.join('\n'));
if (process.argv.includes('--soat')) for (const k of Object.keys(bang).sort()) console.log(k, bang[k].length, bang[k].map(x => (x[2] === 'chú' ? '' : '*') + x[0].replace(/^(.).*?-?(.).* /, '$1') + x[1]).join(' '));
module.exports = { tatCa };

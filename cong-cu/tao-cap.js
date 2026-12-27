// Tạo ../cap/hsk2.js … hsk7-9.js và ../cap/muc-luc.js (HSK1 nằm riêng trong du-lieu.js, tạo bằng tao-du-lieu.js).
// Nguồn: hsk-tu.tsv, hsk-chu.tsv (đề cương chính thức), tu-2/3.txt, nghia-4…7-9.txt, ngu-phap-2…7-9.txt, giong.txt.
// Chạy: node cong-cu/tao-cap.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const pinyinPro = require('../lib/pinyin-pro.js');
const { maHinh } = require('./hinh.js');
const { doc, CAP, docTuGoc, docChuGoc } = require('./cap.js');
const HV = JSON.parse(fs.readFileSync(path.join(__dirname, '../lib/han-viet.json'), 'utf8'));
const RA = path.join(__dirname, '../cap');
fs.mkdirSync(RA, { recursive: true });

const laHan = c => /[\u4e00-\u9fff]/.test(c);
const bo = p => p.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC');
const DAU = { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 };
const thanhCua = s => { for (const c of s.normalize('NFD')) if (DAU[c]) return DAU[c]; return 5; };
// 儿 uốn lưỡi nhập vào âm trước. Phải giống chỗ bỏ 儿 trong Noi.chuanHoa (noi.js).
const UON = /([哪这那点条玩孩会块天活伙偷特棍盹头哨伴谱准闷远缘意眼劲法事])儿(?![子童女科])/g;
const boUon = w => w.replace(UON, '$1');

/* ===== Tách phiên âm chính thức thành từng âm tiết ===== */
const doChu = {};
const cachDoc = c => doChu[c] || (doChu[c] = [...new Set(pinyinPro.pinyin(c, { multiple: true, type: 'array', toneType: 'none' }).map(x => x.replace(/v/g, 'ü')))].sort((a, b) => b.length - a.length));
const THEM_DOC = { 儿: ['r'], 不: ['bu'], 哦: ['o'], 嗯: ['n', 'ng', 'en'], 吧: ['ba'] };
function amTiet(w, py) {
  const src = [...py.normalize('NFC').toLowerCase().replace(/[\s’'·-]/g, '')], tran = src.map(bo).join(''), cs = [...w];
  const thu = (i, k) => {
    if (i === cs.length) return k === src.length ? [] : null;
    for (const d of [...cachDoc(cs[i]), ...(THEM_DOC[cs[i]] || [])]) {
      if (!tran.startsWith(d, k)) continue;
      const sau = thu(i + 1, k + d.length);
      if (sau) return [src.slice(k, k + d.length).join(''), ...sau];
    }
    return null;
  };
  const a = thu(0, 0);
  if (!a) throw new Error('Không tách được phiên âm: ' + w + ' ' + py);
  const out = [];
  a.forEach((s, i) => { if (cs[i] === '儿' && s === 'r') out[out.length - 1] += 'r'; else out.push(s); });
  if (out.length !== [...boUon(w)].length) throw new Error('Lệch âm tiết, xem lại UON: ' + w + ' ' + py);
  return out;
}
// Âm Hán Việt theo đúng âm đọc của từ
const HV_SUA = { 离: 'ly', 着: 'trước', 痹: 'tý', 妈: 'ma', 儿: 'nhi', 喝: 'hát', 听: 'thính', 冷: 'lãnh', 觉: 'giác', 姐: 'tỷ', 几: 'kỷ', 去: 'khứ', 哪: 'na', 读: 'độc', 子: 'tử', 正: 'chính', 司: 'ti' };
function hanViet1(c, sy) {
  if (HV_SUA[c]) return HV_SUA[c];
  const e = HV[c]; if (!e) return '';
  const k = bo(sy || '').replace(/ü/g, 'u:') + thanhCua(sy || '');
  return (e[k] || e['*'] || Object.values(e)[0] || '').split('/')[0];
}
function hanViet(w, sy) { let i = -1; const b = boUon(w); return [...b].map(c => hanViet1(c, sy[++i])).join(' ').replace(/\s+/g, ' ').trim(); }

/* ===== Phiên âm câu ===== */
const NHE = { 子: /[包饺桌椅杯孩儿房鼻裤裙帽儿盒瓶筷]/, 西: /东/, 友: /朋/, 字: /名/, 谢: /谢/, 上: /[晚早]/, 边: /[外前后里]/, 个: /./, 么: /./, 们: /./ };
// Chữ đa âm mà pinyin-pro hay đọc sai trong câu: [mẫu trước, chữ, mẫu sau, âm đọc]. Xét từ trên xuống, dòng đầu khớp thì dùng.
const DA_AM = [
  [/[一两三四五六七八九十几这那每半百船]$/, '只', null, 'zhī'], [null, '只', null, 'zhǐ'],
  [null, '谁', null, 'shéi'],
  [/[获取赢值难所]$|不可多$|之不$|生$/, '得', null, 'dé'], [null, '得', /^[到奖意知益失]/, 'dé'],
  [/(^|[，。！？、你是])$/, '得', /^了/, 'dé'], [/不$/, '得', /^(不|了|随|已|入)/, 'dé'],
  [/([也都我你他们就总还必非]|是人|结的人|考试)$/, '得', null, 'děi'], [null, '得', null, 'de'],
  [/(大|当|各|工作|生|产|草|场|(^|[^一两三几])本|外|空)$/, '地', null, 'dì'], [null, '地', /^[铁方球区上下点图址面震理位暖步道]/, 'dì'], [null, '地', null, 'de'],
  [null, '教', /^[我你他她们中便]/, 'jiāo'], [null, '种', /^[着了植地花树菜]/, 'zhòng'],
  [/[有没抽]$/, '空', /^([就来，。了]|$)/, 'kòng'], [/那$/, '倒', /^[也是]/, 'dào'],
  [null, '长', /^得/, 'zhǎng'], [/[虚组]$/, '长', null, 'zhǎng'], [/钱$/, '还', /^[给了]/, 'huán'],
  [null, '卷', /^胶/, 'juǎn'], [/怎么$/, '着', null, 'zhe'], [/穿$/, '着', null, 'zhe'], [null, '都', /^会/, 'dōu'],
];
function docDaAm(goc, i) {
  const truoc = goc.slice(0, i).join(''), sau = goc.slice(i + 1).join('');
  const d = DA_AM.find(([a, c, b]) => c === goc[i] && (!a || a.test(truoc)) && (!b || b.test(sau)));
  return d && d[3];
}
function pyCau(zh) {
  const a = pinyinPro.pinyin(zh, { type: 'all', toneSandhi: true }).filter(x => x.isZh), out = [];
  const goc = [...zh], viTri = goc.map((c, i) => [c, i]).filter(([c]) => laHan(c)), bi = boUon(zh);
  const uon = new Set(); { let lech = 0, j = 0; goc.forEach((c, i) => { if ([...bi][j] === c) j++; else uon.add(i); }); }
  a.forEach((x, n) => {
    const c = x.origin, i = viTri[n][1], truoc = i ? goc[i - 1] : '';
    let p = x.pinyin;
    if (uon.has(i)) { out[out.length - 1] += 'r'; return; }
    p = docDaAm(goc, i) || p;
    if (NHE[c] && truoc && laHan(truoc) && NHE[c].test(truoc)) p = bo(p);
    out.push(p);
  });
  return out;
}

/* ===== Đọc HSK1 để biết từ, chữ đã học ===== */
const cua = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../du-lieu.js'), 'utf8'), cua);
const H1 = cua.window.HSK1;
const daCoTu = new Map(H1.TU.map(t => [t.w, 1]));   // chữ viết → đã dùng làm id
const daCoChu = new Set(H1.CHU);
const chuDon = {};   // chữ → [{py, nghia}] khi chữ tự nó là một từ
const vdChu = {};    // chữ → [[từ, nghĩa]] theo thứ tự cấp
const thongTin = {}; // chữ → {py, ng, w}
function ghiNhan(t) {
  const cs = [...boUon(t.w)];
  if (cs.length === 1) (chuDon[t.w] = chuDon[t.w] || []).push({ py: t.sy[0], nghia: t.nghia });
  cs.forEach((c, i) => {
    if (cs.length > 1 && cs.length <= 4) { const v = vdChu[c] = vdChu[c] || []; if (v.length < 4 && !v.some(x => x[0] === t.w)) v.push([t.w, gon(t.nghia)]); }
    if (cs.length === 1 && !(thongTin[c] && thongTin[c].don)) thongTin[c] = { py: t.sy[0], ng: gon(t.nghia), w: t.w, don: 1 };
    else if (!thongTin[c]) thongTin[c] = { py: t.sy[i], ng: `trong ${t.w}: ${gon(t.nghia)}`, w: t.w };
  });
}
function gon(n) { return n.split(';')[0].replace(/\s*\([^)]*\)/g, '').trim() || n; }

// Dạy pinyin-pro cách đọc chính thức của mọi từ nhiều chữ, để câu ví dụ đọc đúng chữ đa âm và thanh nhẹ
const TUC = {}, SY = new Map();
for (const c of CAP) for (const t of docTuGoc(c)) {
  if (c !== '1') SY.set(t, amTiet(t.w, t.py));
  if (c === '1' || [...t.w].length < 2 || boUon(t.w) !== t.w) continue;
  TUC[t.w] = SY.get(t).join(' ');
}
pinyinPro.customPinyin(TUC);
H1.TU.forEach(ghiNhan);

/* ===== Chia bài HSK4 trở lên: gom từ cùng chữ ("họ chữ"), chữ sinh nhiều từ học trước ===== */
const SO_BAI = { 4: 50, 5: 80, 6: 90, '7-9': 280 };
function chiaBai(ds, soBai) {
  const chua = new Set(ds), dem = {};
  const chuCua = t => [...new Set(boUon(t.w))];
  for (const t of ds) for (const c of chuCua(t)) dem[c] = (dem[c] || 0) + 1;
  const ho = [];
  for (;;) {
    let nhat = null, n = 1;
    for (const c in dem) if (dem[c] > n) { n = dem[c]; nhat = c; }
    if (!nhat) break;
    const nhom = [...chua].filter(t => chuCua(t).includes(nhat));
    for (const t of nhom) { chua.delete(t); for (const c of chuCua(t)) dem[c]--; }
    // từ một chữ đứng đầu họ, rồi từ ngắn trước
    nhom.sort((a, b) => [...a.w].length - [...b.w].length);
    for (let i = 0; i < nhom.length; i += 10) ho.push({ c: nhat, tu: nhom.slice(i, i + 10) });
  }
  const le = [...chua], bai = Array.from({ length: soBai }, () => ({ chu: [], tu: [] }));
  // mỗi bài có một ít từ lẻ (không cùng chữ với từ nào khác trong cấp), còn lại là các họ chữ
  const co = i => Math.floor((i + 1) * ds.length / soBai) - Math.floor(i * ds.length / soBai);
  const leBai = i => Math.floor((i + 1) * le.length / soBai) - Math.floor(i * le.length / soBai);
  const hang = ho.slice();
  bai.forEach((b, i) => {
    let cho = co(i) - leBai(i);
    while (cho > 0 && hang.length) {
      let k = hang.findIndex(h => h.tu.length <= cho);
      if (k < 0) { k = 0; const h = hang[0]; b.tu.push(...h.tu.splice(0, cho)); if (!b.chu.includes(h.c)) b.chu.push(h.c); cho = 0; break; }
      const [h] = hang.splice(k, 1);
      b.tu.push(...h.tu); if (!b.chu.includes(h.c)) b.chu.push(h.c); cho -= h.tu.length;
    }
    b.tu.push(...le.splice(0, leBai(i) + Math.max(0, cho)));
  });
  const du = [...hang.flatMap(h => h.tu), ...le]; if (du.length) bai[soBai - 1].tu.push(...du);
  return bai;
}

const GIONG = doc('giong.txt').split('\n').filter(l => l && !l.startsWith('#')).map(l => [...new Set(l)]);
const MUC_LUC = [{ ma: '1', ten: 'HSK1', tu: H1.TU.length, bai: H1.BAI.length, chu: H1.CHU.length, cau: H1.NP.reduce((a, n) => a + n.cau.length, 0) }];
const DAU_TEP = '// Tạo tự động bởi cong-cu/tao-cap.js. Đừng sửa tay: sửa tệp nguồn trong cong-cu/ rồi chạy lại.\n';

for (const cap of CAP.slice(1)) {
  const goc = docTuGoc(cap), theoKhoa = new Map();
  for (const t of goc) { theoKhoa.set(t.khoa, t); theoKhoa.set(`${t.w}(${t.py})`, theoKhoa.get(`${t.w}(${t.py})`) || t); }
  const BAI = [], TU = [];
  const them = (t, nghia, bai, hinh, canh) => {
    let id = t.w; const n = daCoTu.get(t.w) || 0;
    if (n) { id = t.w + '#' + cap; for (let k = 98; TU.some(x => (x.id || x.w) === id); k++) id = t.w + '#' + cap + String.fromCharCode(k); }
    daCoTu.set(t.w, n + 1);
    const sy = SY.get(t), o = { w: t.w, py: t.py, nghia, bai, hv: hanViet(t.w, sy), sy };
    if (id !== t.w) o.id = id;
    if (hinh) o.hinh = hinh;
    if (canh) o.canh = canh;
    // Chữ đứng một mình mà có nhiều âm: máy đọc âm thường gặp nhất, thẻ từ cần báo trước
    if (o.sy && o.sy.length === 1 && pinyinPro.pinyin(o.w, { toneType: 'symbol' }) !== o.sy[0]) o.am = 1;
    TU.push(o);
  };
  if (cap === '2' || cap === '3') {
    let bai = 0;
    for (const l of doc(`tu-${cap}.txt`).split('\n')) {
      const m = l.match(/^# (\d+)\|(.*)/);
      if (m) { bai = +m[1]; BAI.push({ so: bai, ten: m[2] }); continue; }
      if (!l.trim() || l.startsWith('#')) continue;
      const [khoa, nghia, e, canh] = l.split('|'), t = theoKhoa.get(khoa);
      if (!t) throw new Error(`HSK${cap}: không có trong đề cương: ` + khoa);
      const hinh = e.trim().split(/\s+/).map(maHinh);
      for (const h of hinh) if (!fs.existsSync(path.join(__dirname, '../hinh', h + '.svg'))) throw new Error('Thiếu hinh/' + h + '.svg (chạy chep-tai-nguyen.js): ' + khoa);
      them(t, nghia, bai, hinh, canh);
    }
  } else {
    const nghia = Object.fromEntries(doc(`nghia-${cap}.txt`).split('\n').filter(l => l && !l.startsWith('#')).map(l => { const i = l.indexOf('|'); return [l.slice(0, i), l.slice(i + 1)]; }));
    chiaBai(goc, SO_BAI[cap]).forEach((b, i) => {
      // tên bài: các họ chữ chính, kèm âm Hán Việt
      const ten = b.chu.slice(0, 3).map(c => { const t = b.tu.find(t => t.w.includes(c)), k = [...boUon(t.w)].indexOf(c); return c + ' ' + hanViet1(c, SY.get(t)[k]); }).join(' · ') || b.tu.slice(0, 3).map(t => t.w).join(' · ');
      BAI.push({ so: i + 1, ten: b.chu.length ? 'Họ chữ ' + ten : ten });
      for (const t of b.tu) { if (!nghia[t.khoa] || nghia[t.khoa] === '?') throw new Error('Thiếu nghĩa: ' + t.khoa); them(t, nghia[t.khoa], i + 1); }
    });
  }
  if (TU.length !== goc.length) throw new Error(`HSK${cap}: ${TU.length} từ, đề cương ${goc.length}`);
  TU.forEach(ghiNhan);

  const NP = [];
  for (const l of doc(`ngu-phap-${cap}.txt`).split('\n')) {
    if (!l.trim() || (l.startsWith('#') && !l.startsWith('## '))) continue;
    if (l.startsWith('## ')) { const [so, ten, ct, gt] = l.slice(3).split('|'); if (!BAI[so - 1]) throw new Error('Sai số bài: ' + l); NP.push({ bai: +so, ten, ct, gt, cau: [] }); continue; }
    const [zh, vi] = l.split('|'), sy = pyCau(zh);
    if (sy.length !== [...boUon(zh)].filter(laHan).length) throw new Error('Lệch âm tiết: ' + zh + ' / ' + sy.join(' '));
    NP[NP.length - 1].cau.push({ zh, vi, py: sy.join(' '), sy });
  }

  // Chữ mới của cấp: chữ chính thức và chữ có trong từ, trừ chữ đã gặp ở cấp dưới
  const CHU = [...new Set([...docChuGoc(cap), ...TU.flatMap(t => [...t.w])])].filter(c => laHan(c) && !daCoChu.has(c));
  CHU.forEach(c => daCoChu.add(c));
  const giong = GIONG.map(g => g.filter(c => daCoChu.has(c) && thongTin[c])).filter(g => g.length >= 2 && g.some(c => CHU.includes(c)));
  const TT = {}; for (const c of new Set(giong.flat())) { const { py, ng, w } = thongTin[c]; TT[c] = [py, ng, w]; }
  // Gợi ý ghép nghĩa cho từ chưa có cảnh nhớ: nghĩa của chữ khi đứng riêng, hoặc từ quen có chữ đó
  const GHEP = {};
  for (const t of TU) if (!t.canh) for (const c of boUon(t.w)) if (!GHEP[c]) {
    const d = (chuDon[c] || [])[0];
    GHEP[c] = [d ? gon(d.nghia) : '', (vdChu[c] || []).slice(0, 3)];
  }
  const du = { BAI, TU, NP, CHU, GIONG: giong.map(g => g.join('')), TT, GHEP };
  fs.writeFileSync(path.join(RA, `hsk${cap}.js`), DAU_TEP + `napCap(${JSON.stringify(cap)}, ${JSON.stringify(du)});\n`);
  MUC_LUC.push({ ma: cap, ten: cap === '7-9' ? 'HSK7–9' : 'HSK' + cap, tu: TU.length, bai: BAI.length, chu: CHU.length, cau: new Set(NP.flatMap(n => n.cau.map(c => c.zh))).size });
  console.log('HSK' + cap, 'từ', TU.length, 'bài', BAI.length, 'ngữ pháp', NP.length, 'câu', NP.reduce((a, n) => a + n.cau.length, 0), 'chữ mới', CHU.length, 'nhóm giống', giong.length, 'thiếu Hán Việt', TU.filter(t => t.hv.split(' ').length !== t.sy.length).map(t => t.w).join(' '));
}
fs.writeFileSync(path.join(RA, 'muc-luc.js'), DAU_TEP + `window.CAP_HSK = ${JSON.stringify(MUC_LUC)};\n`);

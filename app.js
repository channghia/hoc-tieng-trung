// Luyện nói tiếng Trung HSK1 đến HSK7–9: học từ và ngữ pháp bằng cách nói to, ôn cách quãng, phân biệt mặt chữ giản thể.
const $ = id => document.getElementById(id);
const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ghiNK = (loai, nd, ct) => window.NhatKy && NhatKy.ghi(loai, nd, ct);

/* ================= Dữ liệu tra cứu ================= */
const { TU, CAU, chuCuaTu } = Cap;                                  // của mọi cấp đã tải; TU tra theo id từ
let D = Cap.DL['1'];                                                // dữ liệu cấp đang chọn
const tuCuaBai = so => D.tuBai[so] || [];
const npCuaBai = so => D.npBai[so] || [];
const cauCuaBai = so => npCuaBai(so).flatMap(n => n.cau);
const mucTu = t => ({ zh: t.w, sy: t.sy, chu: chuCuaTu(t) });
const mucCau = c => ({ zh: c.zh, sy: c.sy });
const mucCuaThe = id => id[0] === 'c' ? CAU[id.slice(2)] : TU[id.slice(2)];   // từ hoặc câu của một thẻ ôn

/* ================= Lưu tiến độ (trên máy) ================= */
const doc = (k, md) => { try { return JSON.parse(localStorage.getItem(k)) || md; } catch (_) { return md; } };
const THE = doc('hsk1.the', {});   // id → { h: hộp (0–6), han: lúc đến hạn ôn, l: số lần, d: số lần đúng, c: cấp (không có = HSK1) }
const DIEM = doc('hsk1.diem', {}); // id → điểm nói theo cao nhất
const luu = () => { localStorage.setItem('hsk1.the', JSON.stringify(THE)); localStorage.setItem('hsk1.diem', JSON.stringify(DIEM)); };
// Ôn cách quãng kiểu hộp Leitner: nói đúng thì lên hộp, giãn lịch ôn; sai thì về hộp 1, ôn lại ngay hôm nay
const KHOANG = [0, 1, 2, 4, 7, 15, 30]; // ngày
const NGAY = 864e5;
function ghiThe(id, dung, goiY) {
  const t = THE[id] || (THE[id] = { h: 0, l: 0, d: 0 }), m = mucCuaThe(id);
  if (m && m.cap !== '1') t.c = m.cap;
  t.l++;
  if (dung) { t.d++; t.h = goiY ? Math.max(1, t.h) : Math.min(6, t.h + 1); t.han = Date.now() + (goiY ? 1 : KHOANG[t.h]) * NGAY; }
  else { t.h = 1; t.han = Date.now(); }
  luu();
}
const cuoiNgay = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return +d; };
const denHan = () => Object.entries(THE).filter(([id, t]) => t.h >= 1 && t.han <= cuoiNgay() && mucCuaThe(id)).sort((a, b) => a[1].han - b[1].han).map(([id]) => id);
const daNho = id => THE[id] && THE[id].h >= 2;
const daHoc = id => THE[id] && THE[id].h >= 1;
const soTuHoc = ma => Object.keys(THE).filter(id => id[0] === 'n' && THE[id].h >= 1 && (THE[id].c || '1') === ma).length;
function capNhatSoOn() { const n = denHan().length; $('soOn').textContent = n ? (n > 99 ? '99+' : n) : ''; }

/* ================= Khung trang ================= */
let man = { t: 'bai' };
const lichSu = [];
function di(m, giuLichSu = true) {
  if (Noi.dangNghe()) Noi.dung();
  if (giuLichSu) lichSu.push(man);
  man = m; ve(); scrollTo(0, 0);
}
$('lui').onclick = () => { if (Noi.dangNghe()) Noi.dung(); man = lichSu.pop() || { t: 'bai' }; ve(); scrollTo(0, 0); };
$('tab').onclick = e => { const b = e.target.closest('button'); if (!b) return; lichSu.length = 0; di({ t: b.dataset.t }, false); };
$('toc').onclick = () => { Noi.cham(!Noi.cham()); $('toc').setAttribute('aria-pressed', Noi.cham()); };
$('toc').setAttribute('aria-pressed', Noi.cham());
function tieuDe(chinh, phu) { $('tieuDe').innerHTML = esc(chinh) + (phu ? `<small>${esc(phu)}</small>` : ''); }

function ve() {
  const tab = man.t.startsWith('kinh') ? 'bai' : man.t === 'hoc' || man.t === 'luyen' || man.t === 'chon' ? (man.tu || 'bai') : man.t;
  [...$('tab').children].forEach(b => b.toggleAttribute('aria-current', b.dataset.t === tab));
  $('lui').classList.toggle('an', !lichSu.length);
  capNhatSoOn();
  const nd = $('noiDung');
  if (man.t === 'bai') veDanhSachBai(nd);
  else if (man.t === 'hoc') veBai(nd);
  else if (man.t === 'on') veOn(nd);
  else if (man.t === 'chu') veChu(nd);
  else if (man.t === 'luyen') veLuyen(nd);
  else if (man.t === 'chon') veChon(nd);
  else if (man.t === 'phat') vePhatAm(nd);
  else if (man.t.startsWith('kinh')) Kinh.ve(nd);
}

function canhBao() {
  const ds = [];
  if (!Noi.coNhanDang) ds.push('Trình duyệt này không có nhận dạng giọng nói, nên máy chỉ chấm được thanh điệu; phần đúng từ bạn tự chấm. Dùng Safari trên iPhone hoặc Chrome để được chấm đủ.');
  if (Noi.thieuGiong()) ds.push('Máy chưa có giọng đọc tiếng Trung. Cài trong Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Trung (Trung Quốc đại lục).');
  return ds.length ? `<div class="meo" id="canhBao">${ds.join('<br>')}</div>` : '';
}

/* ================= Chọn cấp, danh sách bài ================= */
async function chonCap(ma) {
  if (!Cap.DL[ma]) $('noiDung').innerHTML = `<div class="the trong">Đang tải ${esc(Cap.ten(ma))}…</div>`;
  try { D = await Cap.tai(ma); localStorage.setItem('hsk.cap', ma); }
  catch (e) { $('noiDung').innerHTML = `<div class="the trong">${esc(e.message)}. Kiểm tra mạng rồi thử lại.<br><button class="chinh" id="veLai" style="margin-top:10px">Quay lại</button></div>`; $('veLai').onclick = ve; return; }
  ve();
}
const nhomMo = {};   // cấp → các nhóm bài đang mở
function htmlBai(b) {
  const ts = tuCuaBai(b.so), h = ts.filter(t => daHoc('n:' + t.id)).length, np = npCuaBai(b.so).length;
  return `<div class="the bai" data-so="${b.so}">
    <div class="so${h === ts.length ? ' xong' : ''}">${h === ts.length ? '✓' : b.so}</div>
    <div class="nd"><b>Bài ${b.so}: ${esc(b.ten)}</b><small>${ts.length} từ${np ? ` · ${np} mẫu câu` : ''} · đã nói được ${h}/${ts.length} từ</small>
    <div class="thanh"><i style="width:${100 * h / ts.length}%"></i></div></div>
    <div class="vd zh">${ts.slice(0, 3).map(t => t.w).join(' ')}</div></div>`;
}
function veDanhSachBai(nd) {
  const C = Cap.DS.find(c => c.ma === D.ma);
  tieuDe(C.ten + ' · Luyện nói', 'Nói to để nhớ từ và ngữ pháp');
  const tuNho = D.TU.filter(t => daNho('n:' + t.id)).length, tuHoc = D.TU.filter(t => daHoc('n:' + t.id)).length;
  const cau = new Set(D.NP.flatMap(n => n.cau.map(c => c.zh))), cauHoc = [...cau].filter(z => daHoc('c:' + z)).length;
  const chuDoc = new Set(D.TU.filter(t => daHoc('m:' + t.id)).flatMap(t => [...t.w])), chuHoc = D.CHU.filter(c => chuDoc.has(c)).length;
  // Cấp nhiều bài thì gập theo nhóm 10 bài, mở sẵn nhóm có bài đang học dở
  let ds;
  if (D.BAI.length <= 25) ds = D.BAI.map(htmlBai).join('');
  else {
    const dangHoc = D.BAI.findIndex(b => tuCuaBai(b.so).some(t => !daHoc('n:' + t.id)));
    const mo = nhomMo[D.ma] = nhomMo[D.ma] || new Set([Math.max(0, Math.floor(dangHoc / 10))]);
    ds = '';
    for (let i = 0; i < D.BAI.length; i += 10) {
      const bs = D.BAI.slice(i, i + 10), ts = bs.flatMap(b => tuCuaBai(b.so)), h = ts.filter(t => daHoc('n:' + t.id)).length;
      ds += `<details class="nhomBai" data-n="${i / 10}"${mo.has(i / 10) ? ' open' : ''}><summary>Bài ${bs[0].so} đến ${bs[bs.length - 1].so}<small>đã nói được ${h}/${ts.length} từ</small></summary>${bs.map(htmlBai).join('')}</details>`;
    }
  }
  nd.innerHTML = canhBao() + `
    <div id="chonCap" role="group" aria-label="Chọn cấp HSK">${Cap.DS.map(c => { const h = soTuHoc(c.ma); return `<button data-cap="${c.ma}"${c.ma === D.ma ? ' aria-current="true"' : ''}>${c.ten}<small>${h}/${c.tu.toLocaleString('vi-VN')} từ</small><div class="thanh"><i style="width:${100 * h / c.tu}%"></i></div></button>`; }).join('')}<button id="vaoKinh">🎓 Tốt nghiệp<small>${Kinh.daDoc()}/${Kinh.tongDoan} đoạn</small><div class="thanh"><i style="width:${100 * Kinh.daDoc() / Kinh.tongDoan}%"></i></div></button></div>
    <div class="tong">
      <div><b>${tuHoc}<small>/${D.TU.length}</small></b><small>từ đã nói được</small></div>
      <div><b>${cauHoc}<small>/${cau.size}</small></b><small>câu mẫu đã nói</small></div>
      <div><b>${chuHoc}<small>/${D.CHU.length}</small></b><small>chữ ${D.ma === '1' ? '' : 'mới '}đã đọc được</small></div>
    </div>
    ${tuNho ? `<div class="meo">Đã nhớ chắc (ôn đúng từ 2 lần trở lên): <b>${tuNho}</b> từ.</div>` : D.ma === '1' ? `<div class="meo"><b>Cách học:</b> mỗi bài có 4 bước. <b>Từ mới</b>: nghe và nói theo. <b>Nhớ từ</b>: thấy nghĩa tiếng Việt, tự nói ra tiếng Trung. <b>Mẫu câu</b>: nói theo rồi tự nói câu từ nghĩa tiếng Việt. <b>Mặt chữ</b>: chọn đúng chữ giữa các chữ trông giống nhau, nhìn chữ đọc to. Sau đó vào <b>Ôn tập</b> mỗi ngày.</div>`
      : D.BAI.length > 25 ? `<div class="meo"><b>${C.ten}</b> xếp theo <b>họ chữ</b>: những từ cùng chứa một chữ học chung một bài, chữ sinh nhiều từ học trước. Biết nghĩa chữ gốc thì đoán được nghĩa từ mới.</div>` : ''}
    ${ds}
    <p class="trong" style="padding:10px;font-size:13px">Danh sách ${D.TU.length.toLocaleString('vi-VN')} từ, chữ và câu ví dụ theo đề cương HSK 3.0 ${D.ma === '7-9' ? 'cấp 7 đến 9 (đề cương gộp chung ba cấp này)' : 'cấp ' + D.ma} (2025) của Trung tâm Hợp tác Giáo dục Ngôn ngữ Trung Quốc. Tiến độ lưu trên máy này.</p>`;
  nd.querySelectorAll('[data-cap]').forEach(el => el.onclick = () => chonCap(el.dataset.cap));
  $('vaoKinh').onclick = () => di({ t: 'kinh' });
  nd.querySelectorAll('.nhomBai').forEach(el => el.ontoggle = () => nhomMo[D.ma][el.open ? 'add' : 'delete'](+el.dataset.n));
  nd.querySelectorAll('.bai').forEach(el => el.onclick = () => di({ t: 'hoc', so: +el.dataset.so, buoc: 'tu' }));
}

/* ================= Một bài ================= */
const BUOC = [['tu', 'Từ mới'], ['nho', 'Nhớ từ'], ['cau', 'Mẫu câu'], ['mat', 'Mặt chữ']];
function nutMic(id) { const d = DIEM[id]; return `<button class="mic" aria-label="Nói theo và chấm">${MIC}${d != null ? `<span class="d${d < 70 ? ' thap' : ''}">${d}</span>` : ''}</button>`; }
function veBai(nd) {
  const b = D.BAI.find(x => x.so === man.so), ts = tuCuaBai(b.so);
  tieuDe('Bài ' + b.so + ': ' + b.ten, Cap.ten(D.ma) + ' · ' + ts.length + ' từ' + (npCuaBai(b.so).length ? ' · ' + npCuaBai(b.so).length + ' mẫu câu' : ''));
  const buoc = BUOC.filter(([k]) => k !== 'cau' || npCuaBai(b.so).length);
  let h = `<div id="buoc" style="grid-template-columns:repeat(${buoc.length},1fr)">${buoc.map(([k, t]) => `<button data-b="${k}"${man.buoc === k ? ' aria-current' : ''}>${t}</button>`).join('')}</div>`;
  if (man.buoc === 'tu') {
    h += `<div class="meo">Chạm vào từ để mở <b>thẻ từ</b>: ${ts[0].canh ? 'hình nhớ, cảnh tưởng tượng' : 'nghĩa ghép từ từng chữ'} và thứ tự nét. Bấm micro để <b>nói theo</b>: máy chấm đúng âm và đúng thanh điệu. Âm <b style="color:var(--warn)">Hán Việt</b> giúp đoán nghĩa và nhớ mặt chữ.</div>`;
    h += ts.map(t => `<div class="the tu" data-id="${esc(t.id)}">${TheTu.hinh(t)}
      <div class="nd"><div class="c zh" lang="zh-CN">${esc(t.w)}</div><div><span class="py">${esc(t.py)}</span><span class="hv">${esc(t.hv)}</span></div><div class="ng">${esc(t.nghia)}</div></div>${nutMic('t:' + t.id)}</div>`).join('');
    h += `<button class="chinh nutLon" data-b="nho">Tiếp: tự nói từ theo nghĩa ›</button>`;
  } else if (man.buoc === 'nho') {
    const hoc = ts.filter(t => daHoc('n:' + t.id)).length;
    h += `<div class="the luyen"><div class="hoi vi">Nhìn nghĩa, nói ra tiếng Trung</div>
      <div class="phu">Máy hiện nghĩa tiếng Việt, bạn tự nhớ và nói to từ tiếng Trung. Nói sai thì từ đó quay lại cuối lượt. Từ nói đúng được đưa vào lịch Ôn tập.</div>
      <div class="phu">Đã nói được ${hoc}/${ts.length} từ của bài này.</div>
      <button class="chinh nutLon" id="batDau">Bắt đầu (${ts.length} từ)</button></div>`;
  } else if (man.buoc === 'cau') {
    h += `<div class="meo">Nghe và <b>nói theo</b> từng câu. Xong thì bấm <b>Tự nói câu</b> ở cuối: máy hiện câu tiếng Việt, bạn nói ra câu tiếng Trung theo mẫu.</div>`;
    h += npCuaBai(b.so).map(n => `<div class="the np"><h3>${esc(n.ten)}</h3><div class="ct zh">${esc(n.ct)}</div><div class="gt">${esc(n.gt)}</div>
      ${n.cau.map(c => `<div class="cau" data-z="${esc(c.zh)}"><div class="nd"><div class="z zh" lang="zh-CN">${esc(c.zh)}</div><div class="p">${esc(c.py)}</div><div class="v">${esc(c.vi)}</div></div>${nutMic('t:' + c.zh)}</div>`).join('')}</div>`).join('');
    if (cauCuaBai(b.so).length) h += `<button class="chinh nutLon" id="batDauCau">Tự nói câu (${cauCuaBai(b.so).length} câu) ›</button>`;
  } else if (man.buoc === 'mat') {
    const q = cauHoiChu(ts);
    h += `<div class="meo">Chỉ cần <b>nhận mặt chữ</b>, không cần viết. Hai cách luyện: chọn đúng chữ giữa các chữ trông giống nhau, và nhìn chữ rồi đọc to.</div>
      <div class="the luyen"><div class="hoi vi">Chọn đúng chữ</div><div class="phu">Từ bị che một chữ, chọn chữ đúng trong nhóm chữ dễ nhầm.</div>
      <button class="chinh nutLon" id="chonChu"${q.length ? '' : ' disabled'}>Bắt đầu (${q.length} câu)</button></div>
      <div class="the luyen"><div class="hoi vi">Nhìn chữ, đọc to</div><div class="phu">Máy chỉ hiện chữ Hán, không có phiên âm. Đọc to để máy chấm.</div>
      <button class="chinh nutLon" id="docChu">Bắt đầu (${ts.length} từ)</button></div>`;
  }
  nd.innerHTML = h;
  nd.querySelectorAll('[data-b]').forEach(el => el.onclick = () => { man.buoc = el.dataset.b; ve(); scrollTo(0, 0); });
  nd.querySelectorAll('.tu').forEach(el => el.onclick = e => {
    const t = TU[el.dataset.id];
    const theo = t => noiTheo(mucTu(t), 't:' + t.id, t.w, t.py + ' · ' + t.nghia);
    if (e.target.closest('.mic')) theo(t);
    else TheTu.mo(t, ts, { noiTheo: theo, dong: () => { const y = scrollY; ve(); scrollTo(0, y); } });
  });
  nd.querySelectorAll('.cau').forEach(el => el.onclick = e => {
    const c = CAU[el.dataset.z];
    if (e.target.closest('.mic')) noiTheo(mucCau(c), 't:' + c.zh, c.zh, c.py + ' · ' + c.vi); else Noi.doc(c.zh, el);
  });
  const bd = $('batDau'); if (bd) bd.onclick = () => batDauLuyen(tron(ts.map(t => 'n:' + t.id)), 'Nhớ từ · Bài ' + b.so);
  const bc = $('batDauCau'); if (bc) bc.onclick = () => batDauLuyen(tron(cauCuaBai(b.so).map(c => 'c:' + c.zh)), 'Tự nói câu · Bài ' + b.so);
  const dc = $('docChu'); if (dc) dc.onclick = () => batDauLuyen(tron(ts.map(t => 'm:' + t.id)), 'Đọc chữ · Bài ' + b.so);
  const cc = $('chonChu'); if (cc) cc.onclick = () => di({ t: 'chon', ds: tron(cauHoiChu(ts)).slice(0, 15), i: 0, dung: 0, tieuDe: 'Chọn đúng chữ · Bài ' + b.so, tu: 'bai' });
}

/* ================= Nói theo (bảng kết quả nổi) ================= */
function noiTheo(muc, id, chu, phu) {
  const lop = document.createElement('div');
  lop.style.cssText = 'position:fixed;inset:0;background:rgba(22,60,86,.35);z-index:9;display:flex;align-items:flex-end;justify-content:center';
  lop.innerHTML = `<div class="the luyen" style="width:100%;max-width:720px;border-radius:14px 14px 0 0;padding-bottom:max(14px,env(safe-area-inset-bottom));max-height:92vh;overflow:auto">
    <div class="hoi zh" lang="zh-CN" style="font-size:${[...chu].length > 4 ? 30 : 52}px;padding-top:6px">${esc(chu)}</div><div class="phu">${esc(phu)}</div>
    <div id="vungNoi"></div><button class="nhat" id="dong">Đóng</button></div>`;
  document.body.appendChild(lop);
  const dong = () => { if (Noi.dangNghe()) Noi.dung(); lop.remove(); if (man.t === 'hoc' || man.t === 'phat' || man.t === 'kinhDoan') { const y = scrollY; ve(); scrollTo(0, y); } };
  lop.onclick = e => { if (e.target === lop) dong(); };
  lop.querySelector('#dong').onclick = dong;
  const chay = async () => {
    const vung = lop.querySelector('#vungNoi');
    const kq = await ghiVaCham(vung, muc);
    if (!kq) return;
    if (kq.tong != null && (DIEM[id] == null || kq.tong > DIEM[id])) { DIEM[id] = kq.tong; luu(); }
    ghiNK('chấm', `Nói theo "${muc.zh}": ${kq.tong ?? 'chưa chấm được'}`, tomTat(kq));
    vung.innerHTML = htmlKetQua(kq, muc, { cheDo: 'theo' }) + `<div class="hang"><button class="vien" id="mau">🔊 Nghe mẫu</button>${Noi.ghiAm ? '<button class="vien" id="minh">Nghe mình</button>' : ''}<button class="chinh" id="lai">Nói lại</button></div>`;
    veDuongThanh(vung, kq);
    vung.querySelector('#mau').onclick = () => Noi.doc(muc.zh);
    const m = vung.querySelector('#minh'); if (m) m.onclick = () => new Audio(Noi.ghiAm).play();
    vung.querySelector('#lai').onclick = chay;
  };
  Noi.doc(muc.zh).then(() => { if (document.body.contains(lop)) chay(); });
  lop.querySelector('#vungNoi').innerHTML = '<div class="phu">Nghe mẫu…</div>';
}

// Nút micro lớn + mức âm lượng; trả về kết quả chấm (null nếu bị dừng giữa chừng không có gì)
async function ghiVaCham(vung, muc) {
  vung.innerHTML = `<button class="noiTo dang" id="nutNoi" aria-label="Dừng">${MIC}</button><div class="mucAm"><i></i></div><div class="phu" id="tt">Đang mở micro…</div>`;
  const nut = vung.querySelector('#nutNoi'), am = vung.querySelector('.mucAm i'), tt = vung.querySelector('#tt');
  nut.onclick = () => Noi.dung();
  const kq = await Noi.nghe(muc, s => { tt.textContent = s; }, v => { am.style.width = (v * 100) + '%'; });
  if (kq && kq.loi) { vung.innerHTML = `<div class="kq sai">${esc(kq.loi)}</div>`; return null; }
  return kq;
}
const tomTat = kq => ({ nghe: kq.chu && kq.chu.nghe, chu: kq.chu && kq.chu.diem, thanh: kq.thanh && kq.thanh.score, tungAm: kq.thanh && kq.thanh.syl && kq.thanh.syl.map(s => s.ch + ':' + (s.miss ? 'thiếu' : (s.got ?? '-') + '/' + (s.exp ?? '-'))), loi: kq.loiNhanDang || undefined });
const TN = ['nhẹ', '1', '2', '3', '4'];
function htmlThanh(th) {
  if (!th) return '';
  if (th.none) return `<div class="phu">${esc(th.none)}</div>`;
  return `<div class="dong"><span>Thanh điệu</span><b>${th.score}</b></div><canvas height="100"></canvas>
    <div class="am">${th.syl.map(s => `<span class="zh">${esc(s.ch)}<small>${!s.exp ? (s.miss ? 'thiếu' : s.nheOk ? '✓ nhẹ' : s.dai ? 'nhẹ: ngắn lại' : 'nhẹ: đừng lên giọng') : s.miss ? 'thiếu' : s.got === s.exp ? '✓ thanh ' + TN[s.exp] : 'cần ' + TN[s.exp] + ', nghe ' + TN[s.got]}</small></span>`).join('')}</div>
    ${th.bienDieu ? '<div class="phu">Đã tính biến điệu: hai thanh 3 liền nhau thì chữ đầu đọc thanh 2.</div>' : ''}`;
}
function htmlNghe(kq) {
  if (kq.chu) return `<div class="dong"><span>Máy nghe ra</span><b>${kq.chu.diem}</b></div><div class="nghe zh" lang="zh-CN">${esc(kq.chu.nghe)}</div>`;
  if (!kq.coNhanDang) return '<div class="phu">Trình duyệt không có nhận dạng giọng nói: chỉ chấm được thanh điệu.</div>';
  const l = kq.loiNhanDang;
  return `<div class="phu">${l === 'not-allowed' || l === 'service-not-allowed' ? 'Nhận dạng giọng nói bị chặn. Trên iPhone bật Cài đặt › Siri › Đọc chính tả, rồi thử lại.' : l === 'network' ? 'Nhận dạng giọng nói cần mạng.' : 'Máy không nghe ra chữ nào (hay gặp với từ một âm, nói ngắn). Nói lại to, rõ hơn, hoặc tự chấm.'}</div>`;
}
function htmlKetQua(kq, muc, o) {
  const tong = kq.tong, col = tong == null ? 'vua' : tong >= 80 ? 'dung' : tong >= 50 ? 'vua' : 'sai';
  return `<div class="kq ${o.lop || col}">
    ${o.tieuDe ? `<div class="tieuDe">${o.tieuDe}</div>` : tong != null ? `<div class="tieuDe">${tong} điểm</div>` : ''}
    ${o.dapAn || ''}${htmlNghe(kq)}${htmlThanh(kq.thanh)}</div>`;
}
function veDuongThanh(vung, kq) { const cv = vung.querySelector('canvas'); if (cv && kq.thanh && kq.thanh.syl) Noi.veThanh(cv, kq.thanh.syl); }

/* ================= Phiên luyện nói (nhớ từ, tự nói câu, đọc chữ, ôn tập) ================= */
// id: 'n:id từ' (thấy nghĩa → nói), 'm:id từ' (thấy chữ → đọc), 'c:câu' (thấy câu tiếng Việt → nói câu)
function batDauLuyen(ds, ten, tu) {
  if (!ds.length) return;
  di({ t: 'luyen', ds, i: 0, dung: 0, lan: 0, saiLai: new Set(), ten, goiY: 0, kq: null, tu: tu || (man.t === 'on' ? 'on' : man.t === 'chu' ? 'chu' : 'bai') });
}
function deBai(id) {
  const loai = id[0], k = id.slice(2);
  if (loai === 'c') { const c = CAU[k]; return { loai, muc: mucCau(c), c, zh: c.zh, py: c.py, ng: c.vi }; }
  const t = TU[k]; return { loai, muc: mucTu(t), t, zh: t.w, py: t.py, ng: t.nghia };
}
function veLuyen(nd) {
  const L = man;
  tieuDe(L.ten, L.i < L.ds.length ? `${L.i + 1}/${L.ds.length} · đúng ${L.dung}` : 'Xong');
  if (L.i >= L.ds.length) {
    const ti = L.lan ? Math.round(100 * L.dung / L.lan) : 0;
    nd.innerHTML = `<div class="the luyen"><div class="hoi">Xong lượt này</div>
      <div class="phu">Nói đúng ngay lần đầu: <b>${new Set(L.ds).size - L.saiLai.size}</b>/${new Set(L.ds).size} · đúng ${L.dung}/${L.lan} lần nói (${ti}%)</div>
      ${L.saiLai.size ? `<div class="phu">Cần luyện thêm: <span class="zh">${[...L.saiLai].map(id => esc(deBai(id).zh)).join(' · ')}</span></div>` : ''}
      <button class="chinh nutLon" id="ve">Quay lại</button></div>`;
    $('ve').onclick = () => $('lui').click();
    ghiNK('luyện', `${L.ten}: xong, đúng ${L.dung}/${L.lan} lần nói`);
    return;
  }
  const id = L.ds[L.i], d = deBai(id), the = THE[id];
  let hoi, goi = [];
  if (d.loai === 'n') {
    hoi = `${TheTu.hinh(d.t, 'vua')}<div class="hoi vi" style="padding-top:8px">${esc(d.ng)}</div><div class="phu">Nói từ tiếng Trung có nghĩa này (${d.muc.sy.length} âm tiết)</div>`;
    const gh = Cap.ghep(d.t);
    goi = [d.t.canh ? 'Cảnh: ' + d.t.canh : gh.length > 1 && gh.every(x => x.nghia) && 'Ghép nghĩa: ' + gh.map(x => x.nghia).join(' + '), 'Hán Việt: ' + d.t.hv, d.py].filter(Boolean);
  } else if (d.loai === 'm') {
    hoi = `<div class="hoi zh" lang="zh-CN">${esc(d.zh)}</div><div class="phu">Đọc to chữ này</div>`;
    goi = ['Nghĩa: ' + d.ng, d.py];
  } else {
    hoi = `<div class="hoi vi">${esc(d.ng)}</div><div class="phu">Nói câu này bằng tiếng Trung · mẫu: <b class="zh">${esc(d.c.np.ct)}</b></div>`;
    goi = [d.py.normalize('NFD').replace(/[̀́̄̌]/g, '').normalize('NFC') + ' (chưa có dấu thanh)', d.py];
  }
  nd.innerHTML = `<div class="the luyen">
    <div class="dem"><span>${the && the.h ? 'Hộp ' + the.h : 'Mới'}</span><span>${L.i + 1}/${L.ds.length}</span></div>
    ${hoi}<div class="goiY" id="goiY">${goi.slice(0, L.goiY).map(esc).join('<br>')}</div>
    <div id="vungNoi"><button class="noiTo" id="nutNoi" aria-label="Nói">${MIC}</button><div class="phu">Bấm và nói to</div></div>
    <div class="hang" id="phuTro"><button class="vien" id="goiYBtn"${L.goiY >= goi.length ? ' disabled' : ''}>💡 Gợi ý</button><button class="vien" id="boQua">Không nhớ</button></div>
  </div>`;
  $('goiYBtn').onclick = () => { L.goiY++; $('goiY').innerHTML = goi.slice(0, L.goiY).map(esc).join('<br>'); if (L.goiY >= goi.length) $('goiYBtn').disabled = true; };
  $('boQua').onclick = () => ketThucCau(L, id, d, null, false);
  $('nutNoi').onclick = async () => {
    $('phuTro').classList.add('an');
    const kq = await ghiVaCham($('vungNoi'), d.muc);
    if (!kq) { $('phuTro').classList.remove('an'); return; }
    if (man !== L) return;
    const dung = kq.chu ? kq.chu.diem >= 80 : null;
    ghiNK('chấm', `${L.ten} "${d.zh}": ${dung == null ? 'tự chấm' : dung ? 'đúng' : 'sai'}${kq.tong != null ? ', ' + kq.tong + ' điểm' : ''}`, tomTat(kq));
    ketThucCau(L, id, d, kq, dung);
  };
}
// Hiện đáp án và kết quả. dung: true/false theo máy, null nếu cần người học tự chấm
function ketThucCau(L, id, d, kq, dung) {
  const vung = $('vungNoi'); $('phuTro').classList.add('an');
  const dapAn = `<div class="dapAn zh" lang="zh-CN">${esc(d.zh)}<small>${esc(d.py)}${d.t ? ' · <span style="color:var(--warn)">' + esc(d.t.hv) + '</span>' : ''}</small></div><div>${esc(d.ng)}</div>`;
  let tieuDe, lop;
  if (!kq) { tieuDe = 'Đáp án — ghi nhớ rồi nói lại sau'; lop = 'sai'; }
  else if (dung === true) {
    const th = kq.thanh && kq.thanh.score;
    tieuDe = th != null && th < 60 ? '✓ Đúng từ · thanh điệu cần sửa' : '✓ Đúng'; lop = th != null && th < 60 ? 'vua' : 'dung';
    if (kq.chu && !kq.chu.dungMat) tieuDe += ' · máy ghi bằng chữ đồng âm khác, xem chữ đúng bên dưới';
  } else if (dung === false) { tieuDe = '✗ Chưa đúng'; lop = 'sai'; }
  else { tieuDe = 'Bạn tự chấm: mình nói có đúng không?'; lop = 'vua'; }
  vung.innerHTML = (kq ? htmlKetQua(kq, d.muc, { tieuDe, lop, dapAn }) : `<div class="kq sai"><div class="tieuDe">${tieuDe}</div>${dapAn}</div>`) +
    `<div class="hang"><button class="vien" id="mau">🔊 Nghe mẫu</button>${kq && Noi.ghiAm ? '<button class="vien" id="minh">Nghe mình</button>' : ''}</div>` +
    (dung == null && kq ? `<div class="hang"><button class="vien" id="tuSai">Chưa đúng</button><button class="chinh" id="tuDung">Mình nói đúng</button></div>`
      : `<div class="hang">${dung === false ? '<button class="vien" id="lai">Nói lại</button>' : ''}<button class="chinh" id="tiep">Tiếp ›</button></div>`);
  if (kq) veDuongThanh(vung, kq);
  if (!kq || dung === false) Noi.doc(d.zh);
  vung.querySelector('#mau').onclick = () => Noi.doc(d.zh);
  const m = vung.querySelector('#minh'); if (m) m.onclick = () => new Audio(Noi.ghiAm).play();
  const xong = ok => {
    L.lan++;
    const lanDau = !L.saiLai.has(id);
    if (ok) L.dung++;
    else { if (!L.saiLai.has(id)) L.ds.push(id); L.saiLai.add(id); }   // nói sai: quay lại cuối lượt một lần
    ghiThe(id, ok, L.goiY > 0 || !lanDau);   // đúng sau khi đã sai hoặc nhờ gợi ý: chỉ giữ hộp, ôn lại sau 1 ngày
    L.i++; L.goiY = 0; ve(); scrollTo(0, 0);
  };
  const lai = vung.querySelector('#lai'); if (lai) lai.onclick = () => { L.lan++; if (!L.saiLai.has(id)) { L.saiLai.add(id); ghiThe(id, false); } ve(); };
  const tiep = vung.querySelector('#tiep'); if (tiep) tiep.onclick = () => xong(dung === true);
  const tD = vung.querySelector('#tuDung'); if (tD) tD.onclick = () => xong(true);
  const tS = vung.querySelector('#tuSai'); if (tS) tS.onclick = () => xong(false);
}

/* ================= Ôn tập ================= */
function veOn(nd) {
  tieuDe('Ôn tập', 'Nói lại những gì đã học, theo lịch giãn dần');
  const ds = denHan(), tong = Object.values(THE).filter(t => t.h >= 1).length;
  const sap = Object.values(THE).filter(t => t.h >= 1 && t.han > cuoiNgay()).sort((a, b) => a.han - b.han)[0];
  const dem = k => ds.filter(id => id[0] === k).length;
  const hop = [1, 2, 3, 4, 5, 6].map(h => Object.values(THE).filter(t => t.h === h).length);
  nd.innerHTML = canhBao() + (ds.length ? `<div class="the luyen"><div class="hoi">${ds.length} mục cần ôn hôm nay</div>
      <div class="phu">${dem('n')} từ (nhìn nghĩa nói từ) · ${dem('m')} từ (nhìn chữ đọc to) · ${dem('c')} câu</div>
      <button class="chinh nutLon" id="onNgay">Bắt đầu ôn (${Math.min(30, ds.length)} mục)</button></div>`
    : `<div class="the trong">${tong ? 'Hôm nay đã ôn xong.' + (sap ? ' Lần ôn tới: ' + new Date(sap.han).toLocaleDateString('vi-VN') + '.' : '') : 'Chưa có gì để ôn. Học một bài trước, những từ và câu bạn nói đúng sẽ vào đây.'}</div>`) +
    (tong ? `<div class="the"><b>Các hộp ôn</b><div class="phu" style="font-size:13px;color:var(--dim)">Nói đúng thì lên hộp, lịch ôn giãn ra: hộp 1 ôn sau 1 ngày, hộp 2 sau 2 ngày, rồi 4, 7, 15, 30 ngày. Nói sai về hộp 1.</div>
      <div class="tong" style="grid-template-columns:repeat(6,1fr);margin-top:8px">${hop.map((n, i) => `<div><b>${n}</b><small>hộp ${i + 1}</small></div>`).join('')}</div></div>` : '') +
    (tong ? `<button class="vien nutLon" id="onTron">Ôn ngẫu nhiên 20 mục đã học</button>` : '');
  const b = $('onNgay'); if (b) b.onclick = () => batDauLuyen(tron(ds.slice(0, 30)), 'Ôn hôm nay', 'on');
  const r = $('onTron'); if (r) r.onclick = () => batDauLuyen(tron(Object.keys(THE).filter(id => THE[id].h >= 1 && mucCuaThe(id))).slice(0, 20), 'Ôn ngẫu nhiên', 'on');
}

/* ================= Chữ dễ nhầm ================= */
// Câu hỏi chọn chữ: một từ bị che một chữ, chọn đúng trong nhóm chữ trông giống nhau
function cauHoiChu(dsTu) {
  const ra = [], daCo = new Set();
  for (const t of dsTu) {
    const cs = chuCuaTu(t);
    cs.forEach((c, i) => {
      const nhom = D.GIONG.find(g => g.includes(c));
      if (!nhom || daCo.has(c + t.w)) return;
      daCo.add(c + t.w);
      ra.push({ t, i, c, nhom });
    });
  }
  return ra;
}
function veChu(nd) {
  tieuDe('Chữ dễ nhầm', Cap.ten(D.ma) + ' · ' + D.GIONG.length + ' nhóm chữ trông giống nhau');
  nd.innerHTML = `<div class="meo">Mỗi nhóm là các chữ trông gần giống nhau${D.ma === '1' ? '' : ', có ít nhất một chữ mới của ' + Cap.ten(D.ma)}. Muốn xem cấp khác thì đổi cấp ở tab Bài học. Chạm vào chữ để nghe từ chứa chữ đó. Nhìn kỹ chỗ khác nhau: một nét, một bộ, vị trí của bộ.</div>
    <button class="chinh nutLon" id="luyenHet">Luyện chọn chữ (15 câu ngẫu nhiên)</button>
    ${D.GIONG.map(g => `<div class="the"><div class="nhom">${g.map(c => { const f = D.INFO[c] || {}; return `<div class="o" data-c="${c}"><b class="zh" lang="zh-CN">${c}</b><span class="p">${esc(f.py || '')}</span><small>${esc(f.ng || '')}</small></div>`; }).join('')}</div></div>`).join('')}`;
  nd.querySelectorAll('.o').forEach(el => el.onclick = () => { const f = D.INFO[el.dataset.c]; Noi.doc(f ? f.w : el.dataset.c, el); });
  $('luyenHet').onclick = () => di({ t: 'chon', ds: tron(cauHoiChu(D.TU)).slice(0, 15), i: 0, dung: 0, tieuDe: 'Chọn đúng chữ', tu: 'chu' });
}
function veChon(nd) {
  const Q = man;
  tieuDe(Q.tieuDe, Q.i < Q.ds.length ? `${Q.i + 1}/${Q.ds.length} · đúng ${Q.dung}` : 'Xong');
  if (Q.i >= Q.ds.length) {
    nd.innerHTML = `<div class="the luyen"><div class="hoi">Đúng ${Q.dung}/${Q.ds.length}</div>${Q.sai && Q.sai.length ? `<div class="phu">Chữ chọn nhầm: <span class="zh">${Q.sai.map(esc).join(' ')}</span></div>` : ''}<button class="chinh nutLon" id="ve">Quay lại</button></div>`;
    $('ve').onclick = () => $('lui').click();
    ghiNK('chữ', `${Q.tieuDe}: đúng ${Q.dung}/${Q.ds.length}`, { nham: Q.sai });
    return;
  }
  const q = Q.ds[Q.i], cs = chuCuaTu(q.t), lc = tron(q.nhom);
  nd.innerHTML = `<div class="the luyen chonChu">
    <div class="hoi">Chữ nào điền vào chỗ trống?</div>
    <div class="tuMau zh" lang="zh-CN">${cs.map((c, j) => j === q.i ? '<u>?</u>' : esc(c)).join('')}</div>
    <div class="phu"><b style="color:var(--acc)">${esc(q.t.py)}</b> · ${esc(q.t.nghia)} <button class="vien" id="nghe" style="min-height:32px;padding:0 10px">🔊</button></div>
    <div class="luaChon">${lc.map(c => `<button class="zh" data-c="${c}" lang="zh-CN">${c}</button>`).join('')}</div>
    <div id="sau"></div></div>`;
  $('nghe').onclick = () => Noi.doc(q.t.w);
  nd.querySelectorAll('.luaChon button').forEach(b => b.onclick = () => {
    if (Q.daChon) return; Q.daChon = true;
    const ok = b.dataset.c === q.c;
    if (ok) Q.dung++; else (Q.sai = Q.sai || []).push(b.dataset.c + '→' + q.c);
    nd.querySelectorAll('.luaChon button').forEach(x => {
      const f = D.INFO[x.dataset.c] || {};
      x.classList.toggle('dung', x.dataset.c === q.c); if (x === b && !ok) x.classList.add('sai');
      x.insertAdjacentHTML('beforeend', `<small>${esc(f.py || '')}</small>`);
    });
    const f = D.INFO[q.c] || {};
    $('sau').innerHTML = `<div class="kq ${ok ? 'dung' : 'sai'}"><div class="tieuDe">${ok ? '✓ Đúng' : '✗ Chữ đúng là ' + q.c}</div>
      <div class="zh" style="font-size:28px">${esc(q.t.w)}</div><div>${esc(q.c)} ${esc(f.py || '')}: ${esc(f.ng || '')}</div>
      ${!ok ? `<div>${esc(b.dataset.c)} ${esc((D.INFO[b.dataset.c] || {}).py || '')}: ${esc((D.INFO[b.dataset.c] || {}).ng || '')}</div>` : ''}</div>
      <div class="hang"><button class="chinh" id="tiep">Tiếp ›</button></div>`;
    Noi.doc(q.t.w);
    $('tiep').onclick = () => { Q.i++; Q.daChon = false; ve(); scrollTo(0, 0); };
  });
}

// Mở app: tải cấp đang chọn và những cấp có mục phải ôn, rồi vẽ
(async () => {
  const chon = localStorage.getItem('hsk.cap') || '1', can = new Set([chon, ...Object.values(THE).map(t => t.c || '1')]);
  const loi = [];
  if (can.size > 1 || chon !== '1') $('noiDung').innerHTML = '<div class="the trong">Đang tải…</div>';
  await Promise.all([...can].filter(ma => Cap.DS.some(c => c.ma === ma)).map(ma => Cap.tai(ma).catch(e => loi.push(e.message))));
  D = Cap.DL[chon] || D;
  ve();
  if (loi.length) $('noiDung').insertAdjacentHTML('afterbegin', `<div class="meo">${loi.map(esc).join('. ')}. Mục ôn của cấp đó tạm chưa hiện, mở lại app khi có mạng.</div>`);
})();

// Bài tốt nghiệp: đọc kinh sách văn ngôn (dữ liệu kinh/*.js, tạo bằng cong-cu/tao-kinh.js) và bài thi.
// Dùng chung các hàm của app.js (di, ve, noiTheo, ghiVaCham, htmlKetQua…), nên nạp trước app.js và chỉ gọi các hàm đó khi vẽ.
(function () {
  const Kinh = window.Kinh = { DS: window.KINH_DS };
  const DL = {}, dangTai = {};
  const laHan = c => /\p{Script=Han}/u.test(c);
  window.napKinh = (ma, D) => {
    D.doan = D.doan.map(([so, ch, cau, nghia, cg]) => ({ ma, so, ch, nghia, cg, cau: cau.map(([zh, py, hv]) => ({ zh, sy: py.split(' '), py, hv, chu: [...zh].filter(laHan) })) }));
    for (const d of D.doan) { d.zh = d.cau.map(c => c.zh).join(''); d.chu = d.cau.reduce((n, c) => n + c.sy.length, 0); }
    DL[ma] = D;
  };
  const tai = ma => DL[ma] ? Promise.resolve(DL[ma]) : dangTai[ma] || (dangTai[ma] = new Promise((ok, loi) => {
    const s = document.createElement('script'), hong = () => { delete dangTai[ma]; s.remove(); loi(new Error('Không tải được ' + tt(ma).hv)); };
    s.src = 'kinh/' + ma + '.js'; s.onload = () => DL[ma] ? ok(DL[ma]) : hong(); s.onerror = hong;
    document.head.appendChild(s);
  }));
  const tt = ma => Kinh.DS.find(k => k.ma === ma);

  /* ===== Tiến độ: điểm từng câu nằm trong DIEM (khoá k:mã:đoạn:câu), đoạn đã đọc xong và bài thi lưu riêng ===== */
  const DAT_CAU = 60;                                  // một câu coi là đọc được khi đạt 60 điểm
  const docLuu = (k, md) => { try { return JSON.parse(localStorage.getItem(k)) || md; } catch (_) { return md; } };
  const XONG = docLuu('kinh.xong', {});                   // 'mã:đoạn' → 1
  const THI = docLuu('kinh.thi', { lan: 0, cao: 0 });     // số lần thi, điểm cao nhất (%), dat: ngày đỗ
  const khoa = (d, j) => `k:${d.ma}:${d.so}:${j}`;
  const soXong = ma => Object.keys(XONG).filter(k => k.startsWith(ma + ':')).length;
  Kinh.tongDoan = Kinh.DS.reduce((n, k) => n + k.doan, 0);
  Kinh.daDoc = () => Object.keys(XONG).length;
  function capNhatXong(d) {
    if (XONG[d.ma + ':' + d.so] || !d.cau.every((_, j) => DIEM[khoa(d, j)] >= DAT_CAU)) return;
    XONG[d.ma + ':' + d.so] = 1; localStorage.setItem('kinh.xong', JSON.stringify(XONG));
  }

  // Tải rồi vẽ; người học đã chuyển trang thì thôi
  async function canTai(nd, cacMa, xong) {
    const M = man;
    if (!cacMa.every(ma => DL[ma])) nd.innerHTML = '<div class="the trong">Đang tải…</div>';
    try { await Promise.all(cacMa.map(tai)); } catch (e) {
      if (man !== M) return;
      nd.innerHTML = `<div class="the trong">${esc(e.message)}. Kiểm tra mạng rồi thử lại.<br><button class="chinh" id="veLai" style="margin-top:10px">Thử lại</button></div>`;
      $('veLai').onclick = ve; return;
    }
    if (man === M) xong();
  }

  Kinh.ve = nd => ({ kinh: veTu, kinhMuc: veMuc, kinhDoan: veDoan, kinhThi: veThi })[man.t](nd);

  /* ===== Tủ kinh ===== */
  function veTu(nd) {
    tieuDe('Bài tốt nghiệp 🎓', 'Đọc hiểu văn ngôn, phần khó nhất của app');
    nd.innerHTML = canhBao() + `
      <div class="meo">Đây là <b>văn ngôn</b> (tiếng Trung viết thời xưa), khác nhiều với tiếng Trung hiện đại trong HSK. Phiên âm, âm Hán Việt, nghĩa và chú giải đều <b>ẩn sẵn</b>: tự đọc và đoán trước, bí mới mở ra xem.</div>
      <div class="the luyen"><div class="hoi vi">Thi tốt nghiệp</div>
        <div class="phu">10 đoạn bốc ngẫu nhiên từ cả ${Kinh.DS.length} cuốn. Mỗi đoạn: đọc to một câu không có phiên âm, chọn đúng nghĩa cả đoạn, chọn đúng nghĩa một chữ. Đúng từ 80% là đỗ.</div>
        ${THI.dat ? `<div class="kq dung"><div class="tieuDe">🎓 Đã tốt nghiệp ngày ${new Date(THI.dat).toLocaleDateString('vi-VN')}</div><div>Điểm cao nhất ${THI.cao}% · đã thi ${THI.lan} lần</div></div>` : THI.lan ? `<div class="phu">Đã thi ${THI.lan} lần, điểm cao nhất <b>${THI.cao}%</b>.</div>` : ''}
        <button class="chinh nutLon" id="vaoThi">Vào thi (30 câu hỏi)</button></div>
      ${Kinh.DS.map(k => { const h = soXong(k.ma); return `<div class="the bai" data-ma="${k.ma}" role="button" tabindex="0">
        <div class="nd"><div class="tenKinh zh" lang="zh-CN">${esc(k.ten)}</div><b>${esc(k.hv)}</b><small>${esc(k.gt)}</small>
        <small>${k.doan} đoạn · ${k.chu.toLocaleString('vi-VN')} chữ · đã đọc xong ${h}/${k.doan}</small><div class="thanh"><i style="width:${100 * h / k.doan}%"></i></div></div></div>`; }).join('')}
      <p class="trong" style="padding:10px;font-size:13px">${Kinh.DS.map(k => esc(k.hv) + ': ' + esc(k.nguon)).join('<br>')}<br>Nghĩa tiếng Việt và chú giải soạn riêng cho app, chưa có chuyên gia duyệt; văn ngôn thường có nhiều cách hiểu.</p>`;
    nd.querySelectorAll('[data-ma]').forEach(el => { el.onclick = () => di({ t: 'kinhMuc', ma: el.dataset.ma }); el.onkeydown = e => { if (e.key === 'Enter') el.click(); }; });
    $('vaoThi').onclick = () => di({ t: 'kinhThi' });
  }

  /* ===== Mục lục một cuốn ===== */
  const mo = {};   // mã → các chương đang mở
  function veMuc(nd) {
    const K = tt(man.ma);
    tieuDe(K.hv, `${K.day} · ${K.doan} đoạn`);
    canTai(nd, [K.ma], () => {
      const D = DL[K.ma], xong = d => XONG[d.ma + ':' + d.so];
      const dong = d => `<button class="doanKinh" data-i="${D.doan.indexOf(d)}"><span class="so${xong(d) ? ' xong' : ''}">${xong(d) ? '✓' : esc(d.so)}</span><span class="zh" lang="zh-CN">${esc(d.zh)}</span></button>`;
      const dangDo = D.doan.findIndex(d => !xong(d));
      let ds;
      if (!D.chuong.length) ds = `<div class="the dsDoan">${D.doan.map(dong).join('')}</div>`;
      else {
        const m = mo[K.ma] = mo[K.ma] || new Set([dangDo < 0 ? 0 : D.doan[dangDo].ch]);
        ds = D.chuong.map(([ten, hv], c) => { const bs = D.doan.filter(d => d.ch === c); return `<details class="nhomBai" data-n="${c}"${m.has(c) ? ' open' : ''}><summary><span class="zh" lang="zh-CN">${esc(ten)}</span> ${esc(hv)}<small>đã đọc ${bs.filter(xong).length}/${bs.length} đoạn</small></summary><div class="the dsDoan">${bs.map(dong).join('')}</div></details>`; }).join('');
      }
      nd.innerHTML = `<div class="meo">${esc(K.gt)} Đọc to mọi câu trong đoạn đạt từ ${DAT_CAU} điểm thì đoạn đó được đánh dấu ✓.</div>
        ${dangDo >= 0 ? `<button class="chinh nutLon" id="docTiep">Đọc ${dangDo ? 'tiếp' : 'từ đầu'}: đoạn ${esc(D.doan[dangDo].so)} ›</button>` : ''}${ds}`;
      const vao = i => di({ t: 'kinhDoan', ma: K.ma, i });
      if ($('docTiep')) $('docTiep').onclick = () => vao(dangDo);
      nd.querySelectorAll('.nhomBai').forEach(el => el.ontoggle = () => mo[K.ma][el.open ? 'add' : 'delete'](+el.dataset.n));
      nd.querySelectorAll('.doanKinh').forEach(el => el.onclick = () => vao(+el.dataset.i));
    });
  }

  /* ===== Đọc một đoạn ===== */
  const HIEN = [['py', 'Phiên âm'], ['hv', 'Hán Việt'], ['cg', 'Chú giải'], ['ng', 'Nghĩa']];
  const htmlChu = c => { let i = 0; return [...c.zh].map(z => laHan(z) ? `<span class="chuKinh" data-k="${i++}">${esc(z)}</span>` : esc(z)).join(''); };
  const htmlChuGiai = d => d.cg.map(([tu, py, gt]) => `<div class="cg">${tu ? `<b class="zh" lang="zh-CN">${esc(tu)}</b>${py ? ` <span class="py">${esc(py)}</span>` : ''}: ` : ''}${esc(gt)}</div>`).join('');
  function veDoan(nd) {
    const K = tt(man.ma);
    canTai(nd, [K.ma], () => {
      const D = DL[K.ma], d = D.doan[man.i], hien = man.hien = man.hien || {};
      capNhatXong(d);
      tieuDe(`${K.hv} · ${d.so}`, D.chuong.length ? D.chuong[d.ch].join(' ') : K.day);
      nd.innerHTML = `<div id="hienKinh" role="group" aria-label="Hiện thêm">${HIEN.map(([k, t]) => `<button data-h="${k}" aria-pressed="${!!hien[k]}">${t}</button>`).join('')}</div>
        <div class="the">${d.cau.map((c, j) => `<div class="cau cauKinh" data-j="${j}"><div class="nd"><div class="z zh" lang="zh-CN">${htmlChu(c)}</div>
          ${hien.py ? `<div class="p">${esc(c.py)}</div>` : ''}${hien.hv ? `<div class="hvKinh">${esc(c.hv)}</div>` : ''}</div>
          <button class="nghe1" aria-label="Nghe câu này">🔊</button>${nutMic(khoa(d, j))}</div>`).join('')}</div>
        ${hien.ng ? `<div class="the"><b>Nghĩa</b><div>${esc(d.nghia)}</div></div>` : ''}
        ${hien.cg ? `<div class="the"><b>Chú giải</b>${htmlChuGiai(d) || '<div class="cg">Đoạn này không có chú giải.</div>'}</div>` : ''}
        <div class="meo">Chạm vào một chữ để xem âm đọc, chú giải và thứ tự nét. Giọng máy quen đọc tiếng Trung hiện đại nên có thể sai ở chữ nhiều âm, khi đó hãy theo phiên âm.</div>
        <div class="hang"><button class="vien" id="truoc"${man.i ? '' : ' disabled'}>‹ Đoạn trước</button><button class="chinh" id="sau"${man.i < D.doan.length - 1 ? '' : ' disabled'}>Đoạn sau ›</button></div>`;
      nd.querySelectorAll('[data-h]').forEach(el => el.onclick = () => { hien[el.dataset.h] = !hien[el.dataset.h]; const y = scrollY; ve(); scrollTo(0, y); });
      nd.querySelectorAll('.cauKinh').forEach(el => el.onclick = e => {
        const j = +el.dataset.j, c = d.cau[j], chu = e.target.closest('.chuKinh');
        if (e.target.closest('.mic')) noiTheo(c, khoa(d, j), c.zh, hien.py ? c.py : 'Phiên âm đang ẩn, nghe mẫu rồi đọc theo');
        else if (chu) moChu(d, c, +chu.dataset.k);
        else Noi.doc(c.zh, el);
      });
      const sang = b => { Noi.dungDoc(); di({ t: 'kinhDoan', ma: K.ma, i: man.i + b }, false); };   // không dồn lịch sử, nút ‹ về mục lục
      $('truoc').onclick = () => sang(-1); $('sau').onclick = () => sang(1);
    });
  }

  // Tấm thẻ của một chữ trong câu
  function moChu(d, c, k) {
    const z = c.chu[k], lop = document.createElement('div');
    lop.className = 'lopThe';
    const cg = d.cg.filter(g => g[0].includes(z));
    lop.innerHTML = `<div class="the tuLon"><div class="dauThe"><span>${esc(tt(d.ma).hv)} ${esc(d.so)}</span><button class="nhat" id="dongThe" aria-label="Đóng">✕</button></div>
      <div class="chuLon zh" lang="zh-CN">${esc(z)}</div><div><span class="py">${esc(c.sy[k])}</span> <span class="hv">${esc(c.hv.split(' ')[k])}</span></div>
      ${cg.length ? `<div class="chuGiaiThe">${htmlChuGiai({ cg })}</div>` : '<div class="phu">Chữ này không có chú giải riêng trong đoạn.</div>'}
      <h4>Thứ tự nét</h4><div class="net"></div></div>`;
    document.body.appendChild(lop);
    const dong = () => { lop.remove(); document.removeEventListener('keydown', phim); }, phim = e => { if (e.key === 'Escape') dong(); };
    document.addEventListener('keydown', phim);
    lop.onclick = e => { if (e.target === lop) dong(); };
    lop.querySelector('#dongThe').onclick = dong;
    TheTu.net(lop.querySelector('.net'), z).then(chay => chay && chay());
  }

  /* ===== Thi tốt nghiệp ===== */
  const SO_DOAN = 10, DO = 80;
  const lay = (a, n) => tron(a).slice(0, n);
  const giongNhau = (a, b) => a.zh.slice(0, 6) === b.zh.slice(0, 6) || a.nghia === b.nghia;   // Luận Ngữ có vài đoạn trùng nhau
  const chuHoi = d => d.cg.filter(([tu, , gt]) => tu && [...tu].every(laHan) && d.zh.includes(tu) && gt.length <= 60);
  function deThi() {
    const hop = d => d.chu >= 12 && d.chu <= 90 && chuHoi(d).length;
    // Mỗi cuốn góp ít nhất một đoạn, phần còn lại bốc từ hai cuốn dài
    const chon = Kinh.DS.map(k => lay(DL[k.ma].doan.filter(hop), 1)[0]);
    const con = ['dao-duc-kinh', 'luan-ngu'].flatMap(ma => lay(DL[ma].doan.filter(d => hop(d) && !chon.includes(d)), (SO_DOAN - chon.length) / 2));
    const tatCa = Object.values(DL).flatMap(D => D.doan);
    return tron([...chon, ...con]).map(d => {
      // Phương án nhiễu: ưu tiên đoạn cùng cuốn, nghĩa dài gần bằng nhau để không đoán được theo độ dài
      const nhieu = DL[d.ma].doan.filter((x, i, ds) => x !== d && !giongNhau(x, d) && ds.findIndex(y => y.nghia === x.nghia) === i).sort((a, b) => Math.abs(a.nghia.length - d.nghia.length) - Math.abs(b.nghia.length - d.nghia.length)).slice(0, 8);
      const g = lay(chuHoi(d), 1)[0];
      const cgKhac = tatCa.flatMap(x => x.cg).filter(x => x[0] && x[0] !== g[0] && x[2] !== g[2]), nghiaChu = a => [...new Set(a.map(x => x[2]))];
      let gNhieu = nghiaChu(cgKhac.filter(x => x[0].length === g[0].length));
      if (gNhieu.length < 3) gNhieu = nghiaChu(cgKhac);   // cụm dài hiếm, không đủ cụm cùng độ dài
      return {
        d, j: lay(d.cau.map((c, j) => j).filter(j => d.cau[j].sy.length >= 4), 1)[0] ?? 0,
        nghia: tron([d.nghia, ...lay(nhieu, 3).map(x => x.nghia)]), g,
        chu: tron([g[2], ...lay(gNhieu.sort((a, b) => Math.abs(a.length - g[2].length) - Math.abs(b.length - g[2].length)).slice(0, 60), 3)])
      };
    });
  }
  function veThi(nd) {
    canTai(nd, Kinh.DS.map(k => k.ma), () => {
      const T = man;
      if (!T.de) Object.assign(T, { de: deThi(), i: 0, buoc: 0, diem: 0, sai: [] });
      if (T.i >= T.de.length) return veKetQuaThi(nd, T);
      const q = T.de[T.i], d = q.d, c = q.d.cau[q.j];
      tieuDe('Thi tốt nghiệp', `Đoạn ${T.i + 1}/${T.de.length} · được ${T.diem} điểm`);
      const zh = d.cau.map((x, j) => T.buoc === 0 && j === q.j ? `<mark>${esc(x.zh)}</mark>` : esc(x.zh)).join('');
      nd.innerHTML = `<div class="the luyen"><div class="dem"><span>${['Đọc to', 'Nghĩa cả đoạn', 'Nghĩa của chữ'][T.buoc]}</span><span>${T.i * 3 + T.buoc + 1}/${T.de.length * 3}</span></div>
        <div class="deThi zh" lang="zh-CN">${zh}</div>
        ${T.buoc === 0 ? `<div class="phu">Đọc to phần tô màu. Chỉ có một lượt, đúng từ 70% số âm là được điểm.</div>
          <div id="vungNoi"><button class="noiTo" id="nutNoi" aria-label="Nói">${MIC}</button><div class="phu">Bấm và đọc to</div></div>
          <div class="hang"><button class="nhat" id="boQua">Không đọc được, bỏ qua</button></div>`
        : `<div class="phu">${T.buoc === 1 ? 'Đoạn này nói gì?' : `Trong đoạn này, <b class="zh" lang="zh-CN" style="font-size:24px;color:var(--text)">${esc(q.g[0])}</b> nghĩa là gì?`}</div>
          <div class="chonNghia">${(T.buoc === 1 ? q.nghia : q.chu).map(x => `<button>${esc(x)}</button>`).join('')}</div><div id="sauChon"></div>`}</div>`;
      const xong = dung => {
        if (dung) T.diem++; else if (!T.sai.includes(d)) T.sai.push(d);
        if (++T.buoc > 2) { T.buoc = 0; T.i++; }
        ve(); scrollTo(0, 0);
      };
      if (T.buoc === 0) {
        const vung = $('vungNoi'), an = () => $('boQua').parentElement.classList.add('an');
        $('boQua').onclick = () => { an(); hienDap(null, false); };
        $('nutNoi').onclick = async () => {
          an();
          const kq = await ghiVaCham(vung, c);
          if (man !== T) return;
          if (!kq) { $('boQua').parentElement.classList.remove('an'); return; }   // lỗi micro: thử lại bằng cách bấm lại
          hienDap(kq, kq.chu ? kq.chu.diem >= 70 : null);
        };
        // dung = null: máy không nghe ra chữ, người học tự chấm
        const hienDap = (kq, dung) => {
          const dapAn = `<div class="dapAn zh" lang="zh-CN" style="font-size:22px">${esc(c.zh)}<small>${esc(c.py)}</small></div>`;
          const ten = dung == null ? 'Máy không chấm được, bạn tự chấm: mình đọc có đúng không?' : dung ? '✓ Được điểm' : '✗ Chưa được điểm', lop = dung == null ? 'vua' : dung ? 'dung' : 'sai';
          vung.innerHTML = (kq ? htmlKetQua(kq, c, { tieuDe: ten, lop, dapAn }) : `<div class="kq sai"><div class="tieuDe">${ten}</div>${dapAn}</div>`)
            + `<div class="hang"><button class="vien" id="mau">🔊 Nghe mẫu</button>${dung == null ? '<button class="vien" id="tuSai">Chưa đúng</button><button class="chinh" id="tuDung">Đúng</button>' : '<button class="chinh" id="tiep">Tiếp ›</button>'}</div>`;
          if (kq) veDuongThanh(vung, kq);
          $('mau').onclick = () => Noi.doc(c.zh);
          if (dung == null) { $('tuDung').onclick = () => xong(true); $('tuSai').onclick = () => xong(false); } else $('tiep').onclick = () => xong(dung);
        };
      } else {
        const dap = T.buoc === 1 ? d.nghia : q.g[2], cac = [...nd.querySelectorAll('.chonNghia button')];
        cac.forEach(b => b.onclick = () => {
          const dung = b.textContent === dap;
          cac.forEach(x => { x.disabled = true; if (x.textContent === dap) x.classList.add('dung'); });
          if (!dung) b.classList.add('sai');
          $('sauChon').innerHTML = `<div class="hang"><button class="chinh" id="tiep">${dung ? '✓ Đúng' : '✗ Sai'} · Tiếp ›</button></div>`;
          $('tiep').onclick = () => xong(dung);
          $('tiep').scrollIntoView({ block: 'nearest' });
        });
      }
    });
  }
  function veKetQuaThi(nd, T) {
    const tong = T.de.length * 3, pt = Math.round(100 * T.diem / tong), do_ = pt >= DO;
    if (!T.daGhi) {
      T.daGhi = true; THI.lan++; THI.cao = Math.max(THI.cao, pt); if (do_ && !THI.dat) THI.dat = Date.now();
      localStorage.setItem('kinh.thi', JSON.stringify(THI));
      ghiNK('thi', `Thi tốt nghiệp: ${T.diem}/${tong} (${pt}%)`);
    }
    tieuDe('Thi tốt nghiệp', 'Kết quả');
    nd.innerHTML = `<div class="the luyen"><div class="hoi">${do_ ? '🎓 Tốt nghiệp!' : 'Chưa đỗ'}</div>
      <div class="hoi" style="padding:0;font-size:44px">${pt}%</div><div class="phu">Đúng ${T.diem}/${tong} câu, cần từ ${DO}% để đỗ.</div>
      ${T.sai.length ? `<div class="phu">Đoạn nên đọc lại:</div><div class="dsDoan">${T.sai.map((d, i) => `<button class="doanKinh" data-s="${i}"><span class="tenDoan">${esc(tt(d.ma).hv)} ${esc(d.so)}</span><span class="zh" lang="zh-CN">${esc(d.zh)}</span></button>`).join('')}</div>` : ''}
      <button class="chinh nutLon" id="thiLai">Thi đề khác</button></div>`;
    nd.querySelectorAll('[data-s]').forEach(el => el.onclick = () => { const d = T.sai[+el.dataset.s]; di({ t: 'kinhDoan', ma: d.ma, i: DL[d.ma].doan.indexOf(d) }); });
    $('thiLai').onclick = () => di({ t: 'kinhThi' }, false);
  }
})();

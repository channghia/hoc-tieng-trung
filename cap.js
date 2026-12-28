// Các cấp HSK: HSK1 có sẵn trong du-lieu.js, HSK2 trở lên nằm ở cap/hsk<cấp>.js, chỉ tải khi cần.
// Bảng tra chung cho mọi cấp đã tải: Cap.TU (id từ → từ), Cap.CAU (câu → câu mẫu).
(function () {
  const Cap = window.Cap = { DS: window.CAP_HSK, DL: {}, TU: {}, CAU: {} };
  const chuCuaTu = t => [...Noi.chuanHoa(t.w)];                      // bỏ 儿 uốn lưỡi, khớp với t.sy
  Cap.chuCuaTu = chuCuaTu;
  Cap.ten = ma => Cap.DS.find(c => c.ma === ma).ten;

  function nap(ma, D) {
    if (Cap.DL[ma]) return;
    D.ma = ma; D.tuBai = {}; D.npBai = {}; D.INFO = {};
    for (const t of D.TU) {
      t.id = t.id || t.w; t.cap = ma;   // từ trùng mặt chữ với cấp dưới có id riêng, vd. 会#3
      Cap.TU[t.id] = t; (D.tuBai[t.bai] = D.tuBai[t.bai] || []).push(t);
    }
    for (const n of D.NP) {
      (D.npBai[n.bai] = D.npBai[n.bai] || []).push(n);
      for (const c of n.cau) { c.np = n; c.cap = ma; if (!Cap.CAU[c.zh]) Cap.CAU[c.zh] = c; }
    }
    D.GIONG = D.GIONG.map(g => [...g]);
    // Thông tin một chữ (cho nhóm chữ dễ nhầm): phiên âm, nghĩa, từ để nghe
    if (D.TT) for (const c in D.TT) { const [py, ng, w] = D.TT[c]; D.INFO[c] = { py, ng, w }; }
    else for (const c of D.CHU) {
      const mot = Cap.TU[c];
      if (mot) { D.INFO[c] = { py: mot.sy[0], ng: mot.nghia, w: c }; continue; }
      const t = D.TU.find(t => chuCuaTu(t).includes(c));
      if (t) D.INFO[c] = { py: t.sy[chuCuaTu(t).indexOf(c)], ng: 'trong ' + t.w + ': ' + t.nghia, w: t.w };
    }
    Cap.DL[ma] = D;
  }
  window.napCap = nap;
  nap('1', window.HSK1);

  const dangTai = {};
  Cap.tai = ma => Cap.DL[ma] ? Promise.resolve(Cap.DL[ma]) : dangTai[ma] || (dangTai[ma] = new Promise((ok, loi) => {
    const s = document.createElement('script');
    s.src = 'cap/hsk' + ma + '.js';
    s.onload = () => Cap.DL[ma] ? ok(Cap.DL[ma]) : loi(new Error('Tệp dữ liệu ' + Cap.ten(ma) + ' bị lỗi'));
    s.onerror = () => { delete dangTai[ma]; s.remove(); loi(new Error('Không tải được dữ liệu ' + Cap.ten(ma))); };
    document.head.appendChild(s);
  }));

  // Từ chưa có cảnh nhớ: ghép nghĩa từng chữ → [{ c, hv, nghia, vd: [[từ, nghĩa]] }]
  Cap.ghep = t => {
    const G = (Cap.DL[t.cap] || {}).GHEP; if (!G || t.canh) return [];
    const hv = t.hv.split(' ');
    return chuCuaTu(t).map((c, i) => { const [ng, vd] = G[c] || ['', []]; return { c, hv: hv[i] || '', nghia: ng, vd: vd.filter(v => v[0] !== t.w).slice(0, 2) }; });
  };
})();

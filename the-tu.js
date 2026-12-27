// Thẻ từ: tranh cảnh nhớ vẽ riêng (dự phòng: hình ghép từ Twemoji) và thứ tự nét (dữ liệu Make Me a Hanzi, hoạt hình bằng Hanzi Writer).
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Nền màu đậm, đổi theo từ, để mỗi hình có "khí chất" riêng
  const NEN = [['#FF5F6D', '#FFC371'], ['#7F00FF', '#E100FF'], ['#00C6FF', '#0072FF'], ['#11998E', '#38EF7D'], ['#FC466B', '#3F5EFB'],
    ['#F7971E', '#FFD200'], ['#8E2DE2', '#4A00E0'], ['#00B09B', '#96C93D'], ['#EE0979', '#FF6A00'], ['#2193B0', '#6DD5ED'], ['#C33764', '#1D2671'], ['#F953C6', '#B91D73']];
  const bam = s => [...s].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7);
  const TheTu = {};

  // Hình nhớ: emoji chính to ở giữa, emoji phụ nhỏ hơn, xoay nghiêng ở góc
  TheTu.hinh = (t, lop = '') => {
    if (t.tranh) return `<div class="hinh tranh ${lop}" aria-hidden="true"><img src="tranh/${encodeURIComponent(t.w)}.svg" alt="" loading="lazy" draggable="false"></div>`;
    if (!t.hinh) return '';   // HSK4 trở lên chưa có hình: thẻ từ dùng ô ghép nghĩa từng chữ (htmlGhep)
    const [a, b] = NEN[bam(t.w) % NEN.length], h = t.hinh;
    return `<div class="hinh n${h.length} ${lop}" style="background:linear-gradient(135deg,${a},${b})" aria-hidden="true">${h.map((m, i) => `<img class="e${i}" src="hinh/${m}.svg" alt="" loading="lazy" draggable="false">`).join('')}</div>`;
  };

  // Ghép nghĩa: mỗi chữ một ô màu, kèm âm Hán Việt, nghĩa và từ khác có chữ đó
  function htmlGhep(t) {
    const g = window.Cap ? Cap.ghep(t) : [];
    if (!g.length || (g.length === 1 && !g[0].vd.length)) return '';
    return `<h4>${g.length > 1 ? 'Ghép nghĩa từng chữ' : 'Chữ này còn gặp trong'}</h4><div class="ghep">${g.map(x => {
      const [a, b] = NEN[bam(x.c) % NEN.length];
      return `<div><b class="zh" lang="zh-CN" style="background:linear-gradient(135deg,${a},${b})">${esc(x.c)}</b><span class="hv">${esc(x.hv)}</span>${g.length > 1 && x.nghia ? `<span class="gn">${esc(x.nghia)}</span>` : ''}
        ${x.vd.map(v => `<small><span class="zh" lang="zh-CN">${esc(v[0])}</span> ${esc(v[1])}</small>`).join('')}</div>`;
    }).join('')}</div>`;
  }

  // Dữ liệu nét: tải từng chữ khi cần
  const NET = {};
  const taiNet = c => NET[c] || (NET[c] = fetch('lib/net/' + encodeURIComponent(c) + '.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }));
  // Hệ tọa độ dữ liệu: khung 1024, trục y hướng lên, gốc lệch 900
  const LAT = 'transform="matrix(1 0 0 -1 0 900)"';
  const LUOI = '<path d="M0 0L1024 1024M1024 0L0 1024M512 0V1024M0 512H1024" stroke="#E3C9C9" stroke-width="6" stroke-dasharray="24 18" fill="none"/>';
  const MUI = '<defs><marker id="mui" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>';
  // Từng bước: nét đã viết màu đậm, nét đang viết màu đỏ, chấm xanh là điểm đặt bút, mũi tên là hướng đi
  function buocNet(d) {
    return d.strokes.map((_, k) => {
      const m = d.medians[k], s = m[0];
      return `<figure><svg viewBox="0 0 1024 1024">${MUI}${LUOI}<g ${LAT}>
        ${d.strokes.map((p, i) => `<path d="${p}" fill="${i > k ? '#EEE5E5' : i === k ? '#D7263D' : '#163C56'}"/>`).join('')}
        <polyline points="${m.map(p => p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="12" opacity=".9" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#mui)"/>
        <circle cx="${s[0]}" cy="${s[1]}" r="50" fill="#1F7A4D" stroke="#fff" stroke-width="14"/></g></svg><figcaption>${k + 1}</figcaption></figure>`;
    }).join('');
  }
  // Khối thứ tự nét cho một chữ: hoạt hình viết + các bước
  TheTu.net = async (el, c) => {
    el.innerHTML = `<div class="netDau"><div class="khung"></div><div class="netTT"><b class="zh" lang="zh-CN">${esc(c)}</b><span class="soNet">…</span>
      <button class="vien vietLai">▶ Xem viết</button></div></div><div class="cacBuoc"></div>`;
    let d;
    try { d = await taiNet(c); } catch (_) { el.querySelector('.soNet').textContent = 'Chữ này chưa có dữ liệu nét, hoặc mạng đang lỗi'; return; }
    el.querySelector('.soNet').textContent = d.strokes.length + ' nét';
    el.querySelector('.cacBuoc').innerHTML = buocNet(d);
    const khung = el.querySelector('.khung');
    khung.innerHTML = `<svg class="luoi" viewBox="0 0 1024 1024">${LUOI}</svg>`;
    if (!window.HanziWriter) { khung.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 1024 1024"><g ${LAT}>${d.strokes.map(p => `<path d="${p}" fill="#163C56"/>`).join('')}</g></svg>`); return; }
    const w = HanziWriter.create(khung, c, {
      width: 140, height: 140, padding: 6, showOutline: true, showCharacter: false, outlineColor: '#EEE5E5',
      strokeColor: '#163C56', radicalColor: '#075784', strokeAnimationSpeed: 1.2, delayBetweenStrokes: 250,
      charDataLoader: (_, ok) => ok(d)
    });
    const chay = () => w.animateCharacter();
    el.querySelector('.vietLai').onclick = chay;
    return chay;
  };

  // Tấm thẻ lớn của một từ, mở từ dưới lên. ds: danh sách từ để lật trước/sau. o.noiTheo(t): nút nói theo.
  TheTu.mo = (t, ds, o = {}) => {
    let i = Math.max(0, ds.indexOf(t));
    const lop = document.createElement('div');
    lop.className = 'lopThe';
    document.body.appendChild(lop);
    const dong = () => { lop.remove(); document.removeEventListener('keydown', phim); o.dong && o.dong(); };
    const phim = e => { if (e.key === 'Escape') dong(); else if (e.key === 'ArrowRight') lat(1); else if (e.key === 'ArrowLeft') lat(-1); };
    document.addEventListener('keydown', phim);
    lop.onclick = e => { if (e.target === lop) dong(); };
    const lat = b => { const j = i + b; if (j < 0 || j >= ds.length) return; i = j; ve(); };
    async function ve() {
      const t = ds[i], chu = [...new Set(t.w)];
      lop.innerHTML = `<div class="the tuLon">
        <div class="dauThe"><button class="nhat" id="truoc"${i ? '' : ' disabled'} aria-label="Từ trước">‹</button><span>${i + 1}/${ds.length}</span><button class="nhat" id="sau"${i < ds.length - 1 ? '' : ' disabled'} aria-label="Từ sau">›</button><button class="nhat" id="dongThe" aria-label="Đóng">✕</button></div>
        ${TheTu.hinh(t, 'lon')}
        <div class="chuLon zh" lang="zh-CN">${esc(t.w)}</div>
        <div><span class="py">${esc(t.py)}</span> <span class="hv">${esc(t.hv)}</span></div>
        <div class="ngLon">${esc(t.nghia)}</div>
        ${t.am ? `<div class="meo">Chữ này có nhiều âm. Ở đây đọc là <b>${esc(t.py)}</b>, giọng máy có thể đọc thành âm khác, hãy theo phiên âm.</div>` : ''}
        ${t.canh ? `<div class="canh">${esc(t.canh)}</div>` : htmlGhep(t)}
        <div class="hang"><button class="vien" id="ngheThe">🔊 Nghe</button>${o.noiTheo ? '<button class="chinh" id="noiThe">🎤 Nói theo</button>' : ''}</div>
        <h4>Thứ tự nét <small>(chấm xanh: chỗ đặt bút · nét đỏ: nét đang viết)</small></h4>
        ${chu.map(c => `<div class="net" data-c="${esc(c)}"></div>`).join('')}
      </div>`;
      lop.querySelector('#dongThe').onclick = dong;
      lop.querySelector('#truoc').onclick = () => lat(-1);
      lop.querySelector('#sau').onclick = () => lat(1);
      lop.querySelector('#ngheThe').onclick = () => window.Noi && Noi.doc(t.w);
      const n = lop.querySelector('#noiThe'); if (n) n.onclick = () => { dong(); o.noiTheo(t); };
      window.Noi && Noi.doc(t.w);
      const chay = [];
      for (const el of lop.querySelectorAll('.net')) chay.push(await TheTu.net(el, el.dataset.c));
      // viết lần lượt từng chữ một lần cho người học xem
      let k = 0; const tiep = () => { const f = chay[k++]; if (!f || !document.body.contains(lop) || ds[i] !== t) return; const p = f(); if (p && p.then) p.then(tiep); };
      tiep();
    }
    ve();
  };
  window.TheTu = TheTu;
})();

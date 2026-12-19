// Hình khẩu hình: mặt cắt dọc khoang miệng nhìn từ bên trái (mặt quay sang trái) và ô môi nhìn thẳng.
// Mỗi âm là một bộ tham số: vị trí lưỡi, dáng môi, chỗ chạm hoặc khe hẹp, luồng hơi, rung dây thanh, hơi qua mũi.
// Vẽ bằng SVG tại chỗ, không cần tệp ảnh. Toạ độ trong khung đầu 0..175 × 0..170, dịch sang phải 18 để chừa chỗ vẽ hơi trước môi.
const KhauHinh = (() => {
  // Đường viền trên của lưỡi, từ mặt dưới đầu lưỡi (sau răng dưới) tới cuống lưỡi.
  const LUOI = {
    nghi: [[52,108],[49,99],[55,91],[72,85],[94,80],[114,81],[129,90],[137,106],[141,128],[142,158]],
    loi: [[54,108],[52,92],[53,77],[56,69],[63,70],[78,77],[98,81],[116,84],[130,93],[138,108],[141,128],[142,158]],
    rang: [[52,108],[48,96],[47,87],[49,80],[56,79],[74,81],[96,82],[116,84],[130,93],[138,108],[141,128],[142,158]],
    rangKhe: [[52,108],[49,97],[49,90],[51,85],[58,83],[74,84],[96,84],[116,85],[130,93],[138,108],[141,128],[142,158]],
    cong: [[57,108],[56,96],[57,83],[59,71],[61,64],[66,63],[71,69],[84,79],[104,84],[120,86],[132,95],[138,110],[141,128],[142,158]],
    congKhe: [[57,108],[56,96],[57,84],[59,74],[62,68],[67,67],[72,73],[86,81],[104,85],[120,87],[132,95],[138,110],[141,128],[142,158]],
    vom: [[52,108],[49,100],[50,93],[53,83],[57,70],[63,62],[72,58],[84,57],[100,61],[115,70],[127,84],[135,99],[139,114],[141,128],[142,158]],
    vomKhe: [[52,108],[49,100],[50,94],[53,85],[57,74],[63,66],[72,62],[84,61],[100,64],[115,72],[127,85],[135,99],[139,114],[141,128],[142,158]],
    mem: [[52,108],[49,99],[55,92],[70,88],[90,84],[106,75],[117,64],[127,59],[136,63],[140,80],[141,110],[142,158]],
    memKhe: [[52,108],[49,99],[55,92],[70,88],[90,85],[106,78],[117,69],[127,65],[136,68],[140,82],[141,110],[142,158]],
    memMui: [[52,108],[49,99],[55,92],[72,88],[92,84],[108,79],[119,72],[128,70],[136,76],[140,92],[141,115],[142,158]],
    i: [[52,108],[49,99],[52,92],[60,78],[72,66],[86,61],[102,63],[118,72],[131,88],[138,106],[141,128],[142,158]],
    e_: [[52,108],[49,99],[53,92],[62,82],[76,73],[92,70],[108,73],[122,82],[133,96],[139,112],[141,130],[142,158]],
    a: [[52,114],[50,109],[58,106],[78,104],[100,102],[120,101],[132,108],[139,122],[142,140],[142,158]],
    o_: [[52,108],[49,100],[56,96],[74,94],[94,87],[110,79],[122,75],[132,81],[138,96],[141,118],[142,158]],
    u: [[52,108],[49,100],[56,96],[72,94],[92,88],[108,76],[119,66],[129,65],[136,76],[140,98],[141,120],[142,158]],
    ơ: [[52,108],[49,99],[55,92],[70,85],[90,79],[110,78],[125,85],[134,99],[140,118],[142,158]],
  };
  // Môi: mép dưới môi trên (mt), mép trên môi dưới (md), độ chu ra (tr: âm là chu ra trước, dương là kéo sang hai bên), hàm hạ (h).
  const MOI = {
    thuong: { mt: 82, md: 86, tr: 0, h: 0, w: 22, hh: 6 },
    kin: { mt: 84, md: 84, tr: 0, h: 0, w: 22, hh: 0 },
    tron: { mt: 82, md: 86, tr: -6, h: 1, w: 9, hh: 9 },
    tronMo: { mt: 81, md: 88, tr: -4, h: 3, w: 13, hh: 13 },
    det: { mt: 83, md: 86, tr: 2, h: 0, w: 32, hh: 5 },
    mo: { mt: 81, md: 96, tr: 0, h: 9, w: 24, hh: 18 },
    rangMoi: { mt: 80, md: 86, tr: 0, h: 0, w: 26, hh: 4, rm: true },
  };
  // Mỗi âm: luoi, moi, cham (điểm chạm chặn hơi) hoặc khe (khe hẹp hơi xát qua), hoi: 'manh' bật hơi, 'nhe' không bật hơi, 'xat', 'thuong'; rung: dây thanh rung; mui: hơi ra mũi.
  const AM = {
    mau: { luoi: 'nghi', moi: 'thuong', ta: 'Các bộ phận phát âm' },
    b: { luoi: 'nghi', moi: 'kin', cham: [32, 84], hoi: 'nhe', ta: 'Hai môi khép rồi mở ra, không bật hơi, không rung' },
    p: { luoi: 'nghi', moi: 'kin', cham: [32, 84], hoi: 'manh', ta: 'Hai môi khép rồi bật mạnh luồng hơi ra' },
    f: { luoi: 'nghi', moi: 'rangMoi', khe: [43, 87], hoi: 'xat', ta: 'Răng trên chạm nhẹ môi dưới, hơi xát qua khe' },
    d: { luoi: 'loi', moi: 'thuong', cham: [55, 68], hoi: 'nhe', ta: 'Đầu lưỡi chạm lợi trên rồi bật ra, không bật hơi' },
    t: { luoi: 'loi', moi: 'thuong', cham: [55, 68], hoi: 'manh', ta: 'Đầu lưỡi chạm lợi trên, bật mạnh hơi ra' },
    l: { luoi: 'loi', moi: 'thuong', cham: [55, 68], hoi: 'ben', rung: 1, ta: 'Đầu lưỡi chạm lợi trên, hơi thoát ra hai bên mép lưỡi, có rung' },
    n: { luoi: 'loi', moi: 'thuong', cham: [55, 68], hoi: 'mui', rung: 1, mui: 1, ta: 'Đầu lưỡi chạm lợi trên, hơi ra mũi' },
    g: { luoi: 'mem', moi: 'thuong', cham: [127, 58], hoi: 'nhe', ta: 'Cuống lưỡi chạm vòm mềm rồi bật ra, không bật hơi' },
    k: { luoi: 'mem', moi: 'thuong', cham: [127, 58], hoi: 'manh', ta: 'Cuống lưỡi chạm vòm mềm, bật mạnh hơi ra' },
    ng: { luoi: 'memMui', moi: 'thuong', cham: [127, 69], hoi: 'mui', rung: 1, mui: 1, ta: 'Cuống lưỡi áp vòm mềm (hạ xuống), hơi ra mũi' },
    h: { luoi: 'memKhe', moi: 'thuong', khe: [126, 61], hoi: 'xat', ta: 'Cuống lưỡi nâng sát vòm mềm, hơi xát ở đó (không phải h ở cổ họng như tiếng Việt)' },
    zh: { luoi: 'cong', moi: 'thuong', cham: [63, 62], hoi: 'nhe', ta: 'Đầu lưỡi uốn lên chạm ngay sau lợi (đầu vòm cứng), không bật hơi' },
    ch: { luoi: 'cong', moi: 'thuong', cham: [63, 62], hoi: 'manh', ta: 'Đầu lưỡi uốn lên chạm ngay sau lợi, bật mạnh hơi ra' },
    sh: { luoi: 'congKhe', moi: 'thuong', khe: [63, 65], hoi: 'xat', ta: 'Đầu lưỡi uốn lên gần sát chỗ sau lợi, hơi xát qua khe' },
    r: { luoi: 'congKhe', moi: 'thuong', khe: [63, 65], hoi: 'xat', rung: 1, ta: 'Lưỡi như sh nhưng hở hơn, xát nhẹ, có rung dây thanh' },
    z: { luoi: 'rang', moi: 'det', cham: [48, 80], hoi: 'nhe', ta: 'Đầu lưỡi phẳng chạm sau răng trên, không bật hơi' },
    c: { luoi: 'rang', moi: 'det', cham: [48, 80], hoi: 'manh', ta: 'Đầu lưỡi phẳng chạm sau răng trên, bật mạnh hơi ra' },
    s: { luoi: 'rangKhe', moi: 'det', khe: [48, 83], hoi: 'xat', ta: 'Đầu lưỡi phẳng gần sau răng trên, hơi xát qua khe' },
    j: { luoi: 'vom', moi: 'det', cham: [66, 59], hoi: 'nhe', ta: 'Đầu lưỡi tì sau răng dưới, phần trước mặt lưỡi áp chỗ sau lợi và đầu vòm cứng, không bật hơi' },
    q: { luoi: 'vom', moi: 'det', cham: [66, 59], hoi: 'manh', ta: 'Lưỡi như j (đầu lưỡi tì răng dưới), bật mạnh hơi ra' },
    x: { luoi: 'vomKhe', moi: 'det', khe: [66, 61], hoi: 'xat', ta: 'Đầu lưỡi tì răng dưới, mặt lưỡi gần sát chỗ sau lợi, hơi xát qua khe' },
    i: { luoi: 'i', moi: 'det', hoi: 'thuong', rung: 1, ta: 'Lưỡi nâng cao phía trước, môi dẹt' },
    ü: { luoi: 'i', moi: 'tron', hoi: 'thuong', rung: 1, ta: 'Lưỡi như "i", môi chúm tròn như "u"' },
    u: { luoi: 'u', moi: 'tron', hoi: 'thuong', rung: 1, ta: 'Cuống lưỡi nâng cao, môi chúm tròn' },
    a: { luoi: 'a', moi: 'mo', hoi: 'thuong', rung: 1, ta: 'Hàm hạ, lưỡi thấp, miệng mở rộng' },
    e: { luoi: 'o_', moi: 'thuong', hoi: 'thuong', rung: 1, ta: 'Lưỡi lùi về sau, môi không tròn' },
    o: { luoi: 'o_', moi: 'tronMo', hoi: 'thuong', rung: 1, ta: 'Lưỡi lùi về sau, môi tròn' },
    ê: { luoi: 'e_', moi: 'det', hoi: 'thuong', rung: 1, ta: 'Lưỡi phía trước, cao vừa, môi hơi dẹt' },
    ơ: { luoi: 'ơ', moi: 'thuong', hoi: 'thuong', rung: 1, ta: 'Lưỡi ở giữa, thả lỏng' },
    er: { luoi: 'congKhe', moi: 'thuong', hoi: 'thuong', rung: 1, ta: 'Đọc "ơ" rồi cong đầu lưỡi lên' },
    'i-cong': { luoi: 'congKhe', moi: 'thuong', khe: [63, 65], hoi: 'thuong', rung: 1, ta: 'Giữ lưỡi cong như zh ch sh r, kéo dài thành gần "ư"' },
    'i-phang': { luoi: 'rangKhe', moi: 'det', khe: [48, 83], hoi: 'thuong', rung: 1, ta: 'Giữ lưỡi phẳng sau răng như z c s, kéo dài thành gần "ư"' },
  };

  // Đường cong mượt qua các điểm (Catmull-Rom sang Bézier).
  const muot = (p, dong) => {
    let d = 'M' + p[0];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)},${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)},${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c}`;
    }
    return d + (dong ? 'Z' : '');
  };
  const DA = '#F4D3BD', VIEN = '#8A5A44', KHI = '#FFFFFF', HOI = '#1E78C8', DO = '#D92D20';

  function matCat(a, nhan) {
    const m = MOI[a.moi], h = m.h, tr = m.tr, mt = m.mt, md = m.md;
    const xL = 20 + tr; // mép môi ngoài cùng
    const mdTr = m.rm ? 36 : 24 + tr; // môi dưới thụt vào khi răng cắn môi (âm f)
    const mdTop = m.rm ? 86 : md;
    // Đầu, mặt nghiêng: trán, mũi, môi, cằm, cổ.
    const dau = `M24,0 C24,14 18,30 8,46 C6,50 10,55 16,55 C20,56 22,58 24,61 C${xL},66 ${xL - 2},74 ${xL + 2},${mt}
      L40,${mt} L40,${mdTop} L${mdTr + 2},${mdTop} C${mdTr - 3},${mdTop + 4} ${mdTr - 2},${mdTop + 10} ${mdTr + 6},${104 + h}
      C${22},${110 + h} ${16},${118 + h} ${18},${128 + h} C${20},${140 + h} 34,${146 + h} 50,${148 + h} C62,150 68,158 70,170 L160,170 L160,0 Z`;
    const mieng = `M40,${mt} L44,78 L48,72 L53,67 L58,63 L66,59 L80,55 L98,54 L114,56 L120,52 L128,46 L140,44 L150,52 L152,60 L152,170 L130,170
      C130,160 128,152 120,${146} C104,${138 + h / 2} 84,${130 + h} 56,${120 + h} L46,${114 + h} L41,${mdTop + 1} L40,${mdTop} Z`;
    const mui = 'M12,54 C16,48 30,41 50,38 C74,35 112,34 134,39 C144,42 150,50 152,60 C146,56 136,51 124,50 C110,48 90,47 70,47 C50,47 34,51 24,57 C20,58 15,57 12,54 Z';
    const vomMem = a.mui
      ? 'M113,51 C121,51 129,58 133,68 C136,75 136,80 133,82 C129,81 125,73 120,65 C117,60 115,58 113,57 Z'
      : 'M113,51 C124,47 140,49 152,53 L152,60 C140,60 126,62 113,57 Z';
    const luoi = LUOI[a.luoi], dayLuoi = [[120, 146 + h / 2], [84, 130 + h], [56, 120 + h]];
    const pLuoi = muot(luoi) + muot([luoi[luoi.length - 1], ...dayLuoi, luoi[0]]).replace(/^M[^C]*/, '') + 'Z';
    const rangTren = 'M40,64 C40,72 41,80 43,86 L46,86 C48,80 48,72 47,64 Z';
    const rangDuoi = `M42,${112 + h} C42,${104 + h} 43,${97 + h} 44,${93 + h} L47,${93 + h} C49,${98 + h} 49,${105 + h} 48,${112 + h} Z`;
    const moiTren = `M24,62 C${xL},66 ${xL - 2},74 ${xL + 2},${mt} L41,${mt} C41,${mt - 6} 41,68 39,63 Z`;
    const moiDuoi = `M${mdTr + 2},${mdTop} L42,${mdTop} C43,${mdTop + 4} 43,${mdTop + 9} 41,${mdTop + 12} L${mdTr + 2},${mdTop + 12} C${mdTr - 3},${mdTop + 9} ${mdTr - 3},${mdTop + 4} ${mdTr + 2},${mdTop} Z`;
    const giua = (mt + mdTop) / 2;
    let s = `<path d="${dau}" fill="${DA}" stroke="${VIEN}" stroke-width="1.2"/>
      <path d="${mui}" fill="${KHI}" stroke="${VIEN}" stroke-width=".8"/>
      <path d="${mieng}" fill="${KHI}" stroke="${VIEN}" stroke-width=".8"/>
      <path d="${vomMem}" fill="${DA}" stroke="${VIEN}" stroke-width="1"/>
      <path d="${pLuoi}" fill="#E77F7F" stroke="#A84646" stroke-width="1.2"/>
      <path d="${moiTren}" fill="#E39A92" stroke="${VIEN}" stroke-width="1"/>
      <path d="${moiDuoi}" fill="#E39A92" stroke="${VIEN}" stroke-width="1"/>
      <path d="${rangTren}" fill="#fff" stroke="#8C99A3" stroke-width="1"/>
      <path d="${rangDuoi}" fill="#fff" stroke="#8C99A3" stroke-width="1"/>`;
    // Rung dây thanh: đường răng cưa ở họng.
    if (a.rung) s += `<path d="M139,158 l3,-4 l3,4 l3,-4 l3,4 l3,-4" fill="none" stroke="${HOI}" stroke-width="1.6"/>`;
    // Luồng hơi.
    const muiTen = (x, y, dx) => `<path d="M${x},${y} l${dx * 6},-4 M${x},${y} l${dx * 6},4" stroke="${HOI}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    if (a.hoi === 'manh') {
      s += `<g stroke="${HOI}" stroke-width="2.2" stroke-linecap="round" fill="none">
        <path d="M${xL - 3},${giua - 2} Q${xL - 12},${giua - 10} -14,${giua - 14}"/><path d="M${xL - 3},${giua} L-16,${giua}"/><path d="M${xL - 3},${giua + 2} Q${xL - 12},${giua + 10} -14,${giua + 14}"/></g>
        ${muiTen(-16, giua, 1)}`;
    } else if (a.hoi === 'nhe') {
      s += `<path d="M${xL - 3},${giua} L${xL - 13},${giua}" stroke="${HOI}" stroke-width="1.4" stroke-dasharray="2 2" fill="none"/>`;
    } else if (a.hoi === 'xat' && a.khe) {
      const [kx, ky] = a.khe;
      s += `<path d="M${kx},${ky} L${Math.max(36, kx - 6)},${ky + (giua - ky) * .2} L34,${giua} L-10,${giua}" stroke="${HOI}" stroke-width="1.6" stroke-dasharray="4 2.5" fill="none"/>${muiTen(-12, giua, 1)}`;
    } else if (a.hoi === 'ben') {
      s += `<path d="M${xL - 3},${giua} L-8,${giua}" stroke="${HOI}" stroke-width="1.4" stroke-dasharray="4 2.5" fill="none"/>${muiTen(-10, giua, 1)}`;
    } else if (a.hoi === 'mui') {
      s += `<path d="M144,64 C144,52 136,44 110,41 C80,38 40,40 14,52 L-6,60" stroke="${HOI}" stroke-width="1.6" stroke-dasharray="4 2.5" fill="none"/>${muiTen(-8, 61, 1)}`;
    } else if (a.hoi === 'thuong') {
      s += `<path d="M${xL - 3},${giua} L-8,${giua}" stroke="${HOI}" stroke-width="1.4" fill="none"/>${muiTen(-10, giua, 1)}`;
    }
    // Chỗ chạm (chặn hơi) và khe hẹp (hơi xát qua).
    if (a.cham) s += `<circle cx="${a.cham[0]}" cy="${a.cham[1]}" r="4.5" fill="${DO}" stroke="#fff" stroke-width="1.2"/>`;
    if (a.khe) s += `<circle cx="${a.khe[0]}" cy="${a.khe[1]}" r="6" fill="none" stroke="${DO}" stroke-width="1.6" stroke-dasharray="3 2"/>`;
    if (nhan) {
      const n = (x, y, t, x2, y2, neo) => `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="#556D7E" stroke-width=".7"/><text x="${x2}" y="${y2 + (y2 > y ? 8 : -2)}" text-anchor="${neo || 'middle'}">${t}</text>`;
      s += `<g font-size="8" fill="#163C56" font-family="system-ui,sans-serif">
        <text x="88" y="44.5" text-anchor="middle" font-size="7">khoang mũi</text>
        ${n(53, 67, 'lợi', 34, -4)} ${n(82, 55, 'vòm cứng', 82, -4)} ${n(128, 57, 'vòm mềm', 134, -4)}
        ${n(42, 80, 'răng', -14, 104, 'start')} ${n(21, 72, 'môi', -14, 66, 'start')}
        ${n(51, 100, 'đầu lưỡi', 34, 180)} ${n(88, 84, 'mặt lưỡi', 88, 180)} ${n(131, 96, 'cuống lưỡi', 140, 180)} ${n(148, 132, 'họng', 160, 112, 'start')}</g>`;
    }
    return `<g transform="translate(18,0)">${s}</g>`;
  }

  // Môi nhìn thẳng.
  function moiThang(a, x, y) {
    const m = MOI[a.moi], rx = m.w / 2 + 8, ry = Math.max(m.hh / 2 + 7, 9);
    let s = `<g transform="translate(${x},${y})"><rect x="-28" y="-22" width="56" height="44" rx="6" fill="#FFF7F1" stroke="#D5DEE7"/>
      <ellipse rx="${rx}" ry="${ry}" fill="#E39A92" stroke="${VIEN}" stroke-width="1"/>`;
    if (m.hh) s += `<ellipse rx="${m.w / 2}" ry="${m.hh / 2}" fill="#5B2B2B"/>`;
    else s += `<path d="M${-m.w / 2 - 4},0 Q0,2 ${m.w / 2 + 4},0" stroke="${VIEN}" stroke-width="1.4" fill="none"/>`;
    if (m.rm) s += `<rect x="-8" y="-2.5" width="16" height="4" rx="1" fill="#fff" stroke="#8C99A3" stroke-width=".6"/>`;
    else if (m.hh >= 5 && m.w > 16) s += `<rect x="${-m.w / 2 + 4}" y="${-m.hh / 2}" width="${m.w - 8}" height="${Math.min(4, m.hh / 2)}" fill="#fff"/>`;
    return s + `<text y="30" text-anchor="middle" font-size="7" fill="#556D7E" font-family="system-ui,sans-serif">môi nhìn thẳng</text></g>`;
  }

  // Hình vòm miệng (palatogram): nhìn vòm miệng từ dưới lên, răng cửa ở trên, tô đỏ chỗ lưỡi chạm.
  // Vùng chạm là dải bám mép trong cung răng, đi từ răng hàm (góc 0°) tới phía trước (90° là giữa răng cửa); w = bề rộng dải.
  // Theo Ladefoged & Wu (1984), Lee & Zee (2003): s đầu lưỡi sau răng cửa, rãnh hẹp; sh đầu lưỡi sau lợi, rãnh rộng hơn, phía trước trống;
  // x mặt lưỡi áp vùng rộng, rãnh hẹp dài ở sau lợi – đầu vòm cứng; l chặn giữa lợi, hai bên hở.
  const VOM = {
    s: { tu: 0, den: 84, w: () => 8, hoi: 'giua', ta: 'Hai mép lưỡi áp răng hàm, chừa một rãnh rất hẹp ngay sau răng cửa' },
    sh: { tu: 0, den: 54, w: g => g < 38 ? 8 : 8 + (g - 38) * 0.9, hoi: 'giua', ta: 'Mép lưỡi áp hai bên, đầu lưỡi chặn ngay sau lợi; rãnh rộng hơn s, phía trước để trống' },
    x: { tu: 0, den: 78, w: g => g < 28 ? 10 : Math.min(26, 10 + (g - 28) * 0.45), hoi: 'giua', ta: 'Mặt lưỡi áp thành vùng rộng, rãnh hẹp và dài ở chỗ sau lợi, đầu vòm cứng' },
    l: { tu: 60, den: 90, w: () => 12, hoi: 'ben', ta: 'Đầu lưỡi chặn giữa lợi, hai bên hở, hơi thoát ra hai mép lưỡi' },
  };
  const CX = 60, CY = 112, RX = 34, RY = 92; // mép trong cung răng: nửa elip
  const diem = (g, rx, ry, ben) => { const r = g * Math.PI / 180; return [+(CX + ben * rx * Math.cos(r)).toFixed(1), +(CY - ry * Math.sin(r)).toFixed(1)]; };
  function vom(ten) {
    const v = VOM[ten]; if (!v) return '';
    let s = `<rect x="0" y="0" width="120" height="132" rx="8" fill="#FFF7F1"/>
      <path d="M${CX - 46},${CY} C${CX - 46},40 ${CX - 30},6 ${CX},6 C${CX + 30},6 ${CX + 46},40 ${CX + 46},${CY} Z" fill="#E9A99B" stroke="${VIEN}" stroke-width="1"/>
      <path d="M${CX - RX},${CY} A${RX},${RY} 0 0 1 ${CX + RX},${CY} Z" fill="${DA}" stroke="${VIEN}" stroke-width=".8"/>
      <rect x="${CX - RX}" y="${CY}" width="${RX * 2}" height="14" fill="#EBC3AE"/>
      <path d="M${CX - RX},${CY} L${CX + RX},${CY}" stroke="${VIEN}" stroke-width=".7" stroke-dasharray="2 2"/>`;
    // Răng: bảy cái mỗi bên dọc cung răng.
    for (const ben of [-1, 1]) for (let i = 0; i < 7; i++) {
      const g = 8 + i * 12.3, [x, y] = diem(g, RX + 6, RY + 7, ben);
      s += `<ellipse cx="${x}" cy="${y}" rx="${i > 4 ? 3.2 : 4.2}" ry="${i > 4 ? 4 : 4.6}" fill="#fff" stroke="#8C99A3" stroke-width=".6" transform="rotate(${(ben * (90 - g)).toFixed(0)} ${x} ${y})"/>`;
    }
    // Đường lợi (sau răng cửa).
    s += `<path d="${muot(Array.from({ length: 7 }, (_, i) => diem(30 + i * 20, RX - 6, RY - 12, -1)))}" fill="none" stroke="${VIEN}" stroke-width=".6" stroke-dasharray="2 2"/>`;
    // Vùng lưỡi chạm.
    for (const ben of [-1, 1]) {
      const ngoai = [], trong = [];
      for (let g = v.tu; g <= v.den + .01; g += 3) { ngoai.push(diem(g, RX, RY, ben)); const w = v.w(g); trong.unshift(diem(g, RX - w, RY - w, ben)); }
      if (v.tu === 0) { ngoai.unshift([CX + ben * RX, CY + 6]); trong.push([CX + ben * (RX - v.w(0)), CY + 6]); }
      s += `<path d="M${ngoai.concat(trong).join('L')}Z" fill="${DO}" fill-opacity=".78" stroke="#A3201A" stroke-width=".6" stroke-linejoin="round"/>`;
    }
    const mt = (x, y, dx, dy) => { const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; return `<path d="M${x},${y} l${(-ux * 5 - uy * 3).toFixed(1)},${(-uy * 5 + ux * 3).toFixed(1)} M${x},${y} l${(-ux * 5 + uy * 3).toFixed(1)},${(-uy * 5 - ux * 3).toFixed(1)}" stroke="${HOI}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`; };
    if (v.hoi === 'giua') s += `<path d="M${CX},${CY + 10} L${CX},3" stroke="${HOI}" stroke-width="1.6" stroke-dasharray="4 2.5" fill="none"/>${mt(CX, 2, 0, -1)}`;
    else s += [-1, 1].map(b => `<path d="M${CX},${CY + 10} C${CX},80 ${CX + b * 22},66 ${CX + b * 30},48 L${CX + b * 52},40" stroke="${HOI}" stroke-width="1.6" stroke-dasharray="4 2.5" fill="none"/>${mt(CX + b * 53, 39.6, b, -.35)}`).join('');
    s += `<g font-size="6.5" fill="#163C56" font-family="system-ui,sans-serif" text-anchor="middle">
      <text x="${CX}" y="130">vòm mềm</text><text x="${CX}" y="${ten === 'l' ? 74 : 92}" fill="#556D7E">vòm cứng</text></g>`;
    return `<svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vòm miệng nhìn từ dưới lên, âm ${ten}: ${v.ta}">${s}</svg>`;
  }

  // Vẽ một âm: trả về chuỗi <svg>. nhan = true thì ghi tên các bộ phận.
  function ve(ten, nhan) {
    const a = AM[ten]; if (!a) return '';
    return `<svg viewBox="${nhan ? '0 -16 200 206' : '0 0 236 172'}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Khẩu hình ${ten}: ${a.ta}">
      ${matCat(a, nhan)}${nhan ? '' : moiThang(a, 208, 28)}</svg>`;
  }
  return { ve, vom, coVom: ten => !!VOM[ten], moTaVom: ten => (VOM[ten] || {}).ta || '', AM, CAC: Object.keys(AM).filter(k => k !== 'mau'), moTa: ten => (AM[ten] || {}).ta || '' };
})();

// Tranh bài 1–4: chào hỏi, tên và quê, con số, gia đình
const L = require('./thu-vien.js');
const { K, S, SKIN, khung, mat, TOC, chi, nguoi, nhan, bong, chu, sao, tim, tia, vut } = L;
const T = {};
const ZH = L.ZH;
// Người cúi chào: xoay quanh bàn chân
const cui = (x, y, goc, o) => `<g transform="rotate(${goc} ${x} ${y})">${nguoi(x, y, o)}</g>`;
const nhom = (ds) => ds.map(([x, y, o]) => nguoi(x, y, o)).join('');

// ===== Bài 1 =====
T['你'] = khung('#FDDB92', '#D1FDFF', `
  ${L.ngonTay(70, 110, 1.6, 0)}
  ${nguoi(185, 228, { mood: 'choang', toc: TOC.nam(), ao: '#7E57C2', tT: [150, 150], tP: [214, 120], kP: [216, 150] })}
  ${tia(185, 98, 32, 44, 8, 4)}
  ${bong(10, 20, 100, 44, 'Bạn đó!', 20, { duoiP: true })}
  ${nhan(36, 205, '亻', '#FFF59D')}`);
T['您'] = khung('#FBD3E9', '#BB377D', `
  ${cui(95, 225, 28, { mood: 'cuoi', toc: TOC.nam(), ao: '#3949AB', tT: [150, 150], tP: [160, 160] })}
  ${tim(178, 120, 2.6, '#FF1744')}
  ${tia(178, 160, 50, 64, 12, 4)}
  ${nhan(40, 40, '你', '#FFF59D')}${chu(76, 52, '+', 30, '#fff')}${nhan(112, 40, '心', '#FFCDD2')}`);
T['你们'] = khung('#A1C4FD', '#C2E9FB', `
  ${L.ngonTay(50, 70, 1.2, 20)}
  ${nhom([[120, 228, { s: .7, toc: TOC.nam(), ao: '#EF5350', mood: 'choang' }], [165, 222, { s: .75, toc: TOC.nu(), vay: true, ao: '#AB47BC', mood: 'vui' }], [210, 228, { s: .7, toc: TOC.nam('#6D4C41'), ao: '#26A69A', mood: 'cuoi' }], [142, 238, { s: .7, toc: TOC.be(), ao: '#FFA726', mood: 'nhay' }], [190, 240, { s: .7, toc: TOC.nu('#212121'), ao: '#29B6F6', mood: 'choang' }]])}
  <path d="M100 120Q160 70 230 120" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/>
  ${bong(130, 16, 100, 44, 'Các bạn!', 18)}`);
T['我们'] = khung('#F6D365', '#FDA085', `
  <path d="M20 230V60H220V230" fill="none" stroke="${K}" stroke-width="20"/><path d="M20 230V60H220V230" fill="none" stroke="#E53935" stroke-width="11"/><rect x="10" y="44" width="220" height="22" fill="#FFCA28" ${S()}/>
  ${nhom([[70, 230, { s: .8, toc: TOC.nam(), ao: '#42A5F5', tT: [40, 90], tP: [96, 160] }], [120, 230, { s: .85, toc: TOC.nu(), vay: true, ao: '#EC407A', tT: [100, 80], tP: [140, 80], mood: 'cuoi' }], [170, 230, { s: .8, toc: TOC.nam('#6D4C41'), ao: '#66BB6A', tP: [200, 90], tT: [144, 160], mood: 'nhay' }]])}
  ${nhan(30, 30, '亻', '#FFF59D')}${nhan(210, 30, '门', '#B3E5FC')}`);
T['他'] = khung('#E0EAFC', '#CFDEF3', `
  <path d="M150 0V240" stroke="#B0BEC5" stroke-width="4"/>
  ${nguoi(190, 225, { toc: TOC.nam(), ao: '#5C6BC0', mood: 'binh', mu: (x, y, r) => L.rauMep(x, y, r) })}
  ${L.ngonTay(60, 110, 1.3, 0)}
  ${chu(60, 200, 'Anh ấy', 26, '#fff')}
  ${nhan(30, 30, '亻', '#FFF59D')}`);
T['她'] = khung('#FFDEE9', '#B5FFFC', `
  ${nguoi(185, 225, { toc: TOC.nu('#4E342E'), vay: true, ao: '#EC407A', mood: 'cuoi', mu: (x, y, r) => L.no(x, y, r) })}
  ${L.ngonTay(60, 110, 1.3, 0)}
  ${chu(60, 200, 'Cô ấy', 26, '#fff')}
  ${nhan(30, 30, '女', '#F8BBD0')}`);
T['他们'] = khung('#C9D6FF', '#E2E2E2', `
  ${L.dat(200, '#AED581')}
  ${nhom([[130, 200, { s: .55, toc: TOC.nam(), ao: '#5C6BC0' }], [165, 196, { s: .6, toc: TOC.nu(), vay: true, ao: '#EC407A', mood: 'cuoi' }], [200, 200, { s: .55, toc: TOC.nam('#6D4C41'), ao: '#26A69A', mood: 'binh' }]])}
  ${L.ngonTay(50, 100, 1.1, 10)}
  ${bong(110, 20, 110, 40, 'Họ đấy!', 18)}`);
T['她们'] = khung('#FF9A9E', '#FAD0C4', `
  ${nhom([[60, 228, { s: .8, toc: TOC.nu('#212121'), vay: true, ao: '#AB47BC', mood: 'cuoi', tP: [86, 120] }], [120, 228, { s: .85, toc: TOC.duoiNgua('#8D6E63'), vay: true, ao: '#FF7043', mood: 'nhay', tT: [96, 124] }], [180, 228, { s: .8, toc: TOC.nu('#5D2E1A'), vay: true, ao: '#26C6DA', mood: 'cuoi', mu: (x, y, r) => L.no(x, y, r, '#FFEB3B') }]])}
  ${chu(40, 60, 'hi', 26, '#fff')}${chu(200, 50, 'hi', 26, '#fff')}${chu(120, 36, 'hihi', 22, '#fff')}`);
T['大家'] = khung('#F093FB', '#F5576C', `
  <rect x="56" y="150" width="128" height="90" fill="#FFF3E0" ${S()}/><rect x="104" y="186" width="32" height="54" fill="#8D6E63" ${S(4)}/>
  <g transform="translate(20 50) rotate(-20 120 60)"><path d="M50 80L120 30L190 80Z" fill="#E53935" ${S()}/></g>
  <path d="M70 120l-10 -14M120 110v-16M170 120l10 -14" ${S(4)}/>
  ${nhom([[80, 140, { s: .55, toc: TOC.nam(), ao: '#42A5F5', tT: [60, 40], tP: [100, 40] }], [120, 130, { s: .6, toc: TOC.nu(), vay: true, ao: '#FFCA28', tT: [98, 30], tP: [142, 30], mood: 'cuoi' }], [160, 140, { s: .55, toc: TOC.gia(), ao: '#8D6E63', tT: [140, 40], tP: [180, 40] }]])}
  ${[[30, 40, '#FFEB3B'], [210, 30, '#40C4FF'], [40, 120, '#69F0AE'], [205, 110, '#FF4081'], [120, 20, '#fff']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="10" height="16" fill="${c}" transform="rotate(${x} ${x} ${y})" ${S(2)}/>`).join('')}
  ${L.phaoHoa(36, 70, 18, '#FFEB3B')}${L.phaoHoa(206, 70, 18, '#69F0AE')}`);
T['老师'] = khung('#D4FC79', '#96E6A1', `
  ${L.bang(110, 30, 120, 90, '学', 50)}
  ${nguoi(70, 230, { toc: TOC.gia(), ao: '#795548', mood: 'binh', tP: [140, 70], kP: [120, 110], tren: `<path d="M58 132Q60 200 70 228Q80 200 82 132Z" fill="#ECEFF1" ${S(4)}/>`, mu: (x, y, r) => L.kinh(x, y, r) })}
  <path d="M140 70L190 60" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M140 70L190 60" stroke="#FFCA28" stroke-width="5" stroke-linecap="round"/>
  ${chu(205, 160, 'cộp!', 22, '#fff')}`);
T['学生'] = khung('#A1C4FD', '#C2E9FB', `
  ${L.dat(214, '#AED581')}
  <g transform="rotate(14 120 214)">${nguoi(120, 214, { s: .85, toc: TOC.be(), ao: '#FF7043', mood: 'chong', tT: [96, 160], tP: [150, 150] })}</g>
  ${L.cap(70, 120, 1.5, '#1E88E5')}
  <path d="M30 60q8 -6 14 2M20 80q8 -6 14 2" fill="none" ${S(3)}/>
  ${vut(180, 90, 3, 16)}`);
T['同学'] = khung('#FFECD2', '#FCB69F', `
  ${chi('M95 130L120 120', '#E53935', 10)}${chi('M145 130L120 120', '#1E88E5', 10)}${L.tay(120, 120, 10)}
  ${L.cap(65, 150, 1.4, '#E53935')}${L.cap(175, 150, 1.4, '#1E88E5')}
  ${mat(65, 118, 18, 'cuoi')}${mat(175, 118, 18, 'vui')}
  ${chi('M30 200l-6 26', '#E53935', 9)}${chi('M100 200l6 26', '#E53935', 9)}${chi('M140 200l-6 26', '#1E88E5', 9)}${chi('M210 200l6 26', '#1E88E5', 9)}
  ${sao(120, 70, 14)}${sao(40, 40, 9)}${sao(200, 40, 9)}`);
T['谢谢'] = khung('#FAD0C4', '#FFD1FF', `
  ${cui(70, 228, 18, { toc: TOC.nam(), ao: '#5C6BC0', mood: 'cuoi', tT: [96, 140], tP: [104, 138] })}
  ${nguoi(185, 228, { toc: TOC.nu(), vay: true, ao: '#26A69A', mood: 'choang', tT: [150, 140], tP: [210, 150] })}
  ${L.boHoa(160, 110, 1.15)}
  ${bong(10, 14, 110, 40, 'xièxie!', 20, { duoiP: true })}`);
T['不客气'] = khung('#E0C3FC', '#8EC5FC', `
  ${nguoi(70, 228, { toc: TOC.nu('#3E2723'), ao: '#EC407A', vay: true, mood: 'cuoi', tT: [110, 120], tP: [112, 150] })}
  ${L.quaTang(140, 128, 1)}
  ${nguoi(190, 228, { toc: TOC.nam(), ao: '#FFA726', mood: 'nhay', tT: [160, 110], tP: [218, 80], kP: [222, 120] })}
  <path d="M200 50q12 6 24 0M200 64q12 6 24 0" fill="none" ${S(4)}/>
  ${bong(10, 14, 120, 40, 'bú kèqi!', 20, { duoiP: true })}`);
T['对不起'] = khung('#CFD9DF', '#E2EBF0', `
  ${cui(70, 228, 40, { toc: TOC.nam(), ao: '#78909C', mood: 'buon', tT: [96, 196], tP: [110, 190] })}
  <g transform="translate(180 90)">${tim(-14, 0, 2.2, '#E53935')}<path d="M-14 6l8 14l-10 10l8 14" fill="none" stroke="${K}" stroke-width="5"/></g>
  ${L.giot(150, 130, .8)}${L.giot(170, 150, .6)}
  ${bong(130, 170, 100, 40, 'duìbuqǐ', 18)}`);
T['没关系'] = khung('#C2E9FB', '#A1C4FD', `
  <circle cx="120" cy="120" r="80" fill="#fff" opacity=".35"/>
  ${nguoi(120, 228, { toc: TOC.nam(), ao: '#FFB300', mood: 'ngu', tT: [70, 186], tP: [176, 110], kP: [176, 160] })}
  <circle cx="178" cy="104" r="12" fill="none" stroke="${K}" stroke-width="6"/><circle cx="178" cy="104" r="12" fill="none" stroke="${SKIN}" stroke-width="2"/>
  ${chu(60, 60, 'OK', 34, '#fff')}`);
T['再见'] = khung('#FFE29F', '#FFA99F', `
  ${L.dat(200, '#AED581')}
  <path d="M120 200L150 120H170L200 200Z" fill="#BCAAA4" opacity=".7"/>
  ${L.cua(20, 70, 70, 130, '#8D6E63', 30)}
  ${nguoi(160, 150, { s: .45, toc: TOC.nam(), ao: '#E53935', tP: [175, 80] })}
  ${nguoi(55, 228, { s: .9, toc: TOC.nu(), vay: true, ao: '#26A69A', tP: [100, 100], kP: [104, 140] })}
  ${bong(120, 20, 106, 42, 'zàijiàn!', 18)}
  <path d="M108 96l8 -6M110 110h10" ${S(3)}/>`);
T['是'] = khung('#B7F8DB', '#50A7C2', `
  <rect x="20" y="20" width="200" height="200" rx="16" fill="#fff" opacity=".4"/>
  ${L.tich(120, 105, 2.6)}
  ${nguoi(200, 232, { s: .45, toc: TOC.nam(), ao: '#FFA726', mood: 'choang', tT: [190, 190], tP: [214, 170] })}
  ${chu(80, 226, 'ĐÚNG!', 26, '#fff')}`);
T['不'] = khung('#FF9A9E', '#F6416C', `
  <path d="M0 200H240" stroke="#455A64" stroke-width="40"/><path d="M0 200H240" stroke="#fff" stroke-width="4" stroke-dasharray="20 14"/>
  ${L.cam(110, 90, 56)}
  <path d="M110 150V196" stroke="${K}" stroke-width="12"/>
  ${nguoi(200, 232, { s: .55, toc: TOC.nam(), ao: '#29B6F6', mood: 'choang', tT: [178, 160], tP: [222, 160] })}
  <path d="M30 40l16 10M30 70h18M30 100l16 -8" ${S(4)}/>`);
T['很'] = khung('#141E30', '#243B55', `
  <path d="M30 210H220M30 210V30" ${S(5)} stroke="#fff"/>
  ${[50, 90, 130].map((x, i) => `<rect x="${x}" y="${190 - i * 30}" width="26" height="${20 + i * 30}" fill="#4FC3F7" ${S(4)}/>`).join('')}
  <path d="M50 180L100 150L140 120L190 50" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M50 180L100 150L140 120L190 50" fill="none" stroke="#FF5252" stroke-width="7" stroke-linecap="round"/>
  <g transform="translate(196 42) rotate(40)"><path d="M0 -26C12 -14 12 10 8 22H-8C-12 10 -12 -14 0 -26Z" fill="#ECEFF1" ${S(4)}/><circle cx="0" cy="-4" r="5" fill="#4FC3F7" ${S(3)}/><path d="M-6 22l6 14l6 -14" fill="#FF9800" ${S(3)}/></g>
  ${sao(40, 40, 8, '#fff')}${sao(120, 30, 6, '#fff')}${sao(210, 120, 7, '#fff')}`);
T['也'] = khung('#C1DFC4', '#DEECDD', `
  ${nguoi(70, 228, { toc: TOC.nam(), ao: '#5C6BC0', mood: 'vui', tP: [100, 80], kP: [104, 120] })}
  <path d="M130 170H230" stroke="#8D6E63" stroke-width="10" stroke-linecap="round"/>
  ${L.chim(180, 140, 1, '#43A047')}
  <path d="M206 116l14 -12" stroke="#FFEB3B" stroke-width="6" stroke-linecap="round"/>
  ${bong(14, 14, 80, 40, 'Tôi!', 20, { duoiP: true })}
  ${bong(120, 50, 112, 44, 'Tôi cũng!', 18)}`);

// ===== Bài 2 =====
T['叫'] = khung('#FFE259', '#FFA751', `
  ${nguoi(70, 228, { toc: TOC.nam(), ao: '#26A69A', mood: 'nong', tT: [104, 110], tP: [110, 126] })}
  ${L.loa(140, 110, 1.3, -10)}
  ${chu(190, 220, 'TÊN!', 30, '#fff')}
  ${nhan(32, 34, '口', '#FFF59D')}`);
T['名字'] = khung('#FDFC47', '#24FE41', `
  ${nguoi(120, 232, { s: 1.05, toc: TOC.nam(), ao: '#1E88E5', mood: 'cuoi', truocTay: `<rect x="84" y="150" width="72" height="44" rx="8" fill="#fff" ${S(4)}/><rect x="84" y="150" width="72" height="14" rx="6" fill="#E53935"/><text x="120" y="186" text-anchor="middle" font-size="20" ${ZH} fill="${K}">名字</text>` })}
  ${L.trang(40, 50, 22)}
  ${nhan(206, 40, '夕', '#E1F5FE')}${nhan(206, 92, '口', '#FFF59D')}`);
T['什么'] = khung('#E0C3FC', '#8EC5FC', `
  ${L.hoi(150, 120, 140, '#FF5252')}
  ${nguoi(80, 232, { toc: TOC.nam(), ao: '#FFA726', mood: 'choang', tT: [50, 120], tP: [112, 120], kT: [40, 150], kP: [120, 150] })}
  ${bong(10, 10, 106, 40, 'shénme?', 18, { duoiP: true })}`);
T['谁'] = khung('#4B6CB7', '#182848', `
  <circle cx="120" cy="110" r="70" fill="#FFF59D" opacity=".2"/>
  ${nguoi(80, 232, { toc: TOC.nam('#6D4C41'), ao: '#8D6E63', mood: 'binh', tP: [130, 110], mu: (x, y, r) => `<path d="M${x - r * 1.2} ${y - r * .55}H${x + r * 1.2}L${x + r * .7} ${y - r * .8}Q${x} ${y - r * 1.9} ${x - r * .7} ${y - r * .8}Z" fill="#6D4C41" ${S(4)}/>` })}
  ${L.kinhLup(150, 100, 1.2)}
  <circle cx="150" cy="100" r="10" fill="${K}"/>
  ${L.hoi(205, 70, 60, '#FFEB3B')}`);
T['哪'] = khung('#D4FC79', '#96E6A1', `
  <path d="M20 40L80 24L160 44L220 28V200L160 216L80 196L20 212Z" fill="#FFF8E1" ${S()}/><path d="M80 24V196M160 44V216" ${S(3)}/>
  <path d="M40 180Q70 120 110 150T200 70" fill="none" stroke="#E53935" stroke-width="5" stroke-dasharray="10 8"/>
  ${[[40, 180], [120, 150], [200, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#E53935" ${S(3)}/>`).join('')}
  ${L.kinhLup(110, 100, 1.1)}
  ${L.hoi(110, 112, 40, '#FF5252')}`);
T['国'] = khung('#89F7FE', '#66A6FF', `
  <rect x="30" y="50" width="180" height="170" fill="#BCAAA4" ${S()}/>${[30, 66, 102, 138, 174].map(x => `<rect x="${x}" y="34" width="22" height="22" fill="#BCAAA4" ${S(4)}/>`).join('')}
  <rect x="56" y="78" width="128" height="120" fill="#81D4FA" ${S(4)}/>
  <path d="M120 100L150 130L120 176L90 130Z" fill="#69F0AE" ${S()}/><path d="M90 130H150M120 100L108 130L120 176L132 130Z" fill="none" ${S(3)}/>
  ${tia(120, 136, 46, 58, 10, 4)}
  ${nhan(30, 216, '囗', '#FFF59D')}${nhan(210, 216, '玉', '#B9F6CA')}`);
T['中国'] = khung('#F857A6', '#FF5858', `
  ${L.denLong(120, 110, 1.4)}
  ${L.hongTam(120, 110, 34)}
  ${L.muiTenBan(120, 110, 200, 90)}
  ${sao(30, 40, 12)}${sao(210, 36, 9)}${sao(206, 200, 10)}
  ${nhan(36, 205, '中', '#FFF59D')}`);
T['人'] = khung('#FFB88C', '#DE6262', `
  <text x="120" y="220" text-anchor="middle" font-size="230" ${ZH} fill="#fff" opacity=".35">人</text>
  ${nguoi(120, 228, { s: 1.1, toc: TOC.nam(), ao: '#5C6BC0', mood: 'cuoi', cT: [70, 224], cP: [176, 224], tT: [80, 150], tP: [164, 150] })}
  ${vut(10, 150, 3, 26)}`);
T['认识'] = khung('#FFF1EB', '#ACE0F9', `
  ${nguoi(70, 228, { toc: TOC.nam(), ao: '#42A5F5', mood: 'cuoi', tP: [118, 150] })}
  ${nguoi(170, 228, { toc: TOC.nu(), vay: true, ao: '#EC407A', mood: 'cuoi', tT: [122, 150] })}
  ${L.bongDen(120, 60, 1)}`);
T['高兴'] = khung('#FDFC47', '#24FE41', `
  ${L.bongBay(70, 50, 1, '#FF5252')}${L.bongBay(120, 34, 1.1, '#40C4FF')}${L.bongBay(170, 50, 1, '#FFEB3B')}
  ${nguoi(120, 236, { toc: TOC.nam(), ao: '#AB47BC', mood: 'cuoi', tT: [80, 112], tP: [160, 112], kT: [70, 150], kP: [170, 150], cT: [100, 220], cP: [150, 214] })}
  <path d="M40 220q10 -6 20 0M180 226q10 -6 20 0" fill="none" ${S(3)}/>`);
T['朋友'] = khung('#A1FFCE', '#FAFFD1', `
  ${nguoi(85, 228, { toc: TOC.nam(), ao: '#FF7043', mood: 'cuoi', tP: [150, 120], kP: [130, 100] })}
  ${nguoi(155, 228, { toc: TOC.nam('#6D4C41'), ao: '#26A69A', mood: 'cuoi', tT: [90, 120], kT: [110, 100] })}
  ${L.trang(30, 46, 20)}${L.trang(70, 40, 20)}
  ${nhan(205, 40, '朋', '#FFF59D')}`);
T['女'] = khung('#FF9A9E', '#FECFEF', `
  ${nguoi(120, 228, { s: 1.05, toc: TOC.nu(), vay: true, ao: '#E040FB', mood: 'cuoi', tT: [60, 80], tP: [180, 130], kT: [70, 120], cP: [150, 218] })}
  <path d="M40 200q20 -20 40 0M160 210q20 -20 40 0" fill="none" stroke="#fff" stroke-width="4"/>
  ${L.not(40, 50, .8)}${L.not(206, 70, .8)}
  ${nhan(205, 205, '女', '#F8BBD0')}`);
T['先生'] = khung('#C9D6FF', '#E2E2E2', `
  ${nguoi(120, 230, { s: 1.05, toc: TOC.nam(), ao: '#263238', mood: 'binh', tP: [150, 120], mu: (x, y, r) => L.muChop(x, y, r) + L.rauMep(x, y, r), truocTay: `<path d="M110 133l10 14l10 -14z" fill="#fff" ${S(3)}/><path d="M114 146l6 6l6 -6z" fill="#E53935" ${S(3)}/>` })}
  <path d="M150 120l40 100" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  ${bong(150, 20, 82, 40, 'Thưa ông', 16)}`);
T['女士'] = khung('#FFDEE9', '#B5FFFC', `
  ${nguoi(120, 230, { s: 1.05, toc: TOC.nu('#5D2E1A'), vay: true, ao: '#7E57C2', mood: 'cuoi', mu: (x, y, r) => L.muRong(x, y, r) })}
  ${bong(150, 120, 82, 40, 'Thưa bà', 16)}`);
T['呢'] = khung('#FFE29F', '#FF719A', `
  ${nguoi(60, 228, { toc: TOC.nam(), ao: '#42A5F5', mood: 'vui', tP: [96, 120] })}
  ${nguoi(185, 228, { toc: TOC.nu(), vay: true, ao: '#66BB6A', mood: 'choang' })}
  <path d="M90 90Q120 30 160 80" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M90 90Q120 30 160 80" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M146 80l16 4l2 -16" fill="none" ${S(5)}/>
  ${bong(10, 14, 100, 40, 'Nǐ ne?', 20, { duoiP: true })}`);
T['的'] = khung('#B2FEFA', '#0ED2F7', `
  ${nguoi(70, 228, { toc: TOC.nam(), ao: '#FFA726', mood: 'cuoi', tP: [120, 130] })}
  <g transform="translate(150 140) rotate(-20)"><circle cx="-24" cy="0" r="18" fill="#FFCA28" ${S()}/><circle cx="-24" cy="0" r="6" fill="#fff" ${S(3)}/><rect x="-8" y="-6" width="56" height="12" fill="#FFCA28" ${S(4)}/><path d="M36 6v12M46 6v8" ${S(5)}/></g>
  <path d="M130 130L176 80" ${S(3)}/>
  <g transform="rotate(-8 190 70)"><rect x="160" y="50" width="70" height="40" rx="6" fill="#fff" ${S(4)}/><text x="195" y="78" text-anchor="middle" font-size="20" ${ZH} fill="${K}">我的</text></g>`);
T['男朋友'] = khung('#FF758C', '#FF7EB3', `
  ${nguoi(110, 228, { toc: TOC.nam(), ao: '#3949AB', mood: 'tim', tP: [160, 130] })}
  ${L.boHoa(170, 110, .9)}
  ${tim(60, 50, 1.4)}<path d="M20 30L100 70" stroke="${K}" stroke-width="5"/><path d="M92 64l12 8l-14 2" fill="#FFCA28" ${S(3)}/>`);
T['女朋友'] = khung('#FBC2EB', '#A6C1EE', `
  ${nguoi(120, 228, { toc: TOC.nu(), vay: true, ao: '#E91E63', mood: 'tim', tP: [164, 120], kP: [170, 160] })}
  <path d="M166 120V170" stroke="#2E7D32" stroke-width="5"/>${L.hoa(166, 108, 1.1, '#D50000')}
  ${tim(40, 60, 1.2)}${tim(200, 50, .9)}${tim(56, 150, .8, '#FF80AB')}`);
T['汉语'] = khung('#11998E', '#38EF7D', `
  <g transform="translate(80 130)"><path d="M-40 -40L-50 -80L-24 -50M10 -46L14 -86L30 -50" fill="#FFCA28" ${S(4)}/><path d="M-60 0C-60 -50 40 -60 60 -20L90 -10Q100 10 80 20L60 24Q40 60 -20 50Q-60 40 -60 0Z" fill="#43A047" ${S()}/><path d="M60 24Q80 40 96 30" fill="none" ${S(4)}/><circle cx="20" cy="-20" r="10" fill="#fff" ${S(3)}/><circle cx="23" cy="-20" r="5" fill="${K}"/><path d="M84 -4l6 -2" ${S(3)}/><path d="M-50 30q-20 10 -30 -4M-46 46q-18 14 -30 4" fill="none" stroke="#FFCA28" stroke-width="5" stroke-linecap="round"/></g>
  ${bong(130, 20, 100, 50, '汉语', 28, { zh: true })}
  ${nhan(205, 205, '讠', '#FFF59D')}`);
T['中文'] = khung('#FFEFBA', '#FFFFFF', `
  <rect x="30" y="50" width="180" height="150" fill="#FFF8E1" ${S()}/><rect x="16" y="40" width="16" height="170" rx="6" fill="#8D6E63" ${S()}/><rect x="208" y="40" width="16" height="170" rx="6" fill="#8D6E63" ${S()}/>
  <text x="110" y="160" text-anchor="middle" font-size="90" ${ZH} fill="${K}">中文</text>
  ${L.butLong(200, 70, 1.5, 30)}`);
T['请问'] = khung('#FDFBFB', '#EBEDEE', `
  ${L.cua(110, 30, 110, 200, '#8D6E63', 0)}
  ${nguoi(60, 228, { toc: TOC.nam(), ao: '#26A69A', mood: 'vui', tP: [108, 110], kP: [100, 150] })}
  ${chu(160, 110, 'cốc cốc', 20, '#fff')}
  ${bong(8, 14, 110, 44, 'Qǐngwèn…', 18, { duoiP: true })}
  ${nhan(140, 200, '门', '#FFF59D')}${nhan(196, 200, '口', '#FFCDD2')}`);

// ===== Bài 3: con số =====
const so = (n, mau = '#fff') => chu(196, 76, n, 60, mau);
T['一'] = khung('#FF9966', '#FF5E62', `${so('1')}${L.dua(120, 140, 1.5, 90).replace(/<rect x="8"[^>]*>/, '')}${chu(70, 70, '一', 70, '#fff', { zh: true, w: 400 })}`);
T['二'] = khung('#56CCF2', '#2F80ED', `${so('2')}${L.dua(120, 120, 1.4, 90).replace(/<rect x="8"[^>]*>/, '')}${L.dua(120, 170, 1.7, 90).replace(/<rect x="8"[^>]*>/, '')}${chu(70, 70, '二', 70, '#fff', { zh: true, w: 400 })}`);
T['三'] = khung('#F2994A', '#F2C94C', `${so('3')}<path d="M120 60V220" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M120 60V220" stroke="#D7A86E" stroke-width="5" stroke-linecap="round"/>${[['#F8BBD0', 90], ['#fff', 135], ['#AED581', 180]].map(([c, y]) => `<circle cx="120" cy="${y}" r="26" fill="${c}" ${S()}/>`).join('')}${mat(120, 135, 20, 'cuoi', { da: '#fff' })}${chu(50, 80, '三', 60, '#fff', { zh: true, w: 400 })}`);
T['四'] = khung('#00C9FF', '#92FE9D', `${so('4')}<rect x="40" y="90" width="150" height="120" fill="#B3E5FC" ${S()}/><path d="M115 90V210M40 150H190" ${S(4)}/><path d="M40 90Q70 140 60 210H40ZM190 90Q160 140 170 210H190Z" fill="#EF5350" ${S(4)}/>${L.matTroi(78, 120, 12)}${chu(50, 70, '四', 50, '#fff', { zh: true, w: 400 })}`);
T['五'] = khung('#F7971E', '#FFD200', `${so('5')}<g transform="translate(110 150)"><path d="M-40 60V0Q-40 -20 -30 -20V-50Q-30 -62 -20 -62Q-10 -62 -10 -50V-20H-6V-66Q-6 -78 4 -78Q14 -78 14 -66V-20H18V-58Q18 -70 28 -70Q38 -70 38 -58V-14H42V-40Q42 -52 52 -52Q62 -52 62 -40V20Q62 60 20 60Z" fill="${SKIN}" ${S()}/><path d="M-40 0Q-60 -10 -66 -30Q-70 -44 -58 -46Q-46 -46 -40 -26" fill="${SKIN}" ${S()}/></g>${chu(200, 200, 'bốp!', 22, '#fff')}${chu(46, 70, '五', 50, '#fff', { zh: true, w: 400 })}`);
T['六'] = khung('#A8E063', '#56AB2F', `${so('6')}${L.kien(120, 170, 1.6)}<path d="M40 130l18 -24l18 24z" transform="translate(16 0)" fill="#FFCA28" ${S(4)}/>${chu(50, 70, '六', 50, '#fff', { zh: true, w: 400 })}`);
T['七'] = khung('#1A2980', '#26D0CE', `${so('7')}${['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#3949AB', '#8E24AA'].map((c, i) => `<path d="M20 230A${100 - i * 10} ${100 - i * 10} 0 0 1 ${220 - i * 20} 230" fill="none" stroke="${c}" stroke-width="10"/>`).join('')}<path d="M20 230A100 100 0 0 1 220 230" fill="none" ${S(3)}/>${chu(50, 70, '七', 50, '#fff', { zh: true, w: 400 })}`);
T['八'] = khung('#4568DC', '#B06AB3', `${so('8')}<g transform="translate(120 150)">${[-1, 1].map(sg => [0, 1, 2, 3].map(i => `<path d="M${sg * 10} 20Q${sg * (30 + i * 16)} ${40 + i * 6} ${sg * (40 + i * 20)} ${70 - i * 10}" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M${sg * 10} 20Q${sg * (30 + i * 16)} ${40 + i * 6} ${sg * (40 + i * 20)} ${70 - i * 10}" fill="none" stroke="#F48FB1" stroke-width="10" stroke-linecap="round"/>`).join('')).join('')}<ellipse cx="0" cy="-6" rx="40" ry="38" fill="#F48FB1" ${S()}/></g>${mat(120, 146, 28, 'cuoi', { da: '#F48FB1' })}${chu(50, 70, '八', 50, '#fff', { zh: true, w: 400 })}`);
T['九'] = khung('#FF512F', '#DD2476', `${so('9')}<g transform="translate(120 190)">${Array.from({ length: 9 }, (_, i) => { const a = -160 + i * 17.5; return `<path d="M0 0Q${Math.cos(a * Math.PI / 180) * 50} ${Math.sin(a * Math.PI / 180) * 50} ${Math.cos(a * Math.PI / 180) * 90} ${Math.sin(a * Math.PI / 180) * 90}" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M0 0Q${Math.cos(a * Math.PI / 180) * 50} ${Math.sin(a * Math.PI / 180) * 50} ${Math.cos(a * Math.PI / 180) * 90} ${Math.sin(a * Math.PI / 180) * 90}" fill="none" stroke="#FF9800" stroke-width="14" stroke-linecap="round"/><circle cx="${Math.cos(a * Math.PI / 180) * 92}" cy="${Math.sin(a * Math.PI / 180) * 92}" r="6" fill="#fff"/>`; }).join('')}<path d="M-26 -20L-30 -46L-12 -30ZM26 -20L30 -46L12 -30Z" fill="#FF9800" ${S(4)}/><path d="M-30 -14Q0 -40 30 -14L0 30Z" fill="#FF9800" ${S()}/><circle cx="-10" cy="-8" r="3.5" fill="${K}"/><circle cx="10" cy="-8" r="3.5" fill="${K}"/><circle cx="0" cy="26" r="5" fill="${K}"/></g>${chu(46, 70, '九', 50, '#fff', { zh: true, w: 400 })}`);
T['十'] = khung('#F09819', '#EDDE5D', `${so('10')}${chi('M60 150H180', SKIN, 34)}${chi('M120 90V210', SKIN, 34)}<text x="120" y="164" text-anchor="middle" font-size="30" font-weight="900" fill="${K}">+</text>${chu(46, 70, '十', 50, '#fff', { zh: true, w: 400 })}`);
T['零'] = khung('#536976', '#292E49', `${so('0')}${L.may(110, 60, 1.2, '#90A4AE')}${[[60, 110], [100, 130], [140, 110], [80, 160], [120, 175], [160, 150], [40, 150]].map(([x, y]) => L.giot(x, y, 1)).join('')}<path d="M20 220Q120 190 220 220" fill="none" stroke="#4FC3F7" stroke-width="10" stroke-linecap="round"/>${chu(196, 200, '…', 30, '#fff')}${nhan(205, 140, '雨', '#B3E5FC')}`);
T['百'] = khung('#F5F7FA', '#C3CFE2', `<g transform="rotate(-10 120 120)"><text x="120" y="150" text-anchor="middle" font-size="96" font-weight="900" font-style="italic" ${L.SANS} fill="#E53935" ${S(4)} paint-order="stroke">100</text><path d="M30 170Q120 190 210 160M40 186Q120 204 200 178" fill="none" stroke="#E53935" stroke-width="8" stroke-linecap="round"/></g>${chu(46, 60, '百', 50, '#fff', { zh: true, w: 400 })}`);
T['千'] = khung('#C6FFDD', '#FBD786', `${so('1000', '#fff').replace('font-size="60"', 'font-size="40"')}<g>${Array.from({ length: 22 }, (_, i) => `<path d="M${30 + i * 8} ${150 + Math.sin(i / 2) * 14}v18" stroke="${K}" stroke-width="3"/>`).join('')}<path d="M30 140Q60 110 90 140T150 140T200 130" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M30 140Q60 110 90 140T150 140T200 130" fill="none" stroke="#9CCC65" stroke-width="26" stroke-linecap="round"/><circle cx="210" cy="126" r="18" fill="#9CCC65" ${S()}/><circle cx="216" cy="120" r="4" fill="${K}"/></g>${chu(46, 70, '千', 50, '#fff', { zh: true, w: 400 })}`);
T['两'] = khung('#E96443', '#904E95', `<g transform="translate(70 160)"><path d="M-30 20V-10Q-30 -30 -10 -30H10Q20 -10 40 -6Q60 0 60 20Z" fill="#FFCA28" ${S()}/><rect x="-32" y="18" width="94" height="12" rx="5" fill="#fff" ${S(4)}/></g><g transform="translate(150 140) rotate(-8)"><path d="M-30 20V-10Q-30 -30 -10 -30H10Q20 -10 40 -6Q60 0 60 20Z" fill="#FFCA28" ${S()}/><rect x="-32" y="18" width="94" height="12" rx="5" fill="#fff" ${S(4)}/></g>${chu(60, 70, '1 + 1', 40, '#fff')}${chu(196, 76, '2', 60, '#fff')}`);
T['几'] = khung('#7F7FD5', '#91EAE4', `${nguoi(100, 228, { toc: TOC.nam(), ao: '#FF7043', mood: 'nhay', tT: [140, 150], tP: [140, 120] })}<g transform="translate(170 110)"><path d="M-14 30V0Q-14 -8 -6 -8V-34Q-6 -42 2 -42Q10 -42 10 -34V-8H12V-26Q12 -34 20 -34Q28 -34 28 -26V20Q28 30 14 30Z" fill="${SKIN}" ${S(4)}/></g>${L.hoi(200, 60, 56, '#FFEB3B')}${bong(10, 14, 100, 40, 'Mấy ngón?', 16, { duoiP: true })}`);
T['多少'] = khung('#FFE000', '#799F0C', `${L.tuiTien(110, 150, 1.6)}${L.xu(40, 200)}${L.xu(70, 214)}${L.xu(190, 200)}${L.hoi(200, 90, 70, '#FF5252')}${nhan(36, 40, '多', '#fff')}${nhan(82, 40, '少', '#fff')}`);
T['个'] = khung('#FFAFBD', '#ffc3a0', `${L.hop(50, 150, 1.1)}${L.hop(120, 150, 1.1)}${L.hop(190, 150, 1.1)}${chu(50, 220, '1个', 26, '#fff', { zh: true })}${chu(120, 220, '2个', 26, '#fff', { zh: true })}${chu(190, 220, '3个', 26, '#fff', { zh: true })}<text x="120" y="80" text-anchor="middle" font-size="80" ${ZH} fill="#fff" ${S(4)} paint-order="stroke">个</text>`);
T['岁'] = khung('#F3904F', '#3B4371', `<rect x="50" y="140" width="140" height="70" rx="10" fill="#F8BBD0" ${S()}/><path d="M50 160q17 14 35 0t35 0t35 0t35 0" fill="none" stroke="#fff" stroke-width="8"/><rect x="40" y="206" width="160" height="14" rx="6" fill="#fff" ${S(4)}/>${[80, 120, 160].map(x => `<rect x="${x - 5}" y="104" width="10" height="36" fill="#4FC3F7" ${S(3)}/>${L.lua(x, 104, .4)}`).join('')}${L.nui(60, 70, .6, '#81C784')}${nhan(200, 40, '山', '#B9F6CA')}${nhan(200, 92, '夕', '#E1F5FE')}`);
T['多'] = khung('#0F2027', '#2C5364', `${L.trang(90, 80, 36)}${L.trang(140, 160, 40)}${sao(40, 40, 8, '#fff')}${sao(200, 60, 10, '#fff')}${sao(50, 190, 6, '#fff')}${sao(200, 200, 7, '#fff')}${sao(120, 30, 6, '#fff')}${nhan(205, 120, '夕', '#E1F5FE')}${nhan(32, 120, '夕', '#E1F5FE')}`);
T['第'] = khung('#F7971E', '#FFD200', `<path d="M90 20L120 100L150 20" fill="none" stroke="${K}" stroke-width="22" stroke-linejoin="round"/><path d="M90 20L120 100L150 20" fill="none" stroke="#E53935" stroke-width="12" stroke-linejoin="round"/><circle cx="120" cy="140" r="56" fill="#FFCA28" ${S()}/><circle cx="120" cy="140" r="42" fill="#FFD54F" ${S(3)}/>${chu(120, 164, '1', 64, '#E65100', { vien: 4 })}${tia(120, 140, 64, 80, 12, 4)}${nhan(36, 210, '第', '#fff')}`);

// ===== Bài 4: gia đình =====
T['家人'] = khung('#FFEFBA', '#FFFFFF', `
  ${L.nha(120, 238, 2.3, '#FFE0B2', '#E53935').replace(/<rect x="-12"[^>]*>|<rect x="18"[^>]*>/g, '')}
  ${nhom([[60, 230, { s: .62, toc: TOC.nam(), ao: '#42A5F5', tP: [80, 160] }], [100, 230, { s: .66, toc: TOC.nu(), vay: true, ao: '#EC407A', mood: 'cuoi' }], [140, 230, { s: .5, toc: TOC.be(), ao: '#FFCA28', mood: 'nhay' }], [180, 230, { s: .62, toc: TOC.gia(), ao: '#8D6E63', tT: [160, 160] }]])}
  ${tim(120, 90, 1.4)}`);
T['爸爸'] = khung('#4CA1AF', '#C4E0E5', `
  ${nguoi(100, 230, { s: 1.05, toc: TOC.nam(), ao: '#D32F2F', mood: 'vui', mu: (x, y, r) => L.rauMep(x, y, r), tP: [150, 104], kP: [150, 150], tT: [70, 120], kT: [56, 150] })}
  <path d="M146 110L200 40" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M146 110L200 40" stroke="#8D6E63" stroke-width="6" stroke-linecap="round"/><path d="M186 34Q210 20 222 44L200 52Z" fill="#B0BEC5" ${S(4)}/>
  ${[0, 1, 2].map(i => `<rect x="${170 + i * 6}" y="${186 - i * 18}" width="50" height="16" rx="6" fill="#A1887F" ${S(3.5)}/>`).join('')}
  ${nhan(32, 40, '父', '#FFF59D')}`);
T['哥哥'] = khung('#2193B0', '#6DD5ED', `
  ${nguoi(120, 236, { s: 1.25, toc: TOC.nam(), ao: '#FFB300', mood: 'cuoi', tP: [170, 70], kP: [180, 110] })}
  ${L.micro(178, 60, 1, 20)}
  ${L.not(40, 60, .9)}${L.not(210, 150, .8)}
  ${nhan(30, 190, '可', '#fff')}${nhan(30, 140, '可', '#fff')}`);
T['姐姐'] = khung('#DA22FF', '#9733EE', `
  ${L.ghe(120, 232, 1.4, '#FFCA28')}
  ${nguoi(120, 200, { s: .95, toc: TOC.nu('#3E2723'), vay: true, ao: '#E53935', mood: 'nhay', mu: (x, y, r) => L.vuongMien(x, y, r), tP: [170, 70], kP: [174, 110] })}
  ${nhom([[36, 238, { s: .45, toc: TOC.be(), ao: '#42A5F5', mood: 'choang' }], [210, 238, { s: .45, toc: TOC.nu(), vay: true, ao: '#66BB6A', mood: 'choang' }]])}
  ${nhan(32, 40, '女', '#F8BBD0')}`);
T['弟弟'] = khung('#A8FF78', '#78FFD6', `
  ${L.dat(206, '#7CB342')}
  ${nguoi(190, 206, { s: .85, toc: TOC.nam(), ao: '#5C6BC0', mood: 'vui' })}
  ${nguoi(80, 214, { s: .6, toc: TOC.be(), ao: '#FF7043', mood: 'cuoi', tT: [50, 140], tP: [110, 150], cT: [64, 208], cP: [98, 202] })}
  <path d="M44 110Q20 140 44 172" fill="none" stroke="${K}" stroke-width="10"/><path d="M44 110Q20 140 44 172" fill="none" stroke="#8D6E63" stroke-width="5"/><path d="M44 110V172" stroke="${K}" stroke-width="2.5"/>
  ${vut(10, 190, 2, 16)}`);
T['妹妹'] = khung('#FFDDE1', '#EE9CA7', `
  ${nguoi(120, 232, { s: .8, toc: TOC.nu('#4E342E'), vay: true, ao: '#F48FB1', mood: 'cuoi', mu: (x, y, r) => `<g transform="translate(0 ${-r * .3}) scale(1)">${L.no(x, y - r * .2, r * 2.1, '#FF1744')}</g>` })}
  ${tim(40, 60, 1)}${tim(200, 80, .8)}
  ${nhan(36, 200, '女', '#F8BBD0')}${nhan(204, 200, '未', '#fff')}`);
T['儿子'] = khung('#E0EAFC', '#CFDEF3', `
  ${nguoi(110, 232, { s: .85, toc: TOC.be(), ao: '#42A5F5', mood: 'ngu', tT: [130, 140], tP: [150, 120] })}
  <g transform="translate(160 110) rotate(-30)"><rect x="-22" y="-10" width="44" height="80" rx="12" fill="#fff" opacity=".9" ${S()}/><rect x="-22" y="20" width="44" height="50" rx="10" fill="#FFF8E1"/><rect x="-22" y="-10" width="44" height="80" rx="12" fill="none" ${S()}/><path d="M-12 -10L-6 -34H6L12 -10Z" fill="#FFAB91" ${S(4)}/></g>
  ${nhan(32, 40, '子', '#B3E5FC')}`);
T['女儿'] = khung('#FFC3A0', '#FFAFBD', `
  <g transform="translate(150 150)"><circle cx="-20" cy="-60" r="14" fill="#A1887F" ${S()}/><circle cx="20" cy="-60" r="14" fill="#A1887F" ${S()}/><circle cx="0" cy="-36" r="36" fill="#A1887F" ${S()}/><ellipse cx="0" cy="30" rx="44" ry="50" fill="#A1887F" ${S()}/><circle cx="-12" cy="-42" r="4" fill="${K}"/><circle cx="12" cy="-42" r="4" fill="${K}"/><ellipse cx="0" cy="-28" rx="10" ry="7" fill="#D7CCC8" ${S(3)}/></g>
  ${nguoi(80, 232, { s: .75, toc: TOC.nu(), vay: true, ao: '#AB47BC', mood: 'cuoi', tP: [130, 160] })}
  ${tim(200, 50, 1)}`);
T['孩子'] = khung('#89F7FE', '#66A6FF', `
  ${L.dat(212, '#9CCC65')}
  <g transform="translate(160 60) rotate(15)"><path d="M0 -36L30 0L0 40L-30 0Z" fill="#FF5252" ${S()}/><path d="M0 -36V40M-30 0H30" ${S(3)}/></g>
  <path d="M160 100Q130 160 110 150" fill="none" ${S(2.5)}/><path d="M158 100q-10 16 0 26q-10 14 0 22" fill="none" stroke="#FFEB3B" stroke-width="4"/>
  ${nguoi(90, 190, { s: .6, toc: TOC.be(), ao: '#FFCA28', mood: 'choang', tP: [110, 108], tT: [70, 110], cT: [78, 176], cP: [104, 184] })}
  ${vut(30, 150, 3, -14)}`);
T['小朋友'] = khung('#F6D365', '#FDA085', `
  ${L.dat(220, '#AED581')}
  ${[[50, '#FF5252', '#42A5F5', TOC.be()], [120, '#40C4FF', '#EC407A', TOC.nu()], [190, '#FFEB3B', '#66BB6A', TOC.nam()]].map(([x, b, a, t], i) => L.bongBay(x + 20, 50 + i * 8, .9, b) + nguoi(x, 222, { s: .6, toc: t, ao: a, vay: i === 1, mood: i === 1 ? 'cuoi' : 'vui', tP: [x + 20, 122], cT: [x - 14, 214], cP: [x + 10, 206] })).join('')}`);
T['有'] = khung('#FDC830', '#F37335', `
  ${chi('M20 200L80 160', SKIN, 30)}<path d="M60 150Q110 120 150 150Q160 190 110 200Q70 200 60 150Z" fill="${SKIN}" ${S()}/>
  ${L.dui(150, 110, 1.1, -10)}
  ${tia(150, 110, 60, 74, 10, 4)}
  ${nhan(36, 40, '𠂇', '#FFF59D')}${nhan(205, 205, '月', '#FFCDD2')}`);
T['没有'] = khung('#BDC3C7', '#2C3E50', `
  ${chi('M30 230L80 170', SKIN, 28)}${chi('M210 230L160 170', SKIN, 28)}
  <path d="M60 150Q100 130 110 170Q90 200 60 180Z" fill="${SKIN}" ${S()}/><path d="M180 150Q140 130 130 170Q150 200 180 180Z" fill="${SKIN}" ${S()}/>
  <path d="M40 90q30 -20 60 0t60 0t60 0M60 60q30 -20 60 0t60 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  ${chu(120, 140, '…', 40, '#fff')}`);
T['口'] = khung('#FF5F6D', '#FFC371', `
  <rect x="40" y="50" width="160" height="140" rx="20" fill="#7A1F3D" ${S(6)}/>
  <path d="M50 60H190V86L176 74L162 88L148 74L134 88L120 74L106 88L92 74L78 88L64 74L50 86Z" fill="#fff" ${S(3.5)}/>
  <path d="M70 180Q120 140 170 180Z" fill="#F06292" ${S(4)}/>
  <text x="120" y="226" text-anchor="middle" font-size="40" ${ZH} fill="#fff" ${S(3)} paint-order="stroke">口</text>`);
T['和'] = khung('#DCE35B', '#45B649', `
  <g transform="translate(70 200)"><path d="M0 0V-140" stroke="#33691E" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${10}" cy="${-130 + i * 16}" rx="8" ry="5" fill="#FFCA28" transform="rotate(30 10 ${-130 + i * 16})" ${S(2.5)}/>`).join('')}<path d="M0 -60Q-30 -70 -40 -50M0 -40Q30 -50 40 -30" fill="none" stroke="#33691E" stroke-width="5"/></g>
  <rect x="120" y="90" width="90" height="80" rx="14" fill="#7A1F3D" ${S()}/><path d="M130 100h70v12l-7 -6l-7 8l-7 -8l-7 8l-7 -8l-7 8l-7 -8l-7 8l-7 -8z" fill="#fff" ${S(2.5)}/>
  ${chu(120, 60, '&amp;', 50, '#fff')}
  ${nhan(36, 40, '禾', '#FFF59D')}${nhan(205, 205, '口', '#FFCDD2')}`);
T['都'] = khung('#43C6AC', '#191654', `${[60, 120, 180].map(x => L.tich(x, 120, 1.1)).join('')}${chu(120, 210, 'TẤT CẢ', 30, '#fff')}`);
T['们'] = khung('#FFD89B', '#19547B', `
  <path d="M30 230V60H210V230" fill="none" stroke="${K}" stroke-width="18"/><path d="M30 230V60H210V230" fill="none" stroke="#E53935" stroke-width="10"/><rect x="20" y="44" width="200" height="22" fill="#FFCA28" ${S()}/>
  ${nhom([[80, 230, { s: .55, toc: TOC.nam(), ao: '#42A5F5', mood: 'chong' }], [120, 230, { s: .6, toc: TOC.nu(), vay: true, ao: '#EC407A', mood: 'choang' }], [160, 230, { s: .55, toc: TOC.nam('#6D4C41'), ao: '#66BB6A', mood: 'chong' }], [100, 240, { s: .5, toc: TOC.be(), ao: '#FFA726', mood: 'cuoi' }], [142, 240, { s: .5, toc: TOC.nu('#212121'), ao: '#AB47BC', mood: 'cuoi' }]])}
  ${nhan(30, 26, '亻', '#FFF59D')}${nhan(210, 26, '门', '#B3E5FC')}`);
T['狗'] = khung('#F2994A', '#F2C94C', `${L.cho(110, 110, 1.2)}${L.xuong(130, 180, 1.5, -10)}${nhan(205, 40, '犭', '#FFF59D')}`);
T['它'] = khung('#C9FFBF', '#FFAFBD', `<path d="M20 110L120 40L220 110" fill="none" stroke="${K}" stroke-width="22" stroke-linejoin="round"/><path d="M20 110L120 40L220 110" fill="none" stroke="#8D6E63" stroke-width="12" stroke-linejoin="round"/>${L.ran(120, 170, 1.2)}${chu(200, 200, 'nó', 28, '#fff')}${nhan(120, 86, '宀', '#FFF59D')}`);
T['它们'] = khung('#B3FFAB', '#12FFF7', `${L.ran(60, 160, .8, '#7CB342')}${L.ran(130, 140, .9, '#FFB300')}${L.ran(190, 170, .75, '#EF5350')}${chu(120, 40, 'chúng nó', 26, '#fff')}`);
T['只'] = khung('#A1C4FD', '#C2E9FB', `<path d="M0 150Q120 130 240 150" fill="none" ${S(4)}/>${L.chim(120, 110, 1.1, '#FFB300')}${chu(200, 220, '一只', 30, '#fff', { zh: true })}`);

// Tranh đã vẽ ở bản thử: 你好 我 吗 好 妈妈 家 男 猫
Object.assign(T, require('./ban-thu.js').bai0104);
module.exports = T;

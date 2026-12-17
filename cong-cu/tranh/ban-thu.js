// Tranh vẽ ở bản thử đầu tiên (22 từ), giữ nguyên nét vẽ đã được duyệt.
const fs = require('fs');
const K = '#2B2340';
const S = (w = 5) => `stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const SKIN = '#FFD3A8';
let gid = 0;
function khung(c1, c2, inner) {
  const id = 'g' + (++gid);
  const rays = Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, b = a + Math.PI / 16; return `M120 120L${120 + 260 * Math.cos(a)} ${120 + 260 * Math.sin(a)}L${120 + 260 * Math.cos(b)} ${120 + 260 * Math.sin(b)}Z`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><clipPath id="c${id}"><rect width="240" height="240" rx="28"/></clipPath></defs><g clip-path="url(#c${id})"><rect width="240" height="240" fill="url(#${id})"/><path d="${rays}" fill="#fff" opacity=".12"/>${inner}</g></svg>`;
}
// Mặt: mood = vui | cuoi | choang | chong | ngu | buon | ret | nong
function mat(x, y, r, mood = 'vui', o = {}) {
  const e = r * .36, ey = y - r * .12;
  let mat = '', mieng = '';
  if (mood === 'ngu') mat = `<path d="M${x - e - 7} ${ey}q7 6 14 0M${x + e - 7} ${ey}q7 6 14 0" fill="none" ${S(4)}/>`;
  else if (mood === 'chong') mat = [-1, 1].map(s => `<path d="M${x + s * e - 7} ${ey - 7}l14 14M${x + s * e + 7} ${ey - 7}l-14 14" ${S(4)}/>`).join('');
  else if (mood === 'cuoi') mat = `<path d="M${x - e - 8} ${ey + 3}q8 -10 16 0M${x + e - 8} ${ey + 3}q8 -10 16 0" fill="none" ${S(4)}/>`;
  else if (mood === 'choang') mat = [-1, 1].map(s => `<circle cx="${x + s * e}" cy="${ey}" r="9" fill="#fff" ${S(3.5)}/><circle cx="${x + s * e}" cy="${ey}" r="4" fill="${K}"/>`).join('');
  else mat = [-1, 1].map(s => `<circle cx="${x + s * e}" cy="${ey}" r="${r * .1 + 1}" fill="${K}"/>`).join('');
  if (mood === 'vui' || mood === 'cuoi') mieng = `<path d="M${x - r * .38} ${y + r * .2}q${r * .38} ${r * .42} ${r * .76} 0z" fill="#C2185B" ${S(4)}/>`;
  else if (mood === 'choang' || mood === 'chong') mieng = `<ellipse cx="${x}" cy="${y + r * .42}" rx="${r * .2}" ry="${r * .26}" fill="#7A1F3D" ${S(4)}/>`;
  else if (mood === 'ngu') mieng = `<path d="M${x - 6} ${y + r * .4}h12" ${S(4)}/>`;
  else if (mood === 'buon') mieng = `<path d="M${x - r * .3} ${y + r * .5}q${r * .3} -${r * .3} ${r * .6} 0" fill="none" ${S(4)}/>`;
  else if (mood === 'ret') mieng = `<path d="M${x - r * .4} ${y + r * .4}l${r * .13} -8l${r * .13} 8l${r * .13} -8l${r * .13} 8l${r * .14} -8" fill="none" ${S(4)}/>`;
  else if (mood === 'nong') mieng = `<path d="M${x - r * .35} ${y + r * .25}q${r * .35} ${r * .5} ${r * .7} 0z" fill="#C2185B" ${S(4)}/><path d="M${x - 6} ${y + r * .45}q6 14 12 0" fill="#F48FB1" ${S(3)}/>`;
  const toc = o.toc ? o.toc(x, y, r) : '';
  const ma = mood === 'ret' ? '' : `<circle cx="${x - r * .6}" cy="${y + r * .25}" r="${r * .14}" fill="#FF8A80" opacity=".7"/><circle cx="${x + r * .6}" cy="${y + r * .25}" r="${r * .14}" fill="#FF8A80" opacity=".7"/>`;
  return `${o.sau || ''}<circle cx="${x}" cy="${y}" r="${r}" fill="${o.da || SKIN}" ${S()}/>${toc}${ma}${mat}${mieng}`;
}
const tocNu = (x, y, r) => `<path d="M${x - r - 4} ${y + r * .9}C${x - r - 8} ${y - r * 1.3} ${x + r + 8} ${y - r * 1.3} ${x + r + 4} ${y + r * .9}L${x + r * .7} ${y + r * .2}C${x + r * .7} ${y - r * .5} ${x - r * .1} ${y - r * .55} ${x - r * .3} ${y - r * .75}C${x - r * .4} ${y - r * .4} ${x - r * .7} ${y - r * .2} ${x - r * .7} ${y + r * .2}Z" fill="#5D2E1A" ${S(4)}/>`;
const tocNam = (x, y, r) => `<path d="M${x - r * .95} ${y - r * .1}C${x - r} ${y - r * 1.2} ${x + r} ${y - r * 1.2} ${x + r * .95} ${y - r * .1}C${x + r * .5} ${y - r * .55} ${x - r * .2} ${y - r * .3} ${x - r * .95} ${y - r * .1}Z" fill="#2F2F3F" ${S(4)}/>`;
// Tay chân: đường dày có viền
const chi = (d, mau = SKIN, w = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 9}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Nhãn bộ thủ
const nhan = (x, y, t, mau = '#FFF59D') => `<g transform="rotate(${(x * 7 % 15) - 7} ${x} ${y})"><rect x="${x - 21}" y="${y - 21}" width="42" height="42" rx="10" fill="${mau}" ${S(4)}/><text x="${x}" y="${y + 11}" text-anchor="middle" font-size="30" font-family="WenQuanYi Zen Hei, Noto Sans SC, sans-serif" fill="${K}">${t}</text></g>`;
const bong = (x, y, w, h, t, fs = 22) => `<path d="M${x} ${y}h${w}a12 12 0 0 1 12 12v${h - 24}a12 12 0 0 1 -12 12h-${w * .55}l-14 16l2 -16h-${w * .45 - 12}a12 12 0 0 1 -12 -12v-${h - 24}a12 12 0 0 1 12 -12z" fill="#fff" ${S(4)}/><text x="${x + w / 2}" y="${y + h / 2 + fs * .35}" text-anchor="middle" font-size="${fs}" font-weight="700" font-family="sans-serif" fill="${K}">${t}</text>`;
const sao = (x, y, r, mau = '#FFEB3B') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${mau}" ${S(3.5)}/>`; };
const tim = (x, y, s, mau = '#FF4D6D') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-6 -4 -18 0 -14 10C-11 17 0 24 0 24C0 24 11 17 14 10C18 0 6 -4 0 6Z" fill="${mau}" ${S(3.5 / s)}/>`;
const mui = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/>`;

// Thân người đứng: áo hình thang
const than = (x, y, mau, rong = 26, cao = 50) => `<path d="M${x - rong * .7} ${y}L${x + rong * .7} ${y}L${x + rong} ${y + cao}L${x - rong} ${y + cao}Z" fill="${mau}" ${S()}/>`;

// Ngựa (đầu, nhìn ngang sang phải)
function ngua(x, y, s = 1, miengMo = false) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-40 60C-50 10 -30 -30 0 -40L10 -62L22 -38C40 -30 70 -10 86 10C96 22 92 36 80 38C66 40 50 30 36 30C30 44 20 60 20 80Z" fill="#A0643C" ${S(5 / s)}/>
  <path d="M-4 -40C-30 -30 -44 0 -42 40C-36 10 -24 -20 -4 -40Z" fill="#3E2416" ${S(4 / s)}/>
  ${miengMo ? `<path d="M74 34C86 44 92 58 80 62C66 66 56 50 50 34Z" fill="#7A1F3D" ${S(4 / s)}/><path d="M62 48q10 4 16 0" fill="none" stroke="#F48FB1" stroke-width="6"/>` : ''}
  <circle cx="30" cy="-6" r="7" fill="#fff" ${S(3 / s)}/><circle cx="32" cy="-6" r="3.5" fill="${K}"/>
  <circle cx="80" cy="18" r="3" fill="${K}"/></g>`;
}

const T = {};
T['你好'] = khung('#FFB75E', '#ED8F03', `
  ${chi('M60 150L30 110L22 70', SKIN, 14)}${chi('M180 150L210 110L218 70', SKIN, 14)}
  <circle cx="22" cy="62" r="13" fill="${SKIN}" ${S()}/><circle cx="218" cy="62" r="13" fill="${SKIN}" ${S()}/>
  <path d="M8 40q-6 10 0 20M234 40q6 10 0 20" fill="none" ${S(4)}/>
  ${mat(120, 140, 70, 'cuoi')}
  ${bong(70, 18, 100, 44, 'nǐ hǎo!')}`);
T['我'] = khung('#4FACFE', '#00F2FE', `
  <path d="M170 225L196 40" ${S(7)}/><path d="M196 40l-10 -26l26 18z" fill="#B0BEC5" ${S(4)}/><path d="M180 70l36 8" ${S(6)}/>
  ${than(105, 140, '#E53935', 34, 80)}
  ${chi('M80 150L50 90L48 50')}${chi('M132 150L170 140L186 120')}
  <circle cx="48" cy="44" r="13" fill="${SKIN}" ${S()}/>
  ${mat(105, 105, 40, 'vui', { toc: tocNam })}
  ${bong(10, 160, 64, 40, 'Tôi!', 20)}
  ${nhan(205, 205, '戈', '#FFCC80')}`);
T['吗'] = khung('#A18CD1', '#FBC2EB', `
  ${ngua(70, 90, 1.25, true)}
  ${bong(140, 22, 80, 54, 'ma?', 30)}
  <text x="40" y="70" font-size="60" font-weight="900" font-family="sans-serif" fill="#fff" ${S(4)} paint-order="stroke">?</text>
  ${nhan(36, 200, '口', '#FFF59D')}${nhan(90, 214, '马', '#B9F6CA')}`);
T['妈妈'] = khung('#F6D365', '#FDA085', `
  <path d="M10 200q60 -20 110 -6q60 16 120 -4" fill="none" stroke="#fff" stroke-width="6" opacity=".6"/>
  <g transform="translate(-6 30) scale(.95)">
  <path d="M40 150C30 110 60 96 100 100L170 104C200 106 210 130 196 150Z" fill="#A0643C" ${S()}/>
  ${chi('M70 150L50 196', '#A0643C', 14)}${chi('M96 150L104 200', '#A0643C', 14)}${chi('M160 150L186 192', '#A0643C', 14)}${chi('M186 146L214 180', '#A0643C', 14)}
  <path d="M40 130C10 130 4 110 16 96" fill="none" stroke="#3E2416" stroke-width="12" stroke-linecap="round"/>
  <path d="M170 104C176 70 196 40 220 36C236 40 240 60 232 70C222 70 214 80 206 96Z" fill="#A0643C" ${S()}/>
  <circle cx="218" cy="50" r="4" fill="${K}"/><path d="M196 46L190 26L206 40" fill="#A0643C" ${S(4)}/>
  </g>
  ${than(118, 92, '#EC407A', 24, 44)}${chi('M128 100L170 86L186 70')}
  ${mat(116, 66, 28, 'cuoi', { toc: tocNu })}
  <path d="M30 50l12 -4M24 70l14 0M30 90l12 4" ${S(4)}/>
  ${bong(150, 12, 80, 40, 'māma!', 18)}
  ${nhan(30, 30, '女', '#F8BBD0')}${nhan(212, 212, '马', '#B9F6CA')}`);
T['好'] = khung('#FF9A9E', '#FECFEF', `
  ${than(120, 140, '#AB47BC', 40, 100)}
  ${mat(120, 92, 38, 'cuoi', { toc: tocNu })}
  <circle cx="120" cy="170" r="30" fill="#FFF8E1" ${S()}/>${mat(120, 160, 22, 'vui')}
  ${chi('M86 150Q86 200 120 200Q154 200 154 150')}
  ${tim(40, 50, 1.4)}${tim(200, 40, 1.1)}${tim(205, 120, .9)}
  ${nhan(36, 200, '女', '#F8BBD0')}${nhan(204, 200, '子', '#B3E5FC')}`);
T['家'] = khung('#89F7FE', '#66A6FF', `
  <path d="M20 110L120 30L220 110" fill="none" stroke="${K}" stroke-width="22" stroke-linejoin="round"/><path d="M20 110L120 30L220 110" fill="none" stroke="#E53935" stroke-width="12" stroke-linejoin="round"/>
  <rect x="44" y="104" width="152" height="120" fill="#FFF3E0" ${S()}/>
  <ellipse cx="120" cy="190" rx="58" ry="30" fill="#F8A5C2" ${S()}/>
  <circle cx="72" cy="176" r="24" fill="#F8A5C2" ${S()}/><ellipse cx="58" cy="182" rx="10" ry="8" fill="#F06292" ${S(3)}/>${mui(55, 182, 2)}${mui(61, 182, 2)}
  <path d="M66 164q5 4 10 0" fill="none" ${S(3.5)}/><path d="M80 156l8 -14l6 16" fill="#F8A5C2" ${S(3.5)}/>
  <path d="M176 186q14 -6 8 -18q-8 -4 -6 6" fill="none" ${S(3.5)}/>
  <text x="150" y="160" font-size="22" font-weight="800" font-family="sans-serif" fill="${K}">z z</text>
  ${nhan(120, 74, '宀', '#FFF59D')}${nhan(206, 210, '豕', '#F8BBD0')}`);
T['男'] = khung('#D4FC79', '#96E6A1', `
  <rect x="50" y="14" width="140" height="80" rx="6" fill="#8BC34A" ${S()}/><path d="M120 14V94M50 54H190" ${S(5)}/>
  ${[70, 100, 140, 170].map(x => `<path d="M${x} 24v20M${x - 6} 30l6 -6l6 6" fill="none" stroke="#33691E" stroke-width="3.5" stroke-linecap="round"/>`).join('')}
  ${than(120, 160, '#1E88E5', 28, 70)}
  ${chi('M96 168L60 150L56 120')}${chi('M144 168L180 150L184 120')}
  <circle cx="56" cy="118" r="16" fill="${SKIN}" ${S()}/><circle cx="184" cy="118" r="16" fill="${SKIN}" ${S()}/>
  <path d="M40 150q16 -8 30 0M170 150q16 -8 30 0" fill="none" ${S(3)}/>
  ${mat(120, 132, 28, 'vui', { toc: tocNam })}
  ${nhan(26, 54, '田', '#FFF59D')}${nhan(214, 200, '力', '#FFCC80')}`);
T['猫'] = khung('#C2E59C', '#64B3F4', `
  ${Array.from({ length: 9 }, (_, i) => `<path d="M${10 + i * 28} 240v-46M${10 + i * 28} 210q-14 -6 -16 -18M${10 + i * 28} 220q14 -6 16 -16" fill="none" stroke="#2E7D32" stroke-width="5" stroke-linecap="round"/>`).join('')}
  <ellipse cx="128" cy="178" rx="72" ry="30" fill="#FFB74D" ${S()}/>
  <path d="M196 170q34 -10 26 -46" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M196 170q34 -10 26 -46" fill="none" stroke="#FFB74D" stroke-width="10" stroke-linecap="round"/>
  <path d="M100 160l14 22M128 158l10 24M156 160l6 22" stroke="#E65100" stroke-width="5" stroke-linecap="round"/>
  <path d="M42 120L44 76L72 102Z M100 104L116 66L124 108Z" fill="#FFB74D" ${S()}/>
  <circle cx="82" cy="130" r="44" fill="#FFB74D" ${S()}/>
  <path d="M62 126q8 -8 16 0M90 126q8 -8 16 0" fill="none" ${S(4)}/><path d="M80 140l4 4l4 -4" fill="#F06292" ${S(3)}/>
  <path d="M84 148q-8 8 -14 2M84 148q8 8 14 2" fill="none" ${S(3)}/>
  <path d="M40 140h20M40 150l20 -4M108 140h20M108 146l20 4" ${S(2.5)}/>
  ${bong(140, 30, 86, 44, 'māo~', 22)}
  ${nhan(30, 30, '犭', '#FFF59D')}${nhan(200, 204, '苗', '#B9F6CA')}`);
T['休息'] = khung('#FFECD2', '#FCB69F', `
  <rect x="140" y="110" width="34" height="130" fill="#8D6E63" ${S()}/>
  <circle cx="157" cy="80" r="58" fill="#66BB6A" ${S()}/><circle cx="120" cy="60" r="30" fill="#81C784" ${S()}/><circle cx="196" cy="58" r="30" fill="#81C784" ${S()}/>
  <circle cx="140" cy="70" r="8" fill="#E53935" ${S(3)}/><circle cx="182" cy="96" r="8" fill="#E53935" ${S(3)}/>
  <path d="M100 160L136 150L140 210L100 216Z" fill="#26A69A" ${S()}/>
  ${chi('M104 210L66 222L40 224', '#455A64', 14)}${chi('M110 214L80 236', '#455A64', 14)}
  ${chi('M108 170L80 196L60 196')}
  ${mat(110, 136, 26, 'ngu', { toc: tocNam })}
  <text x="40" y="120" font-size="26" font-weight="900" font-family="sans-serif" fill="#fff" ${S(3)} paint-order="stroke">Z z z</text>
  ${nhan(30, 40, '亻', '#FFF59D')}${nhan(214, 210, '木', '#B9F6CA')}`);
T['忙'] = khung('#8E2DE2', '#4A00E0', `
  ${[[-150, 'phone'], [-115, 'cup'], [-75, 'book'], [-35, 'pen'], [5, 'mail'], [40, 'clock'], [140, 'broom'], [180, 'pan']].map(([g, k]) => {
    const a = g * Math.PI / 180, x2 = 120 + 92 * Math.cos(a), y2 = 130 + 92 * Math.sin(a), xm = 120 + 55 * Math.cos(a + .5), ym = 130 + 55 * Math.sin(a + .5);
    const vat = { phone: `<rect x="-9" y="-15" width="18" height="30" rx="4" fill="#263238" ${S(3)}/><rect x="-6" y="-11" width="12" height="20" fill="#4FC3F7"/>`, cup: `<path d="M-10 -10h20l-3 22h-14z" fill="#fff" ${S(3)}/><path d="M-4 -14q2 -6 0 -10M4 -14q2 -6 0 -10" fill="none" ${S(2)}/>`, book: `<rect x="-14" y="-10" width="28" height="20" fill="#FFCA28" ${S(3)}/><path d="M0 -10v20" ${S(3)}/>`, pen: `<path d="M-12 12L8 -8l4 4l-20 20z" fill="#FF7043" ${S(3)}/>`, mail: `<rect x="-14" y="-9" width="28" height="18" fill="#fff" ${S(3)}/><path d="M-14 -9l14 10l14 -10" fill="none" ${S(3)}/>`, clock: `<circle r="13" fill="#fff" ${S(3)}/><path d="M0 0v-8M0 0h6" ${S(3)}/>`, broom: `<path d="M0 -16v16" ${S(3)}/><path d="M-8 0h16l4 14h-24z" fill="#FFD54F" ${S(3)}/>`, pan: `<circle r="12" fill="#546E7A" ${S(3)}/><circle r="5" fill="#FFF59D"/>` }[k];
    return chi(`M120 140Q${xm} ${ym} ${x2} ${y2}`, '#BA68C8', 11) + `<g transform="translate(${x2} ${y2})">${vat}</g>`;
  }).join('')}
  <ellipse cx="120" cy="120" rx="52" ry="48" fill="#BA68C8" ${S()}/>
  ${mat(120, 128, 40, 'chong', { da: '#BA68C8' })}
  <path d="M90 70q-4 -16 8 -20M150 70q4 -16 -8 -20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <path d="M100 66q6 -8 12 0q6 8 12 0q6 -8 12 0" fill="none" stroke="#FFEB3B" stroke-width="4" stroke-linecap="round"/>
  ${nhan(30, 30, '忄', '#FFF59D')}${nhan(210, 30, '亡', '#FFCDD2')}`);
T['看'] = khung('#43E97B', '#38F9D7', `
  <path d="M0 200q60 -30 120 -10q60 20 120 -10V240H0Z" fill="#2E7D32" ${S()}/>
  ${sao(200, 60, 18)}
  ${than(90, 150, '#FF7043', 30, 70)}
  ${mat(90, 110, 36, 'choang', { toc: tocNam })}
  ${chi('M110 160L150 120L130 92')}
  <path d="M96 76h60q10 4 0 14h-60z" fill="${SKIN}" ${S()}/>
  <path d="M130 108q30 -8 60 -36" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 8"/>
  ${nhan(36, 40, '手', '#FFF59D')}${nhan(36, 200, '目', '#B3E5FC')}`);
T['吃'] = khung('#F093FB', '#F5576C', `
  <path d="M30 70Q120 30 210 70Q232 120 210 170Q120 220 30 170Q8 120 30 70Z" fill="#7A1F3D" ${S(6)}/>
  <path d="M40 74h160l-8 18l-12 -14l-12 16l-12 -16l-12 16l-12 -16l-12 16l-12 -16l-12 16l-12 -16l-12 16l-12 -14z" fill="#fff" ${S(3.5)}/>
  <path d="M44 168l12 -16l12 14l12 -14l12 14l12 -14l12 14l12 -14l12 14l12 -14l12 14l12 -16l10 18z" fill="#fff" ${S(3.5)}/>
  <path d="M60 150q60 20 120 0" fill="none" stroke="#F06292" stroke-width="16" stroke-linecap="round"/>
  <g transform="rotate(-25 140 116)"><ellipse cx="120" cy="116" rx="44" ry="28" fill="#D2691E" ${S()}/><rect x="160" y="108" width="40" height="14" rx="6" fill="#FFF8E1" ${S(4)}/><circle cx="202" cy="108" r="9" fill="#FFF8E1" ${S(4)}/><circle cx="202" cy="124" r="9" fill="#FFF8E1" ${S(4)}/></g>
  <path d="M20 30l14 14M220 30l-14 14M120 6v18" ${S(5)}/>
  ${nhan(30, 206, '口', '#FFF59D')}`);
T['问'] = khung('#FDFBFB', '#C3CFE2', `
  <rect x="40" y="20" width="120" height="210" fill="#8D6E63" ${S()}/><rect x="56" y="36" width="88" height="80" fill="#A1887F" ${S(4)}/><rect x="56" y="130" width="88" height="80" fill="#A1887F" ${S(4)}/>
  <path d="M160 20L200 40V220L160 230Z" fill="#6D4C41" ${S()}/><circle cx="185" cy="130" r="6" fill="#FFD54F" ${S(3)}/>
  ${mat(170, 110, 30, 'choang', { toc: tocNu })}
  <text x="196" y="80" font-size="56" font-weight="900" font-family="sans-serif" fill="#FF5252" ${S(4)} paint-order="stroke">?</text>
  ${nhan(30, 30, '门', '#FFF59D')}${nhan(214, 210, '口', '#FFCDD2')}`);
T['坐'] = khung('#FAD961', '#F76B1C', `
  <path d="M0 240V196Q120 150 240 196V240Z" fill="#8D6E63" ${S()}/>
  <path d="M-10 214h260" stroke="#6D4C41" stroke-width="4" opacity=".5"/>
  ${[[70, '#29B6F6', 'vui', tocNam], [170, '#EC407A', 'cuoi', tocNu]].map(([x, c, m, t]) => `${chi(`M${x - 10} 178L${x - 40} 196L${x - 56} 196`, '#455A64', 13)}${chi(`M${x + 10} 178L${x + 40} 196L${x + 56} 196`, '#455A64', 13)}${than(x, 130, c, 24, 52)}${mat(x, 104, 28, m, { toc: t })}`).join('')}
  ${chi('M180 140L150 150L120 146')}${chi('M60 140L90 150L120 146')}
  ${nhan(70, 30, '人', '#FFF59D')}${nhan(170, 30, '人', '#FFF59D')}${nhan(120, 216, '土', '#FFCC80')}`);
T['火车'] = khung('#1E3C72', '#2A5298', `
  <path d="M0 210h240" stroke="#B0BEC5" stroke-width="8"/>${[20, 60, 100, 140, 180, 220].map(x => `<path d="M${x - 10} 216h20" stroke="#795548" stroke-width="6"/>`).join('')}
  <rect x="40" y="110" width="140" height="70" rx="10" fill="#E53935" ${S()}/><rect x="140" y="80" width="62" height="100" rx="8" fill="#C62828" ${S()}/>
  <rect x="152" y="94" width="38" height="30" fill="#B3E5FC" ${S(4)}/>
  <rect x="62" y="74" width="30" height="40" fill="#424242" ${S()}/>
  <path d="M77 74C40 60 60 30 80 40C80 10 120 10 120 36C150 20 170 50 140 60Z" fill="#FF9800" ${S()}/>
  <path d="M77 68C64 56 72 44 84 50C88 34 108 36 106 52C122 48 124 64 110 66Z" fill="#FFEB3B" ${S(3)}/>
  ${[70, 120, 175].map(x => `<circle cx="${x}" cy="186" r="20" fill="#37474F" ${S()}/><circle cx="${x}" cy="186" r="6" fill="#B0BEC5"/>`).join('')}
  ${sao(210, 30, 10)}${sao(30, 40, 7)}
  ${nhan(30, 140, '火', '#FFCC80')}${nhan(214, 60, '车', '#B3E5FC')}`);
T['冷'] = khung('#E0F7FA', '#80DEEA', `
  <rect x="50" y="40" width="140" height="180" rx="16" fill="#B3E5FC" opacity=".75" ${S()}/>
  ${than(120, 140, '#1565C0', 30, 70)}
  ${mat(120, 104, 38, 'ret', { toc: (x, y, r) => `<path d="M${x - r} ${y - r * .3}Q${x} ${y - r * 1.7} ${x + r} ${y - r * .3}" fill="#E91E63" ${S(4)}/><circle cx="${x}" cy="${y - r * 1.05}" r="9" fill="#fff" ${S(3)}/>`, da: '#B2EBF2' })}
  <path d="M70 60l18 18M90 50l-6 22M170 180l-16 -10" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <path d="M106 124l-4 18M136 124l4 16" stroke="#4FC3F7" stroke-width="5" stroke-linecap="round"/>
  ${sao(30, 120, 12, '#fff')}${sao(214, 80, 10, '#fff')}
  <path d="M24 30l0 30M14 40l20 10M34 40l-20 10" ${S(3)}/>
  <path d="M206 150l0 30M196 160l20 10M216 160l-20 10" ${S(3)}/>
  ${nhan(30, 200, '冫', '#fff')}`);
T['热'] = khung('#FF512F', '#F09819', `
  <circle cx="200" cy="40" r="26" fill="#FFEB3B" ${S()}/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${200 + 34 * Math.cos(a)} ${40 + 34 * Math.sin(a)}L${200 + 46 * Math.cos(a)} ${40 + 46 * Math.sin(a)}" ${S(4)}/>`; }).join('')}
  ${mat(110, 100, 56, 'nong', { da: '#FF8A65' })}
  <path d="M60 70q-8 14 0 18q8 -4 0 -18zM164 80q-8 14 0 18q8 -4 0 -18zM150 40q-8 14 0 18q8 -4 0 -18z" fill="#4FC3F7" ${S(3)}/>
  ${[50, 90, 130, 170].map(x => `<path d="M${x} 230C${x - 26} 210 ${x - 6} 186 ${x} 170C${x + 6} 186 ${x + 26} 210 ${x} 230Z" fill="#FF6D00" ${S(4)}/><path d="M${x} 228C${x - 12} 216 ${x - 4} 202 ${x} 194C${x + 4} 202 ${x + 12} 216 ${x} 228Z" fill="#FFEB3B"/>`).join('')}
  ${nhan(214, 150, '灬', '#FFF59D')}`);
T['雨'] = khung('#4B6CB7', '#182848', `
  <path d="M40 80C20 80 16 50 40 46C40 20 80 14 92 36C104 14 150 16 150 44C176 40 186 76 160 80Z" fill="#CFD8DC" ${S()}/>
  <rect x="40" y="100" width="160" height="126" rx="6" fill="#81D4FA" ${S()}/><path d="M120 100V226M40 100h160" ${S(5)}/>
  ${[[75, 135], [165, 135], [75, 190], [165, 190]].map(([x, y]) => `<path d="M${x} ${y - 22}C${x - 16} ${y} ${x - 14} ${y + 16} ${x} ${y + 16}C${x + 14} ${y + 16} ${x + 16} ${y} ${x} ${y - 22}Z" fill="#fff" ${S(4)}/><circle cx="${x - 5}" cy="${y + 3}" r="3" fill="${K}"/><circle cx="${x + 5}" cy="${y + 3}" r="3" fill="${K}"/>`).join('')}
  ${[30, 60, 200, 215].map((x, i) => `<path d="M${x} ${90 + i * 8}l-6 16" stroke="#B3E5FC" stroke-width="4" stroke-linecap="round"/>`).join('')}
  <path d="M176 60l-14 26h14l-10 22" fill="none" stroke="#FFEB3B" stroke-width="6" stroke-linejoin="round"/>
  ${nhan(214, 30, '雨', '#B3E5FC')}`);
T['明天'] = khung('#FFE259', '#FFA751', `
  <path d="M120 0V240" stroke="#fff" stroke-width="4" stroke-dasharray="10 10"/>
  <rect x="120" width="120" height="240" fill="#283593" opacity=".85"/>
  ${sao(200, 40, 8, '#fff')}${sao(150, 200, 6, '#fff')}${sao(220, 180, 5, '#fff')}
  <circle cx="64" cy="110" r="40" fill="#FFEB3B" ${S()}/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<path d="M${64 + 48 * Math.cos(a)} ${110 + 48 * Math.sin(a)}L${64 + 62 * Math.cos(a)} ${110 + 62 * Math.sin(a)}" ${S(5)}/>`; }).join('')}
  ${mat(64, 112, 30, 'cuoi', { da: '#FFEB3B' }).replace(/<circle cx="[\d.]+" cy="[\d.]+" r="30"[^>]*>/, '')}
  <path d="M190 70A44 44 0 1 0 190 150A34 34 0 1 1 190 70Z" fill="#FFF59D" ${S()}/>
  <circle cx="162" cy="104" r="4" fill="${K}"/><path d="M158 122q8 6 16 0" fill="none" ${S(4)}/>
  <path d="M60 200h100l-10 -10M160 200l-10 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  ${nhan(34, 30, '日', '#FFF59D')}${nhan(206, 210, '月', '#E1F5FE')}`);
T['早上'] = khung('#FFDDE1', '#EE9CA7', `
  <circle cx="160" cy="150" r="46" fill="#FFB300" ${S()}/>
  <path d="M0 150H240V240H0Z" fill="#7CB342" ${S()}/>
  <path d="M150 196V150M126 174h48" stroke="#33691E" stroke-width="8" stroke-linecap="round"/>
  <g transform="translate(-10 0)">
  <path d="M80 70C90 40 70 30 60 50C56 30 40 36 46 56" fill="#E53935" ${S(4)}/>
  <ellipse cx="70" cy="130" rx="42" ry="34" fill="#fff" ${S()}/>
  <path d="M32 120C10 100 14 70 30 90C26 70 44 70 44 96" fill="#26A69A" ${S(4)}/>
  <circle cx="74" cy="80" r="22" fill="#fff" ${S()}/><circle cx="80" cy="76" r="4" fill="${K}"/>
  <path d="M94 80l24 -6l-20 14z" fill="#FFB300" ${S(4)}/><path d="M80 96q4 12 -4 14q-6 -4 4 -14z" fill="#E53935" ${S(3)}/>
  ${chi('M64 162L60 186', '#FFB300', 6)}${chi('M80 162L84 186', '#FFB300', 6)}</g>
  <path d="M116 60q14 -4 22 -14M120 76q16 0 26 -6M114 44q8 -8 10 -20" fill="none" ${S(4)}/>
  ${bong(150, 16, 82, 40, 'Ò ó o!', 18)}
  ${nhan(214, 110, '日', '#FFF59D')}${nhan(214, 210, '十', '#B9F6CA')}`);
T['茶'] = khung('#A8E063', '#56AB2F', `
  <path d="M40 120C20 60 80 40 70 10C120 40 120 100 40 120Z" fill="#81C784" ${S()}/>
  <path d="M200 120C220 60 160 40 170 10C120 40 120 100 200 120Z" fill="#81C784" ${S()}/>
  <path d="M60 150h120l-14 60q-46 20 -92 0z" fill="#fff" ${S()}/><path d="M178 160q30 0 22 26q-8 12 -26 10" fill="none" ${S(5)}/>
  <ellipse cx="120" cy="152" rx="58" ry="10" fill="#9CCC65" ${S(4)}/>
  <path d="M100 140q-10 -16 0 -30q10 -14 0 -26M124 136q-10 -16 0 -30q10 -14 0 -26M148 140q-10 -16 0 -30" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="M110 196q10 -10 20 0" fill="none" ${S(3)}/>
  ${nhan(30, 200, '艹', '#B9F6CA')}${nhan(120, 30, '人', '#FFF59D')}${nhan(210, 200, '木', '#FFCC80')}`);
T['大'] = khung('#F7971E', '#FFD200', `
  ${chi('M120 120L40 70', SKIN, 16)}${chi('M120 120L200 70', SKIN, 16)}
  ${chi('M110 190L60 236', '#3949AB', 18)}${chi('M130 190L180 236', '#3949AB', 18)}
  <path d="M96 110h48l8 84h-64z" fill="#43A047" ${S()}/>
  <circle cx="34" cy="66" r="14" fill="${SKIN}" ${S()}/><circle cx="206" cy="66" r="14" fill="${SKIN}" ${S()}/>
  ${mat(120, 70, 32, 'cuoi', { toc: tocNam })}
  <g transform="translate(190 196) scale(.35)"><path d="M0 40L50 0L100 40V100H0Z" fill="#fff" ${S(10)}/><rect x="38" y="60" width="24" height="40" fill="#8D6E63" ${S(8)}/></g>
  <path d="M14 20l16 16M226 20l-16 16" ${S(5)}/>`);
const chon = ds => Object.fromEntries(ds.map(w => [w, T[w]]));
module.exports = {
  bai0104: chon(['你好', '我', '吗', '好', '妈妈', '家', '男', '猫']),
  bai0508: chon(['明天', '早上', '吃', '茶']),
  bai0914: chon(['休息', '忙', '看', '问', '坐', '火车', '冷', '热', '雨', '大'])
};

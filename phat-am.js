// Phát âm pinyin: thanh điệu, thanh mẫu (phụ âm đầu), vận mẫu (vần), biến điệu.
// Nội dung chuyển từ trang Phát âm (phat-am.html) của app học hát, sửa lại cho luyện nói (bỏ phần nhả chữ khi hát).
// Mỗi mục: [chữ, pinyin hiển thị, đọc gần giống (tiếng Việt), mẹo, pinyin để chấm (nếu khác pinyin hiển thị)].
// Chữ và pinyin cách nhau bằng " · " là một cặp âm dễ lẫn: mỗi bên nói theo riêng, và dùng cho bài Nghe và chọn.
// Mục bắt đầu bằng "!" là ghi chú.
const PHAT_AM = {
  'Thanh điệu': [
    '!Tiếng Trung có <b>4 thanh và thanh nhẹ</b>. Cùng âm "ma" mà đổi thanh là đổi nghĩa, nên nói đúng thanh quan trọng như nói đúng âm. Bấm micro để nói theo: máy vẽ đường giọng của bạn và so với thanh mẫu.',
    ['妈', 'mā', 'Thanh 1: cao và bằng', 'Như "ma" nhưng giữ giọng cao, đều từ đầu đến cuối.'],
    ['麻', 'má', 'Thanh 2: đi lên', 'Gần dấu sắc, từ giọng trung lên cao.'],
    ['马', 'mǎ', 'Thanh 3: xuống thấp', 'Gần dấu hỏi. Khi nói liền trong câu thường chỉ hạ thấp, không cần vòng lên.'],
    ['骂', 'mà', 'Thanh 4: rơi mạnh', 'Từ cao rơi xuống dứt khoát, gần dấu huyền nhưng bắt đầu cao.'],
    ['吗', 'ma', 'Thanh nhẹ', 'Ngắn, nhẹ, không nhấn. Các chữ 的 了 吗 呢 và chữ lặp sau như 妈妈, 谢谢 đọc nhẹ.'],
  ],
  'Phụ âm': [
    '!Phụ âm đầu (thanh mẫu). Lỗi hay gặp nhất của người Việt: đọc b, d, g có rung như tiếng Việt. Trong tiếng Trung <b>b d g không rung</b>, còn <b>p t k bật hơi mạnh</b>.',
    ['爸 · 怕', 'bà · pà', '"p" nhẹ · "p" bật hơi', 'Đặt tay trước miệng: 怕 phải thấy luồng hơi, 爸 thì không.'],
    ['大 · 他', 'dà · tā', '"t" · "th"', 'd giống "t" tiếng Việt, t giống "th" tiếng Việt.'],
    ['来 · 那', 'lái · nà', '"l" · "n"', 'l: hơi thoát hai bên lưỡi, không qua mũi. n: hơi ra mũi. Bịt mũi đọc 来 vẫn ra tiếng, 那 thì nghẹt. Người miền Bắc hay lẫn hai âm này.'],
    ['哥 · 可', 'gē · kě', '"c" · "c" bật hơi', 'k là "c" kèm hơi, không phải "kh".'],
    ['好', 'hǎo', 'gần "khảo"', 'h xát ở cuống lưỡi (gần "kh" tiếng Việt), không phải h ở cổ họng.'],
    ['知', 'zhī', 'gần "trư" cong lưỡi', 'Cong đầu lưỡi lên chạm vòm, không bật hơi.'],
    ['吃', 'chī', 'gần "trư" + hơi', 'Như zh nhưng bật hơi mạnh.'],
    ['是', 'shì', 'gần "sư" cong lưỡi', 'Cong lưỡi như zh, cho hơi thoát ra.'],
    ['日 · 人', 'rì · rén', 'gần "rư", "rân"', 'Cong lưỡi như sh nhưng có rung. Không rung lưỡi kiểu "r" miền Nam.'],
    ['在', 'zài', 'gần "chai" lưỡi phẳng', 'Đầu lưỡi sau răng trên, như "ts" không hơi.'],
    ['菜', 'cài', '"ts" bật hơi', 'Như z nhưng thổi hơi mạnh. Không đọc thành "cai".'],
    ['三', 'sān', '"xan"', 'Như "x" tiếng Việt.'],
    ['家', 'jiā', 'gần "chia"', 'Mặt lưỡi áp vòm, môi dẹt.'],
    ['去', 'qù', 'gần "chuy" + hơi', 'Như j nhưng bật hơi. Vần là ü, không phải u.'],
    ['心', 'xīn', 'gần "xin"', 'Lưỡi phẳng, môi dẹt, nghe mềm hơn "x" tiếng Việt.'],
    ['风', 'fēng', '"phâng"', 'f như "ph".'],
    ['四 · 十', 'sì · shí', '"xư" · "sứ" cong lưỡi', 'Số 4 và số 10 khác nhau ở lưỡi phẳng (s) và lưỡi cong (sh), lại khác cả thanh.'],
    ['在 · 菜', 'zài · cài', '"ts" · "ts" bật hơi', 'Cặp z / c: chỉ khác nhau ở luồng hơi.'],
  ],
  'Vần': [
    '!Vần (vận mẫu) gồm nguyên âm và âm cuối n, ng. Sau j q x y, chữ <b>u thật ra là ü</b>: 去 qù, 雨 yǔ, 远 yuǎn đều đọc ü.',
    ['雨', 'yǔ', 'giữa "uy" và "i"', 'ü: lưỡi đọc "i" nhưng môi chúm tròn như "u". Giữ môi tròn suốt.'],
    ['绿', 'lǜ', 'ü sau l, n', 'Viết rõ hai chấm. Khác 路 lù.'],
    ['是 · 字', 'shì · zì', 'gần "ư"', '-i sau zh ch sh r z c s không đọc "i" mà giữ lưỡi, gần "ư".'],
    ['歌', 'gē', 'giữa "ơ" và "ưa"', 'e đơn: miệng không tròn, lưỡi lùi sau. Không đọc "e".'],
    ['人 · 风', 'rén · fēng', '"rân" · "phâng"', 'en = ân, eng = âng.'],
    ['天', 'tiān', '"thiên"', 'ian đọc "iên", không đọc "ian".'],
    ['心 · 星', 'xīn · xīng', '-n · -ng', 'Đóng đúng n (đầu lưỡi chạm lợi) hoặc ng (cuống lưỡi) ở cuối chữ.'],
    ['我', 'wǒ', '"uổ"', 'uo: "u" lướt sang "ô/ơ".'],
    ['走', 'zǒu', '"chẩu"', 'ou đọc "âu".'],
    ['美', 'měi', '"mẩy"', 'ei đọc "ây".'],
    ['对', 'duì', '"tuây"', 'ui = uei, có "ê" ẩn ở giữa.'],
    ['六', 'liù', '"liêu"', 'iu = iou, có "ô" ẩn ở giữa.'],
    ['春', 'chūn', '"truân"', 'un = uen, có "ơ" ẩn.'],
    ['远', 'yuǎn', 'gần "doén" với ü', 'yuan = ü + en, không đọc "doan".'],
    ['儿', 'ér', '"ơ" cong lưỡi', 'Đọc "ơ" rồi cong đầu lưỡi lên.'],
  ],
  'Biến điệu': [
    '!Khi nói liền, vài chữ <b>đổi thanh</b>. Pinyin trong sách thường vẫn ghi thanh gốc, nên phải nhớ quy tắc. Máy chấm đã tính các biến điệu này.',
    ['你好', 'nǐ hǎo → ní hǎo', 'hai thanh 3: chữ đầu thành thanh 2', 'Hai thanh 3 liền nhau thì chữ đầu đọc thành thanh 2.', 'nǐ hǎo'],
    ['很好', 'hěn hǎo → hén hǎo', 'hai thanh 3', 'Cùng quy tắc: 很 đọc lên như thanh 2.', 'hěn hǎo'],
    ['不是', 'bù shì → bú shì', '不 trước thanh 4 thành thanh 2', '不对 bú duì, 不去 bú qù.', 'bú shì'],
    ['不好', 'bù hǎo', '不 giữ thanh 4', 'Trước thanh 1, 2, 3 thì 不 vẫn đọc bù: 不吃 bù chī, 不来 bù lái.'],
    ['一个', 'yī gè → yí ge', '一 trước thanh 4 thành thanh 2', '个 đọc nhẹ. Tương tự 一块 yí kuài.', 'yí ge'],
    ['一天', 'yī tiān → yì tiān', '一 trước thanh 1, 2, 3 thành thanh 4', 'Khi đếm số, đọc số điện thoại, số thứ tự thì giữ yī: 第一 dì yī.', 'yì tiān'],
    ['谢谢', 'xiè xie', 'chữ lặp sau đọc nhẹ', '妈妈 māma, 爸爸 bàba cũng vậy.'],
  ],
  'Từ dễ sai': [
    '!Từ HSK1 người Việt hay đọc sai. Mỗi từ gom vài điểm ở các phần trước.',
    ['谢谢', 'xiè xie', '"xiê xiê"', 'x mềm, lưỡi phẳng. ie đọc "iê". Chữ sau nhẹ.'],
    ['学生', 'xué sheng', '"xuế sâng"', 'xue có ü, môi tròn. sheng cong lưỡi, đọc nhẹ.'],
    ['朋友', 'péng you', '"phấng dâu"', 'p bật hơi. eng = âng. you = iou, đọc nhẹ.'],
    ['吃饭', 'chī fàn', '"trư phan"', 'ch cong lưỡi, bật hơi. -i sau ch đọc gần "ư".'],
    ['喝 · 热', 'hē · rè', '"khơ" · "rơ"', 'e đơn đọc gần "ơ", không đọc "e". r cong lưỡi.'],
    ['女儿', 'nǚ ér', '"nủy ơ" + cong lưỡi', 'ü sau n viết hai chấm. Khác 努 nǔ.'],
    ['中国', 'Zhōng guó', '"chung cuố" cong lưỡi', 'zh cong lưỡi, không bật hơi. guo = "cua/cuô".'],
    ['对不起', 'duì bu qǐ', '"tuây bu chỉ"', 'ui = uei. 不 đọc nhẹ. q bật hơi.'],
    ['再见', 'zài jiàn', '"chai chiên"', 'z lưỡi phẳng không hơi. jian đọc "chiên".'],
    ['今天', 'jīn tiān', '"chin thiên"', 'Đóng -n rõ ở cả hai chữ.'],
    ['四 · 十', 'sì · shí', '"xư" · "sứ"', 'Nói lẫn hai số này rất dễ gây hiểu sai giá tiền, giờ giấc.'],
  ],
};

// Khẩu hình cho từng chữ trong phần Phụ âm và Vần (tên âm theo khau-hinh.js). Mảng là chuỗi khẩu hình nối nhau khi đọc vần ghép.
const KHAU_HINH = {
  'Phụ âm': { 爸: 'b', 怕: 'p', 大: 'd', 他: 't', 来: 'l', 那: 'n', 哥: 'g', 可: 'k', 好: 'h', 知: 'zh', 吃: 'ch', 是: 'sh', 日: 'r', 人: 'r',
    在: 'z', 菜: 'c', 三: 's', 家: 'j', 去: 'q', 心: 'x', 风: 'f', 四: 's', 十: 'sh' },
  'Vần': { 雨: 'ü', 绿: 'ü', 是: 'i-cong', 字: 'i-phang', 歌: 'e', 人: ['ơ', 'n'], 风: ['ơ', 'ng'], 天: ['i', 'ê', 'n'],
    心: ['i', 'n'], 星: ['i', 'ng'], 我: ['u', 'o'], 走: ['o', 'u'], 美: ['ê', 'i'], 对: ['u', 'ê', 'i'], 六: ['i', 'o', 'u'],
    春: ['u', 'ơ', 'n'], 远: ['ü', 'ê', 'n'], 儿: 'er' },
};
const TEN_AM = { 'i-cong': '-i (lưỡi cong)', 'i-phang': '-i (lưỡi phẳng)', ơ: 'e (ơ)', ê: 'e (ê)', e: 'e' };
function veKhauHinh(sec, ben) {
  const bang = KHAU_HINH[sec]; if (!bang) return '';
  const co = ben.filter(b => bang[b.zh]); if (!co.length) return '';
  return `<div class="kh">${co.map(b => {
    const ds = [].concat(bang[b.zh]);
    const vom = sec === 'Phụ âm' && ds.length === 1 && KhauHinh.coVom(ds[0]);
    return `<figure${ds.length > 1 || vom ? ' class="chuoi"' : ''}>${ds.map(k => `<div class="khMot">${KhauHinh.ve(k)}<b>${esc(TEN_AM[k] || k)}</b></div>`).join('<span class="khTen">→</span>')}${vom ? `<div class="khMot khVom">${KhauHinh.vom(ds[0])}<b>nhìn từ dưới</b></div>` : ''}
      <figcaption>${co.length > 1 || ben.length > 1 ? `<span class="zh" lang="zh-CN">${esc(b.zh)}</span> ` : ''}${ds.length > 1 ? 'Khẩu hình đổi dần khi đọc liền' : esc(KhauHinh.moTa(ds[0]))}${vom ? '. Nhìn từ dưới: ' + esc(KhauHinh.moTaVom(ds[0]).toLowerCase()) : ''}</figcaption></figure>`;
  }).join('')}</div>`;
}
const CACH_XEM = `<details class="the khChu"><summary>Cách xem hình khẩu hình</summary>
  <div class="khMau">${KhauHinh.ve('mau', true)}</div>
  <ul><li>Hình là <b>mặt cắt dọc</b> đầu, mặt quay sang trái. Ô nhỏ góc phải là <b>môi nhìn thẳng</b>.</li>
  <li><b style="color:#D92D20">Chấm đỏ</b>: chỗ chạm, chặn hơi rồi mở ra. <b style="color:#D92D20">Vòng nét đứt</b>: khe hẹp, hơi xát qua.</li>
  <li><b style="color:#1E78C8">Ba tia xanh</b> trước môi: bật hơi mạnh. Nét đứt ngắn: hơi nhẹ, không bật. Mũi tên qua mũi: hơi ra mũi (âm mũi n, ng).</li>
  <li>Âm l, s, sh, x có thêm <b>hình vòm miệng nhìn từ dưới lên</b> (răng cửa ở trên): <b style="color:#D92D20">vùng đỏ</b> là chỗ lưỡi chạm, nét đứt xanh là đường hơi đi. Hình này cho thấy điều mặt cắt dọc không thấy được: l cho hơi thoát hai bên, còn s, sh, x khác nhau ở độ rộng rãnh và vị trí chỗ chạm.</li>
  <li><b style="color:#1E78C8">Răng cưa ở họng</b>: dây thanh rung. b d g không có răng cưa, khác b đ g tiếng Việt.</li>
  <li>Chạm vào hình để phóng to.</li></ul></details>`;

// Bản đồ vị trí cấu âm (đầu phần Phụ âm). Hình xuất bằng cong-cu/ve-ban-do-cau-am.js, dựng trên hình đầu người của app học hát.
// Mỗi vùng: [màu, tên vùng, các phụ âm, lưỡi làm gì]. Số thứ tự và màu khớp với số trên hình.
const VUNG_CAU_AM = [
  ['#8e6bbf', 'Môi', 'b p m f', 'Không dùng lưỡi. Hai môi khép rồi mở; f thì răng trên chạm môi dưới.'],
  ['#2f7fd1', 'Mặt sau răng cửa trên', 'z c s', 'Đầu lưỡi để phẳng, đưa ra sát sau răng.'],
  ['#1f9d55', 'Lợi (gờ cứng ngay sau răng)', 'd t n l', 'Đầu lưỡi chạm lên gờ lợi.'],
  ['#f08c00', 'Sau lợi', 'zh ch sh r', 'Đầu lưỡi cong lên, lùi ra sau gờ lợi.'],
  ['#d6336c', 'Ngạc cứng (phần trước)', 'j q x', 'Mặt lưỡi áp lên; đầu lưỡi hạ xuống sau răng dưới.'],
  ['#7048e8', 'Ngạc mềm', 'g k h', 'Phần sau của lưỡi nâng lên; đầu lưỡi nằm thấp.'],
];
// Mỗi phụ âm một hình (hinh/cau-am/<chữ>.webp), xếp theo vùng ở trên: [chữ, cách phát âm].
const PHU_AM_HINH = [
  [['b', 'Hai môi khép rồi mở nhẹ, không bật hơi'], ['p', 'Như b nhưng bật hơi mạnh'], ['m', 'Hai môi khép, hơi ra đường mũi'], ['f', 'Răng trên chạm môi dưới, hơi xát qua khe']],
  [['z', 'Đầu lưỡi chạm sau răng rồi hé ra, không bật hơi'], ['c', 'Như z nhưng bật hơi mạnh'], ['s', 'Đầu lưỡi sát sau răng, hơi xát qua khe hẹp']],
  [['d', 'Đầu lưỡi chạm lợi rồi mở, không bật hơi'], ['t', 'Như d nhưng bật hơi mạnh'], ['n', 'Đầu lưỡi chạm lợi, hơi ra đường mũi'], ['l', 'Đầu lưỡi chạm lợi, hơi ra hai bên lưỡi']],
  [['zh', 'Đầu lưỡi cong lên chạm sau lợi rồi hé ra'], ['ch', 'Như zh nhưng bật hơi mạnh'], ['sh', 'Đầu lưỡi cong lên sát sau lợi, để khe hẹp'], ['r', 'Như sh nhưng dây thanh rung']],
  [['j', 'Mặt lưỡi chạm ngạc cứng rồi hé ra, không bật hơi'], ['q', 'Như j nhưng bật hơi mạnh'], ['x', 'Mặt lưỡi sát ngạc cứng, để khe hẹp']],
  [['g', 'Phần sau lưỡi chạm ngạc mềm rồi mở, không bật hơi'], ['k', 'Như g nhưng bật hơi mạnh'], ['h', 'Phần sau lưỡi sát ngạc mềm, để khe hẹp']],
];
const BAN_DO_CAU_AM = `<details class="the khChu cauAm" open><summary>Bản đồ vị trí cấu âm: lưỡi đặt ở đâu</summary>
  <p>Mỗi phụ âm khác nhau ở <b>chỗ lưỡi (hoặc môi) chạm tới hay tiến sát</b>, gọi là vị trí cấu âm. Hình là mặt cắt dọc giữa đầu, mặt quay sang trái; mỗi màu là một vùng.</p>
  <img src="hinh/cau-am/ban-do.webp" width="800" height="690" loading="lazy" alt="Mặt cắt dọc đầu người, vòm miệng tô 6 vùng màu đánh số 0 đến 5 từ môi vào ngạc mềm">
  <p><b>Mỗi phụ âm một hình</b>, xếp theo vùng. <b>Vòng liền</b>: chạm kín rồi mở. <b>Vòng nét đứt</b>: chỉ tiến sát, để khe hẹp cho hơi xát qua. <b style="color:#1E78C8">Ba tia xanh</b>: bật hơi mạnh. <b style="color:#1E78C8">Mũi tên ở mũi</b>: hơi ra đường mũi. Chạm vào hình để phóng to.</p>
  ${VUNG_CAU_AM.map((v, i) => `<div class="caVung" style="--m:${v[0]}"><i>${i}</i><div><b>${v[1]}</b><span>${v[3]}</span></div><strong>${v[2]}</strong></div>
  <div class="caLuoi">${PHU_AM_HINH[i].map(a => `<figure><img src="hinh/cau-am/${a[0]}.webp" width="188" height="124" loading="lazy" alt="Mặt cắt miệng khi đọc ${a[0]}"><figcaption><b style="color:${v[0]}">${a[0]}</b> ${a[1]}</figcaption></figure>`).join('')}</div>`).join('')}</details>`;

/* ============ Giao diện tab Phát âm (dùng chung noiTheo, DIEM, esc, $ của app.js) ============ */
const tachCap = x => {
  const sp = v => (v || '').split('·').map(t => t.trim()), w = sp(x[0]), p = sp(x[4] || x[1]), hien = sp(x[1]);
  return w.length > 1 && w.length === p.length ? w.map((c, j) => ({ zh: c, py: p[j], hien: hien[j] || p[j] })) : [{ zh: x[0], py: (x[4] || x[1]).split('→').pop().trim(), hien: x[1] }];
};
const mucPhatAm = b => ({ zh: b.zh, sy: b.py.split(/\s+/).filter(Boolean), chu: [...Noi.chuanHoa(b.zh)] });

function vePhatAm(nd) {
  const ten = Object.keys(PHAT_AM);
  if (!man.sec || !PHAT_AM[man.sec]) man.sec = ten[0];
  if (man.quiz) return veNgheChon(nd);
  tieuDe('Phát âm', 'Thanh điệu, phụ âm, vần của pinyin');
  const ds = PHAT_AM[man.sec], nhom = nhomNgheChon(man.sec);
  let h = `<div id="buoc" class="paBuoc">${ten.map(k => `<button data-s="${esc(k)}"${man.sec === k ? ' aria-current' : ''}>${esc(k)}</button>`).join('')}</div>`;
  h += ds.map((x, i) => {
    if (typeof x === 'string') return `<div class="meo">${x.slice(1)}</div>` + (i === 0 && man.sec === 'Phụ âm' ? BAN_DO_CAU_AM : '') + (i === 0 && KHAU_HINH[man.sec] ? CACH_XEM : '');
    const ben = tachCap(x);
    return `<div class="the pa" data-i="${i}">
      <div class="ben">${ben.map((b, j) => `<div class="mot" data-j="${j}"><div class="nd"><div class="c zh" lang="zh-CN">${esc(b.zh)}</div><div class="py">${esc(b.hien)}</div></div>${nutMic('p:' + b.zh)}</div>`).join('')}</div>
      <div class="gan">${esc(x[2])}</div>${x[3] ? `<div class="meoNho">${esc(x[3])}</div>` : ''}${veKhauHinh(man.sec, ben)}</div>`;
  }).join('');
  if (nhom.length) h += `<button class="chinh nutLon" id="ngheChon">Nghe và chọn: phân biệt ${man.sec === 'Thanh điệu' ? '4 thanh' : 'các cặp âm'} ›</button>`;
  h += `<form id="tuDoc" class="hang" autocomplete="off"><input id="tuDocChu" lang="zh-CN" placeholder="Gõ chữ Hán bất kỳ để nghe, ví dụ 我爱你" enterkeyhint="go"><button class="vien" type="submit">🔊 Nghe</button></form>`;
  nd.innerHTML = h;
  nd.querySelectorAll('[data-s]').forEach(el => el.onclick = () => { man.sec = el.dataset.s; ve(); scrollTo(0, 0); });
  nd.querySelectorAll('.pa .mot').forEach(el => el.onclick = e => {
    const x = ds[+el.closest('.pa').dataset.i], b = tachCap(x)[+el.dataset.j];
    if (e.target.closest('.mic')) noiTheo(mucPhatAm(b), 'p:' + b.zh, b.zh, b.hien + ' · ' + x[2]);
    else Noi.doc(b.zh, el);
  });
  nd.querySelectorAll('.kh figure, .caLuoi figure').forEach(el => el.onclick = () => el.classList.toggle('to'));
  const nc = $('ngheChon'); if (nc) nc.onclick = () => { man.quiz = { ds: taoCauNgheChon(nhom), i: 0, dung: 0 }; ve(); scrollTo(0, 0); };
  $('tuDoc').onsubmit = e => { e.preventDefault(); const v = $('tuDocChu').value.trim(); if (v) Noi.doc(v); };
}

/* ---- Nghe và chọn: máy đọc một bên của cặp âm, chọn đúng chữ đã nghe ---- */
function nhomNgheChon(sec) {
  if (sec === 'Thanh điệu') return [PHAT_AM[sec].filter(x => typeof x !== 'string').map(x => tachCap(x)[0])];
  const g = [], da = new Set();
  PHAT_AM[sec].forEach(x => {
    if (typeof x === 'string') return;
    const b = tachCap(x), k = b.map(y => y.zh).join('|');
    if (b.length > 1 && !da.has(k)) { da.add(k); g.push(b); }
  });
  return g;
}
function taoCauNgheChon(nhom) {
  const q = [];
  for (let n = 0; n < 10; n++) { const g = nhom[n % nhom.length]; q.push({ g, dap: g[Math.floor(Math.random() * g.length)] }); }
  return tron(q);
}
function veNgheChon(nd) {
  const Q = man.quiz;
  tieuDe('Nghe và chọn · ' + man.sec, 'Câu ' + Math.min(Q.i + 1, Q.ds.length) + '/' + Q.ds.length);
  if (Q.i >= Q.ds.length) {
    ghiNK('phát âm', `Nghe và chọn ${man.sec}: đúng ${Q.dung}/${Q.ds.length}`, { sai: Q.sai });
    nd.innerHTML = `<div class="the luyen"><div class="hoi vi">Đúng ${Q.dung}/${Q.ds.length}</div>
      <div class="phu">${Q.dung === Q.ds.length ? 'Tai bạn đã phân biệt tốt. Giờ nói theo từng âm để miệng cũng phân biệt được.' : 'Âm nào còn lẫn thì quay lại nghe từng bên và nói theo.'}</div>
      <div class="hang"><button class="vien" id="veLai">‹ Về phần ${esc(man.sec)}</button><button class="chinh" id="lamLai">Làm lại</button></div></div>`;
    $('veLai').onclick = () => { man.quiz = null; ve(); };
    $('lamLai').onclick = () => { man.quiz = { ds: taoCauNgheChon(nhomNgheChon(man.sec)), i: 0, dung: 0 }; ve(); };
    return;
  }
  const q = Q.ds[Q.i];
  nd.innerHTML = `<div class="the luyen chonChu">
    <div class="hoi">Máy đọc chữ nào?</div>
    <div class="hang" style="justify-content:center"><button class="chinh" id="ngheLai">🔊 Nghe lại</button></div>
    <div class="luaChon">${q.g.map((b, j) => `<button data-j="${j}"><span class="zh" lang="zh-CN">${esc(b.zh)}</span><small>${esc(b.py)}</small></button>`).join('')}</div>
    <div id="sau"></div><button class="nhat" id="thoat">Thoát</button></div>`;
  const nghe = () => Noi.doc(q.dap.zh);
  $('ngheLai').onclick = nghe; nghe();
  $('thoat').onclick = () => { man.quiz = null; ve(); };
  nd.querySelectorAll('.luaChon button').forEach(b => b.onclick = () => {
    if (Q.daChon) return; Q.daChon = true;
    const chon = q.g[+b.dataset.j], ok = chon === q.dap;
    if (ok) Q.dung++; else (Q.sai = Q.sai || []).push(chon.zh + '→' + q.dap.zh);
    nd.querySelectorAll('.luaChon button').forEach(x => { x.classList.toggle('dung', q.g[+x.dataset.j] === q.dap); if (x === b && !ok) x.classList.add('sai'); });
    $('sau').innerHTML = `<div class="kq ${ok ? 'dung' : 'sai'}"><div class="tieuDe">${ok ? '✓ Đúng' : '✗ Máy đọc ' + esc(q.dap.zh) + ' ' + esc(q.dap.py)}</div></div>
      <div class="hang">${q.g.map(y => `<button class="vien" data-n="${esc(y.zh)}">🔊 ${esc(y.zh)} ${esc(y.py)}</button>`).join('')}<button class="chinh" id="tiep">Tiếp ›</button></div>`;
    $('sau').querySelectorAll('[data-n]').forEach(x => x.onclick = () => Noi.doc(x.dataset.n));
    $('tiep').onclick = () => { Q.i++; Q.daChon = false; ve(); scrollTo(0, 0); };
  });
}

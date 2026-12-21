// Bản đồ vị trí cấu âm, dựng trên hình mặt cắt đầu của app học hát (lib/mo-phong.js + media/nen-nghieng.jpg).
// Cần Playwright (không phải phụ thuộc của app) và một bản sao repo channghia/hoc-hat.
// Chạy: node cong-cu/ve-ban-do-cau-am.js <thư mục repo hoc-hat> <tệp png cả trang> [tỉ lệ] [thư mục ra]
// Có [thư mục ra] thì xuất thêm từng ô (ban-do.png và b.png … s.png, mỗi phụ âm một tệp) để đổi sang WebP đặt vào hinh/cau-am/.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const HH=process.argv[2], RA=process.argv[3], TL=+process.argv[4]||2, THU_MUC=process.argv[5];
const KHOP=[140,104], W_HAM=[1,0.9,0.7,0.45,0.2,0.05,0];
const quay=(p,o,g)=>{const c=Math.cos(g),s=Math.sin(g),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c];};
// luoi: vị trí THẬT muốn thấy trên hình (đã tính hàm mở); đổi ngược về toạ độ gốc của mo-phong
const am=(luoi,ham,them={})=>({luoi:luoi.map((p,i)=>quay(p,KHOP,ham*Math.PI/180*W_HAM[i]).map(v=>+v.toFixed(2))),ham,moi:0,tron:0,vom:1,...them});
const NGHI_THAP=[[55,133],[64,126],[88,122],[114,123],[137,131],[148,156],[145,188]];
const DAU=(tip)=>[...tip,[104,123.5],[133,133.5],[147,157],[146,187.5]];
const AM={
 bd:am([[59,142],[69,134],[90,128],[116,127],[138,135],[149,158],[146,188]],5),
 b:am(NGHI_THAP,2,{moi:1}), p:am(NGHI_THAP,2,{moi:1}), m:am(NGHI_THAP,2,{moi:1,vom:0}),
 f:{luoi:[[57,136],[68,127],[92,121],[118,120],[140,131],[150,156],[146,186]],ham:2.6,moi:0,tron:0,vom:1,f:1},
 z:am(DAU([[54.4,130],[56.6,122.6],[75,121.5]]),2.6), s:am(DAU([[54.2,131.5],[57,125],[76,121.5]]),2.6),
 d:am(DAU([[57.5,129],[61.5,118.7],[72,122]]),3.6),
 zh:am(DAU([[63,131],[68,115.4],[77,124]]),3.8), sh:am(DAU([[63,131.5],[68,117.6],[77,124.5]]),3.8),
 j:am([[57.5,139],[63,125],[78,114.6],[100,113.6],[128,124],[146,154],[145,188]],2.8),
 x:am([[57.5,139],[63,125.5],[78,116.4],[100,115.4],[128,124.5],[146,154],[145,188]],2.8),
 g:am([[60,143],[72,140],[96,133],[121,119],[139,115.5],[150,150],[146,188]],4.2),
 h:am([[60,143],[72,140],[96,133.5],[121,121.5],[139,118.6],[150,151],[146,188]],4.2),
};
for(const [a,b] of [['c','z'],['t','d'],['l','d'],['ch','zh'],['r','sh'],['q','j'],['k','g']])AM[a]=AM[b];
AM.n={...AM.d,vom:0};
// 21 phụ âm: [chữ, vùng, chỗ đánh dấu, kiểu: 'cham' (chạm kín) | 'khe' (khe hẹp), bật hơi?, hơi ra mũi?]
const PHU_AM=[['b',0,[40.5,131.6],'cham'],['p',0,[40.5,131.6],'cham',1],['m',0,[40.5,131.6],'cham',0,1],['f',0,[47,131.4],'khe'],
 ['z',1,[55.4,123],'cham'],['c',1,[55.4,123],'cham',1],['s',1,[55,125.5],'khe'],
 ['d',2,[61.3,118.4],'cham'],['t',2,[61.3,118.4],'cham',1],['n',2,[61.3,118.4],'cham',0,1],['l',2,[61.3,118.4],'cham'],
 ['zh',3,[68.2,114.6],'cham'],['ch',3,[68.2,114.6],'cham',1],['sh',3,[68.2,115.4],'khe'],['r',3,[68.2,115.4],'khe'],
 ['j',4,[82,113.2],'cham'],['q',4,[82,113.2],'cham',1],['x',4,[82,114],'khe'],
 ['g',5,[139,113.5],'cham'],['k',5,[139,113.5],'cham',1],['h',5,[139,115],'khe']];
const VUNG=[
 {ma:'moi',ten:'Môi',mau:'#8e6bbf',am:'b  p  m  f',luoi:'Không dùng lưỡi. Hai môi khép rồi mở; f thì răng trên chạm môi dưới.'},
 {ma:'rang',ten:'Mặt sau răng cửa trên',mau:'#2f7fd1',am:'z  c  s',luoi:'Đầu lưỡi để phẳng, đưa ra sát sau răng.'},
 {ma:'loi',ten:'Lợi (gờ cứng ngay sau răng)',mau:'#1f9d55',am:'d  t  n  l',luoi:'Đầu lưỡi chạm lên gờ lợi.'},
 {ma:'sauloi',ten:'Sau lợi',mau:'#f08c00',am:'zh  ch  sh  r',luoi:'Đầu lưỡi cong lên, lùi ra sau gờ lợi.'},
 {ma:'cung',ten:'Ngạc cứng (phần trước)',mau:'#d6336c',am:'j  q  x',luoi:'Mặt lưỡi áp lên; đầu lưỡi hạ xuống sau răng dưới.'},
 {ma:'mem',ten:'Ngạc mềm',mau:'#7048e8',am:'g  k  h',luoi:'Phần sau của lưỡi nâng lên; đầu lưỡi nằm thấp.'},
];
const mauCua=Object.fromEntries(VUNG.map(v=>[v.ma,v.mau]));
// mép dưới ngạc mềm khi nâng (cùng công thức với mo-phong)
const mem=[];{const G=[131,110],M=[152,104],T=[165,106];for(let i=0;i<=8;i++){const t=i/10,a=1-t,p=[a*a*G[0]+2*a*t*M[0]+t*t*T[0],a*a*G[1]+2*a*t*M[1]+t*t*T[1]],tx=2*a*(M[0]-G[0])+2*t*(T[0]-M[0]),ty=2*a*(M[1]-G[1])+2*t*(T[1]-M[1]),L=Math.hypot(tx,ty),w=1.6+3.6*Math.sin(Math.PI*Math.min(1,t*1.35)*0.5);mem.push([p[0]-ty/L*w,p[1]+tx/L*w-0.6]);}}
const DAI={
 rang:{d:[[55.2,111.5],[54.8,120],[51.6,129.5]],w:2.2},
 loi:{d:[[56,120.4],[60,118.6],[64.4,115.2]],w:3.2},
 sauloi:{d:[[64.4,115.2],[68,113.9],[72.5,113.1]],w:3.2},
 cung:{d:[[72.5,113.1],[80,112.6],[104,111.2],[131,110.8]],w:3.2},
 mem:{d:[[131,110.8],...mem.slice(1)],w:3.2},
};
const duong=p=>p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');
(async()=>{
 let ma=fs.readFileSync(path.join(HH,'lib/mo-phong.js'),'utf8');
 const anh='data:image/jpeg;base64,'+fs.readFileSync(path.join(HH,'media/nen-nghieng.jpg')).toString('base64');
 const n0=ma.length;
 ma=ma.replace("const AM = {","const AM = { ..."+JSON.stringify(Object.fromEntries(Object.entries(AM).map(([k,v])=>['z_'+k,v])))+",").replace("const k = 1 - Math.exp(-dt * 16);","const k = 1;").replace("MEDIA + 'nen-nghieng.jpg'","window.__ANH");
 if(ma.length===n0||!ma.includes('window.__ANH')||!ma.includes('const k = 1;'))throw new Error('mo-phong.js đã đổi, không vá được');
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:1150},deviceScaleFactor:TL});
 await p.setContent('<body style="margin:0"><div id="tam" style="width:960px;height:600px"></div>');
 await p.evaluate(a=>{window.__ANH=a},anh);await p.addScriptTag({content:ma});
 const chup=async(ten,i,sang,cat)=>p.evaluate(({ten,i,sang,cat,DAI,mauCua,duongs,haVom})=>{
   const NS='http://www.w3.org/2000/svg';
   MoPhong.gan(document.getElementById('tam'));MoPhong.ve({am:'z_'+ten,khi:0,thanh:0,duong:'mieng'});MoPhong.ve({am:'z_'+ten,khi:0,thanh:0,duong:'mieng'});
   const svg=document.querySelector('#tam svg');
   [...svg.children].forEach(c=>{if(!(c.tagName==='defs'||(c.getAttribute('transform')||'').startsWith('translate(292.9')))c.remove();});
   const gN=[...svg.querySelectorAll('g')].find(g=>(g.getAttribute('transform')||'').startsWith('translate(131.2'));
   const ngoai=[...gN.querySelectorAll('text')].find(t=>t.textContent==='khí quản').parentNode;ngoai.innerHTML='';
   const m=k=>(!sang||sang===k)?mauCua[k]:'#b9b0a6';
   gN.querySelectorAll('path').forEach(q=>{if((q.getAttribute('fill')||'')==='url(#mpMoi)'){q.setAttribute('stroke',m('moi'));q.setAttribute('stroke-width',sang&&sang!=='moi'?0:1.8);}});
   const g=document.createElementNS(NS,'g');gN.appendChild(g);
   for(const k in DAI){if(k==='mem'&&haVom)continue;const e=document.createElementNS(NS,'path');e.setAttribute('d',duongs[k]);e.setAttribute('fill','none');e.setAttribute('stroke',m(k));e.setAttribute('stroke-width',DAI[k].w);e.setAttribute('stroke-linecap',k==='mem'||k==='rang'?'round':'butt');e.setAttribute('stroke-linejoin','round');if(sang&&sang!==k)e.setAttribute('opacity',.55);g.appendChild(e);}
   const X=x=>309.37+0.58985*x,Y=y=>64.48+0.53965*y;
   svg.setAttribute('viewBox',`${X(cat[0])} ${Y(cat[1])} ${0.58985*(cat[2]-cat[0])} ${0.53965*(cat[3]-cat[1])}`);
   svg.removeAttribute('style');
   return svg.outerHTML.replace(/id="mp/g,`id="h${i}_mp`).replace(/url\(#mp/g,`url(#h${i}_mp`).replace(/url\(&quot;#mp/g,`url(&quot;#h${i}_mp`);
 },{ten,i,sang,cat,DAI,mauCua,haVom:AM[ten].vom===0,duongs:Object.fromEntries(Object.entries(DAI).map(([k,v])=>[k,duong(v.d)]))});
 // ---- bố cục ----
 const LON={x:40,y:110,w:800,cat:[4,8,214,206]}; LON.h=LON.w*(LON.cat[3]-LON.cat[1])*4.3/((LON.cat[2]-LON.cat[0])*4.7);
 const toa=(K,q)=>[K.x+(q[0]-K.cat[0])*K.w/(K.cat[2]-K.cat[0]),K.y+(q[1]-K.cat[1])*K.h/(K.cat[3]-K.cat[1])];
 const W=1500;let html='',lop='';const O=[['ban-do',LON]];
 const hop=(K,s)=>`<div style="position:absolute;left:${K.x}px;top:${K.y}px;width:${K.w}px;height:${K.h}px;border-radius:18px;overflow:hidden;border:1px solid #e2d5c8;background:#FBF6EA">${s.replace('<svg','<svg width="'+K.w+'" height="'+K.h+'" preserveAspectRatio="none"')}</div>`;
 html+=hop(LON,await chup('bd',0,null,LON.cat));
 // nhãn hình lớn
 const nhan=[[[20,146],[38.5,130]],[[28,112],[54,121]],[[50,98],[60.5,117]],[[68,88],[68.5,112.5]],[[100,96],[100,110]],[[146,84],[146,102.5]]];
 VUNG.forEach((v,i)=>{const a=toa(LON,nhan[i][0]),c=toa(LON,nhan[i][1]);
  lop+=`<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#fff" stroke-width="5"/><line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="${v.mau}" stroke-width="2.5"/><circle cx="${a[0]}" cy="${a[1]}" r="16" fill="${v.mau}" stroke="#fff" stroke-width="3"/><text x="${a[0]}" y="${a[1]+6.5}" font-size="19" font-weight="bold" fill="#fff" text-anchor="middle">${i}</text>`;});
 const chu=(t,q,c='#fff',sz=16,vien='#9c3d52')=>{const a=toa(LON,q);return `<text x="${a[0]}" y="${a[1]}" font-size="${sz}" fill="${c}" text-anchor="middle" font-style="italic" font-weight="bold" stroke="${vien}" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round">${t}</text>`;};
 lop+=chu('đầu lưỡi',[72,150],'#fff',14)+chu('mặt lưỡi',[101,138],'#fff',14)+chu('phần sau lưỡi',[131,153],'#fff',14)+chu('LƯỠI',[102,174],'#fff',22);
 lop+=chu('khoang mũi',[104,70],'#4a6072',15,'#fff')+chu('họng',[150,170],'#4a6072',15,'#fff');
 // chú giải
 let y=118;lop+=`<text x="880" y="${y+8}" font-size="17" fill="#6b5a50">Vùng nào thì ra âm nào</text>`;y+=28;
 VUNG.forEach((v,i)=>{lop+=`<g transform="translate(880,${y})"><rect width="580" height="76" rx="12" fill="${v.mau}" fill-opacity=".1" stroke="${v.mau}" stroke-opacity=".5"/><circle cx="28" cy="38" r="17" fill="${v.mau}"/><text x="28" y="45" font-size="19" font-weight="bold" fill="#fff" text-anchor="middle">${i}</text><text x="58" y="30" font-size="18" font-weight="bold" fill="#3a2e28">${v.ten}</text><text x="562" y="32" font-size="24" font-weight="bold" fill="${v.mau}" text-anchor="end" xml:space="preserve">${v.am}</text><text x="58" y="57" font-size="14" fill="#55463d">${v.luoi}</text></g>`;y+=86;});
 const yN=LON.y+LON.h+56;
 lop+=`<text x="40" y="${yN}" font-size="22" font-weight="bold" fill="#3a2e28">Mỗi phụ âm một hình</text><text x="40" y="${yN+26}" font-size="16" fill="#6b5a50">Vòng liền: chạm kín rồi mở. Vòng nét đứt: chỉ tiến sát, để khe hẹp. Ba tia xanh: bật hơi mạnh. Mũi tên ở mũi: hơi ra đường mũi.</text>`;
 let H=0;const COT=7,RONG=188;
 for(let i=0;i<PHU_AM.length;i++){const n=PHU_AM[i],v=VUNG[n[1]];const K={x:40+(i%COT)*(RONG+15.5),y:yN+44+Math.floor(i/COT)*150,w:RONG,cat:[14,84,170,196]};K.h=K.w*(K.cat[3]-K.cat[1])*4.3/((K.cat[2]-K.cat[0])*4.7);
  html+=hop(K,await chup(n[0],i+1,v.ma,K.cat));O.push([n[0],K]);const c=toa(K,n[2]),r=K.w/27,net=n[3]==='khe'?` stroke-dasharray="${r*0.55} ${r*0.42}"`:'';
  lop+=`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="#fff" stroke-width="${r*0.55}"/><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="#111" stroke-width="${r*0.28}"${net}/>`;
  const tia=(a,b,w)=>{const A=toa(K,a),B=toa(K,b);return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#1E78C8" stroke-width="${w}" stroke-linecap="round"/>`;};
  if(n[4])lop+=tia([33,128.5],[19,122],r*0.4)+tia([32,132],[17,132],r*0.4)+tia([33,135.5],[19,142],r*0.4);
  if(n[5]){const A=toa(K,[33,110]),B=toa(K,[19,117]);lop+=tia([33,110],[19,117],r*0.4)+`<path d="M${B[0]+r*1.1} ${B[1]-r*0.9} L${B[0]} ${B[1]} L${B[0]+r*1.4} ${B[1]+r*0.2}" fill="none" stroke="#1E78C8" stroke-width="${r*0.4}" stroke-linecap="round" stroke-linejoin="round"/>`;}
  const bw=n[0].length*K.w/21+K.w/15,bh=K.w/7.5;lop+=`<rect x="${K.x+8}" y="${K.y+K.h-8-bh}" width="${bw}" height="${bh}" rx="${bh/3.6}" fill="${v.mau}"/><text x="${K.x+8+bw/2}" y="${K.y+K.h-8-bh+bh*0.74}" font-size="${bh*0.62}" font-weight="bold" fill="#fff" text-anchor="middle">${n[0]}</text>`;
  H=K.y+K.h+30;}
 const dauDe=`<text x="40" y="52" font-size="30" font-weight="bold" fill="#3a2e28">Bản đồ vị trí cấu âm</text><text x="40" y="84" font-size="18" fill="#6b5a50">Mặt cắt dọc giữa đầu, mặt quay sang trái. Mỗi màu là một vùng mà lưỡi (hoặc môi) chạm tới hay tiến sát để tạo âm.</text>`;
 await p.setViewportSize({width:W,height:Math.ceil(H)});
 await p.setContent(`<body style="margin:0;background:#fff;font-family:'DejaVu Sans',sans-serif"><div style="position:relative;width:${W}px;height:${H}px">${html}<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0" font-family="DejaVu Sans, sans-serif">${dauDe}${lop}</svg></div>`);
 await p.waitForTimeout(400);await p.screenshot({path:RA});
 if(THU_MUC)for(const [ten,K] of O)await p.screenshot({path:path.join(THU_MUC,ten+'.png'),clip:{x:K.x,y:K.y,width:K.w,height:K.h}});await b.close();
})();

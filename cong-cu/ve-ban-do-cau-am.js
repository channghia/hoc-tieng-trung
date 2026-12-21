// Bản đồ vị trí cấu âm, dựng trên hình mặt cắt đầu của app học hát (lib/mo-phong.js + media/nen-nghieng.jpg).
// Cần Playwright (không phải phụ thuộc của app) và một bản sao repo channghia/hoc-hat.
// Chạy: node cong-cu/ve-ban-do-cau-am.js <thư mục repo hoc-hat> <tệp png cả trang> [tỉ lệ] [thư mục ra]
// Có [thư mục ra] thì xuất thêm từng ô (ban-do.png, s.png, l.png, sh.png, x.png, gkh.png) để đổi sang WebP đặt vào hinh/cau-am/.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const HH=process.argv[2], RA=process.argv[3], TL=+process.argv[4]||2, THU_MUC=process.argv[5];
const KHOP=[140,104], W_HAM=[1,0.9,0.7,0.45,0.2,0.05,0];
const quay=(p,o,g)=>{const c=Math.cos(g),s=Math.sin(g),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c];};
// luoi: vị trí THẬT muốn thấy trên hình (đã tính hàm mở); đổi ngược về toạ độ gốc của mo-phong
const am=(luoi,ham,them={})=>({luoi:luoi.map((p,i)=>quay(p,KHOP,ham*Math.PI/180*W_HAM[i]).map(v=>+v.toFixed(2))),ham,moi:0,tron:0,vom:1,...them});
const AM={
 bd:am([[59,142],[69,134],[90,128],[116,127],[138,135],[149,158],[146,188]],5),
 zs:am([[54.2,131.5],[57,125],[76,121.5],[104,123],[133,133],[146,156],[145,188]],2.6),
 zl:am([[57.5,129],[61.5,119.4],[72,122],[100,124],[134,134],[148,158],[146,187]],3.6),
 zsh:am([[63,131],[68,117.2],[77,124],[100,126],[134,134],[148,157],[146,187]],3.8),
 zx:am([[57.5,139],[63,125],[78,116],[100,115],[128,124],[146,154],[145,188]],2.8),
 zg:am([[60,143],[72,140],[96,133],[121,119],[139,115.5],[150,150],[146,188]],4.2),
};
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
 ma=ma.replace("const AM = {","const AM = { ..."+JSON.stringify(AM)+",").replace("const k = 1 - Math.exp(-dt * 16);","const k = 1;").replace("MEDIA + 'nen-nghieng.jpg'","window.__ANH");
 if(ma.length===n0||!ma.includes('window.__ANH')||!ma.includes('const k = 1;'))throw new Error('mo-phong.js đã đổi, không vá được');
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:1150},deviceScaleFactor:TL});
 await p.setContent('<body style="margin:0"><div id="tam" style="width:960px;height:600px"></div>');
 await p.evaluate(a=>{window.__ANH=a},anh);await p.addScriptTag({content:ma});
 const chup=async(ten,i,sang,cat)=>p.evaluate(({ten,i,sang,cat,DAI,mauCua,duongs})=>{
   const NS='http://www.w3.org/2000/svg';
   MoPhong.gan(document.getElementById('tam'));MoPhong.ve({am:ten,khi:0,thanh:0,duong:'mieng'});MoPhong.ve({am:ten,khi:0,thanh:0,duong:'mieng'});
   const svg=document.querySelector('#tam svg');
   [...svg.children].forEach(c=>{if(!(c.tagName==='defs'||(c.getAttribute('transform')||'').startsWith('translate(292.9')))c.remove();});
   const gN=[...svg.querySelectorAll('g')].find(g=>(g.getAttribute('transform')||'').startsWith('translate(131.2'));
   const ngoai=[...gN.querySelectorAll('text')].find(t=>t.textContent==='khí quản').parentNode;ngoai.innerHTML='';
   const m=k=>(!sang||sang===k)?mauCua[k]:'#b9b0a6';
   gN.querySelectorAll('path').forEach(q=>{if((q.getAttribute('fill')||'')==='url(#mpMoi)'){q.setAttribute('stroke',m('moi'));q.setAttribute('stroke-width',sang&&sang!=='moi'?0:1.8);}});
   const g=document.createElementNS(NS,'g');gN.appendChild(g);
   for(const k in DAI){const e=document.createElementNS(NS,'path');e.setAttribute('d',duongs[k]);e.setAttribute('fill','none');e.setAttribute('stroke',m(k));e.setAttribute('stroke-width',DAI[k].w);e.setAttribute('stroke-linecap',k==='mem'||k==='rang'?'round':'butt');e.setAttribute('stroke-linejoin','round');if(sang&&sang!==k)e.setAttribute('opacity',.55);g.appendChild(e);}
   const X=x=>309.37+0.58985*x,Y=y=>64.48+0.53965*y;
   svg.setAttribute('viewBox',`${X(cat[0])} ${Y(cat[1])} ${0.58985*(cat[2]-cat[0])} ${0.53965*(cat[3]-cat[1])}`);
   svg.removeAttribute('style');
   return svg.outerHTML.replace(/id="mp/g,`id="h${i}_mp`).replace(/url\(#mp/g,`url(#h${i}_mp`).replace(/url\(&quot;#mp/g,`url(&quot;#h${i}_mp`);
 },{ten,i,sang,cat,DAI,mauCua,duongs:Object.fromEntries(Object.entries(DAI).map(([k,v])=>[k,duong(v.d)]))});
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
 lop+=`<text x="40" y="${yN}" font-size="22" font-weight="bold" fill="#3a2e28">Cùng một cái lưỡi, đặt vào 5 chỗ khác nhau</text><text x="40" y="${yN+26}" font-size="16" fill="#6b5a50">Vùng đang dùng được tô màu, các vùng khác để xám. Vòng tròn là chỗ lưỡi chạm hoặc tiến sát.</text>`;
 const nho=[['zs','s','rang',1,[55,125.5],'Đầu lưỡi phẳng, sát sau răng','(gần giống “x” tiếng Việt)'],['zl','l','loi',2,[61.3,118.6],'Đầu lưỡi chạm gờ lợi','(giống “l” tiếng Việt)'],['zsh','sh','sauloi',3,[68.2,115],'Đầu lưỡi cong lên, sát sau lợi','(giọng Bắc không có âm này)'],['zx','x','cung',4,[82,113.6],'Mặt lưỡi áp lên, đầu lưỡi hạ','(tiếng Việt không có)'],['zg','g  k  h','mem',5,[139,113.5],'Phần sau lưỡi nâng lên','(gần “c / kh” tiếng Việt)']];
 let H=0;
 for(let i=0;i<nho.length;i++){const n=nho[i],v=VUNG[n[3]];const K={x:40+i*288,y:yN+44,w:268,cat:[26,84,170,196]};K.h=K.w*(K.cat[3]-K.cat[1])*4.3/((K.cat[2]-K.cat[0])*4.7);
  html+=hop(K,await chup(n[0],i+1,n[2],K.cat));O.push([n[1].replace(/\s/g,''),K]);const c=toa(K,n[4]);
  lop+=`<circle cx="${c[0]}" cy="${c[1]}" r="10" fill="none" stroke="#fff" stroke-width="5"/><circle cx="${c[0]}" cy="${c[1]}" r="10" fill="none" stroke="#111" stroke-width="2.5"/>`;
  const bw=n[1].length*13+18;lop+=`<rect x="${K.x+12}" y="${K.y+12}" width="${bw}" height="36" rx="10" fill="${v.mau}"/><text x="${K.x+12+bw/2}" y="${K.y+38}" font-size="22" font-weight="bold" fill="#fff" text-anchor="middle" xml:space="preserve">${n[1]}</text>`;
  lop+=`<text x="${K.x+K.w/2}" y="${K.y+K.h+26}" font-size="14.5" font-weight="bold" fill="#3a2e28" text-anchor="middle">${n[5]}</text><text x="${K.x+K.w/2}" y="${K.y+K.h+47}" font-size="13" fill="#6b5a50" text-anchor="middle">${n[6]}</text>`;H=K.y+K.h+70;}
 const dauDe=`<text x="40" y="52" font-size="30" font-weight="bold" fill="#3a2e28">Bản đồ vị trí cấu âm</text><text x="40" y="84" font-size="18" fill="#6b5a50">Mặt cắt dọc giữa đầu, mặt quay sang trái. Mỗi màu là một vùng mà lưỡi (hoặc môi) chạm tới hay tiến sát để tạo âm.</text>`;
 await p.setViewportSize({width:W,height:Math.ceil(H)});
 await p.setContent(`<body style="margin:0;background:#fff;font-family:'DejaVu Sans',sans-serif"><div style="position:relative;width:${W}px;height:${H}px">${html}<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0" font-family="DejaVu Sans, sans-serif">${dauDe}${lop}</svg></div>`);
 await p.waitForTimeout(400);await p.screenshot({path:RA});
 if(THU_MUC)for(const [ten,K] of O)await p.screenshot({path:path.join(THU_MUC,ten+'.png'),clip:{x:K.x,y:K.y,width:K.w,height:K.h}});await b.close();
})();

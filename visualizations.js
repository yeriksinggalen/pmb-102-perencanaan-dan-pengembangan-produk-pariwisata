const NS='http://www.w3.org/2000/svg';
const C={ink:'#153947',muted:'#4c6571',border:'#d8e5e7',pale:'#f0f8f7',teal:'#08786d',blue:'#2456a7',orange:'#a14018',light:'#fdf4ec',white:'#fff'};
const nums=new Intl.NumberFormat('id-ID',{maximumFractionDigits:1});
const nf=v=>nums.format(v);
const palette=[C.teal,C.blue,C.orange,'#78529e'];
const el=(tag,s)=>Object.assign(document.createElement(tag),s===undefined?{}:{textContent:s});
const shape=(tag,a={})=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(a)){if(v!==undefined)e.setAttribute(k,String(v));}return e;};
const line=(x1,y1,x2,y2,stroke=C.border,sw=1,extra={})=>shape('line',{x1,y1,x2,y2,stroke,'stroke-width':sw,...extra});
const rc=(x,y,w,h,fill=C.pale,extra={})=>shape('rect',{x,y,width:Math.max(w,0),height:Math.max(h,0),fill,...extra});
const path=(d,stroke,sw=3,extra={})=>shape('path',{d,stroke,'stroke-width':sw,fill:'none','stroke-linecap':'round','stroke-linejoin':'round',...extra});
const tx=(x,y,s,style={})=>{const node=shape('text',{x,y,fill:C.ink,'font-size':16,'font-family':'system-ui, sans-serif',...style});node.textContent=s;return node;};
const circ=(cx,cy,r,fill,extra={})=>shape('circle',{cx,cy,r,fill,...extra});
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const fmtRp=v=>'Rp'+nf(v);
let seq=0;
function canvas(title,desc,w,h){
  const fig=el('figure');fig.className='pmb-viz';Object.assign(fig.style,{margin:'1rem 0',padding:'clamp(.75rem,2vw,1rem)',background:C.white,border:'1px solid '+C.border,borderRadius:'1rem',minWidth:'0'});
  const id='pmb-viz-'+(++seq);
  const cap=el('figcaption',title);cap.id=id;Object.assign(cap.style,{fontWeight:'700',color:C.ink,marginBottom:'.35rem'});
  const svg=shape('svg',{viewBox:`0 0 ${w} ${h}`,role:'img','aria-labelledby':id+' '+id+'-desc',preserveAspectRatio:'xMidYMid meet'});
  Object.assign(svg.style,{display:'block',width:'100%',height:'auto',maxWidth:'620px',margin:'auto'});
  const d=shape('desc',{id:id+'-desc'});d.textContent=desc;svg.append(d);
  fig.append(cap,svg);
  return{fig,svg};
}
function notes(fig,rows){
  const list=el('ul');Object.assign(list.style,{display:'flex',flexWrap:'wrap',gap:'.35rem .7rem',listStyle:'none',margin:'.55rem 0 0',padding:'0',color:C.ink,fontSize:'.9rem'});
  rows.forEach(([str,color])=>{const i=el('li',str);Object.assign(i.style,{padding:'.18rem .48rem',border:'1px solid '+C.border,borderInlineStart:'3px solid '+(color||C.teal),borderRadius:'.35rem',overflowWrap:'anywhere'});list.append(i);});fig.append(list);
}
function para(fig,text){const p=el('p',text);Object.assign(p.style,{margin:'.55rem 0 0',fontSize:'.9rem',color:C.muted});fig.append(p);}
function axis(v){if(v>=1e12)return nf(v/1e12)+' T';if(v>=1e9)return nf(v/1e9)+' M';if(v>=1e6)return nf(v/1e6)+' jt';if(v>=1e3)return nf(v/1e3)+' rb';return nf(v);}
function words(s,max=16){const out=[];for(const w of s.split(/\s+/)){if(out.length&&out[out.length-1].length+w.length+1<=max)out[out.length-1]+=' '+w;else out.push(w);}return out;}
function wrap(svg,x,y,s,max=16,style={}){words(s,max).forEach((w,i)=>svg.append(tx(x,y+i*18,w,style)));}
function chart(title,labels,values,max,unit='',ticks=4,style='bars'){
  max=Math.max(max,1);const desc=labels.map((l,i)=>l+': '+nf(values[i])+unit).join('; ')+'. Skala 0 sampai '+nf(max)+unit+'.';
  const {fig,svg}=canvas(title,desc,500,285);
  const start=62,end=480,top=22,base=205,s=(base-top)/max;
  for(let i=0;i<=ticks;i++){const v=max*i/ticks,y=base-v*s;svg.append(line(start,y,end,y,i===0?C.muted:C.border),tx(start-8,y+5,axis(v),{'text-anchor':'end','font-size':14,fill:C.muted}));}
  const centers=values.map((_,i)=>start+(end-start)*(i+.5)/values.length);
  if(style==='line'&&values.length>1)svg.append(path(centers.map((x,i)=>(i?'L':'M')+x+','+(base-values[i]*s)).join(' '),C.teal,4));
  values.forEach((v,i)=>{
    const x=centers[i],y=base-clamp(v,0,max)*s,col=palette[i%palette.length];
    if(style==='line')svg.append(circ(x,y,7,C.white,{stroke:col,'stroke-width':4}));
    else svg.append(rc(x-24,y,48,base-y,col,{rx:5}));
    svg.append(tx(x,Math.max(y-8,15),nf(v),{'text-anchor':'middle','font-size':16,'font-weight':700}));
    wrap(svg,x,base+22,labels[i],values.length>=4?12:16,{'text-anchor':'middle','font-size':14,fill:C.muted});
  });
  notes(fig,labels.map((l,i)=>[l+': '+nf(values[i])+unit,palette[i%palette.length]]));return fig;
}
function radar(vals){
  const labels=['Atraksi','Aksesibilitas','Amenitas','Kelembagaan'],cx=245,cy=148,r=103;
  const pt=(i,n)=>[cx+Math.cos(-Math.PI/2+i*Math.PI/2)*n,cy+Math.sin(-Math.PI/2+i*Math.PI/2)*n];
  const {fig,svg}=canvas('Peta prioritas audit 4A',labels.map((x,i)=>x+' '+nf(vals[i])+' dari 5').join('; '),500,300);
  for(let k=1;k<=5;k++){const p=labels.map((_,i)=>pt(i,r*k/5).join(',')).join(' ');svg.append(shape('polygon',{points:p,fill:k===5?'none':undefined,stroke:C.border,'stroke-width':k===5?2:1,style:'fill:none'}));}
  labels.forEach((name,i)=>{const [x,y]=pt(i,r);const [lx,ly]=pt(i,r+19);svg.append(line(cx,cy,x,y,C.border));svg.append(tx(lx,ly+5,name,{'text-anchor':i===1?'start':i===3?'end':'middle','font-size':15,'font-weight':700}));});
  svg.append(shape('polygon',{points:vals.map((v,i)=>pt(i,r*v/5).join(',')).join(' '),fill:C.teal,'fill-opacity':.24,stroke:C.teal,'stroke-width':3}));
  vals.forEach((v,i)=>{const [x,y]=pt(i,r*v/5);svg.append(circ(x,y,5,palette[i]));});
  notes(fig,labels.map((x,i)=>[x+': '+nf(vals[i])+'/5',palette[i]]));para(fig,'Skala penilaian skenario: 0–5, bukan nilai mahasiswa.');return fig;
}
function timeline(v){
  const seg=[v.activity,v.transfer,v.buffer],labels=['Interpretasi','Perpindahan','Jeda/cadangan'],total=seg.reduce((a,b)=>a+b,0),cap=[v.site,v.guides*v.guideMax,v.transport],max=Math.max(total,v.window,1),avail=Math.min(...cap);let x=25;
  const {fig,svg}=canvas('Garis waktu dan batas kapasitas itinerary','Durasi '+nf(total)+' menit; waktu tersedia '+nf(v.window)+' menit. Batas lokasi '+nf(cap[0])+', pemandu '+nf(cap[1])+', transportasi '+nf(cap[2])+', kapasitas efektif '+nf(avail)+' peserta per sesi.',500,208);
  svg.append(tx(25,23,'Rencana sesi (menit)',{'font-weight':700}));
  svg.append(rc(25,58,450,28,C.pale,{rx:6}));
  seg.forEach((n,i)=>{const w=n/max*450;svg.append(rc(x,58,w,28,palette[i],{rx:Math.min(4,w/3)}));if(w>=35)svg.append(tx(x+w/2,78,nf(n),{'text-anchor':'middle',fill:C.white,'font-weight':700,'font-size':15}));x+=w;});
  const windowX=25+v.window/max*450;svg.append(line(windowX,40,windowX,92,C.ink,2,{'stroke-dasharray':'4 3'}));svg.append(tx(clamp(windowX,95,463),43,'Batas '+nf(v.window),{'text-anchor':'middle','font-size':14,'font-weight':700}));
  svg.append(tx(25,112,'0',{'font-size':14}),tx(475,112,nf(max)+' menit',{'text-anchor':'end','font-size':14}));
  const capnames=['Lokasi','Pemandu','Transportasi'];cap.forEach((n,i)=>{const xc=25+i*150,bind=n===avail;svg.append(rc(xc,132,139,62,bind?C.light:C.pale,{rx:8}));svg.append(tx(xc+69.5,157,capnames[i],{'text-anchor':'middle','font-size':14}));svg.append(tx(xc+69.5,180,nf(n)+(bind?' · batas':''),{'text-anchor':'middle','font-size':15,'font-weight':700,fill:bind?C.orange:C.ink}));});
  notes(fig,labels.map((l,i)=>[l+': '+nf(seg[i])+' menit',palette[i]]));para(fig,'Kapasitas efektif '+nf(avail)+' peserta per sesi. Rencana '+nf(v.participants)+' peserta.');return fig;
}
function breakEven(v){
  const con=v.price-v.variable,raw=con>0?v.fixed/con:null;const showBep=raw!==null&&raw<=Math.max(30,v.participants*5);
  const xMax=Math.max(10,Math.ceil(v.participants*1.3),showBep?Math.ceil(raw*1.18):0);
  const ymax=Math.max(1,v.fixed+v.variable*xMax,v.price*xMax);
  const x=k=>66+408*k/xMax,y=a=>233-205*a/ymax;
  const {fig,svg}=canvas('Kurva biaya, pendapatan, dan titik impas','Grafik rupiah total terhadap jumlah peserta. Pada '+nf(v.participants)+' peserta biaya '+fmtRp(v.fixed+v.variable*v.participants)+', pendapatan '+fmtRp(v.price*v.participants)+'. '+(raw===null?'Tidak ada titik impas tunggal.':'Titik potong teoretis pada '+nf(raw)+' peserta.'),500,292);
  for(let i=0;i<=4;i++){const a=ymax*i/4,yy=y(a);svg.append(line(66,yy,474,yy,i?C.border:C.muted));svg.append(tx(60,yy+4,axis(a),{'text-anchor':'end','font-size':13,fill:C.muted}));}
  for(let i=0;i<=4;i++){const k=Math.round(xMax*i/4),xx=x(k);svg.append(line(xx,233,xx,237,C.muted));svg.append(tx(xx,254,nf(k),{'text-anchor':'middle','font-size':13,fill:C.muted}));}
  svg.append(tx(66,16,'Rupiah total',{'font-weight':700}),tx(474,277,'Jumlah peserta',{'text-anchor':'end','font-size':14}));
  const plotX=x(v.participants);svg.append(line(plotX,25,plotX,233,C.muted,1,{'stroke-dasharray':'4 5'}));
  svg.append(path(`M66,${y(v.fixed)} L474,${y(v.fixed+v.variable*xMax)}`,C.orange,4));
  svg.append(path(`M66,${y(0)} L474,${y(v.price*xMax)}`,C.teal,4,{'stroke-dasharray':'8 4'}));
  svg.append(circ(plotX,y(v.fixed+v.variable*v.participants),5,C.orange,{stroke:C.white,'stroke-width':2}),circ(plotX,y(v.price*v.participants),5,C.teal,{stroke:C.white,'stroke-width':2}));
  if(showBep){const px=x(raw),py=y(v.price*raw);svg.append(circ(px,py,6,C.ink,{stroke:C.white,'stroke-width':2}),tx(clamp(px-12,105,408),clamp(py-14,44,216),'BEP '+nf(raw),{'text-anchor':'end','font-weight':700,'font-size':14}));}
  notes(fig,[['Biaya: '+fmtRp(v.fixed+v.variable*v.participants),C.orange],['Pendapatan: '+fmtRp(v.price*v.participants),C.teal],['Rencana: '+nf(v.participants)+' peserta',C.muted]]);
  para(fig,raw===null?(con===0&&v.fixed===0?'Kedua garis berimpit: biaya dan pendapatan setara untuk setiap jumlah peserta.':'Tidak ada titik impas pada harga dan biaya yang dipilih.'):(showBep?'Titik potong teoretis '+nf(raw)+'. Ambang peserta bulat: '+nf(Math.max(1,Math.ceil(raw)))+'.':'Titik impas berada di luar area grafik: '+nf(Math.ceil(raw))+' peserta.'));return fig;
}
function funnel(v){
 if(v.bookings>v.details||v.details>v.reach)return null;
 const values=[v.reach,v.details,v.bookings],labels=['Melihat promosi','Membuka rincian','Memesan'];
 const {fig,svg}=canvas('Funnel konversi pada kanal terpilih',labels.map((l,i)=>l+': '+nf(values[i])+' orang').join('; '),500,250);
 const widths=values.map(a=>a/Math.max(v.reach,1)*254);
 const center=153;
 for(let i=0;i<3;i++){
   const y=21+i*71,w=widths[i],next=widths[i+1]??w,col=palette[i];
   if(w>0){svg.append(shape('polygon',{points:`${center-w/2},${y} ${center+w/2},${y} ${center+Math.max(next,w*.78)/2},${y+51} ${center-Math.max(next,w*.78)/2},${y+51}`,fill:col}));}
   else svg.append(line(center-5,y+24,center+5,y+24,col,3));
   svg.append(line(283,y+27,307,y+27,C.border,2),tx(314,y+23,labels[i],{'font-weight':700}),tx(314,y+46,nf(values[i])+' orang',{'font-size':15}));
 }
 notes(fig,labels.map((l,i)=>[l+': '+nf(values[i]),palette[i]]));para(fig,'Lebar bagian atas tiap tahap proporsional terhadap jumlah yang melihat promosi.');return fig;
}
function cards(title,rows,layout='alur'){
 const n=rows.length,w=500,h=24+n*66;
 const {fig,svg}=canvas(title,rows.map(([l,t])=>l+': '+t).join('; '),w,h);
 rows.forEach(([l,text],i)=>{const yy=10+i*66,k=palette[i%palette.length];if(i<n-1)svg.append(line(34,yy+48,34,yy+70,C.border,3));
   svg.append(rc(12,yy,474,53,i%2?C.pale:'#f5f8fc',{rx:9}));svg.append(circ(34,yy+26,14,k));svg.append(tx(34,yy+31,layout==='compare'?'•':i+1,{'text-anchor':'middle',fill:C.white,'font-size':14,'font-weight':700}));
   svg.append(tx(59,yy+20,l,{'font-size':16,'font-weight':700}));
   const excerpt=text.length>59?text.slice(0,59).replace(/\s+\S*$/,'')+'…':text;
   svg.append(tx(59,yy+41,excerpt,{'font-size':14,fill:C.muted}));
 });
 const list=el(layout==='compare'?'ul':'ol');Object.assign(list.style,{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,12rem),1fr))',gap:'.45rem',listStyle:'none',padding:'0',margin:'.65rem 0 0'});
 rows.forEach(([l,t],i)=>{const li=el('li');Object.assign(li.style,{border:'1px solid '+C.border,borderInlineStart:'3px solid '+palette[i%palette.length],borderRadius:'.45rem',padding:'.48rem .58rem',fontSize:'.9rem',color:C.ink,overflowWrap:'anywhere'});li.append(el('strong',l),el('div',t));list.append(li);});fig.append(list);return fig;
}
function cycle(stage){
 const rows=[['Perkenalan','Uji minat dan proposisi nilai'],['Pertumbuhan','Lindungi mutu sambil menambah kapasitas'],['Kematangan','Perbarui pembeda dan titik layanan'],['Penurunan','Bedakan kejenuhan produk dari musim']];
 const i=['intro','grow','mature','decline'].indexOf(stage),{fig,svg}=canvas('Siklus hidup produk: posisi dan keputusan','Empat tahap konseptual. '+(i>=0?'Tahap terpilih: '+rows[i][0]+'.':''),500,268);
 const pts=[[70,186],[188,119],[313,69],[430,164]];
 svg.append(line(35,205,473,205,C.muted,2),line(35,205,35,27,C.muted,2),path('M70,186 C117,179 153,150 188,119 C239,74 273,68 313,69 C367,69 400,130 430,164',C.teal,5));
 pts.forEach(([x,y],j)=>{svg.append(line(x,y,x,205,C.border,1,{'stroke-dasharray':'4 4'}));if(j===i)svg.append(circ(x,y,17,C.pale,{stroke:C.teal,'stroke-width':2}));svg.append(circ(x,y,7,j===i?C.orange:C.teal));svg.append(tx(x,225,rows[j][0],{'text-anchor':'middle','font-size':14,'font-weight':700,fill:j===i?C.orange:C.ink}));});
 svg.append(tx(38,18,'Permintaan konseptual',{'font-size':14}),tx(473,249,'Waktu →',{'text-anchor':'end','font-size':14}));notes(fig,i<0?rows.map(([a,b])=>[a+': '+b]):[[rows[i][0]+': '+rows[i][1],C.orange]]);para(fig,'Kurva konseptual, bukan data permintaan aktual.');return fig;
}
function roadmap(m,variant){
 const [name,values]=variant;
 switch(m.n){
  case 1:return chart('Dimensi nilai pengalaman · '+name,m.terms,values,100,'/100');
  case 2:return chart('Profil kebutuhan persona · '+name,m.terms,values,100,'/100');
  case 3:return radar(values.map(v=>v/20));
  case 4:return cycle(null);
  case 5:return chart('Perjalanan pengunjung: sebelum, saat, dan sesudah', ['Sebelum tiba','Saat kunjungan','Setelah tur'],values,100,'/100',4,'line');
  case 6:return cards('Desain bersama: dari kebutuhan ke uji kecil',[['Pahami kebutuhan','Dengarkan wisatawan dan calon mitra.'],['Rumuskan masalah','Tentukan hambatan yang dapat diperbaiki.'],['Uji ide bersama',name+' · catat manfaat dan batas kapasitas.']]);
  case 7:return chart('Trade-off bukti dan biaya · '+name,['Kejelasan manfaat','Bukti operasi','Biaya uji'],values,100,'/100');
  case 9:return timeline({activity:values[0],transfer:values[1],buffer:values[2],window:Math.max(values.reduce((a,b)=>a+b,0),120),site:15,guides:2,guideMax:12,transport:20,participants:18});
  case 10:return breakEven({fixed:600000,variable:75000,price:150000,participants:parseInt(name,10)||8});
  case 11:return funnel({reach:values[0],details:values[1],bookings:values[2]});
  case 12:return cards('Alur layanan saat terjadi gangguan',[['Depan layanan','Beri tahu peserta dan perbarui titik temu.'],['Belakang layanan','Koordinator mengecek rute dan kapasitas.'],['Handoff', name+' · pastikan pemilik keputusan jelas.']]);
  case 13:return chart('Indikator uji pasar · '+name,['Peserta puas','Calon membeli','Berniat kembali'],values,100,'%');
  case 14:return cards('Benchmark praktik heritage',[['Jonker Walk, Melaka','Koridor usaha dan pasar sebagai pengalaman heritage.'],['Artisan II, George Town','Acara interpretasi praktik dan keterampilan perajin.'],['Adaptasi Semarang',name+' · cek kapasitas, persetujuan dan nilai lokal.']],'compare');
  case 15:return cards('Keputusan dari bukti kesiapan',[['Kesiapan operasi',nf(values[0])+'/100 · izin, kapasitas dan SOP.'],['Bukti pasar',nf(values[1])+'/100 · minat dan biaya.'],['Dampak dan perbaikan',nf(values[2])+'/100 · akses, mitra dan indikator.'],['Keputusan ilustratif',name]]);
  default:return null;
 }
}
export function renderVisualization({module,state,computed,variant}={}){
 if(!module)return null;
 if(state&&computed){
  const rows=computed.lines??[];
  switch(module.n){
   case 3:return radar([state.attraction,state.access,state.amenity,state.ancillary]);
   case 4:return cycle(state.stage);
   case 9:return timeline(state);
   case 10:return breakEven(state);
   case 11:return funnel(state);
   case 12:{
    const handoff=rows.find(([k])=>k==='Handoff layanan')?.[1]?.split(' → ')??[];
    const descriptions={
     'Pengelola lokasi':'Konfirmasi penutupan dan informasi lokasi pengganti.',
     'Koordinator':'Tentukan rute, kapasitas, dan siapa yang memberi kabar.',
     'Pemandu':'Pandu kelompok dan sampaikan batas kegiatan.',
     'Peserta':'Terima informasi rute, titik kumpul, dan waktu baru.',
     'Pemandu pengganti':'Konfirmasi hadir dan menerima informasi kelompok.',
     'Petugas titik kumpul':'Cocokkan jumlah peserta dan sampaikan pembaruan.',
     'Koordinator keselamatan':'Verifikasi rute sebelum mengarahkan perpindahan.',
     'Pengelola tempat berteduh':'Konfirmasi akses dan kapasitas ruang aman.'
    };
    return cards('Service blueprint: urutan serah terima',handoff.map(a=>[a,descriptions[a]??'Konfirmasi tanggung jawab sebelum berpindah tahap.']));
   }
   case 13:{
    if(!rows.length)return null;
    const pairs=[[state.booked,state.offered],[state.satisfied,state.responded],[state.revisit,state.responded]];
    if(pairs.some(x=>x[1]===0)){return cards('Indikator dan penyebut yang tersedia',rows,'compare');}
    const fig=chart('KPI uji pasar · penyebut terpisah',['Konversi','Kepuasan','Niat kembali'],pairs.map(([a,b])=>100*a/b),100,'%');para(fig,'Rasio: '+pairs.map(([a,b])=>nf(a)+'/'+nf(b)).join(' · '));return fig;
   }
   case 14:return rows.length?cards('Matriks praktik dan batas adaptasi',rows,'compare'):null;
   case 15:return rows.length?cards('Alur keputusan produk dan pilot',rows):null;
  }
 }
 return variant?roadmap(module,variant):null;
}

const I={G:'<circle cx="13" cy="4" r="2"/><path d="M8 21l3-6 3 3v4M11 15l1-7-4 2v3M12 8l3 4h4"/>',
D:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',
P:'<path d="M5 21V3h11v18M3 21h18M13 12h.1"/>',
M:'<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V4h6v4"/>',
A:'<path d="M12 3c1 5 7 6 6 12a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 2 3 2-3 1-6 1-9z"/>',
T:'<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 17v-7"/>',
X:'<path d="M3 9a14 14 0 0 1 18 0M7 13a8 8 0 0 1 10 0M12 18h.1M4 3l16 18"/>',
L:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0l-1 2H9z"/>',
S:'<path d="M7 18v-5a5 5 0 0 1 10 0v5M4 21h16M5 18h14M12 3v2M4 7l2 1M20 7l-2 1"/>',
K:'<circle cx="12" cy="12" r="2"/><path d="M12 10C9 3 17 1 15 7l-2 4M14 13c8 0 5 8 1 4l-2-3M10 13c-4 7-10 1-4 0l4-1"/>',
H:'<path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>',
R:'<path d="M12 12v9M8 21h8M12 9h.1M8 13a5 5 0 0 1 0-8M16 5a5 5 0 0 1 0 8"/>'};
const ic=(k,a='')=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" ${a}>${I[k]}</svg>`;
const E={HR:4,HG:6,HC:5,HT:7,HS:9,HL:8,RG:3,RP:3,RA:5,RS:2,RK:4,GL:3,TK:6,AS:10};
const pos={H:[240,210],R:[470,210],G:[350,70],C:[60,210],P:[640,100],A:[660,300],T:[90,380],L:[100,70],S:[400,310],K:[550,410]};
const nama={H:'Pusat',R:'Penguat',G:'Gerak',C:'Cahaya',P:'Pintu',A:'Asap',T:'Suhu',L:'Lampu',S:'Sirene',K:'Kipas'};
const inputs={G:'Ada orang bergerak',D:'Ruangan gelap',P:'Pintu terbuka',M:'Rumah ditinggal',A:'Ada asap',T:'Udara panas',X:'Sinyal rusak'};
const node={G:'G',D:'C',P:'P',A:'A',T:'T'};
const raw={};for(const k in inputs)raw[k]=0;
function dijkstra(broken){const d={H:0},p={},done={};for(;;){let u=null;for(const k in d)if(!done[k]&&(u===null||d[k]<d[u]))u=k;if(u===null)return{d,p};done[u]=1;for(const e in E){if(!e.includes(u))continue;const v=e.replace(u,'');if(broken&&v==='R')continue;if(d[v]===undefined||d[u]+E[e]<d[v]){d[v]=d[u]+E[e];p[v]=u}}}}
const boolean=v=>({S:v.A|(v.M&(v.P|v.G)),L:(v.G&v.D)|v.A,K:v.T&(1-v.M)&(1-v.A)});
const $=i=>document.getElementById(i);
const card=(k,t,on,sm='')=>`<div class="card ${on?'on':''}">${ic(k)}${t}<small>${sm}</small></div>`;
function run(){
const {d,p}=dijkstra(raw.X),v={...raw},lost=[];
for(const k in node)if(d[node[k]]===undefined){if(v[k])lost.push(inputs[k]);v[k]=0}
const o=boolean(v),used={},times=[],act=['L','S','K'].filter(k=>o[k]);
const path=n=>{while(p[n]){used[p[n]+n]=used[n+p[n]]=1;n=p[n]}};
if(act.length){(v.A?['A']:Object.keys(node).filter(k=>v[k]).map(k=>node[k])).forEach(n=>{path(n);times.push(d[n])});act.forEach(path)}
$('in').innerHTML=Object.entries(inputs).map(([k,n])=>`<button type="button" class="${raw[k]?'on':''}" data-i="${k}" aria-pressed="${!!raw[k]}">${ic(k)}${n}<small>${raw[k]?'Ya':'Tidak'}</small></button>`).join('');
$('out').innerHTML=['L','S','K'].map(k=>card(k,nama[k],o[k],o[k]?'Menyala':'Mati')).join('')+card('R','Sensor aktif',Object.values(raw).some(Boolean),Object.values(raw).filter(Boolean).length+' dari 7');
$('story').textContent=v.A?'Kebakaran! Sirene dan lampu menyala, kipas dimatikan.':o.S?'Ada kemungkinan penyusup. Sirene berbunyi.':lost.length?'Hati-hati, kabar dari sensor tidak sampai.':act.length?'Rumah menyalakan '+act.map(k=>nama[k].toLowerCase()).join(' dan ')+'.':'Rumah tenang. Tidak ada yang perlu dinyalakan.';
$('lat').textContent=(act.length?'Bereaksi dalam '+(Math.max(0,...times)+Math.max(...act.map(k=>d[k])))+' milidetik.':'')+(lost.length?' Tidak terkirim: '+lost.join(', ')+'.':'');
let h='';for(const e in E){const[a,b]=e,[x,y]=pos[a],[z,w]=pos[b];h+=`<line x1="${x}" y1="${y}" x2="${z}" y2="${w}" stroke="${used[e]?'#6ff0c8':'#2c5a55'}" stroke-width="${used[e]?7:2}" ${raw.X&&e.includes('R')?'stroke-dasharray="4 9"':''}/><text x="${x+(z-x)*.4}" y="${y+(w-y)*.4-6}">${E[e]}</text>`}
for(const n in pos){const[x,y]=pos[n];h+=`<circle cx="${x}" cy="${y}" r="30" fill="#0c2b2a" stroke="${o[n]?'#6ff0c8':'#5f8a84'}" stroke-width="${o[n]?6:2}"/>${ic(n==='C'?'D':raw.X&&n==='R'?'X':n,`x="${x-20}" y="${y-20}" width="40" height="40" style="color:#f3ecdc"`)}<text x="${x}" y="${y+52}">${nama[n]}</text>`}
$('g').innerHTML=h;
const q=[];const ask=(k,t,c)=>{q.push(card(k,t,c,'Jawab: '+(c?'Ya':'Tidak')));return c};
if(!ask('A','Ada asap?',v.A)){if(ask('M','Rumah ditinggal?',v.M)){if(ask('P','Pintu terbuka atau ada gerakan?',v.P|v.G))ask('D','Ada gerakan di tempat gelap?',v.G&v.D)}else{ask('T','Udara panas?',v.T);ask('D','Ada gerakan di tempat gelap?',v.G&v.D)}}
$('tree').innerHTML=q.map(x=>`<div style="margin:10px 0">${x}</div>`).join('')+`<div class="card on"><b>Keputusan:</b> ${act.length?act.map(k=>nama[k]).join(' dan ')+' menyala':'semua mati'}</div>`;
const chip=(k,t,on)=>`<span class="card ${on?'on':''}">${ic(k)} ${t}</span>`;
const rule=(k,parts)=>`<div class="card ${o[k]?'on':''} row">${ic(k)}<b>${nama[k]} menyala jika</b><div class="row">${parts}</div></div>`;
$('f').innerHTML=rule('L',chip('G','Bergerak',v.G)+'<b>DAN</b>'+chip('D','Gelap',v.D)+'<b>ATAU</b>'+chip('A','Ada asap',v.A))
+rule('S',chip('A','Ada asap',v.A)+'<b>ATAU</b>'+chip('M','Ditinggal',v.M)+'<b>DAN salah satu:</b>'+chip('P','Pintu terbuka',v.P)+chip('G','Bergerak',v.G))
+rule('K',chip('T','Panas',v.T)+'<b>DAN</b>'+chip('M','Tidak ditinggal',!v.M)+'<b>DAN</b>'+chip('A','Tidak ada asap',!v.A))}
const contoh=[['D','Masuk kamar gelap','GD'],['T','Siang yang panas','GT'],['P','Rumah kosong dibobol','MPD'],['A','Kebakaran','AT'],['X','Sinyal rusak, lalu dibobol','XMP'],['H','Ulang dari awal','']];
$('ex').innerHTML=contoh.map(([i,n,k])=>`<button type="button" data-k="${k}">${ic(i)}${n}</button>`).join('');
const click=(id,attr,fn)=>$(id).onclick=e=>{const b=e.target.closest(`[data-${attr}]`);if(b)fn(b.dataset[attr])};
click('ex','k',k=>{for(const i in inputs)raw[i]=+k.includes(i);run()});
click('in','i',i=>{raw[i]^=1;run()});
const tabs=[['H','Beranda'],['M','Tanya'],['L','Aturan']];
function tab(t){['v0','v2','v3'].forEach((id,i)=>$(id).hidden=i!==t);$('nav').innerHTML=tabs.map(([k,n],i)=>`<button type="button" data-t="${i}" class="${i===t?'on':''}">${ic(k)}${n}</button>`).join('');$('sub').textContent=['Rumah yang menjaga dan menerangi sendiri.','Apa yang diperiksa lebih dulu (pohon keputusan).','Kapan perangkat menyala (aljabar Boolean).'][t]}
click('nav','t',t=>tab(+t));
tab(0);run();
// Kunang-kunang
const c=$('fly'),x=c.getContext&&c.getContext('2d');
if(x){const fit=()=>{c.width=innerWidth;c.height=innerHeight};fit();addEventListener('resize',fit);
const f=Array.from({length:28},()=>({x:Math.random(),y:Math.random(),a:Math.random()*7,s:.3+Math.random()*.5}));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const draw=t=>{x.clearRect(0,0,c.width,c.height);for(const b of f){b.a+=(Math.random()-.5)*.25;b.x=(b.x+Math.cos(b.a)*b.s/c.width+1)%1;b.y=(b.y+Math.sin(b.a)*b.s/c.height+1)%1;const g=.35+.45*Math.sin(t/600*b.s+b.a);x.globalAlpha=Math.max(.08,g);x.fillStyle='#ffd27a';x.shadowColor='#ffb23e';x.shadowBlur=10;x.beginPath();x.arc(b.x*c.width,b.y*c.height,2.2,0,7);x.fill()}if(!still)requestAnimationFrame(draw)};draw(0)}
// Popup developer
$('devbtn').onclick=()=>$('dev').showModal();
$('tutup').onclick=()=>$('dev').close();
$('dev').onclick=e=>{if(e.target===$('dev'))$('dev').close()};

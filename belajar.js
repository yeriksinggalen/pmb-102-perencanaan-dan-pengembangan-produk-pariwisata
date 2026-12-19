// Panduan belajar mandiri. Semua catatan hanya hidup di tab ini.
(() => {
  'use strict';
  const {code, rows, target, fallback, moodle} = {
  "code": "PMB 102",
  "rows": [
    [
      "01",
      "Produk wisata",
      "Konsep tur",
      "Pengalaman",
      "Nilai",
      "Bagaimana tur mandiri dan tur berpemandu mengubah pemahaman sejarah?"
    ],
    [
      "02",
      "Segmen pasar",
      "Pengunjung",
      "Kebutuhan",
      "Tawaran",
      "Apa yang berubah pada tawaran wisata saat target pengunjung berganti?"
    ],
    [
      "03",
      "Audit potensi 4A",
      "Aset",
      "Kesiapan",
      "Prioritas",
      "Unsur mana yang paling membatasi kunjungan meski atraksinya menarik?"
    ],
    [
      "04",
      "Posisi produk",
      "Pesaing",
      "Pembeda",
      "Janji produk",
      "Bukti apa yang membuat pembeda produk dapat dipercaya?"
    ],
    [
      "05",
      "Desain pengalaman",
      "Kedatangan",
      "Titik layanan",
      "Kepuasan",
      "Di tahap mana gangguan kecil paling memengaruhi perjalanan?"
    ],
    [
      "06",
      "Inovasi bersama",
      "Ide warga",
      "Keterlibatan",
      "Manfaat",
      "Siapa yang ikut mengambil keputusan dalam rancangan ini?"
    ],
    [
      "07",
      "Prototipe",
      "Gagasan",
      "Uji awal",
      "Revisi",
      "Asumsi apa yang paling perlu diuji sebelum promosi?"
    ],
    [
      "09",
      "Rute dan kapasitas",
      "Durasi",
      "Jumlah sesi",
      "Kapasitas",
      "Apa dampak menambah waktu singgah terhadap jumlah peserta per hari?"
    ],
    [
      "10",
      "Harga dan titik impas",
      "Harga tiket",
      "Margin",
      "Titik impas",
      "Jika biaya tidak berubah, bagaimana kenaikan harga mengubah jumlah tiket untuk mencapai titik impas?"
    ],
    [
      "11",
      "Distribusi",
      "Kanal",
      "Pesan",
      "Pemesanan",
      "Apakah jangkauan tertinggi juga menghasilkan pemesanan terbanyak?"
    ],
    [
      "12",
      "Operasi",
      "Prosedur",
      "Risiko",
      "Kesiapan",
      "Bagian layanan mana yang memerlukan rencana cadangan?"
    ],
    [
      "13",
      "Uji pasar",
      "Umpan balik",
      "Indikator",
      "Keputusan",
      "Indikator mana yang paling kuat untuk mendukung revisi produk?"
    ],
    [
      "14",
      "Studi pembanding",
      "Praktik",
      "Konteks",
      "Adaptasi",
      "Apa yang harus disesuaikan sebelum meniru praktik destinasi lain?"
    ],
    [
      "15",
      "Finalisasi produk",
      "Bukti",
      "Kelayakan",
      "Usulan",
      "Perubahan kecil apa yang dapat mengubah keputusan peluncuran?"
    ]
  ],
  "target": "#lab > #title",
  "fallback": "01",
  "moodle": null
};
  const notes = new Map();
  const byID = new Map(rows.map(row => [row[0],row]));
  const app = document.createElement('div');
  app.setAttribute('data-panduan-belajar',code);
  app.style.cssText = 'display:block;grid-column:1/-1;min-width:0;width:100%;margin:14px 0 20px';
  const view = app.attachShadow({mode:'open'});
  const [course,about,goals,simSelector,extra] = ["Perencanaan dan Pengembangan Produk Wisata", "Ikuti proses merancang tur, mulai dari memahami pengunjung hingga menguji rute, harga, dan kelayakan produk.", ["Bedakan layanan yang dijual dari pengalaman yang diperoleh pengunjung.", "Sesuaikan tawaran tur dengan kebutuhan segmen yang dipilih.", "Tentukan hambatan utama dari empat unsur kesiapan destinasi.", "Pilih bukti yang mendukung keunikan produk wisata.", "Temukan titik layanan yang paling memengaruhi pengalaman pengunjung.", "Tentukan cara melibatkan warga dalam perancangan produk.", "Pilih bagian prototipe yang perlu diuji terlebih dahulu.", "Susun rute yang sesuai dengan waktu dan kapasitas tempat.", "Tentukan jumlah peserta minimum agar biaya tur tertutup.", "Bandingkan penerimaan dari beberapa saluran penjualan.", "Temukan hambatan layanan dan pilih penyesuaian operasional.", "Gunakan tanggapan peserta untuk menentukan revisi produk.", "Pilih praktik yang dapat diterapkan dari destinasi pembanding.", "Nilai kesiapan produk untuk ditawarkan kepada pengunjung."], "#simulasi", true];
  const mast=document.createElement('div'), topView=mast.attachShadow({mode:'open'});
  const end=document.createElement('div'), endView=end.attachShadow({mode:'open'});
  mast.dataset.kelas=code;end.dataset.evaluasi=code;
  const sheet=document.createElement('style');
  sheet.textContent=`
    body.kelas{background:#f8f5ef;color:#242d34;font-family:system-ui,sans-serif}
    .kelas:not(.lihat) > header,.kelas #navigation,.kelas #nav,.kelas .layout>aside,.kelas main>nav#modules,.kelas main>.moduleNav,.kelas main:has(#pt-guide)>.hero,.kelas #forumLink,.kelas .hero-actions{display:none!important}
    .kelas .layout{display:block!important;padding-top:0;margin-top:0}
    .kelas .layout,.kelas>main,.kelas>main.wrap,.kelas>[data-kelas]{box-sizing:border-box;width:min(1140px,94%);max-width:1140px;margin-inline:auto;padding-inline:0}
    .kelas>#main.wrap{padding:0 0 28px}.kelas>main,.kelas .layout>main{padding-top:0;margin-top:0;min-width:0}
    .kelas main h2,.kelas main #title,.kelas #p09 h1{font-family:Georgia,serif;letter-spacing:-.025em;line-height:1.16;text-wrap:balance;font-size:clamp(24px,3vw,35px);margin-block:7px 12px}
    .kelas main :is(.card,.paper,.case,.simulation,.overview){border-radius:15px;border-color:#dfd7cb}
    .kelas main :is(.card,.case,.overview,.paper,.simulation) p{line-height:1.58}
    .kelas [data-evaluasi]{grid-column:1/-1;min-width:0;margin:24px 0 16px}
    .kelas .suplement{background:#fffdf9;border:1px solid #dfd7cb;padding:12px 16px;margin-block:12px;border-radius:13px}
    .kelas .suplement>summary{color:#863919;font:650 15px/1.5 system-ui;cursor:pointer}
    .kelas main :is(button,input,select,textarea){font-family:system-ui,sans-serif}
    .kelas main :is(button.primary,button#run,button#sendPost){background:#98411f;color:#fff}
    .kelas main :is(input[type=range],input[type=checkbox],input[type=radio]){accent-color:#98411f}
    .kelas main button:not([hidden]){border-radius:9px}
    .kelas main :focus-visible{outline:3px solid #bc5125;outline-offset:3px}
    @media(max-width:600px){.kelas main .case,.kelas main .overview{padding:14px}.kelas #case-figure img{max-height:200px;object-fit:cover}.kelas .layout>main{padding-inline:0}.kelas main{overflow-wrap:anywhere}}
  `;
  document.head.append(sheet);
  function jump(el){
    if(!el)return;
    el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
  }
  function assessment(){
    node('.test').open=true;jump(end);
  }
  function comments(){
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    if(forum?.hidden)document.getElementById('explore')?.click();
    jump(forum);
  }
  function start(){jump(document.querySelector(simSelector)||document.querySelector('main'))}
  function heading(id){
    const pos=rows.findIndex(r=>r[0]===id);
    const arrow=(row,sign,label)=>row?`<a href="${href(row[0])}" aria-label="${label} · P${row[0]}" title="${row[1]}">${sign}</a>`:`<span aria-hidden="true">${sign}</span>`;
    topView.innerHTML=`<style>
      *{box-sizing:border-box}:host{display:block;font:15px/1.5 system-ui,sans-serif;color:#242d34;padding:18px 0 22px;text-align:left}
      .hero{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 20px}
      img{width:clamp(114px,13vw,154px);grid-area:1/2/3/3;mix-blend-mode:multiply}
      h1{font:700 clamp(28px,3.3vw,44px)/1.06 Georgia,serif;letter-spacing:-.036em;margin:6px 0 0;text-wrap:balance}
      small{font-size:12px;letter-spacing:.09em;color:#94401e;font-weight:750;text-transform:uppercase}
      p{margin:0;max-width:82ch;color:#475765;text-wrap:pretty}
      nav,.actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
      nav{border-top:1px solid #dacfc0;padding-top:14px;margin-top:15px}
      .actions{margin-left:auto}
      button,a,span,select{display:inline-flex;align-items:center;justify-content:center;min-height:42px;background:#fffefa;
        color:#293e51;text-decoration:none;border:1px solid #d8cdbc;border-radius:10px;cursor:pointer;font:650 14px system-ui;padding:7px 13px}
      select{width:min(30vw,330px);text-overflow:ellipsis;font-size:16px}
      span,nav>a{width:42px;font-size:20px}span{opacity:.45;cursor:default}
      .more{font-size:13px;text-decoration:underline;background:none;border:none;padding:0 0 0 8px;min-height:26px;color:#8e3e1d}
      .primary{background:#9a411f;color:white;border-color:#9a411f}
      :is(button,a,select):hover{border-color:#9a411f;background:#fbe6d6;color:#7a3013}
      :focus-visible{outline:3px solid #b14f24;outline-offset:2px}
      @media(max-width:900px){select{flex:1;min-width:0;width:0}.actions{width:100%}.actions button{flex:1}}
      @media(max-width:600px){:host{padding:12px 0 16px}.hero{gap:8px}small{font-size:10px}img{width:75px;grid-row:1}h1{font-size:24px}p{grid-column:1/-1;font-size:14px}nav{margin-top:10px;padding-top:10px}nav,.actions{gap:5px}button,select{padding:5px 7px}button{font-size:13px}.actions button:first-child{flex:1.5}}
    </style><div class="hero"><div><small>${code} · ${rows.length} pertemuan</small><h1>${course}</h1></div>
    <img alt="" src="data:image/jpeg;base64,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">
    <p>${about}${extra?'<button class="more" aria-expanded="'+document.body.classList.contains('lihat')+'">Lihat pengantar</button>':code==='SFT 401'?'<a class="more" href="hub.html#daftar">Semua pertemuan</a>':''}</p></div>
    <nav aria-label="Navigasi belajar">${arrow(rows[pos-1],'←','Sebelumnya')}
      <select aria-label="Pilih pertemuan">${rows.map(([n,t])=>`<option value="${n}" ${n===id?'selected':''}>P${n} · ${t}</option>`).join('')}</select>
      ${arrow(rows[pos+1],'→','Berikutnya')}<button class="search" aria-haspopup="dialog">Cari topik</button>
      <div class="actions"><button class="primary">Simulasi ↓</button><button class="eval">Evaluasi</button><button class="reviews">Ulasan</button></div>
    </nav>`;
    const get=s=>topView.querySelector(s);
    get('select').onchange=e=>{location.href=href(e.target.value)};
    get('.primary').onclick=start;get('.eval').onclick=assessment;get('.reviews').onclick=comments;
    get('.search').onclick=()=>node('.open').click();
    if(extra){
      const more=get('.more');
      const toggle=show=>{more.textContent=show?'Tutup pengantar':'Lihat pengantar';more.setAttribute('aria-expanded',show)};
      toggle(document.body.classList.contains('lihat'));
      more.onclick=()=>toggle(document.body.classList.toggle('lihat'));
    }
  }
  function fold(selector,label){
    const piece=document.querySelector(selector);
    if(!piece)return;
    let wrap=piece.parentNode;
    if(!wrap.classList.contains('suplement')){
      wrap=document.createElement('details');wrap.className='suplement';
      const text=document.createElement('summary');text.textContent=label;
      piece.before(wrap);wrap.append(text,piece);
      wrap.open=selector==='#kuis-p01'&&new URLSearchParams(location.search).get('kuis')==='1';
    }
    wrap.hidden=piece.hidden;
  }
  function layout(){
    if(!mast.isConnected){
      (document.querySelector('body>header')||main).before(mast);
      document.body.classList.add('kelas');
    }
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    const guide=document.getElementById('pt-guide');
    if(guide&&forum&&(guide.compareDocumentPosition(forum)&Node.DOCUMENT_POSITION_PRECEDING))guide.after(forum);
    if(forum){if(forum.previousElementSibling!==end)forum.before(end)}
    else if(!end.isConnected)main.append(end);
    for(const e of main.querySelectorAll('h2 + div,h1 + div,[data-panduan-belajar]+div')){
      if(e!==app&&e!==end&&e.shadowRoot?.querySelector('button')&&e!==forum)e.hidden=true;
    }
    if(code==='PMB 102'){
      fold('#guide','Panduan dan contoh perjalanan');fold('#website-pendamping','Situs pendamping');fold('#watch','Hal yang perlu diamati');
    }
    if(code==='PAR 307')fold('#lesson .guide','Panduan membaca kasus');
    if(code==='PAR 103')fold('#kuis-p01','Kuis lengkap pertemuan 01');
  }
  const node = selector => view.querySelector(selector)||endView.querySelector(selector);
  const style = `
    :host{isolation:isolate;color-scheme:light}
    *{box-sizing:border-box}
    .panel,dialog{font:normal 15px/1.48 system-ui,sans-serif;text-align:left;color:#172f47;letter-spacing:normal}
    .panel{container-type:inline-size;overflow:hidden;background:#fff;border:1px solid #d2dee8;border-radius:16px;box-shadow:0 3px 9px #193d5109}
    .bar,.tools,.end{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;justify-content:space-between}
    .bar{background:#233e51;color:white;padding:11px 16px;border-left:5px solid #de793e}
    .bar b{font-size:13px;letter-spacing:.055em;text-transform:uppercase}
    .tools{justify-content:flex-start}
    button,a,input,textarea{font:inherit;color:inherit}
    button,a{font-size:14px;cursor:pointer;font-weight:670;text-underline-offset:3px}
    button{border:0;background:none;border-radius:9px;min-height:36px;padding:6px 10px}
    .bar button{background:#ffffff1c;border:1px solid #ffffff60}
    .bar button:hover{background:#ffffff35}
    :focus-visible{outline:3px solid #f38131;outline-offset:2px}
    .body{padding:14px 16px 10px}
    .q{margin:0 0 12px;font-size:clamp(16px,2.2cqi,19px);line-height:1.4;font-weight:700;text-wrap:pretty}
    ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;gap:22px;margin:0;padding:0}
    li{position:relative;display:flex;align-items:center;gap:9px;background:#e9f2ff;color:#244b77;border-radius:11px;padding:11px;font-size:14px;font-weight:660;overflow-wrap:anywhere}
    li:nth-child(2){background:#fff0df;color:#843506}
    li:nth-child(3){background:#f0edfd;color:#4d3d83}
    li:not(:last-child)::after{content:"→";position:absolute;right:-20px;width:18px;text-align:center;color:#86654c;font-size:18px}
    svg{flex:none;width:25px;height:25px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
    details{margin-top:9px}summary{cursor:pointer;font-weight:650;font-size:14px;padding:5px 0;color:#994316}
    .hint{margin:6px 0 12px;color:#415b6b}
    .notes{display:grid;gap:10px;grid-template-columns:1fr 1fr}
    label{display:block;font-weight:630}
    input,textarea{display:block;margin-top:5px;resize:vertical;font:400 16px/1.5 system-ui;color:#142f46;background:#fff;padding:9px 11px;border-radius:8px;border:1px solid #9eafbe;width:100%;min-width:0}
    .end{margin:10px 0 4px}.end span{flex:1 1 200px;font-size:13px;color:#4a606c}
    .save{background:#173747;color:white;padding:9px 14px}.save:disabled{opacity:.5;cursor:default}
    dialog{width:min(94vw,660px);padding:20px;border:none;border-radius:18px;box-shadow:0 16px 50px #16263e45;max-height:85dvh}
    dialog::backdrop{background:#102337a8}
    dialog button{background:#ecf1f5}
    dialog strong{font-size:20px}
    .menu{display:grid;gap:7px;margin-top:14px}
    .menu a{display:flex;gap:12px;text-decoration:none;color:#173747;align-items:center;background:#f4f7fa;padding:10px 12px;border-radius:9px}
    .menu a:hover,.menu a[aria-current]{background:#ffeddb;color:#843506}
    .menu small{display:block;font-size:13px;font-weight:440}
    @container(max-width:550px){.body{padding:12px}.bar{padding:8px 12px}.bar b{font-size:12px}ol{grid-template-columns:1fr;gap:8px}li{padding:7px 11px}li:not(:last-child)::after{content:none}li svg{width:21px;height:21px}.notes{grid-template-columns:1fr}.q{font-size:16px}}
    .story{margin:4px 0 10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 12px}
    .story strong{font-size:15px;font-weight:720;line-height:1.35}
    .story small,.detail small{font-size:12px;display:block;color:#506575}
    .story .play,.judge{color:white;background:#173747;padding:8px 14px}
    .play:hover,.judge:hover{background:#295576}
    .flow li{padding:0;align-items:stretch;flex-direction:column;transition:background-color .3s}
    .flow li::after{top:calc(50% - 14px)}
    .flow .step{display:flex;width:100%;align-items:center;gap:9px;text-align:left;padding:10px;line-height:1.28;overflow-wrap:anywhere;min-width:0}
    .flow .step:hover{background:#ffffff70}
    .step svg{width:46px;height:46px;background:#ffffffdb;padding:5px;border-radius:12px;stroke-width:1.5}
    .step small{font-weight:650;display:block;font-size:11px;letter-spacing:.09em;margin-bottom:4px}
    .flow .chosen{box-shadow:inset 0 0 0 2px currentColor}
    .flow .chosen:not(:last-child)::after{color:#a64000}
    .step span{min-width:0}
    .detail{padding:0 12px 12px;color:#233d52;font-size:14px;font-weight:450;line-height:1.45}
    .storyNav{display:flex;gap:5px;align-items:center;margin:9px 0;flex-wrap:wrap}
    .storyNav button,.retry{color:#163747;background:#e8eff3}
    .storyNav span{margin-right:auto;font-size:13px;font-weight:650}
    .storyNav button:disabled{opacity:.45;cursor:default}
    .test{margin-top:12px;padding-top:8px;border-top:1px solid #dbe6ed}
    .test summary{color:#214978}
    .test fieldset{border:0;min-width:0;padding:0;margin:10px 0}
    .test legend{font-weight:700;margin:0 0 10px;padding:0;font-size:16px}
    .answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .answers label{display:flex;position:relative;align-items:center;gap:10px;font-weight:480;font-size:14px;line-height:1.4;padding:10px;border:1px solid #c4d4e2;border-radius:10px;cursor:pointer;grid-column:auto;overflow-wrap:anywhere}
    .answers label:hover,.answers label:has(:checked){background:#eff5ff;border-color:#23508a}
    .answers input{flex:none;accent-color:#173747;margin:0;padding:0;width:17px;height:17px}
    .answers .right{outline:2px solid #286384}
    .answers .wrong{outline:2px solid #ad421b}
    .reply:not(:empty){margin:12px 0 4px;padding:12px;background:#edf3ff;border-left:4px solid #315782;color:#173658;border-radius:4px 10px 10px 4px;font-size:14px}
    .reply.warn:not(:empty){background:#fff3e8;border-color:#b34b19;color:#7a3913}
    .reply b{display:block;margin-bottom:4px}
    [hidden]{display:none!important}
    @keyframes travel{from{transform:translateX(-4px);opacity:.35}to{transform:translateX(4px);opacity:1}}
    @keyframes rise{from{transform:translateY(5px);opacity:.35}to{transform:translateY(0);opacity:1}}
    @keyframes trace{from{stroke-dashoffset:160}to{stroke-dashoffset:0}}
    @media(prefers-reduced-motion:no-preference){
      .moving .chosen .detail{animation:rise .38s ease-out}
      .moving .chosen svg path{stroke-dasharray:160;animation:trace 1.1s ease-out}
      .moving .chosen:not(:last-child)::after{animation:travel .72s alternate 5 ease-in-out}
    }
    @container(max-width:660px){
      .flow,.answers{grid-template-columns:1fr;gap:7px}
      .flow li:not(:last-child)::after{content:none}
      .flow .step{padding:7px 11px;gap:10px}
      .flow .step small{display:inline;margin-right:6px}
      .flow .step svg{width:35px;height:35px;padding:3px;border-radius:8px}
      .detail{padding:0 12px 10px 56px}
      .storyNav span{flex-basis:100%}
    }

    .flow li.pending .detail{visibility:hidden}
    .flow .step:focus-visible{outline-offset:-3px}
    .storyNav button{min-width:42px}
    @media print{.play,.storyNav,.judge,.retry{display:none!important}}
    @media print{.bar{color:#172f47}.tools,dialog,.save{display:none}}
  `;
  // Skema proses. Tiap simpul berpasangan dengan satu bukti pada kasus.
  const cases = {
  "01": [
    "Kota Lama Semarang",
    "museum talk chart",
    "Tur mandiri menampilkan label bangunan.",
    "Pemandu menjelaskan fungsi gedung pada masa lalu.",
    "Dua kelompok menjawab pertanyaan sejarah yang sama.",
    "Ukuran mana yang paling langsung menguji pemahaman?",
    [
      "Jumlah peserta tur",
      "Durasi berhenti di gedung",
      "Jumlah foto bangunan",
      "Ketepatan menjelaskan fungsi gedung"
    ],
    3,
    "Jawaban sejarah mengukur pemahaman. Lama kunjungan dan foto hanya merekam aktivitas."
  ],
  "02": [
    "Museum Kota Lama",
    "people clock route",
    "Rombongan sekolah punya waktu 45 menit.",
    "Guru meminta satu kisah yang dapat diceritakan ulang.",
    "Tim memilih antara tur singkat dan tur lintas kawasan.",
    "Tawaran mana yang paling sesuai?",
    [
      "Lomba mengumpulkan foto tercepat",
      "Tur tiga kawasan selama dua jam",
      "Satu galeri dengan sesi bercerita ulang",
      "Paket bebas tanpa batas durasi"
    ],
    2,
    "Satu galeri membatasi waktu tempuh dan sesi cerita menguji tujuan kunjungan."
  ],
  "03": [
    "Ruang kreatif Kota Lama",
    "museum route pin",
    "Ruang pamer siap menerima pengunjung.",
    "Petunjuk dari halte berhenti di persimpangan.",
    "Peserta uji salah memilih jalan.",
    "Unsur 4A apa yang perlu dibenahi lebih dahulu?",
    [
      "Atraksi",
      "Layanan kelembagaan",
      "Aksesibilitas",
      "Amenitas"
    ],
    2,
    "Hambatan berada pada akses dari halte. Penambahan koleksi tidak memperjelas rute."
  ],
  "04": [
    "Tur pusaka Melaka dan George Town",
    "pin lens ticket",
    "Dua paket menawarkan tur pusaka.",
    "Salah satunya menjanjikan percakapan dengan perajin.",
    "Calon tamu meminta kepastian sebelum memesan.",
    "Bukti mana yang paling kuat mendukung janji tersebut?",
    [
      "Foto fasad bengkel",
      "Jadwal yang disepakati bersama perajin",
      "Logo destinasi di poster",
      "Jumlah pengikut kanal tur"
    ],
    1,
    "Kesepakatan menjelaskan siapa yang bersedia hadir dan kapan percakapan dapat berlangsung."
  ],
  "05": [
    "Kedatangan di museum",
    "ticket clock talk",
    "Tiket sudah dibeli secara daring.",
    "Antrean masuk berlangsung 25 menit.",
    "Pengantar tur dimulai setelah 15 menit.",
    "Perbaikan mana yang langsung mengurangi risiko tertinggal?",
    [
      "Ganti desain tiket digital",
      "Sediakan jeda masuk sesuai antrean",
      "Perpanjang video promosi",
      "Tambah durasi di toko suvenir"
    ],
    1,
    "Selisih sepuluh menit terjadi sebelum tur dimulai. Sesuaikan waktu masuk dan awal pengarahan."
  ],
  "06": [
    "Festival pusaka George Town",
    "people talk check",
    "Warga mengusulkan demonstrasi kerajinan.",
    "Penyelenggara menyusun pilihan jadwal.",
    "Rapat menentukan cara menampilkan karya.",
    "Kapan warga ikut merancang program secara nyata?",
    [
      "Saat membaca jadwal final",
      "Saat ikut memilih format dan jadwal",
      "Saat menerima undangan acara",
      "Saat membagikan poster"
    ],
    1,
    "Keterlibatan dalam keputusan memberi warga pengaruh terhadap isi dan waktu kegiatan."
  ],
  "07": [
    "Prototipe tur pusaka",
    "map people clock",
    "Rute awal dianggarkan 60 menit.",
    "Peta menunjukkan tiga titik singgah.",
    "Belum ada catatan waktu berjalan kelompok.",
    "Uji mana yang paling berguna sebelum menjual paket?",
    [
      "Kumpulkan jumlah suka pada poster",
      "Telusuri rute bersama calon peserta dan catat waktu",
      "Bandingkan warna brosur",
      "Periksa harga cendera mata"
    ],
    1,
    "Pengukuran perjalanan dan waktu singgah menguji langsung asumsi durasi tur."
  ],
  "09": [
    "Dua paket tur pusaka",
    "clock route people",
    "Waktu operasi tersedia 400 menit.",
    "Satu tur ringkas memerlukan 80 menit.",
    "Tur mendalam memerlukan 125 menit termasuk jeda.",
    "Dengan satu pemandu, berapa tur mendalam utuh yang muat?",
    [
      "3 sesi",
      "5 sesi",
      "4 sesi",
      "2 sesi"
    ],
    0,
    "Tiga sesi memerlukan 375 menit. Sisa 25 menit tidak cukup untuk satu sesi lagi."
  ],
  "10": [
    "Titik impas tur pusaka",
    "ticket money chart",
    "Harga tiket Rp150.000.",
    "Biaya variabel Rp75.000 per peserta.",
    "Biaya tetap Rp600.000 per tur.",
    "Berapa tiket harus terjual agar impas?",
    [
      "8 tiket",
      "12 tiket",
      "4 tiket",
      "6 tiket"
    ],
    0,
    "Kontribusi per tiket Rp75.000. Biaya tetap dibagi kontribusi menghasilkan delapan tiket."
  ],
  "11": [
    "Promosi Kota Lama",
    "phone talk ticket",
    "Kanal A menjangkau 1.000 orang.",
    "Kanal B menjangkau 400 orang.",
    "A mencatat 10 pesanan dan B mencatat 12.",
    "Berapa rasio pesanan terhadap jangkauan kanal B?",
    [
      "1%",
      "2,5%",
      "1,2%",
      "3%"
    ],
    3,
    "Gunakan data dari kanal yang sama. Dua belas dibagi 400 menghasilkan 0,03."
  ],
  "12": [
    "Operasi tur kota",
    "route alert map",
    "Rombongan menuju pemberhentian kedua.",
    "Akses utama sedang ditutup.",
    "Rute alternatif belum pernah diuji.",
    "Langkah apa yang paling mendukung kesiapan operasi?",
    [
      "Uji rute cadangan dan tetapkan pengambil keputusan",
      "Kurangi waktu pengarahan",
      "Tambah peserta setiap sesi",
      "Cetak ulang logo tur"
    ],
    0,
    "Uji rute memastikan pilihan cadangan bisa digunakan. Penanggung jawab menentukan kapan beralih."
  ],
  "13": [
    "Uji tur pengunjung",
    "talk chart lens",
    "Peserta memberi nilai tinggi pada pemandu.",
    "Enam dari sepuluh peserta salah menuju loket.",
    "Komentar berulang menyebut petunjuk kurang jelas.",
    "Revisi apa yang sebaiknya diuji dahulu?",
    [
      "Ganti pemandu",
      "Ubah petunjuk lalu hitung kembali kesalahan arah",
      "Tambah jumlah unggahan",
      "Perpanjang seluruh rute"
    ],
    1,
    "Salah arah dapat diukur ulang dengan indikator yang sama setelah petunjuk diperbaiki."
  ],
  "14": [
    "Pembanding kawasan pusaka",
    "museum people route",
    "Kawasan pembanding memakai tur kelompok besar.",
    "Rute lokal melewati gang sempit.",
    "Warga meminta akses rumah tetap terbuka.",
    "Bagaimana menyesuaikan praktik pembanding?",
    [
      "Gunakan harga yang identik",
      "Uji kelompok kecil dan atur waktu berpapasan",
      "Salin jadwal kunjungan",
      "Samakan ukuran kelompok"
    ],
    1,
    "Lebar jalur dan kebutuhan warga membatasi jumlah peserta yang dapat melintas bersama."
  ],
  "15": [
    "Jejak Heritage Kota Lama",
    "chart people check",
    "Titik impas pada delapan peserta.",
    "Kapasitas teruji enam peserta per tur.",
    "Pendapatan lain belum tersedia.",
    "Apa yang perlu diperbaiki sebelum peluncuran?",
    [
      "Anggap setiap tur sudah impas",
      "Sesuaikan biaya atau harga lalu uji ulang",
      "Perbesar anggaran promosi saja",
      "Jual delapan tempat tanpa uji kapasitas"
    ],
    1,
    "Kapasitas maksimum masih dua orang di bawah titik impas. Promosi saja tidak menutup selisih tersebut."
  ]
};
  const symbols = {
    museum:'M2 9L16 2 30 9Z M4 12H28 M6 13V25M11 13V25M16 13V25M21 13V25M26 13V25M4 26H28M2 29H30',
    people:'M12 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0M8 27V24a8 7 0 0 1 16 0V27ZM7 9a3 3 0 1 0 0 6M6 18Q2 19 2 25H5M25 9a3 3 0 1 1 0 6M26 18Q30 19 30 25H27',
    talk:'M3 4H24V18H12L6 23V18H3ZM9 9H19M9 13H16M28 11H30V25H26V29L20 25H14V22',
    chart:'M3 4V28H30M8 24V16H12V24ZM16 24V12H20V24ZM24 24V7H28V24ZM7 11L15 7L19 8L26 3',
    clock:'M3 16a13 13 0 1 0 26 0a13 13 0 1 0-26 0M16 8V16L22 19M6 16H7M25 16H26M16 25V26',
    route:'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M11 8H24a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8H26M21 19L26 24 21 29',
    pin:'M16 26S6 17 6 12a10 10 0 1 1 20 0Q26 17 16 26ZM12 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M7 23C-8 31 40 31 25 23',
    lens:'M3 13a10 10 0 1 0 20 0a10 10 0 1 0-20 0M20 20L29 29M7 13L11 10L15 14L19 10',
    ticket:'M2 7H30V13a3 3 0 0 0 0 6V25H2V19a3 3 0 0 0 0-6ZM21 7V10M21 14V18M21 22V25M8 13H16M8 18H13',
    check:'M28 14V27H4V5H21M9 14L15 20L29 5',
    map:'M2 7L11 3L21 7L30 3V25L21 29L11 25L2 29ZM11 3V25M21 7V29M5 19L10 14L18 19L26 12',
    money:'M3 10H29V26H3ZM6 6H26M12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 18H8M24 18H26',
    phone:'M9 2H23Q25 2 25 5V27Q25 30 23 30H9Q7 30 7 27V5Q7 2 9 2ZM12 6H20M14 26H18M11 20L15 16L18 18L22 12',
    alert:'M16 3L30 28H2ZM16 12V19M16 23V24',
    file:'M6 3H19L26 10V29H6ZM19 3V10H26M11 14H21M11 19H21M11 24H17',
    lock:'M5 13H27V29H5ZM10 13V9a6 6 0 0 1 12 0V13M14 20a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 22V25',
    server:'M3 4H29V13H3ZM3 17H29V26H3ZM7 8H9M14 8H24M7 21H9M14 21H24M16 13V17',
    network:'M11 3H21V10H11ZM2 21H12V28H2ZM20 21H30V28H20ZM16 10V15M7 21V15H25V21'
  };
  let cancelPlay=()=>{};
  function casePanel(id,labels){
    const [name,sequence,first,second,third,prompt,choices]=cases[id];
    const figures=sequence.split(' ');
    return `<div class="story"><div><strong>${name}</strong><small>Contoh dengan data simulasi tetap</small></div>
      <button type="button" class="play" aria-controls="alur">▶ Putar kasus</button></div>
      <ol class="flow" id="alur" aria-label="Alur kasus">${labels.map((label,i)=>`
      <li><button type="button" class="step" aria-expanded="false" aria-controls="bukti${i}">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="${symbols[figures[i]]}"/></svg>
        <span><small>0${i+1}</small>${label}</span></button>
        <div id="bukti${i}" class="detail" hidden>${[first,second,third][i]}</div></li>`).join('')}</ol>
      <div class="storyNav" hidden><span aria-live="polite"></span>
        <button class="prev" type="button" aria-label="Tahap sebelumnya">←</button>
        <button class="next" type="button" aria-label="Tahap berikutnya">→</button>
        <button class="shrink" type="button">Ringkas</button></div>
      <details class="test"><summary>Cek pemahaman · 1 soal</summary>
        <fieldset><legend>${prompt}</legend><div class="answers">${choices.map((answer,i)=>`
          <label><input type="radio" name="jawaban" value="${i}"><span>${'ABCD'[i]}. ${answer}</span></label>`).join('')}</div></fieldset>
        <div class="end"><button type="button" class="judge">Periksa jawaban</button>
          <button type="button" class="retry" hidden>Coba lagi</button><span>Evaluasi mandiri tanpa pengiriman nilai.</span></div>
        <div class="reply" role="status" aria-live="polite"></div></details>`;
  }
  function wireCase(id){
    const [,,,,,,choices,solution,why]=cases[id];
    const play=node('.play'), flow=node('.flow'), nav=node('.storyNav'), test=node('.test');
    const all=sel=>[...view.querySelectorAll(sel),...endView.querySelectorAll(sel)];
    const steps=all('.step'), details=all('.detail'), radios=all('.answers input');
    let index=-1, timer=null;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function stop(){
      clearTimeout(timer);timer=null;flow.classList.remove('moving');
      play.textContent=index<0?(reduce?'Baca kasus':'▶ Putar kasus'):index===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
    }
    cancelPlay=stop;
    function show(n,auto=false){
      stop();index=n;
      nav.hidden=n<0;
      if(auto){flow.classList.add('moving')}
      steps.forEach((button,i)=>{
        const chosen=n===i;
        button.parentElement.classList.toggle('chosen',chosen);
        button.parentElement.classList.toggle('pending',auto && i>n);
        if(auto&&i>n)details[i].setAttribute('aria-hidden','true');else details[i].removeAttribute('aria-hidden');
        button.setAttribute('aria-expanded',String(n>=0));
        if(chosen)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
        details[i].hidden=n<0;
      });
      node('.prev').disabled=n<=0;node('.next').disabled=n===2;
      node('.storyNav span').textContent=n<0?'':'Tahap '+(n+1)+' dari 3 · '+steps[n].querySelector('span').lastChild.textContent;
      if(auto&&n<2){
        play.textContent='Ⅱ Jeda';
        timer=setTimeout(()=>show(n+1,true),4300);
      }else{
        play.textContent=n<0?(reduce?'Baca kasus':'▶ Putar kasus'):n===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
      }
    }
    play.onclick=()=>{if(timer!==null)show(index);else show((index+1)%3,!reduce)};
    steps.forEach((b,i)=>b.onclick=()=>show(i));
    node('.prev').onclick=()=>show(Math.max(0,index-1));
    node('.next').onclick=()=>show(Math.min(2,index+1));
    node('.shrink').onclick=()=>{show(-1);play.focus()};
    test.ontoggle=()=>{if(test.open&&timer!==null)show(index)};
    const reply=node('.reply'), retry=node('.retry');
    function clean(){
      reply.replaceChildren();retry.hidden=true;
      radios.forEach(r=>r.parentElement.classList.remove('right','wrong'));
    }
    radios.forEach(r=>r.onchange=clean);
    node('.judge').onclick=()=>{
      clean();const ix=radios.findIndex(r=>r.checked);
      reply.classList.toggle('warn',ix!==solution);
      if(ix<0){reply.textContent='Pilih satu jawaban terlebih dahulu.';return}
      const correct=ix===solution;
      radios[ix].parentElement.classList.add(correct?'right':'wrong');
      const title=document.createElement('b');
      title.textContent=correct?'Tepat. '+choices[solution]:'Belum tepat. Periksa kembali pilihan '+ 'ABCD'[ix]+'.';
      reply.append(title,why);retry.hidden=false;
    };
    retry.onclick=()=>{clean();radios.forEach(r=>r.checked=false);radios[0].focus()};
    stop();
  }
  function lessonID(){
    if(code==='SFT 401'){
      if(document.getElementById('p09'))return '09';
      return new URLSearchParams(location.search).get('p') || location.hash.slice(2);
    }
    const current=document.querySelector('#nav [aria-current],#navigation [aria-current],#modules a[aria-current]');
    const hash=current?.hash || location.hash;
    const id=hash.match(/^#p(\d{2})$/i)?.[1];
    return byID.has(id)?id:fallback;
  }
  function href(id){
    if(code==='SFT 401')return id==='09'?'p09.html#p09':'module.html?p='+id;
    return '#p'+id;
  }
  let active;
  function render(id){
    cancelPlay();
    active=id;
    const [key,title,one,two,three,question]=byID.get(id);
    const values=notes.get(id)||['',''];
    const url=moodle?'<a target="_blank" rel="noopener" href="https://elearning.atmajaya.ac.id/lms/course/section.php?id='+moodle[rows.findIndex(r=>r[0]===id)]+'">Moodle ↗</a>':'';
    view.innerHTML=`<style>${style}</style>
      <section class="panel" aria-label="Panduan belajar">
        <div class="bar"><b>Tujuan belajar · P${key}</b>
          <div class="tools">${url}<button class="open" hidden type="button" aria-haspopup="dialog">Cari topik</button></div>
        </div>
        <div class="body">
          <p style="margin:0 0 8px;color:#495969">${goals[rows.findIndex(r=>r[0]===id)]}</p><p class="q">${question}</p>
          ${casePanel(id,[one,two,three])}
          <div class="end"><button class="start" style="background:#99401e;color:white;padding:10px 16px" type="button">Mulai simulasi ↓</button></div>
          <details><summary>Bandingkan dua percobaan</summary>
            <p class="hint">Catat kondisi awal dan hasilnya. Ubah satu pilihan di simulasi, lalu catat hasil kedua dengan ukuran yang sama.</p>
            <div class="notes">${['A · Kondisi awal dan hasil','B · Perubahan dan hasil'].map((text,i)=>'<label>'+text+'<textarea autocomplete="off" rows="2" maxlength="3000" placeholder="'+['Apa yang Anda amati?','Apa yang berubah?'][i]+'"></textarea></label>').join('')}</div>
            <div class="end"><span>Catatan pribadi hanya ada di halaman ini. Unduh sebelum memuat ulang atau berpindah halaman.</span><button type="button" class="save">Unduh catatan .txt</button></div>
          </details>
        </div>
      </section>
      <dialog aria-label="Cari topik pertemuan">
        <div class="end"><strong>${code} · Peta belajar</strong><button class="close" type="button">Tutup ×</button></div>
        <label>Cari nomor, topik, atau konsep<input type="search" autofocus placeholder="Contoh: P09 atau ${one.toLowerCase()}"></label>
        <div class="menu"></div>
      </dialog>`;
    heading(id);
    endView.innerHTML=`<style>${style}</style><section class="panel" aria-label="Evaluasi mandiri">
      <div class="bar"><b>Evaluasi mandiri · P${key}</b></div>
      <div class="body"><strong>${title}</strong></div></section>`;
    endView.querySelector('.body').append(...view.querySelectorAll('details'));
    const recap=document.createElement('p');recap.className='hint';
    recap.textContent=cases[id][0]+' · '+cases[id].slice(2,5).join(' ');
    node('.test summary').after(recap);
    node('.start').onclick=start;
    wireCase(id);
    const inputs=Array.from(endView.querySelectorAll('textarea'));
    const save=node('.save');
    function update(){save.disabled=!values.some(v=>v.trim())}
    inputs.forEach((field,i)=>{
      field.value=values[i];
      field.oninput=()=>{values[i]=field.value;notes.set(id,values);update()};
    });
    update();
    save.onclick=()=>{
      const data=[code+' · P'+key+' · '+title,question,[one,two,three].join(' → '),
        'A · Kondisi awal dan hasil',values[0],'B · Perubahan dan hasil',values[1]];
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([data.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      link.download=code.replace(' ','')+'-P'+key+'-catatan.txt';
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    };
    const dialog=node('dialog'), search=node('input'), menu=node('.menu');
    function filter(){
      const term=search.value.trim().toLowerCase();
      menu.replaceChildren();
      for(const [n,caption,x,y,z,q] of rows){
        if(!('p'+[n,caption,x,y,z,q].join(' ')).toLowerCase().includes(term))continue;
        const a=document.createElement('a');
        a.href=href(n);
        if(n===key)a.setAttribute('aria-current','page');
        a.innerHTML='<b>P'+n+'</b><span>'+caption+'<small>'+x+' → '+y+' → '+z+'</small></span>';
        a.onclick=event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
          dialog.close();
          if(n===key){event.preventDefault();return}
          
        };
        menu.append(a);
      }
      if(!menu.childElementCount) menu.textContent='Topik belum ditemukan. Coba kata lain atau nomor pertemuan.';
    }
    node('.open').onclick=()=>{search.value='';filter();dialog.showModal();search.focus()};
    node('.close').onclick=()=>dialog.close();
    search.oninput=filter;
  }
  function mount(){
    const anchor=document.querySelector(target),id=lessonID();
    if(!anchor||!byID.has(id))return;
    if(active!==id)render(id);
    if(anchor.nextElementSibling!==app)anchor.after(app);
    layout();
  }
  // Beberapa simulasi mengganti judul dan isi ketika fragmen URL berubah.
  const main=document.querySelector('main');
  if(main){
    mount();
    new MutationObserver(mount).observe(main,{childList:true,subtree:true});
    window.addEventListener('hashchange',()=>{
      mount();
      if(/^#p\d{2}$/.test(location.hash))requestAnimationFrame(()=>mast.scrollIntoView({block:'start'}));
    });
    if(code==='PAR 103'){
      const params=new URLSearchParams(location.search);
      if(params.get('kuis')==='1'||params.get('peta')==='nyata')
        requestAnimationFrame(()=>document.querySelector(params.get('kuis')==='1'?'#kuis-p01':'#sim-nyata')?.scrollIntoView());
    }
  }
})();

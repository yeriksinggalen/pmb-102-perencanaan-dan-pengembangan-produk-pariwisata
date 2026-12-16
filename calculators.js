const int = (v)=>Number.isSafeInteger(v)&&v>=0;
export const rupiah = v=>'Rp'+Math.round(v).toLocaleString('id-ID');
const whole = x=>x.toLocaleString('id-ID');
const min = x=>whole(x)+' menit';
const percent = x=>x.toLocaleString('id-ID',{maximumFractionDigits:1})+'%';
const plain = x=>whole(x);
const field=(key,label,value,low,high,step=1)=>({key,label,value,low,high,step});

export const labs={
3:{
 title:'Coba audit 4A',
 help:'Masukkan hasil penilaian ilustratif 0–5. Nilai yang lebih kecil menunjukkan aspek yang perlu diverifikasi lebih dulu, bukan nilai mahasiswa.',
 fields:[field('attraction','Atraksi',4,0,5),field('access','Aksesibilitas',2,0,5),field('amenity','Amenitas',3,0,5),field('ancillary','Dukungan/kelembagaan',2,0,5)],
 run(v){const options=[['Atraksi',v.attraction,'verifikasi daya tarik dan kondisi aset'],['Aksesibilitas',v.access,'cek akses pejalan kaki, transportasi dan jalur alternatif'],['Amenitas',v.amenity,'cek toilet, ruang istirahat dan informasi pengunjung'],['Dukungan/kelembagaan',v.ancillary,'cek penanggung jawab, mitra dan cara menangani keluhan']];const low=Math.min(...options.map(x=>x[1]));return {lines:options.map(([k,n])=>[k,n+'/5']),note:options.filter(x=>x[1]===low).map(x=>x[2]).join('; ').replace(/^./,x=>x.toUpperCase())+'. Prioritas ini perlu diuji di lapangan.'};}
},
9:{
 title:'Susun durasi dan kapasitas itinerary',
 help:'Ubah durasi kegiatan dan batas layanan. Contoh ini memakai satu sesi dan tidak menyatakan kapasitas resmi destinasi.',
 fields:[field('activity','Durasi interpretasi (menit)',70,0,720),field('transfer','Durasi perpindahan (menit)',30,0,720),field('buffer','Jeda/cadangan (menit)',25,0,720),field('window','Waktu kunjungan tersedia (menit)',120,1,1440),field('participants','Peserta direncanakan',18,1,10000),field('site','Batas lokasi (peserta)',15,1,10000),field('guides','Pemandu tersedia',2,1,100),field('guideMax','Batas peserta per pemandu',12,1,10000),field('transport','Kursi transportasi tersedia',20,1,10000),{key:'inclusions',label:'Layanan yang termasuk dalam paket',value:'guided',options:[['guided','Interpretasi terpandu dan kunjungan lokasi'],['complete','Interpretasi, kunjungan, transportasi dan jeda makan']]}],
 run(v){const total=v.activity+v.transfer+v.buffer; const bounds=[['lokasi',v.site],['pemandu',v.guides*v.guideMax],['transportasi',v.transport]];const capacity=Math.min(...bounds.map(x=>x[1]));const binding=bounds.filter(x=>x[1]===capacity).map(x=>x[0]).join(', ');const diff=v.window-total;const extra=Math.max(0,v.participants-capacity);return {lines:[['Durasi total',min(total)],['Kapasitas maksimum per sesi',whole(capacity)+' peserta'],['Pembatas kapasitas',binding],['Sesi minimum untuk semua peserta',plain(Math.ceil(v.participants/capacity))],['Inclusions',v.inclusions==='complete'?'Interpretasi, kunjungan, transportasi dan jeda makan; jelaskan biaya tambahan.':'Interpretasi dan kunjungan; makan dan antar-jemput tidak termasuk.']],note:(diff<0?'Durasi melampaui waktu tersedia '+min(-diff)+'. ':diff===0?'Durasi tepat memenuhi waktu tersedia. ':'Sisa waktu dalam sesi '+min(diff)+'. ')+(extra?'Satu sesi tidak cukup untuk '+whole(extra)+' peserta; bagi sesi atau kurangi peserta.':'Peserta masih dalam batas kapasitas satu sesi.')};}
},
10:{
 title:'Hitung biaya, harga, dan titik impas',
 help:'Masukkan angka dengan rupiah penuh tanpa tanda pemisah ribuan. Angka awal adalah contoh paket Kota Lama, bukan tarif resmi.',
 fields:[field('fixed','Biaya tetap (Rp)',600000,0,1e12),field('variable','Biaya variabel per peserta (Rp)',75000,0,1e12),field('price','Harga jual per peserta (Rp)',150000,0,1e12),field('participants','Jumlah peserta',8,1,10000)],
 run(v){const cost=v.fixed+v.variable*v.participants;const revenue=v.price*v.participants;const profit=revenue-cost;const contribution=v.price-v.variable; const status=profit===0?'Impas':profit>0?'Surplus':'Defisit';const bep=contribution>0?String(Math.ceil(v.fixed/contribution))+' peserta':contribution===0&&v.fixed===0?'Impas pada tiap jumlah peserta':'Tidak tercapai pada harga dan biaya ini';return {lines:[['Total biaya',rupiah(cost)],['Biaya rata-rata per peserta',rupiah(cost/v.participants)],['Total pendapatan',rupiah(revenue)],[status,rupiah(Math.abs(profit))],['Kontribusi per peserta',rupiah(contribution)],['Margin dari pendapatan',revenue?percent(profit/revenue*100):'Tidak terdefinisi (pendapatan nol)'],['Markup atas total biaya',cost?percent(profit/cost*100):'Tidak terdefinisi (biaya nol)'],['Titik impas (minimal)',bep]],note:'Titik impas dibulatkan ke atas jika kontribusi per peserta positif. Margin dan markup memakai penyebut yang berbeda.'};}
},
12:{
 title:'Uji kelayakan dan respons risiko operasional',
 help:'Pilih kondisi hipotetis. Keluaran menjelaskan respons yang masuk akal, bukan keputusan resmi atau standar keselamatan setempat.',
 fields:[{key:'event',label:'Gangguan operasi',value:'closed',options:[['closed','Lokasi utama tutup'],['rain','Hujan lebat dan jalur licin'],['guide','Pemandu tidak hadir'] ]},field('participants','Peserta',18,1,10000),field('backup','Kapasitas lokasi cadangan',12,0,10000),field('guides','Pemandu yang hadir',1,0,100),field('limit','Batas per pemandu',12,1,10000),{key:'sop',label:'SOP dan kontak cadangan tersedia?',value:'yes',options:[['yes','Tersedia'],['no','Belum tersedia']]}],
 run(v){const crew=v.guides*v.limit;const available=Math.min(v.backup,crew);const recommendation=v.event==='rain'?'Hentikan perpindahan di jalur licin. Gunakan area terlindung hanya jika tersedia dan dinilai aman.':v.event==='guide'?'Konfirmasi pemandu pengganti atau kurangi kapasitas sebelum memulai.':'Konfirmasi pembukaan dan kelayakan lokasi pengganti, lalu perbarui itinerary.';const prep=v.sop==='yes'?'Aktifkan SOP; hubungi kontak cadangan dan informasikan perubahan kepada peserta.':'Tetapkan penanggung jawab dan cara komunikasi sebelum melanjutkan.';return {lines:[['Kapasitas pengawasan',whole(crew)+' peserta'],['Kapasitas skenario cadangan',whole(available)+' peserta'],['Selisih terhadap jumlah peserta',whole(Math.max(0,v.participants-available))+' peserta belum terakomodasi'],['Handoff layanan',v.event==='guide'?'Koordinator → pemandu pengganti → petugas titik kumpul':v.event==='rain'?'Pemandu → koordinator keselamatan → pengelola tempat berteduh':'Pengelola lokasi → koordinator → pemandu → peserta']],note:recommendation+' '+prep+' '+(available<v.participants?'Tunda, bagi kelompok, atau kurangi peserta hanya jika prosedur dan kondisi mendukung.':'Kapasitas mencukupi pada model, tetapi keputusan operasi tetap memerlukan pemeriksaan kondisi aktual.')};}
}
};

export function validValue(field,val){
 if(field.options)return field.options.some(([x])=>x===val);
 return int(val)&&val>=field.low&&val<=field.high;
}

Object.assign(labs,{
4:{
 title:'Pilih tahap siklus hidup produk',
 help:'Tahap di bawah adalah hipotesis untuk paket ilustratif. Bandingkan fokus keputusan dan data yang perlu diperiksa.',
 fields:[{key:'stage',label:'Tahap yang diasumsikan',value:'intro',options:[['intro','Perkenalan'],['grow','Pertumbuhan'],['mature','Kematangan'],['decline','Penurunan']]},{key:'target',label:'Target positioning',value:'study',options:[['study','Rombongan belajar'],['family','Keluarga akhir pekan']]}],
 run(v){const phase={intro:['Uji minat dan cara menyampaikan manfaat','Uji coba kecil dan alasan orang tidak memesan'],grow:['Jaga kualitas sambil mengembangkan kapasitas','Permintaan, rasio keterisian, dan keluhan'],mature:['Perkuat pembeda dan benahi titik layanan','Perbandingan pesaing, kunjungan ulang, dan margin'],decline:['Uji penyegaran atau hentikan komponen lemah','Tren permintaan, perubahan segmen, dan biaya pemulihan']}[v.stage];return {lines:[['Fokus keputusan',phase[0]],['Bukti yang diperlukan',phase[1]],['Pembeda yang akan diuji',v.target==='study'?'Tur interpretasi sejarah dengan tujuan belajar dan catatan pengamatan':'Jejak heritage dengan jeda, pilihan durasi, dan aktivitas lintas usia']],note:'Jangan menetapkan tahap dari umur produk saja. Periksa tren, persaingan, kapasitas, dan motivasi kunjungan.'};}
},
11:{
 title:'Baca konversi per tahap',
 help:'Bandingkan rasio dari jumlah orang ilustratif pada satu kanal. Isikan satu periode dan satu definisi pemesanan yang sama.',
 fields:[field('reach','Orang yang melihat promosi',100,0,1e6),field('details','Orang yang membuka rincian',28,0,1e6),field('bookings','Orang yang memesan',5,0,1e6)],
 run(v){if(v.bookings>v.details||v.details>v.reach)return {lines:[],note:'Periksa data: pada funnel ini, pemesan tidak lebih banyak daripada pembuka rincian, dan pembuka rincian tidak lebih banyak daripada yang melihat promosi.'};const rate=(a,b)=>b?percent(a/b*100):'Tidak terdefinisi (penyebut nol)';return {lines:[['Lihat → buka rincian',rate(v.details,v.reach)],['Buka rincian → pesan',rate(v.bookings,v.details)],['Lihat → pesan',rate(v.bookings,v.reach)]],note:'Jika pembukaan rincian rendah, uji pesan dan CTA. Jika orang membuka rincian tetapi tidak memesan, telusuri harga, kejelasan paket, akses, atau gesekan pemesanan.'};}
},
13:{
 title:'Lacak indikator dan penyebutnya',
 help:'Masukkan angka hipotetis untuk satu putaran uji. Respons survei dan calon pembeli menggunakan penyebut yang berbeda.',
 fields:[field('offered','Calon pembeli yang menerima tawaran',100,0,1e6),field('booked','Calon pembeli yang memesan',18,0,1e6),field('responded','Peserta yang mengisi survei',25,0,1e6),field('satisfied','Respons puas',18,0,1e6),field('revisit','Respons berniat kembali',16,0,1e6)],
 run(v){if(v.booked>v.offered||v.satisfied>v.responded||v.revisit>v.responded)return {lines:[],note:'Pembilang tidak boleh melebihi penyebut terkait. Periksa angka pemesan atau respons survei.'};const rate=(x,y)=>y?whole(x)+'/'+whole(y)+' = '+percent(x/y*100):'Tidak terdefinisi (penyebut nol)';return {lines:[['Konversi pemesanan',rate(v.booked,v.offered)],['Kepuasan responden',rate(v.satisfied,v.responded)],['Niat kunjungan ulang',rate(v.revisit,v.responded)]],note:'Catat periode pengumpulan data dan siapa yang tidak merespons. Niat kembali tidak sama dengan kunjungan ulang aktual.'};}
},
14:{
 title:'Bandingkan dua praktik heritage',
 help:'Pisahkan yang tertulis dalam sumber dari syarat transfer lokal. Angka kinerja yang sepadan tidak tersedia, jadi tidak ada peringkat keberhasilan.',
 links:[['Visit Melaka — Jonker Walk','https://visitmelaka.com.my/index.php/culture-heritagemenu/heritage'],['George Town Festival — Artisan II','https://georgetownfestival.com/programme/artisan-ii/'],['Portal Pariwisata Kota Semarang — Museum Kota Lama','https://pariwisata.semarangkota.go.id/frontend/web/index.php?id=113&r=site%2Fdaya-tarik-wisata-description']],
 fields:[{key:'focus',label:'Indikator pembanding',value:'interpretation',options:[['interpretation','Bentuk interpretasi heritage'],['coverage','Cakupan pengalaman dan syarat transfer']]}],
 run(v){const first=v.focus==='interpretation';return {lines:[['Jonker Walk, Melaka',first?'Portal resmi menampilkan koridor heritage dengan kegiatan dagang dan pasar.':'Pengalaman berbasis koridor membutuhkan koordinasi pedagang, akses, dan pengelolaan arus.'],['Artisan II, George Town',first?'Program festival memperkenalkan praktik dan keterampilan perajin.':'Format acara bertumpu pada jadwal, persetujuan perajin, dan kapasitas aktivitas.'],['Kota Lama Semarang',first?'Portal resmi mendokumentasikan Museum Kota Lama sebagai pengalaman belajar sejarah Semarang.':'Dokumentasi yang dipakai terkait satu atraksi museum; tidak mewakili kinerja seluruh kawasan.'],['Yang perlu diuji sebelum adaptasi',first?'Apakah tema cerita relevan bagi target, dapat didukung bukti, dan disetujui mitra?':'Apakah akses, kapasitas, dan mitra cukup untuk memperluas pengalaman dari museum ke rute kawasan?']],note:'Kedua sumber berbeda cakupan. Untuk menilai keberhasilan, gunakan periode dan ukuran yang sepadan, seperti kepuasan, kunjungan ulang, atau manfaat bagi komunitas.'};}
},
15:{
 title:'Rangkai rencana produk dan keputusan pilot',
 help:'Pilih pasar dan kondisi kesiapan. Hasilnya adalah contoh rancangan, bukan persetujuan atau paket yang bisa dipesan.',
 fields:[{key:'target',label:'Pasar utama',value:'schools',options:[['schools','Rombongan sekolah'],['families','Keluarga akhir pekan']]},{key:'capacity',label:'Validasi kapasitas rute dan operasi',value:'notyet',options:[['notyet','Belum diuji'],['ready','Sudah diuji pada skala kecil']]}, {key:'market',label:'Uji minat dan biaya',value:'notyet',options:[['notyet','Belum tersedia'],['ready','Ada bukti awal']] }],
 run(v){const school=v.target==='schools', ready=v.capacity==='ready'&&v.market==='ready';return {lines:[['Konsep',school?'Tur interpretasi sejarah dengan tujuan pembelajaran':'Tur heritage ramah keluarga dengan singgah fleksibel'],['Itinerary',school?'Pembuka, observasi terpandu, refleksi singkat':'Rute singkat, pilihan jeda, satu aktivitas keluarga'],['Biaya/harga',school?'Simulasikan harga kelompok dan minimum peserta':'Uji harga keluarga dan biaya tambahan per aktivitas'],['Promosi/distribusi',school?'Mitra sekolah dan informasi manfaat belajar':'Kanal langsung dengan rincian durasi, akses dan kegiatan'],['Operasi',v.capacity==='ready'?'Dokumentasikan batas peserta, SOP serta rute pengganti yang diuji.':'Uji rute, batas peserta, pembagian peran, SOP dan rute cadangan.'],['Evaluasi',v.market==='ready'?'Pantau konversi, kepuasan, biaya, dan kualitas pengalaman.':'Kumpulkan bukti minat, alasan batal, kesediaan membayar dan biaya aktual.'],['Keputusan',ready?'Lanjut pilot terbatas dengan indikator dan jadwal evaluasi.':'Tunda peluncuran; lengkapi bukti sebelum menambah jangkauan.']],note:'Setiap perubahan target, durasi atau harga harus diikuti pemeriksaan kapasitas, biaya, pesan pemasaran, dan metrik yang tepat.'};}
}
});

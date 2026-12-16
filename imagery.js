const image=(file,wikimedia,author,license,licenseLink,alt,caption)=>({
  src:'./assets/'+file+'.jpg',small:'./assets/'+file+'-small.jpg',source:'https://commons.wikimedia.org/wiki/File:'+wikimedia,author,license,licenseLink,alt,caption
});
const bysa4='https://creativecommons.org/licenses/by-sa/4.0/';
export const cover=image('kota-lama','Gereja_Blenduk_Kota-Lama_Semarang.jpg','Herusutimbul','CC BY-SA 4.0',bysa4,
 'Gereja Blenduk dengan kubah dan menara di Kota Lama Semarang.',
 'Gereja Blenduk, Kota Lama Semarang. Kawasan nyata yang menjadi latar perjalanan belajar “Jejak Heritage Kota Lama”.');
const museum=image('museum','Bagian_Dalam_Museum_Kota_Lama_Semarang.jpg','Muhamad Fahrizal Leo Pratama','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/',
 'Ruang pamer di bagian dalam Museum Kota Lama Semarang.',
 'Ruang pamer Museum Kota Lama Semarang. Foto memperlihatkan konteks tempat; tidak menunjukkan rute atau layanan dalam simulasi.');
const borobudur=image('borobudur','Borobudur_Magelang.jpg','Zaenulihsan91','CC BY-SA 4.0',bysa4,
 'Candi Borobudur di Kabupaten Magelang, Jawa Tengah.',
 'Candi Borobudur, Magelang. Contoh destinasi pembanding yang terdokumentasi; durasi, biaya, dan kapasitas simulasi bukan data operasional candi.');
const penang=image('penang','Armenian_street-penang-095807253.jpg','RaffiKojian','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/',
 'Deretan bangunan dan aktivitas jalan di Armenian Street, George Town, Penang.',
 'Armenian Street, George Town, Penang. Foto memperlihatkan suasana kawasan heritage; bukan dokumentasi kegiatan festival atau prototipe tur.');
const melaka=image('melaka','Jonker_street_malacca.jpg','ProjectManhattan','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',
 'Pemandangan koridor Jonker Street di Melaka.',
 'Jonker Street, Melaka. Salah satu konteks pembanding untuk membaca praktik heritage di tingkat kawasan; bukan gambar Kota Lama Semarang.');
export const caseImage={1:cover,2:museum,3:cover,4:penang,5:museum,6:penang,7:borobudur,9:borobudur,10:borobudur,11:cover,12:borobudur,13:cover,14:melaka,15:cover};
export const contextCaption={
 3:'Gereja Blenduk, Kota Lama Semarang. Foto membantu mengenali aset kawasan; audit 4A tetap memerlukan penelusuran akses, fasilitas, dan pengelola.',
 7:'Candi Borobudur sebagai salah satu konteks destinasi dalam program pengembangan pariwisata Indonesia. Foto bukan dokumentasi hasil program.',
 11:'Gereja Blenduk, salah satu penanda visual Kota Lama Semarang. Potret kawasan adalah konteks ilustrasi promosi, bukan hasil kampanye.',
 12:'Candi Borobudur, salah satu konteks destinasi program pengembangan pariwisata Indonesia. Foto bukan gambaran kejadian atau prosedur operasional pada simulasi.',
 13:'Kota Lama Semarang adalah lokasi usulan produk yang akan diuji. Foto ini bukan dokumentasi Scotland Visitor Survey.',
 15:'Kota Lama Semarang. Produk “Jejak Heritage Kota Lama” dalam cerita tetap merupakan usulan, bukan paket resmi yang bisa dipesan.'
};

(function(){
'use strict';
var d=document;
d.title='Faba Indonesia | Portal FABA dan Company Profile';

/* Aset berada di root repositori. */
d.querySelectorAll('img[src^="assets/"]').forEach(function(img){img.src=img.getAttribute('src').replace(/^assets\//,'');});

/* Branding konsisten. */
d.querySelectorAll('.brand-name').forEach(function(el){el.textContent='Faba Indonesia';});
d.querySelectorAll('body *').forEach(function(el){el.childNodes.forEach(function(node){if(node.nodeType===3&&node.nodeValue){node.nodeValue=node.nodeValue.replace(/TerraFaba/g,'Faba Indonesia').replace(/terrafaba\.co\.id/g,'fabaindonesia.co.id');}});});

/* Navigasi portal dan company profile. */
var nav='<li><a href="#beranda">Beranda</a></li><li><a href="#tentang">Tentang</a></li><li><a href="#portal-faba">Portal FABA</a></li><li><a href="#layanan">Solusi</a></li><li><a href="#produk">Pemanfaatan</a></li><li><a href="#sustainability">Sustainability</a></li><li><a href="#insight">Insight</a></li><li><a href="#kontak">Kontak</a></li>';
var desktopNav=d.querySelector('.nav-links');if(desktopNav)desktopNav.innerHTML=nav;
var mobileNav=d.querySelector('.mobile-drawer-links');if(mobileNav)mobileNav.innerHTML=nav;

/* Hero. */
var title=d.querySelector('.hero-title');if(title)title.innerHTML='MENGOLAH POTENSI, MEMBANGUN NEGERI<br><span>FABA — INNOVATION — SUSTAINABILITY</span>';
var desc=d.querySelector('.hero-desc');if(desc)desc.textContent='Kami percaya bahwa setiap material memiliki potensi. Melalui pengolahan dan pemanfaatan FABA secara profesional dan bertanggung jawab, kami berkomitmen mengubah potensi menjadi nilai serta menjadikannya bagian dari kemajuan industri dan pembangunan negeri.';
var cta=d.querySelector('.hero-cta-group');if(cta)cta.innerHTML='<a href="#portal-faba" class="btn btn--primary">Jelajahi Portal FABA</a><a href="#kemitraan" class="btn btn--secondary">Bermitra dengan Kami</a>';
var badge=d.querySelector('.hero-badge');if(badge)badge.innerHTML='<span class="hero-badge-dot" aria-hidden="true"></span>Portal Informasi, Solusi Industri, dan Kolaborasi FABA';

/* Hilangkan klaim angka, proyek, fasilitas, alamat, dan sertifikasi yang belum dikonfirmasi. */
var metrics=d.querySelector('.metrics-strip');if(metrics)metrics.remove();
var portfolio=d.getElementById('portofolio');if(portfolio)portfolio.remove();
var trust=d.querySelector('.hero-trust-row');if(trust)trust.innerHTML='<div class="trust-item">Informasi FABA</div><div class="trust-item">Solusi Industri</div><div class="trust-item">Ekonomi Sirkular</div>';
var floating=d.querySelector('.hero-floating-card');if(floating)floating.innerHTML='<div><div class="floating-stat-label">Fokus</div><div class="floating-stat-value floating-stat-value--accent">FABA</div></div><div><div class="floating-stat-label">Pendekatan</div><div class="floating-stat-value">Circular</div></div><div><div class="floating-stat-label">Kolaborasi</div><div class="floating-stat-value">Indonesia</div></div>';

function cards(items){return items.map(function(x){return '<article class="service-card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p><a class="btn btn--secondary btn--sm" href="'+x[2]+'">'+(x[3]||'Pelajari Lebih Lanjut')+'</a></article>';}).join('');}
function section(id,eyebrow,heading,lead,items,alt){var el=d.createElement('section');el.id=id;el.className='section'+(alt?' section--alt':'');el.innerHTML='<div class="container"><div class="section-header"><span class="eyebrow">'+eyebrow+'</span><h2 class="section-title">'+heading+'</h2><p class="section-lead">'+lead+'</p></div><div class="services-grid">'+cards(items)+'</div></div>';return el;}

var hero=d.getElementById('beranda');
if(hero){
 var about=section('tentang','Tentang Faba Indonesia','Menghubungkan Pengetahuan, Material, dan Kebutuhan Pembangunan','Faba Indonesia dikembangkan sebagai portal pengetahuan sekaligus company profile yang berfokus pada pengelolaan, pengolahan, dan pemanfaatan Fly Ash dan Bottom Ash secara bertanggung jawab.',[
  ['Portal Pengetahuan','Informasi dasar, istilah teknis, regulasi, standar, dan perkembangan pemanfaatan FABA.','#portal-faba'],
  ['Solusi Industri','Ruang informasi mengenai pengelolaan, logistik, pengolahan, pasokan material, dan dukungan teknis.','#layanan'],
  ['Ekosistem Kolaborasi','Menghubungkan penghasil FABA, pengguna material, kontraktor, akademisi, dan institusi.','#kemitraan']
 ],false);
 hero.insertAdjacentElement('afterend',about);
 var values=section('nilai-kami','Nilai Perusahaan','Profesional, Bertanggung Jawab, dan Kolaboratif','Prinsip yang menjadi dasar pengembangan informasi, solusi, dan kemitraan Faba Indonesia.',[
  ['Profesional','Mengutamakan kompetensi, mutu, proses terukur, dan komunikasi yang jelas.','#layanan'],
  ['Bertanggung Jawab','Menempatkan keselamatan, kepatuhan, kualitas, dan dampak lingkungan sebagai perhatian utama.','#sustainability'],
  ['Inovatif dan Kolaboratif','Mendorong pengembangan solusi melalui kerja sama lintas sektor.','#kemitraan']
 ],true);
 about.insertAdjacentElement('afterend',values);
 var portal=section('portal-faba','Portal FABA','Pusat Informasi FABA Indonesia','Jalur cepat untuk memahami material, tata kelola, standar, aplikasi, dan potensi FABA.',[
  ['Mengenal FABA','Memahami asal, karakteristik, serta perbedaan Fly Ash dan Bottom Ash.','#proses'],
  ['Regulasi dan Standar','Membaca ringkasan tata kelola, standar material, dan pengujian terkait.','#regulasi'],
  ['Data dan Kalkulator','Mencoba simulasi indikatif pemanfaatan material dan estimasi dampak.','#kalkulator']
 ],false);
 values.insertAdjacentElement('afterend',portal);
}

var faq=d.getElementById('faq');
if(faq){
 var sustainability=section('sustainability','Sustainability','FABA for a Circular Future','Mendorong perubahan material sisa menjadi sumber daya melalui pengelolaan, teknologi, dan kolaborasi.',[
  ['Waste to Resource','Mengembangkan cara pandang material sisa sebagai sumber daya yang memiliki fungsi dan nilai guna.','#proses'],
  ['Efisiensi Material','Pemanfaatan disesuaikan dengan karakteristik, mutu, dan kebutuhan aplikasi.','#produk'],
  ['Ekonomi Sirkular','Menghubungkan sumber material, proses pengelolaan, pengguna, proyek, dan pengetahuan.','#portal-faba']
 ],true);
 faq.insertAdjacentElement('afterend',sustainability);
 var insight=section('insight','Knowledge Center','Insight, Studi, dan Referensi FABA','Ruang pengembangan artikel edukasi, studi teknis, publikasi, berita industri, glosarium, dan materi unduhan.',[
  ['Artikel dan Insight','Topik teknologi, konstruksi, lingkungan, ESG, dan ekonomi sirkular.','#insight'],
  ['Studi dan Referensi','Materi pembelajaran dan referensi teknis yang akan dilengkapi sumber.','#regulasi'],
  ['Riset dan Publikasi','Ruang kolaborasi dokumen teknis, infografik, dan publikasi.','#kemitraan']
 ],false);
 sustainability.insertAdjacentElement('afterend',insight);
 var partnership=section('kemitraan','Kemitraan','Satu Portal, Berbagai Jalur Kolaborasi','Pilih jalur sesuai kebutuhan untuk memulai komunikasi dengan Faba Indonesia.',[
  ['Penghasil FABA','Diskusikan kebutuhan pengelolaan, pengangkutan, pengolahan, atau offtake.','#kontak','Ajukan Kerja Sama'],
  ['Pengguna Material dan Proyek','Diskusikan kebutuhan material, aplikasi, dan dukungan teknis.','#kontak','Konsultasikan Kebutuhan'],
  ['Akademisi dan Peneliti','Bangun kolaborasi pengetahuan, pengujian, riset, publikasi, dan edukasi.','#kontak','Mulai Kolaborasi']
 ],true);
 insight.insertAdjacentElement('afterend',partnership);
}

/* Ubah kontak menjadi formulir minat, tanpa alamat/nomor fiktif dan tanpa klaim pengiriman data. */
var info=d.querySelector('.contact-info-card');if(info)info.innerHTML='<span class="eyebrow" style="margin-bottom:14px">Hubungi Faba Indonesia</span><h3>Diskusikan Kebutuhan FABA Anda</h3><p>Gunakan formulir untuk menyiapkan ringkasan kebutuhan. Sebelum kanal penerimaan resmi diaktifkan, data tidak dikirim ke server.</p><div class="contact-detail-list"><div class="contact-detail-item"><div><strong>Penghasil FABA</strong><span>Pengelolaan, logistik, pemrosesan, dan offtake.</span></div></div><div class="contact-detail-item"><div><strong>Pengguna Material</strong><span>Kebutuhan aplikasi, material, dan dukungan teknis.</span></div></div><div class="contact-detail-item"><div><strong>Kolaborasi</strong><span>Riset, pengujian, publikasi, dan edukasi.</span></div></div></div>';
var form=d.getElementById('rfqForm');if(form){form.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();var required=['fullName','companyName','email','phone','partnerType'];var missing=required.some(function(id){var x=d.getElementById(id);return !x||!x.value.trim();});var banner=d.getElementById('formSuccessBanner');if(!banner)return;banner.classList.add('is-visible');if(missing){banner.innerHTML='<strong>Data belum lengkap.</strong> Isi semua kolom wajib untuk menyiapkan ringkasan kebutuhan.';}else{banner.innerHTML='<strong>Ringkasan siap.</strong> Formulir saat ini masih mode pratinjau dan belum mengirim data. Kanal penerimaan resmi perlu dihubungkan sebelum publikasi penuh.';}},true);}

var footer=d.querySelector('.footer-brand-desc');if(footer)footer.textContent='Portal informasi FABA dan company profile yang menghubungkan pengetahuan, solusi industri, pemanfaatan material, sustainability, dan kemitraan.';

/* Catatan transparansi untuk data teknis dan kalkulator. */
var calc=d.getElementById('kalkulator');if(calc){var note=calc.querySelector('.calc-disclaimer');if(note)note.textContent='*Simulasi indikatif untuk eksplorasi awal, bukan rekomendasi teknis atau pernyataan kinerja. Hasil aktual harus ditentukan melalui karakterisasi material, desain campuran, pengujian, dan verifikasi profesional.';}
})();

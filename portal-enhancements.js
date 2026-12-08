(function(){
'use strict';
var d=document;
d.title='Faba Indonesia | Pusat Informasi Fly Ash dan Bottom Ash';
d.querySelectorAll('img[src^="assets/"]').forEach(function(img){img.src=img.getAttribute('src').replace(/^assets\//,'');});
d.querySelectorAll('.brand-name').forEach(function(el){el.textContent='Faba Indonesia';});

var nav='<li><a href="#beranda">Beranda</a></li><li><a href="#apa-itu-faba">Apa Itu FABA</a></li><li><a href="#perbandingan-faba">Fly Ash vs Bottom Ash</a></li><li><a href="#karakterisasi">Karakterisasi</a></li><li><a href="#regulasi">Regulasi</a></li><li><a href="#produk">Pemanfaatan</a></li><li><a href="#riset-indonesia">Riset Indonesia</a></li><li><a href="#faq">FAQ</a></li><li><a href="#company-profile">Company Profile ↗</a></li>';
var desktop=d.querySelector('.nav-links');if(desktop)desktop.innerHTML=nav;
var mobile=d.querySelector('.mobile-drawer-links');if(mobile)mobile.innerHTML=nav;

var title=d.querySelector('.hero-title');if(title)title.innerHTML='PUSAT INFORMASI <span>FLY ASH &amp; BOTTOM ASH</span> INDONESIA';
var desc=d.querySelector('.hero-desc');if(desc)desc.textContent='Memahami FABA dari definisi, karakter material, regulasi, standar, pemanfaatan, hingga perkembangan riset Indonesia.';
var cta=d.querySelector('.hero-cta-group');if(cta)cta.innerHTML='<a href="#apa-itu-faba" class="btn btn--primary">Mulai Mengenal FABA</a><a href="#riset-indonesia" class="btn btn--secondary">Jelajahi Riset</a>';
var badge=d.querySelector('.hero-badge');if(badge)badge.innerHTML='<span class="hero-badge-dot" aria-hidden="true"></span>Portal Pengetahuan FABA Indonesia';
var metrics=d.querySelector('.metrics-strip');if(metrics)metrics.remove();
var portfolio=d.getElementById('portofolio');if(portfolio)portfolio.remove();

function card(title,text){return '<article class="service-card"><h3>'+title+'</h3><p>'+text+'</p></article>';}
function section(id,eyebrow,heading,lead,html,alt){var el=d.createElement('section');el.id=id;el.className='section'+(alt?' section--alt':'');el.innerHTML='<div class="container"><div class="section-header"><span class="eyebrow">'+eyebrow+'</span><h2 class="section-title">'+heading+'</h2><p class="section-lead">'+lead+'</p></div>'+html+'</div>';return el;}

var hero=d.getElementById('beranda');
if(hero){
 var intro=section('apa-itu-faba','Fondasi Pengetahuan','Apa Itu FABA?','FABA adalah singkatan dari Fly Ash dan Bottom Ash, dua fraksi material sisa proses pembakaran batubara. Karakter FABA dapat berbeda karena sumber batubara, teknologi pembakaran, operasi, pengumpulan, dan penyimpanan.','<div class="services-grid">'+card('Fly Ash','Fraksi yang lebih halus, terbawa aliran gas pembakaran, lalu ditangkap oleh sistem pengendali partikulat.')+card('Bottom Ash','Fraksi yang lebih berat dan terkumpul pada bagian bawah sistem pembakaran.')+card('Bukan Material Seragam','Nama FABA saja belum cukup untuk menentukan mutu atau kesesuaian aplikasi. Karakterisasi tetap diperlukan.')+'</div>',false);
 hero.insertAdjacentElement('afterend',intro);
 var compare=section('perbandingan-faba','Perbandingan Material','Fly Ash vs Bottom Ash','Keduanya berasal dari proses pembakaran batubara, tetapi berbeda dalam posisi pengumpulan, bentuk fisik, karakterisasi, dan potensi pemanfaatan.','<div class="spec-table-wrap"><table class="spec-table"><thead><tr><th>Aspek</th><th>Fly Ash</th><th>Bottom Ash</th></tr></thead><tbody><tr><td>Istilah</td><td>Abu terbang</td><td>Abu dasar</td></tr><tr><td>Posisi</td><td>Terbawa gas lalu ditangkap</td><td>Terkumpul di dasar sistem</td></tr><tr><td>Bentuk umum</td><td>Lebih halus</td><td>Lebih kasar dan berbutir</td></tr><tr><td>Fokus uji</td><td>Kimia, kehalusan, LOI, mineralogi, reaktivitas</td><td>Gradasi, absorpsi, bentuk partikel, kimia dan lingkungan</td></tr><tr><td>Potensi</td><td>Pozolan, beton, semen, geopolymer</td><td>Agregat, pengisi, material jalan dan stabilisasi</td></tr></tbody></table></div>',true);
 intro.insertAdjacentElement('afterend',compare);
 var characterization=section('karakterisasi','Material Science','Mengapa FABA Perlu Dikarakterisasi?','Fly Ash dan Bottom Ash dari sumber berbeda, bahkan batch berbeda, dapat memberikan karakter serta performa berbeda.','<div class="services-grid">'+card('Komposisi Kimia','XRF membantu mengidentifikasi oksida utama seperti SiO₂, Al₂O₃, Fe₂O₃, dan CaO.')+card('Fase dan Mineralogi','XRD membantu membaca fase kristalin dan amorf pada material.')+card('Sifat Fisik','Kehalusan, distribusi ukuran, berat jenis, luas permukaan, dan LOI ikut memengaruhi perilaku material.')+'</div>',false);
 compare.insertAdjacentElement('afterend',characterization);
}

var faq=d.getElementById('faq');
if(faq){
 var research=section('riset-indonesia','Knowledge Center','Riset FABA Indonesia','Portal menghubungkan regulasi, standar, karakterisasi, mix design penelitian, dan hasil pengujian tanpa mengubahnya menjadi resep universal.','<div class="services-grid">'+card('Djwantoro Hardjito','Pengembangan Fly Ash-based geopolymer concrete, alkaline activator, mix design, sifat mekanik, curing, dan aplikasi struktural.')+card('Januarti Jaya Ekaputri','Karakterisasi Fly Ash Indonesia, geopolymer, material lokal, TCLP, regulasi, dan pemanfaatan.')+card('Triwulan dan Kolaborator','Karakter fisik-kimia Fly Ash Indonesia, variasi antar-PLTU, setting time, strength, dan mix design.')+'</div><div class="catalog-showcase" style="margin-top:24px"><div class="catalog-showcase-body"><h3>Contoh Data Mix Design Penelitian</h3><p>Salah satu seri Hardjito dkk. menggunakan sekitar 408 kg Fly Ash Class F, 103 kg sodium silicate solution, 41 kg sodium hydroxide solution, 6–8 kg superplasticizer, dan sekitar 1.848 kg agregat gabungan per m³. Penelitian Ekaputri, Triwulan, dan kolaborator mengevaluasi Fly Ash Jawa Power Paiton dengan NaOH 8M–10M dan rasio Na₂SiO₃/NaOH 0,5–2,5. Semua angka ditampilkan sebagai data eksperimen, bukan formula produksi.</p><a class="btn btn--secondary btn--sm" href="CONTENT_FABA.md">Buka Basis Konten</a></div></div>',true);
 faq.insertAdjacentElement('beforebegin',research);
}

var about=d.getElementById('tentang');if(about)about.remove();
var values=d.getElementById('nilai-kami');if(values)values.remove();
var sustainability=d.getElementById('sustainability');if(sustainability) sustainability.remove();
var partnership=d.getElementById('kemitraan');if(partnership)partnership.remove();
var info=d.querySelector('.contact-info-card');if(info)info.innerHTML='<span class="eyebrow">Company Profile</span><h3 id="company-profile">Company Profile Dipisahkan dari Portal</h3><p>Portal utama berfokus pada pengetahuan FABA. Tautan company profile dapat diarahkan ke halaman terpisah setelah alamatnya ditentukan.</p>';
var footer=d.querySelector('.footer-brand-desc');if(footer)footer.textContent='Portal pengetahuan Fly Ash dan Bottom Ash Indonesia: definisi, karakterisasi, regulasi, standar, pemanfaatan, dan riset.';
})();

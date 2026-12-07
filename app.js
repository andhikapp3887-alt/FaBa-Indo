/* ==========================================================================
   PT TerraFaba Nusantara — Interactive UI, Calculator & Product Specs
   ========================================================================== */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Sticky Header & Mobile Drawer
  // --------------------------------------------------------------------------
  const siteHeader = document.getElementById("siteHeader");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function handleHeaderScroll() {
    if (window.scrollY > 18) {
      siteHeader.classList.add("is-scrolled");
    } else {
      siteHeader.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --------------------------------------------------------------------------
  // 1b. Hero Auto-Slider (Slide every 5 seconds)
  // --------------------------------------------------------------------------
  const heroSliderTrack = document.getElementById("heroSliderTrack");
  const heroSliderDots = document.querySelectorAll(".hero-slider-dot");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");
  const heroSlideCaption = document.getElementById("heroSlideCaption");

  const heroCaptions = [
    "01 / Silo Hub & Armada Tangki Pneumatik",
    "02 / Pabrik Pracetak & Paving FABA",
    "03 / Infrastruktur Jalan & Pelabuhan K-400",
  ];

  if (heroSliderTrack && heroSliderDots.length > 0) {
    const totalSlides = heroSliderDots.length;
    const SLIDE_INTERVAL_MS = 5000;
    let currentSlide = 0;
    let slideTimer = null;

    function goToSlide(index) {
      currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
      heroSliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      if (heroSlideCaption && heroCaptions[currentSlide]) {
        heroSlideCaption.textContent = heroCaptions[currentSlide];
      }

      heroSliderDots.forEach((dot, idx) => {
        const active = idx === currentSlide;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    }

    function resetSlideTimer() {
      if (slideTimer) clearInterval(slideTimer);
      slideTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, SLIDE_INTERVAL_MS);
    }

    heroSliderDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide));
        resetSlideTimer();
      });
    });

    if (heroPrevBtn) {
      heroPrevBtn.addEventListener("click", () => {
        goToSlide(currentSlide - 1);
        resetSlideTimer();
      });
    }

    if (heroNextBtn) {
      heroNextBtn.addEventListener("click", () => {
        goToSlide(currentSlide + 1);
        resetSlideTimer();
      });
    }

    goToSlide(0);
    resetSlideTimer();
  }

  // --------------------------------------------------------------------------
  // 2. Circular Economy Interactive Process Stepper
  // --------------------------------------------------------------------------
  const processSteps = [
    {
      code: "TAHAP 01 — KARAKTERISASI MATERIAL",
      title: "Validasi Mutu Kimia & Kepatuhan Baku Mutu Lingkungan",
      desc: "Sebelum diangkut dan dimanfaatkan, tim QC kami mengambil sampel representatif dari electrostatic precipitator (ESP) maupun bottom ash hopper untuk memastikan konsistensi sifat pozzolanik dan keamanan lingkungan.",
      checklist: [
        "Uji komposisi oksida (SiO₂, Al₂O₃, Fe₂O₃, CaO) menggunakan XRF terkalibrasi",
        "Pengujian Loss on Ignition (LOI < 6%) dan kehalusan lolos ayakan #325",
        "Uji TCLP & LD50 bersama laboratorium terakreditasi KAN untuk status Non-B3",
      ],
      kpi1Label: "Standar Acuan",
      kpi1Val: "SNI 2460 & ASTM C618",
      kpi2Label: "Penerbitan CoA",
      kpi2Val: "< 24 Jam per Batch",
    },
    {
      code: "TAHAP 02 — LOGISTIK TERTUTUP & SILO HUB",
      title: "Evakuasi Tanpa Debu dari Pembangkit ke Fasilitas Penyangga",
      desc: "Operasi penjemputan terjadwal 24/7 memastikan silo PLTU dan area ash yard industri tidak mengalami penumpukan berlebih, menggunakan sistem loading pneumatik kedap udara.",
      checklist: [
        "Armada truk tangki hi-blow bertekanan khusus Fly Ash kering",
        "Dump truck berpenutup terpal hidrolik & wheel-wash untuk Bottom Ash",
        "Silo hub penyangga berkapasitas 18.000 ton dengan filter debu baghouse",
      ],
      kpi1Label: "Emisi Debu Pemuatan",
      kpi1Val: "0 Kebocoran (Closed Loop)",
      kpi2Label: "Pemantauan Armada",
      kpi2Val: "GPS & Timbangan Digital",
    },
    {
      code: "TAHAP 03 — BENEFISIASI & MANUFAKTUR",
      title: "Klasifikasi Partikel & Produksi Material Konstruksi Hijau",
      desc: "FABA diolah menjadi bahan baku pozzolan siap campur maupun dicetak menjadi produk konstruksi bermutu tinggi melalui proses vibro-compaction dan curing terkontrol.",
      checklist: [
        "Air classifier untuk memisahkan Fly Ash fraksi ultra-halus",
        "Pengayakan dan pencucian Bottom Ash menjadi agregat ringan terkontrol",
        "Lini cetak otomatis paving block, batako, U-ditch, hingga tetrapod pesisir",
      ],
      kpi1Label: "Rentang Substitusi",
      kpi1Val: "25% – 85% Konten FABA",
      kpi2Label: "Kuat Tekan Puncak",
      kpi2Val: "Hingga Mutu K-450",
    },
    {
      code: "TAHAP 04 — DISTRIBUSI & PELAPORAN KLHK",
      title: "Penyerahan ke Proyek Nasional & Pelaporan Neraca Digital",
      desc: "Setiap ton material yang dimanfaatkan tercatat dalam sistem manifest elektronik sehingga perusahaan penghasil memperoleh bukti serah terima sah untuk audit lingkungan.",
      checklist: [
        "Pengiriman tepat waktu ke batching plant ready-mix & proyek infrastruktur",
        "Sertifikat Analisis (CoA) dan lembar keselamatan material (MSDS) di setiap pengiriman",
        "Laporan neraca pemanfaatan bulanan mendukung PROPER Biru, Hijau, & Emas",
      ],
      kpi1Label: "Keterlacakan Data",
      kpi1Val: "100% Manifest Digital",
      kpi2Label: "Rasio Penyerapan",
      kpi2Val: "96,4% Termanfaatkan",
    },
  ];

  const processTabButtons = document.querySelectorAll(".process-tab");
  const processCode = document.getElementById("processCode");
  const processTitle = document.getElementById("processTitle");
  const processDesc = document.getElementById("processDesc");
  const processChecklist = document.getElementById("processChecklist");
  const processKpi1Label = document.getElementById("processKpi1Label");
  const processKpi1Val = document.getElementById("processKpi1Val");
  const processKpi2Label = document.getElementById("processKpi2Label");
  const processKpi2Val = document.getElementById("processKpi2Val");

  const checkSvg =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>';

  processTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.step);
      const data = processSteps[idx];
      if (!data) return;

      processTabButtons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      processCode.textContent = data.code;
      processTitle.textContent = data.title;
      processDesc.textContent = data.desc;
      processChecklist.innerHTML = data.checklist
        .map((line) => `<li>${checkSvg}${line}</li>`)
        .join("");
      processKpi1Label.textContent = data.kpi1Label;
      processKpi1Val.textContent = data.kpi1Val;
      processKpi2Label.textContent = data.kpi2Label;
      processKpi2Val.textContent = data.kpi2Val;
    });
  });

  // --------------------------------------------------------------------------
  // 3. Regulation & Product Catalog Filtering + Detail Modal
  // --------------------------------------------------------------------------
  const regFilterBtns = document.querySelectorAll(".reg-filter-btn");
  const regCards = document.querySelectorAll(".reg-card");

  regFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.regFilter;
      regFilterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      regCards.forEach((card) => {
        const category = card.dataset.regCategory;
        if (filter === "all" || category === filter) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  const filterBtns = document.querySelectorAll(".filter-btn:not(.reg-filter-btn)");
  const productCards = document.querySelectorAll(".product-card:not(.reg-card)");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      productCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === "all" || category === filter) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  const regulationCatalog = {
    pp22: {
      category: "REGULASI NASIONAL • PP NO. 22 TAHUN 2021",
      title: "PP No. 22 Tahun 2021 (Pengelolaan Limbah Non-B3)",
      desc: "Mengatur penyelenggaraan perlindungan dan pengelolaan lingkungan hidup, termasuk penetapan FABA dari kegiatan pembangkitan listrik dan industri dengan teknologi boiler yang memenuhi baku mutu sebagai Limbah Non-B3 Terdaftar.",
      specs: [
        ["Status Material", "Limbah Non-B3 Terdaftar (Kode N106 / N107)"],
        ["Persetujuan Teknis", "Wajib Rincian Teknis (Rintek) Non-B3"],
        ["Sumber Tercakup", "PLTU & boiler pulverized coal / stoker"],
        ["Kewajiban Utama", "Penyimpanan aman, cegah debu, pemanfaatan"],
        ["Dukungan TerraFaba", "Audit sumber & penyusunan neraca Rintek"],
      ],
    },
    permenlhk19: {
      category: "REGULASI KLHK • PERMEN LHK NO. 19 TAHUN 2021",
      title: "Permen LHK No. 19 Tahun 2021",
      desc: "Pedoman teknis tata cara pengelolaan Limbah Non-B3 dari tahap pengurangan, penyimpanan sementara di TPS/silo tertutup, pengangkutan, pemanfaatan sebagai substitusi bahan baku/konstruksi, hingga pelaporan.",
      specs: [
        ["Tata Cara Simpan", "Silo kedap debu / ash yard dengan saluran lindi"],
        ["Tata Cara Angkut", "Armada tertutup bebas ceceran & debu"],
        ["Skema Pemanfaatan", "Substitusi semen, beton, jalan, reklamasi"],
        ["Pelaporan Resmi", "Laporan pengelolaan berkala ke instansi KLHK"],
        ["Dukungan TerraFaba", "Operasi TPS, armada hi-blow, & manifest digital"],
      ],
    },
    sni2460: {
      category: "STANDAR KONSTRUKSI • SNI 2460:2014 & ASTM C618",
      title: "SNI 2460:2014 & ASTM C618",
      desc: "Standar mutu untuk penggunaan Fly Ash (abu terbang batubara) Kelas F maupun Kelas C sebagai bahan pozzolanik dan mineral pengisi pada campuran beton struktural maupun produk berbasis semen.",
      specs: [
        ["Total Oksida Kelas F", "SiO₂ + Al₂O₃ + Fe₂O₃ ≥ 70%"],
        ["Total Oksida Kelas C", "SiO₂ + Al₂O₃ + Fe₂O₃ ≥ 50%"],
        ["Loss on Ignition (LOI)", "Maksimal 6,0%"],
        ["Kehalusan Lolos #325", "Minimal 66% – 75% sesuai aplikasi"],
        ["Indeks Aktivitas Kuat", "≥ 75% pada umur 7 atau 28 hari"],
      ],
    },
    sni0691: {
      category: "STANDAR PRODUK PRACETAK • SNI 03-0691 & SNI 03-0349",
      title: "SNI 03-0691-1996 & SNI 03-0349-1989",
      desc: "Acuan standar nasional untuk produk bata beton (paving block) dan bata beton pasangan dinding (batako) yang diproduksi menggunakan campuran Fly Ash dan agregat Bottom Ash.",
      specs: [
        ["Paving Mutu A (Jalan Berat)", "Kuat tekan rata-rata 40 MPa (K-400)"],
        ["Paving Mutu B (Parkir/Kawasan)", "Kuat tekan rata-rata 20 MPa (K-200)"],
        ["Penyerapan Air Mutu A", "Maksimal 3%"],
        ["Batako Pejal / Berongga", "Mutu I–IV sesuai SNI 03-0349"],
        ["Pengujian Mutu", "Uji tekan & aus per batch produksi"],
      ],
    },
    tclp: {
      category: "UJI LINGKUNGAN • AKREDITASI KAN",
      title: "Uji Karakteristik TCLP & Toksikologi LD50",
      desc: "Pengujian laboratorium terakreditasi KAN untuk memastikan konsentrasi pelindian logam berat (As, Ba, Cd, Cr, Pb, Hg, Se) pada FABA maupun produk turunannya aman bagi tanah dan air tanah.",
      specs: [
        ["Metode Ekstraksi", "Toxicity Characteristic Leaching Procedure"],
        ["Parameter Logam Berat", "Sesuai Lampiran Baku Mutu PP 22/2021"],
        ["Sertifikasi Laboratorium", "Terakreditasi Komite Akreditasi Nasional (KAN)"],
        ["Frekuensi Pengujian", "Berkala & setiap perubahan sumber batubara"],
        ["Dokumen Output", "Laporan Hasil Uji (LHU) & CoA batch"],
      ],
    },
    proper: {
      category: "TATA KELOLA & AUDIT • PROPER KLHK",
      title: "Pelaporan Manifest Digital & PROPER KLHK",
      desc: "Integrasi data penimbangan, GPS armada, dan serah terima ke pengguna akhir (off-taker) yang menghasilkan laporan neraca massa FABA siap audit untuk penilaian kinerja lingkungan perusahaan.",
      specs: [
        ["Keterlacakan Ritase", "Tiket timbang digital & bukti serah terima"],
        ["Target PROPER", "Mendukung kategori Biru, Hijau, & Emas"],
        ["Pelaporan Karbon", "Perhitungan reduksi emisi Scope 3 (tCO₂e)"],
        ["Audit Trail", "Arsip digital neraca massa bulanan & tahunan"],
        ["Kapasitas Layanan", "Untuk PLTU utilitas & boiler industri"],
      ],
    },
  };

  const productCatalog = {
    pozzoash: {
      category: "KONSTRUKSI & BETON • FLY ASH CURAH",
      title: "PozzoAsh® Kelas F & Kelas C",
      desc: "Fly Ash pozzolanik berbutir halus untuk pengganti sebagian semen Portland (15%–35%) guna meningkatkan workability beton, menurunkan panas hidrasi, serta meningkatkan ketahanan jangka panjang.",
      specs: [
        ["Standar Mutu", "SNI 2460:2014 & ASTM C618"],
        ["Kehalusan (#325 / 45 µm)", "Lolos ≥ 75% (Tertahan < 25%)"],
        ["Loss on Ignition (LOI)", "< 5,0%"],
        ["Indeks Aktivitas Pozzolan", "≥ 85% pada umur 28 hari"],
        ["Kemasan & Pengiriman", "Hi-Blow Tanker / Jumbo Bag 1 Ton"],
      ],
    },
    terrapave: {
      category: "PRODUK PRACETAK • PERKERASAN BERAT",
      title: "TerraPave® Heavy-Duty Paving",
      desc: "Paving block presisi berbahan FABA 40% yang dipadatkan dengan teknologi vibro-hydraulic tekanan tinggi untuk beban gandar kontainer, pelabuhan, maupun akses kawasan industri.",
      specs: [
        ["Standar Mutu", "SNI 03-0691-1996 (Mutu A & B)"],
        ["Kuat Tekan Rata-Rata", "300 – 400 kg/cm² (K-300 s/d K-400)"],
        ["Ketebalan Tersedia", "6 cm, 8 cm, dan 10 cm"],
        ["Penyerapan Air Maksimum", "< 4,5%"],
        ["Pilihan Profil", "Bata, Trihex, Heksagonal, Grassblock"],
      ],
    },
    geocast: {
      category: "BETON STRUKTURAL • PRACETAK",
      title: "GeoCast® Precast & Tetrapod",
      desc: "Elemen pracetak dan beton geopolimer berbasis FABA hingga 65% yang dirancang tahan terhadap korosi lingkungan laut, sulfat tanah gambut, dan beban saluran drainase berat.",
      specs: [
        ["Kuat Tekan Rencana", "K-350 hingga K-450"],
        ["Kandungan FABA", "45% – 65% dari total binder"],
        ["Penurunan Emisi CO₂", "38% – 48% vs beton OPC konvensional"],
        ["Varian Produk", "U-Ditch, Box Culvert, Kanstin, Tetrapod"],
        ["Sertifikasi Batch", "CoA Kuat Tekan & Uji TCLP"],
      ],
    },
    terrabase: {
      category: "INFRASTRUKTUR JALAN • STABILISASI",
      title: "TerraBase® Sub-Base & Stabilisasi",
      desc: "Material pondasi jalan (Cement/Lime Treated Sub-Base) berbahan campuran Bottom Ash terayak dan Fly Ash untuk menggantikan batu pecah konvensional dan menstabilkan tanah ekspansif.",
      specs: [
        ["Komposisi FABA", "65% – 75% (Bottom Ash + Fly Ash)"],
        ["California Bearing Ratio (CBR)", "≥ 80% pada perendaman 7 hari"],
        ["Unconfined Compressive Strength", "2,5 – 4,2 MPa (7 hari)"],
        ["Kepadatan Kering Maksimum", "1,65 – 1,85 ton/m³"],
        ["Aplikasi Utama", "Jalan Akses Industri, Hauling, Subgrade Tol"],
      ],
    },
    ecobrick: {
      category: "DINDING MODULAR • BANGUNAN HIJAU",
      title: "EcoBrick® Batako Presisi",
      desc: "Batako pejal dan berongga ramah lingkungan dengan dimensi presisi yang mengurangi kebutuhan plesteran serta mempercepat produktivitas pasangan dinding proyek komersial.",
      specs: [
        ["Standar Acuan", "SNI 03-0349-1989"],
        ["Kuat Tekan", "K-125 s/d K-175"],
        ["Kandungan FABA", "50% Fly Ash & Bottom Ash halus"],
        ["Dimensi Standar", "40 × 20 × 10 cm / 40 × 20 × 15 cm"],
        ["Ketahanan Api & Suara", "Tinggi (Densitas seragam)"],
      ],
    },
    minefill: {
      category: "LINGKUNGAN & REKLAMASI • CLSM",
      title: "MineFill® CLSM & Penetral Asam",
      desc: "Controlled Low-Strength Material (beton alir pengisi rongga) dan media reklamasi lahan bekas tambang yang memanfaatkan sifat alkali FABA untuk membantu menaikkan pH tanah asam.",
      specs: [
        ["Kandungan FABA", "75% – 85%"],
        ["Sifat Aliran (Slump Flow)", "Self-leveling (tanpa pemadatan mekanis)"],
        ["Kuat Tekan Terkendali", "0,8 – 2,0 MPa (mudah digali ulang jika perlu)"],
        ["Fungsi Lingkungan", "Buffering pH & enkapsulasi rongga stabil"],
        ["Kepatuhan", "Memenuhi uji TCLP & Permen LHK No. 19/2021"],
      ],
    },
  };

  const specModal = document.getElementById("specModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalSpecList = document.getElementById("modalSpecList");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalDismissBtn = document.getElementById("modalDismissBtn");
  const modalOrderBtn = document.getElementById("modalOrderBtn");
  const rfqNotesInput = document.getElementById("notes");

  let activeModalItemTitle = "";
  let activeModalType = "product";

  function openDetailModal(catalog, key, type) {
    const item = catalog[key];
    if (!item) return;

    activeModalItemTitle = item.title;
    activeModalType = type;
    modalCategory.textContent = item.category;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalSpecList.innerHTML = item.specs
      .map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`)
      .join("");

    if (modalOrderBtn) {
      modalOrderBtn.textContent =
        type === "regulation" ? "Konsultasi Kepatuhan Regulasi" : "Minta Penawaran Produk Ini";
    }

    specModal.classList.add("is-open");
    specModal.setAttribute("aria-hidden", "false");
  }

  function closeSpecModal() {
    specModal.classList.remove("is-open");
    specModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".open-spec-btn").forEach((btn) => {
    btn.addEventListener("click", () => openDetailModal(productCatalog, btn.dataset.product, "product"));
  });

  document.querySelectorAll(".open-reg-btn").forEach((btn) => {
    btn.addEventListener("click", () => openDetailModal(regulationCatalog, btn.dataset.reg, "regulation"));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeSpecModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener("click", closeSpecModal);
  if (specModal) {
    specModal.addEventListener("click", (e) => {
      if (e.target === specModal) closeSpecModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && specModal.classList.contains("is-open")) {
      closeSpecModal();
    }
  });

  if (modalOrderBtn) {
    modalOrderBtn.addEventListener("click", () => {
      closeSpecModal();
      if (rfqNotesInput && activeModalItemTitle) {
        rfqNotesInput.value =
          activeModalType === "regulation"
            ? `Ingin berkonsultasi mengenai pemenuhan regulasi: ${activeModalItemTitle}.`
            : `Tertarik meminta penawaran harga dan spesifikasi untuk produk: ${activeModalItemTitle}.`;
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. Interactive FABA & CO2 Impact Calculator
  // --------------------------------------------------------------------------
  const calcAshType = document.getElementById("calcAshType");
  const calcVolume = document.getElementById("calcVolume");
  const calcVolumeDisplay = document.getElementById("calcVolumeDisplay");
  const calcAppBtns = document.querySelectorAll("#calcAppGroup .calc-radio-btn");

  const outCo2Yearly = document.getElementById("outCo2Yearly");
  const outCo2Monthly = document.getElementById("outCo2Monthly");
  const outCementSaved = document.getElementById("outCementSaved");
  const outProductLabel = document.getElementById("outProductLabel");
  const outProductVolume = document.getElementById("outProductVolume");
  const outProductSub = document.getElementById("outProductSub");
  const outLandSaved = document.getElementById("outLandSaved");
  const outTreesEquiv = document.getElementById("outTreesEquiv");
  const outDiversionRate = document.getElementById("outDiversionRate");
  const outDiversionBar = document.getElementById("outDiversionBar");

  let selectedApp = "readymix";

  const idFormatter = new Intl.NumberFormat("id-ID");

  function updateCalculator() {
    const volumeTon = Number(calcVolume.value);
    const ashType = calcAshType.value;

    calcVolumeDisplay.textContent = `${idFormatter.format(volumeTon)} Ton / Bln`;

    // Ash type multiplier for cementitious replacement efficiency
    let ashFactor = 0.85; // Fly Ash high pozzolanic efficiency
    let diversionPct = 96;
    if (ashType === "blended") {
      ashFactor = 0.72;
      diversionPct = 94;
    } else if (ashType === "bottomash") {
      ashFactor = 0.45; // Primarily aggregate replacement + partial binder energy saving
      diversionPct = 91;
    }

    // Cement saved (ton/month) & CO2 avoided (~0.82 tCO2e per ton clinker cement replaced)
    let cementSavedMonthly = Math.round(volumeTon * ashFactor);
    if (selectedApp === "roadbase") {
      cementSavedMonthly = Math.round(volumeTon * ashFactor * 0.65);
    }

    const co2Monthly = Math.round(cementSavedMonthly * 0.82 + volumeTon * 0.04);
    const co2Yearly = co2Monthly * 12;
    const landSavedM3 = Math.round(volumeTon / 1.4); // ~1.4 ton/m3 bulk density
    const treesEquiv = Math.round((co2Yearly * 1000) / 22); // ~22 kg CO2 absorbed/tree/year

    // Product output estimate depending on selected application
    let prodLabel = "Output Beton Siap Pakai";
    let prodValue = "";
    let prodSub = "Dengan substitusi 25% Fly Ash";

    if (selectedApp === "readymix") {
      // ~90 kg Fly Ash per m3 ready-mix concrete (25% of 360 kg binder)
      const cubicMeters = Math.round((volumeTon * 1000) / 90);
      prodLabel = "Output Beton Ready-Mix";
      prodValue = `${idFormatter.format(cubicMeters)} m³`;
      prodSub = "Estimasi dosis 90 kg FABA / m³ beton";
    } else if (selectedApp === "paving") {
      // ~1.4 kg FABA per paving block unit (avg 3.5 kg unit at 40% FABA)
      const units = Math.round((volumeTon * 1000) / 1.4);
      prodLabel = "Output Paving Block K-350";
      prodValue = `${idFormatter.format(Math.round(units / 1000))}rb Pcs`;
      prodSub = "Setara ±" + idFormatter.format(Math.round(units / 44)) + " m² area perkerasan";
    } else {
      // ~1.1 ton FABA per m3 compacted road sub-base; 1 km x 7m x 0.25m = 1,750 m3
      const subbaseM3 = Math.round(volumeTon / 1.1);
      const kmRoad = (subbaseM3 / 1750).toFixed(1).replace(".", ",");
      prodLabel = "Output Sub-Base Jalan";
      prodValue = `${idFormatter.format(subbaseM3)} m³`;
      prodSub = `Setara ±${kmRoad} km jalan lebar 7m (tebal 25 cm)`;
    }

    outCo2Yearly.textContent = `${idFormatter.format(co2Yearly)} tCO₂e`;
    outCo2Monthly.textContent = `${idFormatter.format(co2Monthly)} tCO₂e / bulan`;
    outCementSaved.textContent = `${idFormatter.format(cementSavedMonthly)} Ton/Bln`;
    outProductLabel.textContent = prodLabel;
    outProductVolume.textContent = prodValue;
    outProductSub.textContent = prodSub;
    outLandSaved.textContent = `${idFormatter.format(landSavedM3)} m³/Bln`;
    outTreesEquiv.textContent = `Setara serapan ~${idFormatter.format(treesEquiv)} pohon/thn`;
    outDiversionRate.textContent = `${diversionPct}% Terserap`;
    outDiversionBar.style.width = `${diversionPct}%`;
  }

  calcAshType.addEventListener("change", updateCalculator);
  calcVolume.addEventListener("input", updateCalculator);

  calcAppBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      calcAppBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedApp = btn.dataset.app;
      updateCalculator();
    });
  });

  updateCalculator();

  // --------------------------------------------------------------------------
  // 5. FAQ Accordion
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-trigger");
        const otherPanel = other.querySelector(".faq-panel");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  // --------------------------------------------------------------------------
  // 6. RFQ / Partnership Form Validation & Confirmation
  // --------------------------------------------------------------------------
  const rfqForm = document.getElementById("rfqForm");
  const formSuccessBanner = document.getElementById("formSuccessBanner");

  if (rfqForm && formSuccessBanner) {
    rfqForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const companyName = document.getElementById("companyName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const partnerType = document.getElementById("partnerType").value;

      if (!fullName || !companyName || !email || !phone || !partnerType) {
        formSuccessBanner.style.background = "#fdf3e7";
        formSuccessBanner.style.borderColor = "#d99b52";
        formSuccessBanner.style.color = "#7a4712";
        formSuccessBanner.innerHTML =
          "<strong>Mohon lengkapi data wajib:</strong> Pastikan nama lengkap, perusahaan, email, nomor kontak, dan kategori kemitraan sudah diisi.";
        formSuccessBanner.classList.add("is-visible");
        return;
      }

      const ticketCode = "TFN-" + Math.floor(100000 + Math.random() * 900000);

      formSuccessBanner.style.background = "";
      formSuccessBanner.style.borderColor = "";
      formSuccessBanner.style.color = "";
      formSuccessBanner.textContent = "";

      const titleStrong = document.createElement("strong");
      titleStrong.textContent = `Permintaan berhasil dicatat (${ticketCode}). `;
      formSuccessBanner.appendChild(titleStrong);
      formSuccessBanner.appendChild(
        document.createTextNode(
          `Terima kasih, Bapak/Ibu ${fullName} (${companyName}). Tim niaga dan teknik kami akan menghubungi Anda melalui ${email} dalam 1 hari kerja untuk tindak lanjut kategori ${partnerType}.`
        )
      );
      formSuccessBanner.classList.add("is-visible");

      rfqForm.reset();
    });
  }
})();

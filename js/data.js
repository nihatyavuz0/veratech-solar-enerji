/* ==========================================================================
   VERATECH SOLAR ENERJİ — STRUCTURED HARDWARE, SIMULATION & CONTENT DATA
   All items rendered purely via DOM textContent & createElement (Zero XSS)
   ========================================================================== */

export const PARTNER_BRANDS = [
  'TommaTech',
  'CW Enerji',
  'Deye',
  'Exelon',
  'Lexron',
  'Enerlith',
  'Prismacell',
  'Hegel',
  'İsta Breeze',
  'Frecon Solar',
  'Mexxsun',
  'Soleron',
  'Orbus',
  'Victron Energy'
];

export const HERO_SCENES = [
  {
    index: '01',
    shortLabel: 'Villa & Fabrika GES',
    tag: 'BURSA / NİLÜFER — 81 İLDE ANAHTAR TESLİM MÜHENDİSLİK',
    titleLine1: 'Güneşi mühendislikle',
    titleAccent: 'kesintisiz güce',
    titleLine2: 'dönüştürüyoruz.',
    lead: 'Villa, ticari işletme ve fabrikalar için mimari uyumlu N-Type TOPCon çatı santralleri, LiFePO4 enerji depolama ve toptan solar tedarik.',
    bg: 'assets/images/hero-villa-ges.jpg',
    bgAlt: 'Modern villa çatısında kurulu güneş enerjisi santrali',
    object3d: 'assets/3d/solar-home-3d.png',
    objectAlt: '3D güneş panelli modern villa mimarisi',
    specCode: '580W TOPCon • %22.8 VERİM • 25 YIL GARANTİ'
  },
  {
    index: '02',
    shortLabel: 'LiFePO4 Depolama',
    tag: 'YENİ NESİL AKILLI BMS BATARYA MİMARİSİ',
    titleLine1: '6.000 döngülük',
    titleAccent: 'LiFePO4 lityum',
    titleLine2: 'depolama çağı.',
    lead: 'Klasik jel aküleri geride bırakan 3 kat hızlı şarj, %95 kullanılabilir kapasite ve 10 ms kesintisiz UPS geçişli duvar tipi lityum sistemler.',
    bg: 'assets/images/hero-lithium-storage.jpg',
    bgAlt: 'Modern teknik odada kurulu LiFePO4 batarya ve hibrit inverter',
    object3d: 'assets/3d/battery-cell-3d.png',
    objectAlt: '3D işlenmiş alüminyum LiFePO4 prizmatik lityum batarya hücresi',
    specCode: '51.2V LiFePO4 • 6.000+ DÖNGÜ • AKILLI BMS'
  },
  {
    index: '03',
    shortLabel: 'Bağ Evi & Karavan',
    tag: 'ŞEBEKEDEN BAĞIMSIZ SESSİZ ENERJİ ÖZGÜRLÜĞÜ',
    titleLine1: 'Her coğrafyada',
    titleAccent: '7/24 bağımsız',
    titleLine2: 'enerji konforu.',
    lead: 'Bağ evi, tiny house, karavan, tekne ve tarımsal sulama alanlarınız için jeneratörsüz, yakıtsız ve tam dengelenmiş off-grid solar paketler.',
    bg: 'assets/images/hero-offgrid-lifestyle.jpg',
    bgAlt: 'Doğada güneş enerjili bağ evi ve karavan sistemi',
    object3d: 'assets/3d/solar-caravan-3d.png',
    objectAlt: '3D tavan güneş panelli modern karavan',
    specCode: 'OFF-GRID 1–15 kW • 3X HAFİF LİTYUM • 0 dB'
  },
  {
    index: '04',
    shortLabel: 'Rüzgar Hibrit & EV',
    tag: 'DÖRT MEVSİM KESİNTİSİZ HİBRİT ALTYAPI',
    titleLine1: 'Güneş, rüzgar ve',
    titleAccent: 'akıllı EV şarj',
    titleLine2: 'tek mimaride.',
    lead: 'Kış ve gece saatlerinde rüzgar türbini takviyesiyle üretimi sürdürün; güneşten ürettiğiniz temiz enerjiyle elektrikli aracınızı şarj edin.',
    bg: 'assets/images/hero-hybrid-wind-ev.jpg',
    bgAlt: 'Güneş enerjili otopark, elektrikli araç şarjı ve rüzgar türbini',
    object3d: 'assets/3d/wind-turbine-3d.png',
    objectAlt: '3D hibrit rüzgar türbini jeneratörü',
    specCode: '500W–3kW RÜZGAR • 22 kW EV WALLBOX • 4 MEVSİM'
  }
];

export const STORE_URL = 'https://www.toptansolarmarket.com/';

export const STORE_CATEGORIES = [
  {
    code: '01',
    title: 'Güneş Panelleri',
    meta: '550W–620W TOPCon & Half-Cut',
    image: 'assets/3d/solar-panel-3d.png',
    url: 'https://www.toptansolarmarket.com/'
  },
  {
    code: '02',
    title: 'LiFePO4 Lityum Aküler',
    meta: '51.2V Powerwall & 12V/24V BMS',
    image: 'assets/3d/battery-cell-3d.png',
    url: 'https://www.toptansolarmarket.com/'
  },
  {
    code: '03',
    title: 'Hibrit & Off-Grid İnverterler',
    meta: 'Deye, TommaTech, Exelon, Lexron',
    image: 'assets/3d/breaker-switch-3d.png',
    url: 'https://www.toptansolarmarket.com/'
  },
  {
    code: '04',
    title: 'Hazır Solar Paketler',
    meta: 'Bağ Evi, Villa, Karavan, Tekne',
    image: 'assets/3d/solar-home-3d.png',
    url: 'https://www.toptansolarmarket.com/'
  },
  {
    code: '05',
    title: 'Rüzgar Türbini Setleri',
    meta: '500W–3kW Hibrit Takviye',
    image: 'assets/3d/wind-turbine-3d.png',
    url: 'https://www.toptansolarmarket.com/'
  },
  {
    code: '06',
    title: 'EV Şarj & Solar Sulama',
    meta: '22 kW Wallbox & MPPT Pompa',
    image: 'assets/3d/ev-charger-3d.png',
    url: 'https://www.toptansolarmarket.com/'
  }
];

export const SIMULATION_PHASES = [
  {
    phase: 1,
    code: '01 / VİLLA & BAĞ EVİ',
    timeLabel: 'ÇATI GES KURULUM SİMÜLASYONU — RAY + 6 PANEL + LiFePO4',
    title: 'Çatıya lazer hizalama, alüminyum ray kilitleme ve panel montajı.',
    description: 'Lazer gölgeleme taraması sonrası eloksallı alüminyum raylar çatıya sabitlenir; 6 adet 580W TOPCon panel sırayla kilitlenir, DC hat hibrit invertere bağlanır ve LiFePO4 batarya %100 doluluğa ulaşır.',
    object3d: 'assets/3d/solar-home-3d.png',
    objectAlt: '3D güneş panelli modern villa mimarisi',
    meterLabel: 'ÇATI KURULUM & BATARYA DOLULUK',
    meterValue: 96,
    readouts: [
      { label: 'MONTAJ DİZİSİ', value: '6x 580W TOPCon' },
      { label: 'DEPOLAMA', value: '51.2V LiFePO4 %100' },
      { label: 'KURULUM SÜRESİ', value: '2–3 İŞ GÜNÜ' }
    ]
  },
  {
    phase: 2,
    code: '02 / KARAVAN & TEKNE',
    timeLabel: 'TAVAN MONTAJ SİMÜLASYONU — 3 PANEL + HAFİF LİTYUM BMS',
    title: 'Karavan tavanına aerodinamik panel montajı ve sessiz kabin gücü.',
    description: 'Rüzgar direnci düşük bağlantı braketleri tavan eğimine sabitlenir; 3 adet yüksek verimli marin/karavan paneli tavana sıfır oturur ve 3 kat hafif LiFePO4 paket kabin klimasını jeneratörsüz besler.',
    object3d: 'assets/3d/solar-caravan-3d.png',
    objectAlt: '3D tavan güneş panelli modern karavan',
    meterLabel: 'MOBİL OFF-GRID ÖZERKLİK',
    meterValue: 94,
    readouts: [
      { label: 'TAVAN DİZİSİ', value: '3x 450W FLUSH' },
      { label: 'LİTYUM AĞIRLIK', value: '22 KG (3X HAFİF)' },
      { label: 'ÇALIŞMA SESİ', value: '0 dB SESSİZ' }
    ]
  },
  {
    phase: 3,
    code: '03 / TARIMSAL SULAMA',
    timeLabel: 'ÇOKLU ARAZİ DİZİSİ SİMÜLASYONU — 18 PANEL + MPPT POMPA',
    title: 'Galvaniz arazi sehpaları yükselir, 18 panel art arda kurulur ve sulama başlar.',
    description: 'Sıcak daldırma galvaniz konstrüksiyon üzerine 3 sıra 18 güneş paneli hızla konumlandırılır; aküsüz MPPT pompa sürücü derin kuyu pompasını devreye alarak mazot maliyeti olmadan basınçlı sulama sağlar.',
    object3d: 'assets/3d/solar-pump-3d.png',
    objectAlt: '3D endüstriyel solar tarımsal sulama pompası',
    meterLabel: 'SOLAR POMPA DEBİ & MAZOT TASARRUFU',
    meterValue: 98,
    readouts: [
      { label: 'ARAZİ DİZİSİ', value: '18 PANEL (3 SIRA)' },
      { label: 'POMPA GÜCÜ', value: '15 HP AKÜSÜZ MPPT' },
      { label: 'AMORTİSMAN', value: '1,8–2,5 SEZON' }
    ]
  },
  {
    phase: 4,
    code: '04 / RÜZGAR TÜRBİNİ',
    timeLabel: 'HİBRİT TÜRBİN KURULUM & DÖNÜŞ SİMÜLASYONU — 4 MEVSİM GÜÇ',
    title: 'Direk yükselir, gövde ve 3 kanat kilitlenir; türbin dönerek gece şarjı başlatır.',
    description: 'Titreşim sönümlü direk kurulduktan sonra jeneratör gövdesi ve 3 aerodinamik kanat göbeğe sabitlenir. 2,5 m/s esintide dahi dönmeye başlayan türbin, kış ve gece saatlerinde LiFePO4 bataryayı besler.',
    object3d: 'assets/3d/wind-turbine-3d.png',
    objectAlt: '3D hibrit rüzgar türbini jeneratörü',
    meterLabel: 'GECE & KIŞ HİBRİT ŞARJ VERİMİ',
    meterValue: 92,
    readouts: [
      { label: 'TÜRBİN GÜCÜ', value: '1,5 kW – 3 kW' },
      { label: 'BAŞLANGIÇ RÜZGARI', value: '2,5 m/s SESSİZ' },
      { label: 'ÜRETİM DÖNGÜSÜ', value: '7/24 GÜNEŞ + RÜZGAR' }
    ]
  }
];

export const SERVICES_CATALOG = [
  {
    id: 'villa-fabrika-ges',
    code: '01 / ÇATI & ARAZİ GES',
    category: 'kurulum',
    categoryLabel: 'GES Kurulum',
    serviceCode: 'villa-ges',
    title: 'Villa, İşletme & Fabrika GES Kurulumu',
    summary: '5 kWp villadan 2 MWp endüstriyel çatıya kadar statik hesaplı, yüksek verimli anahtar teslim güneş enerjisi santralleri.',
    icon3d: 'assets/3d/solar-home-3d.png',
    image: 'assets/images/hero-villa-ges.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    specShort: '580W–620W N-Type TOPCon • 25 Yıl Garanti',
    brands: ['TommaTech', 'CW Enerji', 'Deye', 'Soleron'],
    specs: [
      { label: 'Panel Teknolojisi', value: '580W–620W Half-Cut N-Type TOPCon' },
      { label: 'Kapasite Aralığı', value: '5 kWp Villa — 2.000 kWp Fabrika' },
      { label: 'Sistem Mimarisi', value: 'On-Grid / Hibrit UPS Depolamalı' },
      { label: 'Ortalama Amortisman', value: '3,3 – 4,5 Yıl' },
      { label: 'Teslimat Süresi', value: '2 – 4 İş Günü (81 İl Kurulum)' }
    ],
    details: 'Mühendislik ekibimiz gölgeleme, yönelim ve statik rüzgar/kar yükü hesabını tamamladıktan sonra eloksallı alüminyum konstrüksiyon ve sızdırmaz bağlantılarla anahtar teslim kurulumu gerçekleştirir. Mobil SCADA izleme ile üretiminizi anlık takip edersiniz.'
  },
  {
    id: 'lifepo4-depolama',
    code: '02 / LiFePO4 DEPOLAMA',
    category: 'depolama',
    categoryLabel: 'Enerji Depolama',
    serviceCode: 'lityum-depolama',
    title: 'LiFePO4 Lityum Batarya & Powerwall Sistemleri',
    summary: '6.000+ döngü ömrü, dahili akıllı BMS güvenliği ve 16 adede kadar paralellenebilir duvar/rack tipi enerji depolama üniteleri.',
    icon3d: 'assets/3d/battery-cell-3d.png',
    image: 'assets/products/enerlith-powerwall.webp',
    imageWidth: 800,
    imageHeight: 800,
    isProductCutout: true,
    specShort: '51.2V 5–16 kWh • 6.000+ Döngü • BMS',
    brands: ['Exelon', 'Enerlith', 'TommaTech', 'Lexron', 'Prismacell'],
    specs: [
      { label: 'Hücre Kimyası', value: 'Grade-A Prizmatik LiFePO4' },
      { label: 'Döngü Ömrü', value: '6.000+ Döngü (@%80–90 DoD)' },
      { label: 'Modüler Kapasite', value: '5,12 kWh / 10,24 kWh / 16,08 kWh+' },
      { label: 'Haberleşme', value: 'CAN / RS485 / Wi-Fi / Bluetooth' },
      { label: 'Koruma', value: 'Termal, Aşırı Akım & Hücre Dengeleme BMS' }
    ],
    details: 'Exelon, TommaTech, Enerlith, Lexron ve Prismacell gibi sektörün öncü LiFePO4 bataryalarını hem toptan tedarik ediyor hem de hibrit inverterinizle tam haberleşmeli şekilde kuruyoruz.'
  },
  {
    id: 'offgrid-karavan-marin',
    code: '03 / OFF-GRID PAKETLER',
    category: 'offgrid',
    categoryLabel: 'Off-Grid & Mobil',
    serviceCode: 'bag-evi-offgrid',
    title: 'Bağ Evi, Karavan & Tekne Hazır Solar Paketler',
    summary: 'Şebekenin ulaşmadığı yaşam alanları için klima, buzdolabı ve hidroforu jeneratörsüz çalıştıran 3 kat hafif lityum paketler.',
    icon3d: 'assets/3d/solar-caravan-3d.png',
    image: 'assets/images/hero-offgrid-lifestyle.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    specShort: '1–15 kW Tam Sinüs • 3x Hafif • 0 dB',
    brands: ['TommaTech', 'Lexron', 'Victron Energy', 'Orbus'],
    specs: [
      { label: 'İnverter Gücü', value: '1 kW – 15 kW Tam Sinüs Akıllı İnverter' },
      { label: 'Uygulama Alanları', value: 'Bağ Evi, Tiny House, Karavan, Yat & Tekne' },
      { label: 'Depolama', value: '12.8V / 25.6V / 51.2V LiFePO4 veya Jel' },
      { label: 'Teslimat Biçimi', value: 'Yerinde Montaj veya Hazır Tak-Çalıştır Pano' },
      { label: 'Yakıt & Gürültü', value: 'Sıfır Egzoz, Sıfır Jeneratör Maliyeti' }
    ],
    details: 'Günlük cihaz listenize ve pik başlangıç akımlarına göre mühendislerimizce dengelenmiş, sigorta, kablo ve bağlantı şeması eksiksiz şebekeden bağımsız sistemler.'
  },
  {
    id: 'tarimsal-sulama',
    code: '04 / TARIMSAL SULAMA',
    category: 'offgrid',
    categoryLabel: 'Tarımsal Güç',
    serviceCode: 'tarimsal-sulama',
    title: 'Aküsüz Tarımsal Solar Sulama Sistemleri',
    summary: '2 HP’den 100 HP’ye kadar mevcut dalgıç ve santrifüj pompalarınızı güneşle çalıştırarak mazot ve şebeke masrafını ortadan kaldırın.',
    icon3d: 'assets/3d/solar-pump-3d.png',
    image: 'assets/images/project-agri-solar.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    specShort: '2–100 HP • Aküsüz MPPT • 2 Sezon ROI',
    brands: ['Frecon Solar', 'TommaTech', 'CW Enerji'],
    specs: [
      { label: 'Pompa Uyumluluğu', value: '2 HP (1,5 kW) – 100 HP (75 kW) Mono/Trifaze' },
      { label: 'Sürücü Verimi', value: '%99 MPPT Solar Pompa Sürücüsü' },
      { label: 'Çalışma Modu', value: 'Doğrudan Solar veya Şebeke/Jeneratör Hibrit' },
      { label: 'Konstrüksiyon', value: 'Sıcak Daldırma Galvaniz Arazi Sehpası' },
      { label: 'Geri Dönüş', value: '1,5 – 2,5 Sulama Sezonu' }
    ],
    details: 'Akü bakım maliyeti olmadan gün boyu otomatik basınç optimizasyonu ve kuru kuyu sensör korumasıyla tarım arazilerinizi kesintisiz sulayın.'
  },
  {
    id: 'ruzgar-ev-hibrit',
    code: '05 / HİBRİT & EV ŞARJ',
    category: 'hibrit',
    categoryLabel: 'Rüzgar & EV',
    serviceCode: 'ruzgar-hibrit',
    title: 'Rüzgar Türbini Takviye Setleri & EV Araç Şarj',
    summary: 'Güneşin azaldığı kış gecelerinde 500W–3kW rüzgar desteği; gündüz güneş fazlasıyla 7.4–22 kW akıllı elektrikli araç şarjı.',
    icon3d: 'assets/3d/ev-charger-3d.png',
    image: 'assets/images/hero-hybrid-wind-ev.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    specShort: '500W–3kW Türbin • 7,4–22 kW Wallbox',
    brands: ['İsta Breeze', 'TommaTech', 'Deye'],
    specs: [
      { label: 'Rüzgar Setleri', value: '500W / 1 kW / 1,5 kW / 2 kW / 3 kW + Direk' },
      { label: 'Başlangıç Rüzgarı', value: '2,5 m/s Düşük Torklu Sessiz Kanatlar' },
      { label: 'EV Şarj İstasyonu', value: '7,4 kW Monofaze & 22 kW Trifaze Type-2' },
      { label: 'Akıllı Yönlendirme', value: 'Güneş Fazlasını Araca Aktaran Dinamik Yük' },
      { label: 'Güvenlik', value: 'Elektronik Fırtına Freni & RFID Erişim' }
    ],
    details: 'Özellikle Marmara, Ege ve yayla bölgelerinde kış aylarında kesintisiz off-grid enerji sağlayan rüzgar takviye setlerini ve güneş entegreli akıllı EV Wallbox ünitelerini komple kuruyoruz.'
  },
  {
    id: 'toptan-ekipman-tedarik',
    code: '06 / TOPTAN TEDARİK',
    category: 'tedarik',
    categoryLabel: 'Solar Tedarik',
    serviceCode: 'toptan-tedarik',
    title: 'Toptan & Perakende Solar Ekipman Tedariği',
    summary: 'Bursa ve Mersin lojistik ağımızdan aynı gün sevk: güneş paneli, hibrit/off-grid inverter, MPPT, solar kablo, pano ve konstrüksiyon.',
    icon3d: 'assets/3d/solar-panel-3d.png',
    image: 'assets/images/service-solar-equipment.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    specShort: 'Orijinal Distribütör Stoğu • 81 İl Sevk',
    brands: ['TommaTech', 'Deye', 'Lexron', 'Hegel', 'Mexxsun', 'Exelon'],
    specs: [
      { label: 'Stok Grupları', value: 'Panel, İnverter, LiFePO4/Jel Akü, MPPT, Kablo' },
      { label: 'Koruma & Pano', value: 'DC Sigorta, Parafudr, 6 mm² Solar Kablo, MC4' },
      { label: 'Konstrüksiyon', value: 'Alüminyum Ray, Kiremit/Trapez Ayak, Kelepçe' },
      { label: 'Lojistik', value: 'Sigortalı Paletli Ambar & Hızlı Kargo' },
      { label: 'Mühendislik', value: 'Satış Öncesi Ücretsiz Uyumluluk Kontrolü' }
    ],
    details: 'Kurulum firmaları, bayiler ve bireysel proje sahipleri için %100 uyumlu, sertifikalı ve garantili solar ekipmanları stoktan rekabetçi proje fiyatlarıyla tedarik ediyoruz.'
  }
];

export const PROJECTS_GALLERY = [
  {
    id: 'bursa-mudanya-villa',
    category: 'villa',
    categoryLabel: 'Villa & Konut',
    city: 'BURSA / MUDANYA',
    capacity: '16 kW HİBRİT + 20 kWh LiFePO4',
    title: 'Mudanya Panoramik Villa Hibrit GES & Çift Lityum Depolama',
    summary: '28 adet 580W TOPCon panel, 16 kW hibrit inverter ve 20 kWh duvar tipi LiFePO4 batarya ile 10 ms kesintisiz villa enerji sistemi.',
    image: 'assets/images/hero-villa-ges.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    annualProduction: '22.400 kWh / Yıl',
    savings: '%94 Fatura Tasarrufu',
    highlights: ['10 ms UPS kesintisiz geçiş', 'Isı pompası & havuz motoru tam destek', 'Bursa mühendislik ekibiyle 3 günde teslim']
  },
  {
    id: 'bursa-nilufer-fabrika',
    category: 'ticari',
    categoryLabel: 'Ticari & Fabrika',
    city: 'BURSA / NİLÜFER OSB',
    capacity: '120 kWp ENDÜSTRİYEL ÇATI GES',
    title: 'Nilüfer Üretim Tesisi Anahtar Teslim Çatı Santrali',
    summary: '208 adet yüksek verimli güneş paneli ve trifaze endüstriyel inverterlerle fabrikanın gündüz elektrik tüketiminin %82’si çatısından karşılanıyor.',
    image: 'assets/images/project-factory-ges.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    annualProduction: '168.000 kWh / Yıl',
    savings: '3,4 Yıl Amortisman',
    highlights: ['Sızdırmaz trapez alüminyum ray sistemi', '7/24 web & mobil SCADA enerji izleme', 'Yıllık 74 ton CO₂ salınım azaltımı']
  },
  {
    id: 'mugla-fethiye-bagevi',
    category: 'offgrid',
    categoryLabel: 'Bağ Evi & Off-Grid',
    city: 'MUĞLA / FETHİYE',
    capacity: '8 kW OFF-GRID + 15 kWh LiFePO4',
    title: 'Fethiye Şebekesiz Bağ Evi & Karavan Güç İstasyonu',
    summary: 'Elektrik hattı olmayan arazide klima, çamaşır makinesi, hidrofor ve misafir karavanını 7/24 besleyen tamamen sessiz lityum kurulum.',
    image: 'assets/images/hero-offgrid-lifestyle.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    annualProduction: '13.100 kWh / Yıl',
    savings: '%100 Enerji Bağımsızlığı',
    highlights: ['51.2V 300Ah akıllı BMS LiFePO4 banka', 'Jeneratör maliyeti tamamen sıfırlandı', 'IP65 dış ortam koruma panosu']
  },
  {
    id: 'antalya-kas-marin',
    category: 'marin',
    categoryLabel: 'Karavan & Marin',
    city: 'ANTALYA / KAŞ',
    capacity: '2,4 kWp MARİN + 10,2 kWh LiFePO4',
    title: 'Katamaran Sessiz Marin Solar & Lityum Güç Paketi',
    summary: 'Tuzlu suya dayanıklı marin paneller, MPPT şarj mimarisi ve klasik jel akülere göre 160 kg daha hafif prizmatik LiFePO4 banka.',
    image: 'assets/images/project-marine-caravan.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    annualProduction: '3.950 kWh / Yıl',
    savings: '160 kg Ağırlık Tasarrufu',
    highlights: ['Klima ve su yapıcıyı jeneratörsüz besleme', 'Bluetooth anlık hücre sağlığı izleme', 'Korozyon dirençli deniz tipi kablolama']
  },
  {
    id: 'edirne-kesan-sulama',
    category: 'tarimsal',
    categoryLabel: 'Tarımsal & EV',
    city: 'EDİRNE / KEŞAN',
    capacity: '15 HP TARIMSAL SOLAR SULAMA',
    title: '120 Dönüm Tarım Arazisi Aküsüz Solar Dalgıç Pompa',
    summary: '24 adet 580W panel ve 15 kW MPPT solar pompa sürücü ile mazot giderini sıfırlayan ve 2 sezonda kendini ödeyen tarımsal kurulum.',
    image: 'assets/images/project-agri-solar.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    annualProduction: '21.800 kWh / Yıl',
    savings: '2 Sezonda Geri Dönüş',
    highlights: ['Sıcak daldırma galvaniz arazi sehpası', 'Kuru kuyu & faz koruma sensörü', 'Bulut geçişlerinde otomatik basınç kontrolü']
  },
  {
    id: 'yalova-ev-ruzgar',
    category: 'tarimsal',
    categoryLabel: 'Tarımsal & EV',
    city: 'YALOVA / ÇINARCIK',
    capacity: '12 kW SOLAR + 1,5 kW RÜZGAR + 22 kW EV',
    title: 'Solar Carport, Rüzgar Hibrit & Akıllı EV Wallbox',
    summary: 'Otopark solar gölgelik, kış geceleri için 1,5 kW rüzgar türbini ve güneş fazlasını doğrudan elektrikli araca aktaran 22 kW Wallbox.',
    image: 'assets/images/hero-hybrid-wind-ev.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    annualProduction: '19.600 kWh / Yıl',
    savings: 'Sıfır Maliyetli EV Şarj',
    highlights: ['Gece ve kış rüzgar hibrit takviyesi', 'RFID & mobil kontrollü 22 kW şarj', '16 kWh Exelon LiFePO4 depolama']
  }
];

export const BATTERY_COMPARE_TABS = [
  {
    id: 'cycle',
    label: '01 / Döngü Ömrü',
    headline: '10 Kata Varan Ömür: 6.000+ Döngü vs. 700 Döngü',
    summary: 'Klasik jel aküler ortalama 2–3 yılda kapasite kaybedip yenileme maliyeti çıkarırken, Grade-A prizmatik LiFePO4 bataryalar 15 yıla kadar ilk günkü verime yakın güç sunar.',
    lithiumMetric: '6.000+ Döngü (12–15 Yıl)',
    lithiumScore: 96,
    gelMetric: '500–800 Döngü (2–3 Yıl)',
    gelScore: 16
  },
  {
    id: 'efficiency',
    label: '02 / Hızlı Şarj & Verim',
    headline: '3 Kat Hızlı Şarj ve %95 Kullanılabilir Kapasite',
    summary: 'Kışın güneşli saatlerin kısa olduğu günlerde LiFePO4 bataryalar 3 kat hızlı dolar ve depoladığı enerjinin %95’ini voltaj düşmeden güvenle sunar.',
    lithiumMetric: '%95 DoD • 3X Hızlı Şarj',
    lithiumScore: 95,
    gelMetric: '%50 DoD • Yavaş Şarj',
    gelScore: 48
  },
  {
    id: 'safety',
    label: '03 / Hafiflik & Akıllı BMS',
    headline: '3 Kat Daha Hafif Gövde & Anlık BMS Güvenliği',
    summary: 'Karavan, tekne ve ev içi teknik alanlarda %50 daha kompakt tasarım. Dahili akıllı BMS her hücreyi aşırı ısınma, kısa devre ve aşırı şarja karşı anlık korur.',
    lithiumMetric: 'Akıllı BMS • 3X Hafif • Sıfır Gaz',
    lithiumScore: 98,
    gelMetric: 'Ağır Kurşun • Harici Dengeleme Yok',
    gelScore: 32
  }
];

export const FAQ_ITEMS = [
  {
    q: 'VeraTech Solar Enerji yalnızca Bursa’da mı hizmet veriyor?',
    a: 'Merkez ofisimiz ve teknik lojistik üssümüz Bursa Nilüfer’dedir; uzman montaj ekiplerimiz ve sigortalı sevkiyat ağımızla İstanbul, Muğla, Antalya, Edirne, Yalova, Balıkesir, Mersin ve Kars başta olmak üzere Türkiye’nin 81 ilinde anahtar teslim kurulum, ürün tedariği ve teknik servis hizmeti sunuyoruz.'
  },
  {
    q: 'Bağ evi veya villa için kurulum ne kadar sürer?',
    a: 'Keşif ve mühendislik onayı sonrası standart bağ evi, karavan ve villa güneş enerjisi + LiFePO4 depolama sistemleri ortalama 1 ila 4 iş günü içinde anahtar teslim ve çalışır vaziyette devreye alınır.'
  },
  {
    q: 'LiFePO4 lityum akü ile klasik jel akü arasındaki temel fark nedir?',
    a: 'Jel aküler ortalama 500–800 döngü (2–3 yıl) ömür ve %50 kullanılabilir kapasite sunarken, yeni nesil LiFePO4 lityum bataryalar 6.000+ döngü (12–15 yıl), %95 kullanılabilir kapasite, 3 kat hızlı şarj, 3 kat hafiflik ve dahili akıllı BMS güvenlik koruması sunar.'
  },
  {
    q: 'Kış aylarında veya bulutlu havalarda üretim devam eder mi?',
    a: 'Evet. Yeni nesil N-Type TOPCon paneller dağınık gün ışığında dahi üretim yapar. Ayrıca 4 mevsim şebekesiz konfor arayan bağ evi ve villa projelerimizde rüzgar türbini hibrit takviye setleriyle gece ve rüzgarlı havalarda akü şarjı devam eder.'
  },
  {
    q: 'Tarımsal solar sulamada akü kullanmak gerekiyor mu?',
    a: 'Hayır. Tarımsal solar sulama sistemlerimiz aküsüz, doğrudan güneşten çalışan yüksek verimli MPPT solar pompa sürücüleriyle tasarlanır. Bu sayede akü bakım masrafı oluşmaz ve sistem 1,5–2,5 sulama sezonunda mazot tasarrufuyla kendini amorti eder.'
  },
  {
    q: 'Sadece solar ekipman tedariği yapabilir miyim?',
    a: 'Evet. Güneş paneli, hibrit/off-grid inverter, LiFePO4/jel akü, rüzgar türbini, solar kablo ve alüminyum konstrüksiyon ürünlerini toptan veya perakende olarak stoktan Türkiye geneline sevk ediyoruz.'
  },
  {
    q: 'Sistemlerinizin garanti kapsamı nedir?',
    a: 'Tier-1 güneş panelleri 12 yıl ürün ve 25 yıl lineer performans garantisine, LiFePO4 bataryalar 5–10 yıl (6.000+ döngü) üretici garantisine, inverterler 2–5 yıl resmi distribütör garantisine ve tüm kurulumlarımız VeraTech işçilik garantisine sahiptir.'
  }
];

export const BLOG_ARTICLES = [
  {
    id: 'lifepo4-vs-jel-aku',
    category: 'Enerji Depolama',
    date: 'Kasım 2026',
    readTime: '5 dk okuma',
    title: 'LiFePO4 Lityum Akü mü, Jel Akü mü? 6.000 Döngü Gerçeği',
    excerpt: 'Güneş enerjisi sistemlerinde en sık yapılan hata ilk alış fiyatına odaklanmaktır. 10 yıllık toplam maliyette LiFePO4 bataryaların neden açık ara kazandığını verilerle inceledik.',
    image: 'assets/images/hero-lithium-storage.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    sections: [
      {
        heading: 'Neden Akü Seçimi Solar Sistemin Kalbidir?',
        body: 'Güneş panelleri 25 yıl boyunca elektrik üretmeye devam eder; ancak off-grid ve hibrit sistemlerde konforunuzu belirleyen ana bileşen enerji depolama ünitesidir. Klasik kurşun-asit ve jel aküler derin deşarja maruz kaldığında hızlı kapasite kaybı yaşar.'
      },
      {
        heading: '6.000+ Döngü ve %95 Kullanılabilir Kapasite',
        body: 'Grade-A prizmatik LiFePO4 bataryalar 6.000’in üzerinde tam şarj-deşarj döngüsüne ulaşır. 10 kWh etiketli bir jel akü grubundan sağlıklı biçimde yalnızca 5 kWh enerji alabilirken, 10 kWh LiFePO4 bataryadan 9,5 kWh’a kadar voltaj düşümü olmadan faydalanırsınız.'
      },
      {
        heading: 'Akıllı BMS Güvenliği ve 3 Kat Hızlı Şarj',
        body: 'Kışın güneşli saatler 3–4 saatle sınırlı kaldığında jel aküler tam doluluğa ulaşamaz. LiFePO4 bataryalar yüksek şarj akımını güvenle kabul ederek 3 kat daha hızlı dolar; dahili BMS kartı her hücreyi aşırı ısınma, aşırı akım ve kısa devreye karşı anlık korur.'
      }
    ]
  },
  {
    id: 'bag-evi-offgrid-rehberi',
    category: 'Off-Grid Rehber',
    date: 'Kasım 2026',
    readTime: '6 dk okuma',
    title: 'Bağ Evi ve Villa İçin Doğru Güneş Enerjisi Sistemi Nasıl Seçilir?',
    excerpt: 'Buzdolabı, klima, hidrofor ve çamaşır makinesini sorunsuz çalıştıracak off-grid veya hibrit sistemin kWp, inverter ve batarya hesabı adım adım.',
    image: 'assets/images/hero-offgrid-lifestyle.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    sections: [
      {
        heading: '1. Günlük Enerji Tüketimi (Wh) ve Pik Güç (W) Ayrımı',
        body: 'Doğru sistem tasarımında iki kritik değer vardır: 24 saat boyunca harcanan toplam enerji (kWh) ve aynı anda çalışan cihazların anlık toplam gücü (kW). Hidrofor ve klimanın eşzamanlı demeraj akımı, inverter gücünün en az 5 kW – 8 kW tam sinüs olmasını gerektirir.'
      },
      {
        heading: '2. Yazlık Kullanım mı, 4 Mevsim Yaşam mı?',
        body: 'Yalnızca yaz aylarında kullanılan bir bağ evi ile kışın ısı pompası çalıştıran dört mevsim bir villa arasında panel açısı ve batarya rezervi açısından büyük fark vardır. Kış kullanımı için en az 1,5–2 günlük LiFePO4 depolama rezervi öneriyoruz.'
      },
      {
        heading: '3. Anahtar Teslim Güvenlik Donanımları',
        body: 'Profesyonel bir kurulum sadece panel ve inverterden ibaret değildir. DC sigortalar, tip 1+2 DC/AC parafudrlar, doğru kesitte UV dayanımlı solar kablolar ve topraklama hattı sisteminizin yıllarca güvenli çalışmasını garanti eder.'
      }
    ]
  },
  {
    id: 'gunes-ruzgar-hibrit',
    category: 'Hibrit Teknoloji',
    date: 'Ekim 2026',
    readTime: '4 dk okuma',
    title: 'Güneş + Rüzgar Hibrit Sistemlerle Kışın Kesintisiz Enerji',
    excerpt: 'Güneşin azaldığı rüzgarlı kış gecelerinde 500W–3kW rüzgar türbini takviyesinin akü sağlığına ve enerji sürekliliğine katkısını keşfedin.',
    image: 'assets/images/hero-hybrid-wind-ev.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    sections: [
      {
        heading: 'Doğa Birbirini Tamamlar: Gündüz Güneş, Gece Rüzgar',
        body: 'Marmara, Ege, Trakya ve yüksek rakımlı yayla bölgelerinde güneş ışınımının düştüğü sonbahar-kış aylarında rüzgar hızı belirgin şekilde artar. Solar sisteme entegre edilen bir rüzgar türbini, gece saatlerinde dahi akü bankanızı destekler.'
      },
      {
        heading: 'Doğru Direk Yüksekliği ve Hibrit Şarj Kontrolü',
        body: 'Türbin verimliliği için çevre engellerinden en az 3 metre yukarıda, titreşim sönümlü direk montajı ve aşırı rüzgarda elektronik frenleme yapan hibrit şarj kontrol cihazı kullanılmalıdır.'
      }
    ]
  },
  {
    id: 'tarimsal-solar-sulama-analizi',
    category: 'Tarımsal Sulama',
    date: 'Ekim 2026',
    readTime: '5 dk okuma',
    title: 'Tarımsal Sulamada Mazot Maliyetini Sıfırlayan Solar Pompa Rehberi',
    excerpt: '2 HP’den 100 HP’ye kadar dalgıç ve santrifüj pompalar için aküsüz solar sulama sistemlerinin kurulum maliyeti ve 2 sezonda amortisman hesabı.',
    image: 'assets/images/project-agri-solar.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    sections: [
      {
        heading: 'Aküsüz Sistem Avantajı ve Düşük Bakım',
        body: 'Tarımsal sulamada su genellikle gündüz güneşli saatlerde çekilir veya depoya basılır. Pahalı akü gruplarına ihtiyaç duymadan paneller doğrudan MPPT solar pompa sürücüsüne bağlanır.'
      },
      {
        heading: 'Mevcut Pompanızı Değiştirmenize Gerek Yok',
        body: 'Mevcut 220V monofaze veya 380V trifaze dalgıç pompanız, uygun güçte bir Frecon Solar veya TommaTech sürücü ve doğru panel dizilimiyle doğrudan güneş enerjisine dönüştürülebilir.'
      }
    ]
  },
  {
    id: 'fabrika-cati-ges-2026',
    category: 'Ticari & Endüstriyel',
    date: 'Eylül 2026',
    readTime: '6 dk okuma',
    title: 'Fabrika ve İşletme Çatı GES Yatırımı: Amortisman ve Verimlilik',
    excerpt: 'Artan sanayi elektrik tarifelerine karşı kendi enerjisini üreten işletmeler ortalama 3–4 yılda yatırımlarını geri kazanarak 20+ yıl ücretsiz enerji kullanıyor.',
    image: 'assets/images/project-factory-ges.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    sections: [
      {
        heading: 'Gündüz Üretim Profiliyle %100 Örtüşen Solar Kazanç',
        body: 'Sanayi tesisleri, soğuk hava depoları ve ticari işletmeler elektrik tüketiminin büyük bölümünü güneşin en dik olduğu 08.30–18.00 saatleri arasında gerçekleştirir.'
      },
      {
        heading: 'N-Type TOPCon Panellerle Aynı Çatıda %12 Daha Fazla Güç',
        body: 'Sınırlı çatı alanlarında yüksek verimli N-Type TOPCon modüller, sıcaklık katsayısı avantajıyla yaz aylarında dahi standart PERC panellere kıyasla belirgin üretim fazlası sunar.'
      }
    ]
  },
  {
    id: 'karavan-tekne-lityum-sistem',
    category: 'Karavan & Marin',
    date: 'Ağustos 2026',
    readTime: '4 dk okuma',
    title: 'Karavan ve Teknelerde 3 Kat Hafif Lityum Enerji Sistemi Kurulumu',
    excerpt: 'Araç ağırlığını artırmadan klima, 12V buzdolabı, kahve makinesi ve inverteri özgürce çalıştırmak için ideal karavan & marin solar mimarisi.',
    image: 'assets/images/project-marine-caravan.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    sections: [
      {
        heading: 'Ağırlık ve Alan Tasarrufu Hayati Önemdedir',
        body: 'İki adet 200Ah jel akü yaklaşık 125 kg ağırlığa ulaşırken, aynı kullanılabilir enerjiyi sunan tek bir 12.8V 200Ah LiFePO4 lityum batarya yalnızca ~22 kg ağırlığındadır.'
      },
      {
        heading: 'DC-DC Alternatör Şarj ve MPPT Entegrasyonu',
        body: 'Seyir halindeyken araç alternatöründen güvenli hızlı şarj sağlayan DC-DC şarj cihazı ile tavan solar panellerini yöneten MPPT regülatör bir arada kullanıldığında yılın her günü tam enerji özgürlüğü elde edilir.'
      }
    ]
  }
];

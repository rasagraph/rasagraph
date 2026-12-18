import {
  FaqItem,
  PortfolioWork,
  ServiceDiscipline,
  TermClause,
  Testimonial,
} from '../types/portfolio';

import { ARCHIVE_PORTFOLIO_WORKS } from './archiveGallery';

export const STUDIO_INFO = {
  brand: 'RASAGRAPH',
  companyName: 'RASAGRAPH RESOURCES',
  ssmNumber: '202303109491 (CT0120950-K)',
  logoUrl: '/assets/aistudio/image_109f3747.png',
  faviconUrl: '/favicon.png',
  tagline: {
    en: 'Visual storytelling forged in natural light, speed, and stillness.',
    ms: 'Penceritaan visual yang dibentuk melalui cahaya semula jadi, kelajuan, dan ketenangan.',
  },
  phoneDisplay: '+6017 980 1428',
  phoneHref: 'tel:+60179801428',
  whatsappNumber: '60179801428',
  email: 'graphrasa@gmail.com',
  baseLocation: 'Temerloh, Pahang',
  coverageArea: {
    en: 'Pahang & Klang Valley',
    ms: 'Pahang & Lembah Klang',
  },
  socials: {
    instagram: 'https://www.instagram.com/rasagraph_/',
    tiktok: 'https://www.tiktok.com/@rasagraph_',
    handle: '@rasagraph_',
  },
};

export const HERO_IMAGE = '/assets/aistudio/image_3448c63d.png';

export const ALBUM_LINKS = {
  portfolio: 'https://photos.app.goo.gl/HbNweFdcahpyRk5T8',
};

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  // Top 6 Selected Works featured on Home + full 179 PORTFOLIO album in Gallery
  {
    id: 'portfolio-064',
    title: {
      en: 'Unscripted Comfort on the Touchline',
      ms: 'Dakapan Penuh Emosi Di Tepi Padang',
    },
    category: 'Football',
    album: 'PORTFOLIO',
    albumUrl: ALBUM_LINKS.portfolio,
    categoryLabel: {
      en: 'Football · Emotion & Spirit',
      ms: 'Bola Sepak · Emosi & Semangat',
    },
    location: 'Klang Valley Stadium',
    year: '2026',
    client: 'National Women’s Football Championship',
    imageUrl: '/assets/gallery/portfolio_064.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-2',
    cameraSpecs: '200mm · f/2.8 · 1/1000s · ISO 3200',
    summary: {
      en: 'Teammates holding each other tight under floodlights after leaving everything on the pitch.',
      ms: 'Rakan sepasukan berpelukan erat di bawah lampu limpah stadium selepas berjuang habis-habisan di padang.',
    },
    narrative: {
      en: 'Captured immediately after the final whistle of a gruelling night final. Warm stadium bokeh frames pure sisterhood—the raw emotion behind the scoreline.',
      ms: 'Dirakam sejurus wisel penamat perlawanan akhir malam. Latar cahaya stadium membingkai erti setiakawan dan emosi jujur melangkaui keputusan mata.',
    },
    deliverables: {
      en: 'Selected Works · High-Resolution Match Gallery',
      ms: 'Karya Terpilih · Galeri Perlawanan Resolusi Tinggi',
    },
  },
  {
    id: 'portfolio-011',
    title: {
      en: 'Champions of AA Liga Sosial Temerloh',
      ms: 'Juara AA Liga Sosial Temerloh',
    },
    category: 'Football',
    album: 'PORTFOLIO',
    albumUrl: ALBUM_LINKS.portfolio,
    categoryLabel: {
      en: 'Football · Trophy Celebration',
      ms: 'Bola Sepak · Julang Trofi',
    },
    location: 'Temerloh, Pahang',
    year: '2025',
    client: 'AA Liga Sosial Temerloh',
    imageUrl: '/assets/gallery/portfolio_011.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '70mm · f/2.8 · 1/1250s · ISO 2000',
    summary: {
      en: 'Golden trophy hoisted aloft amidst erupting stadium confetti on championship night.',
      ms: 'Trofi kejuaraan dijulang tinggi di tengah percikan konfeti pada malam pentas akhir.',
    },
    narrative: {
      en: 'Photographed front-center of the podium in Temerloh as confetti rained down over the title winners—crisp shutter speed freezes every celebratory face and airborne streamer.',
      ms: 'Dirakam tepat di hadapan pentas penyampaian hadiah di Temerloh ketika konfeti memenuhi ruang udara—membekukan setiap wajah ceria pasukan juara.',
    },
    deliverables: {
      en: 'Selected Works · Championship Podium Series',
      ms: 'Karya Terpilih · Siri Pentas Juara',
    },
  },
  {
    id: 'portfolio-094',
    title: {
      en: 'Out of the Saddle — LTdL Mountain Ascent',
      ms: 'Mendaki Cerun — Jelajah Le Tour de Langkawi',
    },
    category: 'Cycling & Run',
    album: 'PORTFOLIO',
    albumUrl: ALBUM_LINKS.portfolio,
    categoryLabel: {
      en: 'Cycling · Pro Peloton',
      ms: 'Lumba Basikal · Peloton Pro',
    },
    location: 'Pahang Mountain Stage',
    year: '2026',
    client: 'Le Tour de Langkawi',
    imageUrl: '/assets/gallery/portfolio_094.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '135mm · f/2.8 · 1/1600s · ISO 400',
    summary: {
      en: 'Standing pedal effort along the mountain pass flanked by broadcast moto and team support cars.',
      ms: 'Kayuhan berdiri penuh tenaga mendaki cerun gunung diiringi motosikal penyiaran dan kereta pasukan.',
    },
    narrative: {
      en: 'Captured roadside along the steep ascent, pairing pure rider grit and cadence with the moving convoy of international cycling coverage.',
      ms: 'Dirakam di tepi laluan pendakian curam, menggabungkan ketabahan kayuhan pelumba dengan konvoi liputan penyiaran antarabangsa.',
    },
    deliverables: {
      en: 'Selected Works · Road Stage Documentary',
      ms: 'Karya Terpilih · Dokumentari Peringkat Jalanan',
    },
  },
  {
    id: 'portfolio-162',
    title: {
      en: 'Goal-Line Reflex — Flying Keeper Save',
      ms: 'Refleks Garisan Gol — Tampanan Penjaga Gol',
    },
    category: 'Court & Field',
    album: 'PORTFOLIO',
    albumUrl: ALBUM_LINKS.portfolio,
    categoryLabel: {
      en: 'Field Hockey · Championship Action',
      ms: 'Hoki Padang · Aksi Kejohanan',
    },
    location: 'Pahang / Klang Valley Turf',
    year: '2026',
    client: 'State Hockey Championship',
    imageUrl: '/assets/gallery/portfolio_162.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '200mm · f/2.8 · 1/2000s · ISO 640',
    summary: {
      en: 'Split-second airborne dive as the padded goalkeeper denies a close-range shot across the circle.',
      ms: 'Lompatan saat akhir penjaga gol berpad penuh menafikan percubaan jarak dekat di kawasan gol.',
    },
    narrative: {
      en: 'Low pitch-side perspective accentuates full extension off the blue turf, freezing stick, pad, and defender awareness in a single decisive beat.',
      ms: 'Sudut rendah di tepi garisan menyerlahkan aksi melayang di atas padang biru, membekukan kayu hoki dan fokus penjaga gol pada detik penentu.',
    },
    deliverables: {
      en: 'Selected Works · Tournament Action Archive',
      ms: 'Karya Terpilih · Arkib Aksi Kejohanan',
    },
  },
  {
    id: 'portfolio-142',
    title: {
      en: 'Under Floodlights — Squad Victory Roar',
      ms: 'Di Bawah Lampu Limpah — Sorakan Kemenangan',
    },
    category: 'Football',
    album: 'PORTFOLIO',
    albumUrl: ALBUM_LINKS.portfolio,
    categoryLabel: {
      en: 'Football · Team Celebration',
      ms: 'Bola Sepak · Keraian Pasukan',
    },
    location: 'Pahang Stadium',
    year: '2026',
    client: 'Pahang Matchday Night',
    imageUrl: '/assets/gallery/portfolio_142.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '115mm · f/2.8 · 1/1250s · ISO 2500',
    summary: {
      en: 'Arms raised and ecstatic smiles as the squad charges together toward the touchline supporters.',
      ms: 'Tangan dijulang dan senyuman gembira apabila skuad berlari bersama meraikan kejayaan ke arah penyokong.',
    },
    narrative: {
      en: 'A defining night-stadium frame—multiple players locked arm-in-arm in blue and gold kits, radiating collective relief and pride under evening lights.',
      ms: 'Detik stadium malam yang ikonik—barisan pemain berjersi biru dan emas berkongsi kegembiraan serta kelegaan selepas perlawanan sengit.',
    },
    deliverables: {
      en: 'Selected Works · Night Stadium Collection',
      ms: 'Karya Terpilih · Koleksi Stadium Malam',
    },
  },
  {
    id: 'portfolio-009',
    title: {
      en: 'Royal Pahang Visit Among the People',
      ms: 'Keberangkatan Diraja Pahang Bersama Rakyat',
    },
    category: 'Editorial',
    album: 'PORTFOLIO',
    albumUrl: ALBUM_LINKS.portfolio,
    categoryLabel: {
      en: 'Editorial · Royal & Civic Event',
      ms: 'Editorial · Acara Diraja & Rakyat',
    },
    location: 'Pahang',
    year: '2025',
    client: 'Royal Pahang Event Coverage',
    imageUrl: '/assets/gallery/portfolio_009.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '85mm · f/2.8 · 1/640s · ISO 1250',
    summary: {
      en: 'Warm candid walkabout of Al-Sultan Abdullah and Tunku Azizah greeting citizens in Pahang.',
      ms: 'Detik mesra Al-Sultan Abdullah dan Tunku Azizah menyapa rakyat dalam kunjungan rasmi di Pahang.',
    },
    narrative: {
      en: 'Documentary event framing amid a dense crowd of onlookers and smartphones—capturing genuine warmth and gracious expressions along the walkabout.',
      ms: 'Rakaman dokumentari di tengah kesesakan orang ramai—merakam senyuman mesra dan suasana penuh kemesraan sepanjang kunjungan diraja.',
    },
    deliverables: {
      en: 'Selected Works · Event Documentary Series',
      ms: 'Karya Terpilih · Siri Dokumentari Acara',
    },
  },
];

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    index: '01.',
    title: {
      en: 'Wedding & Solemnisation',
      ms: 'Perkahwinan & Akad Nikah',
    },
    category: 'Wedding',
    coverage: {
      en: 'Full-Day · Akad Nikah · Reception',
      ms: 'Sehari Penuh · Akad Nikah · Majlis Resepsi',
    },
    description: {
      en: 'Documentary-led wedding coverage balancing timeless portraiture with candid family emotion across Pahang and Klang Valley.',
      ms: 'Liputan perkahwinan berteraskan dokumentari yang mengimbangi potret abadi dan emosi semula jadi keluarga di seluruh Pahang serta Lembah Klang.',
    },
  },
  {
    index: '02.',
    title: {
      en: 'Sports & Track Action',
      ms: 'Sukan & Aksi Padang',
    },
    category: 'Sports',
    coverage: {
      en: 'Football · Hockey · Cycling · Futsal · SUKMA',
      ms: 'Bola Sepak · Hoki · Lumba Basikal · Futsal · SUKMA',
    },
    description: {
      en: 'High-shutter precision and touchline storytelling built for national tours, clubs, school championships, and athletes.',
      ms: 'Ketepatan pengatup pantas dan penceritaan tepi padang untuk jelajah kebangsaan, kelab, kejohanan sekolah, dan atlet.',
    },
  },
  {
    index: '03.',
    title: {
      en: 'Automotive & Night Builds',
      ms: 'Automotif & Siri Malam',
    },
    category: 'Automotive',
    coverage: {
      en: 'Night Static · Rolling Shots · Custom Builds',
      ms: 'Statik Malam · Foto Bergerak · Jentera Custom',
    },
    description: {
      en: 'Controlled motion panning, night station reflections, and architectural framing for collectors, clubs, and workshops.',
      ms: 'Teknik panning terkawal, pantulan cahaya malam, dan pembingkaian seni bina untuk pengumpul, kelab, serta bengkel.',
    },
  },
  {
    index: '04.',
    title: {
      en: 'Editorial, Events & Bespoke',
      ms: 'Editorial, Acara & Tugasan Khas',
    },
    category: 'Portrait & Editorial',
    coverage: {
      en: 'Portraits · Corporate · Custom Briefs',
      ms: 'Potret · Korporat · Tugasan Mengikut Keperluan',
    },
    description: {
      en: 'Tailored visual campaigns, founder portraits, and regional cultural documentation shaped around natural and sculpted light.',
      ms: 'Kempen visual khusus, potret pengasas, dan dokumentasi budaya setempat yang dibentuk dengan cahaya semula jadi.',
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: {
      en: 'RASAGRAPH blended seamlessly into our Akad Nikah and reception without ever staging forced moments. Every family smile and tear felt natural and timeless.',
      ms: 'RASAGRAPH menyatu dengan tenang sepanjang majlis kami tanpa memaksa gaya kaku. Setiap senyuman dan air mata keluarga terasa tulus dan abadi.',
    },
    clientName: 'Iman & Ikin',
    role: { en: 'Wedding Clients', ms: 'Klien Perkahwinan' },
    location: 'Pahang',
  },
  {
    id: 't2',
    quote: {
      en: 'From night meets at Shell to architectural dusk shoots, RASAGRAPH makes every build look razor-sharp while capturing the true street atmosphere.',
      ms: 'Daripada sesi malam di Shell hingga penggambaran senja, RASAGRAPH memastikan setiap jentera tampak tajam sambil mengekalkan suasana jalanan sebenar.',
    },
    clientName: 'Hafizuddin Mansor',
    role: { en: 'Automotive Collector', ms: 'Pengumpul Automotif' },
    location: 'Petaling Jaya, Klang Valley',
  },
  {
    id: 't3',
    quote: {
      en: 'From SUKMA futsal finals to LTdL climbs and misty morning hockey, RASAGRAPH catches the exact split second of emotion that defines sport.',
      ms: 'Daripada pentas akhir futsal SUKMA hingga pendakian LTdL dan hoki berkabus pagi, RASAGRAPH merakam detik emosi sebenar dunia sukan.',
    },
    clientName: 'Siti Nurhaliza Zulkifli',
    role: { en: 'Tournament Coordinator', ms: 'Penyelaras Kejohanan' },
    location: 'Temerloh & Kuala Lumpur',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Coverage',
    question: {
      en: 'Where is RASAGRAPH based and which areas do you cover?',
      ms: 'Di manakah pangkalan RASAGRAPH dan kawasan manakah yang diliputi?',
    },
    answer: {
      en: 'RASAGRAPH (operated by RASAGRAPH RESOURCES, 202303109491 / CT0120950-K) is based in Temerloh, Pahang. We actively cover the entire Pahang region (Kuantan, Bentong, Raub, Jerantut, Pekan, Cameron Highlands) as well as the full Klang Valley (Kuala Lumpur, Petaling Jaya, Shah Alam, Subang, Putrajaya, and Klang).',
      ms: 'RASAGRAPH (di bawah syarikat RASAGRAPH RESOURCES, 202303109491 / CT0120950-K) berpangkalan di Temerloh, Pahang. Kami meliputi seluruh negeri Pahang (Kuantan, Bentong, Raub, Jerantut, Pekan, Cameron Highlands) serta seluruh Lembah Klang.',
    },
  },
  {
    id: 'faq-2',
    category: 'Booking',
    question: {
      en: 'How far in advance should I book a shoot?',
      ms: 'Berapa awal saya perlu membuat tempahan penggambaran?',
    },
    answer: {
      en: 'For weddings and major weekend events, we recommend reserving your date 2 to 6 months ahead. For sports tournaments, automotive rolling shoots, and portraits, 1 to 3 weeks notice is usually sufficient depending on weekend availability.',
      ms: 'Untuk majlis perkahwinan dan acara besar hujung minggu, kami mengesyorkan tempahan 2 hingga 6 bulan lebih awal. Untuk kejohanan sukan, automotif, dan potret, notis 1 hingga 3 minggu biasanya mencukupi.',
    },
  },
  {
    id: 'faq-3',
    category: 'Booking',
    question: {
      en: 'How do I confirm my booking date?',
      ms: 'Bagaimanakah cara mengesahkan tarikh tempahan saya?',
    },
    answer: {
      en: 'Submit your shoot type, preferred date, time, and location through our Book Now page or message us directly on WhatsApp (+6017 980 1428). Once scope and availability are confirmed, a 30% booking retainer locks your date.',
      ms: 'Hantar jenis penggambaran, tarikh, masa, dan lokasi melalui halaman Tempah Slot atau hubungi WhatsApp (+6017 980 1428). Setelah skop dan kekosongan disahkan, deposit 30% akan mengunci tarikh anda.',
    },
  },
  {
    id: 'faq-4',
    category: 'Delivery',
    question: {
      en: 'What is the typical turnaround time for edited photos?',
      ms: 'Berapa lamakah tempoh serahan untuk foto yang telah disunting?',
    },
    answer: {
      en: 'Sports, automotive, and portrait sessions are delivered within 5 to 7 working days (with same-day media highlights available for urgent matchday briefs). Full-day wedding galleries are delivered within 10 to 14 working days, with a 48-hour preview.',
      ms: 'Sesi sukan, automotif, dan potret diserahkan dalam 5 hingga 7 hari bekerja (pilihan sorotan hari sama tersedia untuk tugasan sukan segera). Galeri perkahwinan penuh diserahkan dalam 10 hingga 14 hari bekerja beserta pratonton 48 jam.',
    },
  },
  {
    id: 'faq-5',
    category: 'Delivery',
    question: {
      en: 'Do you provide unedited RAW files?',
      ms: 'Adakah fail RAW yang belum disunting diberikan?',
    },
    answer: {
      en: 'We deliver curated, color-graded high-resolution JPEGs (and 16-bit TIFFs upon commercial request). Unedited RAW files are retained by the studio as working negatives.',
      ms: 'Kami menyerahkan fail JPEG resolusi tinggi yang telah disaring dan disunting warna (atau TIFF 16-bit atas permintaan komersial). Fail RAW mentah kekal sebagai arkib kerja studio.',
    },
  },
  {
    id: 'faq-6',
    category: 'Coverage',
    question: {
      en: 'What happens if it rains during an outdoor wedding, automotive, or sports shoot?',
      ms: 'Apakah yang berlaku jika hujan semasa penggambaran luar, automotif, atau sukan?',
    },
    answer: {
      en: 'For outdoor automotive and portrait sessions, we offer one complimentary weather reschedule if heavy rain makes shooting unsafe. For live weddings and scheduled tournaments, we shoot right through with weather-sealed dual camera bodies.',
      ms: 'Untuk sesi automotif dan potret luar, kami menyediakan satu penjadualan semula percuma jika hujan lebat menghalang keselamatan. Untuk majlis perkahwinan dan kejohanan langsung, kami meneruskan liputan dengan kamera kalis cuaca.',
    },
  },
  {
    id: 'faq-7',
    category: 'Pricing',
    question: {
      en: 'Are travel charges included for Pahang and Klang Valley?',
      ms: 'Adakah caj perjalanan disertakan untuk Pahang dan Lembah Klang?',
    },
    answer: {
      en: 'Sessions within Temerloh carry zero travel fee. Shoots across wider Pahang and Klang Valley include a transparent flat-rate mileage and toll estimate clearly itemized in your quotation before confirmation.',
      ms: 'Sesi di sekitar Temerloh adalah tanpa caj perjalanan. Penggambaran di luar Temerloh merentasi Pahang dan Lembah Klang menyertakan anggaran jarak serta tol yang jelas dalam sebut harga sebelum anda mengesahkan tempahan.',
    },
  },
  {
    id: 'faq-8',
    category: 'Delivery',
    question: {
      en: 'How are final photographs delivered?',
      ms: 'Bagaimanakah gambar akhir diserahkan kepada klien?',
    },
    answer: {
      en: 'All deliverables are hosted in a private online high-resolution gallery (Google Photos / cloud gallery) where you can download full print-ready files and web-ready copies for 12 months.',
      ms: 'Semua hasil gambar dimuat naik ke galeri dalam talian beresolusi tinggi (Google Photos / pautan awan) untuk muat turun fail cetak penuh dan versi media sosial selama 12 bulan.',
    },
  },
];

export const TERMS_CLAUSES: TermClause[] = [
  {
    number: '01.',
    title: {
      en: 'Booking Confirmation & Retainer',
      ms: 'Pengesahan Tempahan & Deposit',
    },
    paragraphs: {
      en: [
        'All photography commissions with RASAGRAPH (RASAGRAPH RESOURCES · 202303109491 / CT0120950-K) are confirmed only upon written agreement together with a 30% booking retainer.',
        'Dates remain open until the retainer has cleared. The remaining 70% balance is due on or before the shoot date for commercial/automotive/sports sessions, or 7 days prior to wedding events.',
      ],
      ms: [
        'Semua tugasan fotografi bersama RASAGRAPH (RASAGRAPH RESOURCES · 202303109491 / CT0120950-K) hanya disahkan selepas persetujuan bertulis bersama bayaran deposit tempahan sebanyak 30%.',
        'Tarikh kekal terbuka selagi deposit belum dijelaskan. Baki 70% perlu dijelaskan pada atau sebelum tarikh penggambaran untuk sesi komersial/automotif/sukan, atau 7 hari sebelum majlis perkahwinan.',
      ],
    },
  },
  {
    number: '02.',
    title: {
      en: 'Regional Coverage & Travel (Pahang & Klang Valley)',
      ms: 'Liputan Wilayah & Perjalanan (Pahang & Lembah Klang)',
    },
    paragraphs: {
      en: [
        'RASAGRAPH operates from Temerloh, Pahang and regularly accepts assignments throughout Pahang and the Klang Valley.',
        'Any outstation mileage, highway tolls, accommodation (for multi-day or pre-dawn calls outside Temerloh), and venue or track permits are agreed transparently in writing before confirmation.',
      ],
      ms: [
        'RASAGRAPH beroperasi dari Temerloh, Pahang dan menerima tugasan secara tetap di seluruh Pahang serta Lembah Klang.',
        'Sebarang kos perjalanan luar kawasan, tol lebuh raya, penginapan (untuk tugasan berbilang hari atau panggilan subuh di luar Temerloh), serta permit masuk lokasi akan dipersetujui secara bertulis terlebih dahulu.',
      ],
    },
  },
  {
    number: '03.',
    title: {
      en: 'Rescheduling, Weather & Cancellation',
      ms: 'Penjadualan Semula, Cuaca & Pembatalan',
    },
    paragraphs: {
      en: [
        'Clients may request one reschedule at least 14 days prior to the shoot date at no extra fee, subject to calendar availability. Retainers remain transferable within 6 months.',
        'In the event of severe weather for outdoor automotive or portrait sessions, both parties may postpone to the next clear window without penalty. Cancellations under 14 days forfeit the 30% retainer.',
      ],
      ms: [
        'Klien boleh memohon satu penjadualan semula sekurang-kurangnya 14 hari sebelum tarikh asal tanpa caj tambahan, tertakluk kepada kekosongan kalendar dalam tempoh 6 bulan.',
        'Sekiranya berlaku cuaca buruk bagi sesi automotif atau potret luar, kedua-dua pihak boleh menunda ke tarikh lain tanpa penalti. Pembatalan kurang daripada 14 hari akan melucutkan deposit 30%.',
      ],
    },
  },
  {
    number: '04.',
    title: {
      en: 'Turnaround Time & Image Delivery',
      ms: 'Tempoh Siap & Serahan Gambar',
    },
    paragraphs: {
      en: [
        'Final edited high-resolution images are delivered digitally within 5–7 working days for sports, automotive, and editorial sessions, and 10–14 working days for full-day weddings.',
        'RASAGRAPH retains editorial curation discretion over final frame selection. Unedited RAW files remain the working archive of the studio unless licensed separately.',
      ],
      ms: [
        'Gambar akhir beresolusi tinggi diserahkan secara digital dalam 5–7 hari bekerja untuk sesi sukan, automotif, dan editorial, serta 10–14 hari bekerja untuk perkahwinan penuh.',
        'RASAGRAPH mengekalkan budi bicara pemilihan bingkai terbaik. Fail RAW mentah kekal sebagai arkib kerja studio melainkan dilesenkan secara berasingan.',
      ],
    },
  },
  {
    number: '05.',
    title: {
      en: 'Copyright, Personal Use & Commercial Licensing',
      ms: 'Hak Cipta, Kegunaan Peribadi & Lesen Komersial',
    },
    paragraphs: {
      en: [
        'Unless agreed otherwise in a commercial buyout, RASAGRAPH retains copyright to all photographs created. Private clients receive a perpetual personal license to print, share, and archive delivered photos.',
        'Commercial brands, teams, and event organizers receive usage rights as stated in their invoice. Third-party resale is prohibited without written consent.',
      ],
      ms: [
        'Melainkan dipersetujui dalam kontrak pembelian hak komersial, RASAGRAPH memegang hak cipta ke atas semua gambar yang dirakam. Klien peribadi menerima lesen kekal untuk mencetak, berkongsi, dan menyimpan gambar.',
        'Jenama komersial, pasukan sukan, dan penganjur acara menerima hak penggunaan seperti yang dinyatakan dalam invois. Penjualan semula kepada pihak ketiga adalah dilarang tanpa kebenaran bertulis.',
      ],
    },
  },
  {
    number: '06.',
    title: {
      en: 'Portfolio Display & Privacy Respect',
      ms: 'Paparan Portfolio & Privasi Klien',
    },
    paragraphs: {
      en: [
        'RASAGRAPH reserves the right to showcase selected photographs in its portfolio, gallery, and social channels.',
        'Clients requiring strict privacy or embargoed release may request a Private Gallery option prior to the shoot, which will be fully honored.',
      ],
      ms: [
        'RASAGRAPH berhak mempamerkan gambar pilihan di dalam portfolio, galeri laman web, dan saluran media sosial studio.',
        'Klien yang memerlukan privasi penuh boleh memohon pilihan Galeri Peribadi sebelum sesi bermula dan ia akan dihormati sepenuhnya.',
      ],
    },
  },
  {
    number: '07.',
    title: {
      en: 'Safety During Automotive & Sports Shoots',
      ms: 'Keselamatan Semasa Penggambaran Automotif & Sukan',
    },
    paragraphs: {
      en: [
        'During automotive rolling shoots and field sports coverage, all participants must comply with Malaysian traffic laws, venue marshals, and safety briefings. RASAGRAPH may pause any setup deemed unsafe.',
      ],
      ms: [
        'Semasa penggambaran automotif bergerak dan liputan sukan padang, semua peserta wajib mematuhi undang-undang jalan raya Malaysia, pegawai padang, serta taklimat keselamatan.',
      ],
    },
  },
  {
    number: '08.',
    title: {
      en: 'Equipment Redundancy & Liability',
      ms: 'Sandaran Peralatan & Had Liabiliti',
    },
    paragraphs: {
      en: [
        'RASAGRAPH shoots with dual-card camera bodies and backup lenses on every assignment, backed up across redundant drives immediately post-shoot. In the rare event of unforeseen emergency preventing coverage, all fees paid will be refunded in full.',
      ],
      ms: [
        'RASAGRAPH menggunakan kamera dwi-kad memori serta lensa sandaran dalam setiap tugasan dan menyandar data sejurus selepas sesi. Sekiranya berlaku kecemasan luar jangka yang menghalang liputan, semua bayaran yang diterima akan dipulangkan sepenuhnya.',
      ],
    },
  },
  {
    number: '09.',
    title: {
      en: 'Interactive Map & Location Tools',
      ms: 'Peta Interaktif & Alat Lokasi',
    },
    paragraphs: {
      en: [
        'Our booking page integrates Google Maps features to help clients pin shoot venues. Use of the interactive map is subject to the Google Maps/Google Earth Additional Terms of Service and Google Privacy Policy.',
      ],
      ms: [
        'Halaman tempahan kami menggunakan ciri Google Maps untuk membantu klien menanda lokasi penggambaran. Penggunaan peta interaktif tertakluk kepada Terma Perkhidmatan Tambahan Google Maps/Google Earth serta Dasar Privasi Google.',
      ],
    },
  },
];

export const ALL_PORTFOLIO_WORKS: PortfolioWork[] = [
  ...PORTFOLIO_WORKS,
  ...ARCHIVE_PORTFOLIO_WORKS,
];

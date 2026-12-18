import { GalleryCategoryFilter, Language } from '../types/portfolio';

export const UI_COPY: Record<
  Language,
  {
    nav: {
      home: string;
      gallery: string;
      gear: string;
      about: string;
      faq: string;
      terms: string;
      enquire: string;
      enquireNow: string;
    };
    home: {
      covering: string;
      heroKicker: string;
      heroHeadline: string;
      heroLead: string;
      bookShoot: string;
      viewGallery: string;
      featuredCaptionLabel: string;
      featuredCaptionTitle: string;
      shutterTrigger: string;
      stats: { value: string; label: string }[];
      marqueeItems: string[];
      selectedWorksKicker: string;
      selectedWorksTitle: string;
      exploreAllWorks: string;
      disciplinesKicker: string;
      disciplinesTitle: string;
      disciplinesBody: string;
      readAbout: string;
      enquireBtn: string;
      testimonialsKicker: string;
      testimonialsTitle: string;
      ctaKicker: string;
      ctaTitle: string;
      ctaBody: string;
      ctaButton: string;
      whatsappBtn: string;
    };
    gallery: {
      kicker: string;
      title: string;
      subtitle: string;
      categories: { key: GalleryCategoryFilter; label: string }[];
      seriesCountSingular: string;
      seriesCountPlural: string;
      emptyTitle: string;
      emptyBody: string;
    };
    gear: {
      kicker: string;
      title: string;
      subtitle: string;
      openBagBtn: string;
      closeBagBtn: string;
      resetCamBtn: string;
      hideControls: string;
      showControls: string;
      closedHint: string;
      openHint: string;
      bagLabel: string;
      bagDesc: string;
      specFocal: string;
      specRole: string;
      bookWithKit: string;
    };
    about: {
      kicker: string;
      title: string;
      lead: string;
      p1: string;
      p2: string;
      homeBase: string;
      coverageCorridor: string;
      registeredEntity: string;
      followSocials: string;
      steps: { index: string; title: string; body: string }[];
      ctaPrompt: string;
      ctaButton: string;
    };
    faq: {
      kicker: string;
      title: string;
      subtitle: string;
      categories: { key: 'All' | 'Booking' | 'Coverage' | 'Delivery' | 'Pricing'; label: string }[];
      ctaTitle: string;
      ctaBody: string;
      ctaButton: string;
    };
    terms: {
      kicker: string;
      title: string;
      effective: string;
      clauseIndex: string;
      ctaTitle: string;
      ctaButton: string;
    };
    enquire: {
      kicker: string;
      title: string;
      subtitle: string;
      step1Title: string;
      shootOptions: { value: 'Wedding' | 'Sports' | 'Automotive' | 'Portrait & Editorial' | 'Events & Corporate' | 'Others'; label: string }[];
      customShootLabel: string;
      customShootPlaceholder: string;
      step2Title: string;
      dateLabel: string;
      timeLabel: string;
      quickTimeLabel: string;
      timePresets: { label: string; value: string }[];
      locationLabel: string;
      locationPlaceholder: string;
      mapSearchPlaceholder: string;
      mapUseCurrent: string;
      mapLocating: string;
      mapGeoError: string;
      mapHint: string;
      mapPinnedCoords: string;
      mapOpenPreview: string;
      step3Title: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      optionalLabel: string;
      phoneLabel: string;
      messageLabel: string;
      messagePlaceholder: string;
      requiredLegend: string;
      termsPrefix: string;
      termsLink: string;
      submitBtn: string;
      validationMissing: string;
      validationOther: string;
      confirmedTitle: string;
      confirmedBody: string;
      summaryType: string;
      summaryDateTime: string;
      summaryLocation: string;
      summaryContact: string;
      summaryDetails: string;
      whatsappPreviewLabel: string;
      sendWhatsapp: string;
      sendEmail: string;
      copyMessage: string;
      copiedMessage: string;
      submitAnother: string;
      sidebarTitle: string;
      phoneWhatsappLabel: string;
      emailLabelShort: string;
      baseCoverageLabel: string;
      coversPrefix: string;
    };
    modal: {
      client: string;
      deliverables: string;
      telemetry: string;
      albumSource: string;
      openAlbum: string;
      bookSimilar: string;
    };
    footer: {
      navHeading: string;
      contactHeading: string;
      basedIn: string;
      covers: string;
      rights: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      gallery: 'Gallery',
      gear: 'My Gear',
      about: 'About',
      faq: 'FAQ',
      terms: 'Terms',
      enquire: 'Book Now',
      enquireNow: 'Book Now',
    },
    home: {
      covering: 'Covering',
      heroKicker: 'Photography Studio · Wedding · Sports · Automotive · Editorial',
      heroHeadline: 'RASAGRAPH',
      heroLead:
        'From the Malay word “Rasa” (to feel) and “Graph” (photograph)—RASAGRAPH exists to capture emotion you can genuinely feel and experience through every photograph.',
      bookShoot: 'Book Now',
      viewGallery: 'View Full Gallery',
      featuredCaptionLabel: 'On The Touchline',
      featuredCaptionTitle: 'RASAGRAPH — Pahang & Klang Valley',
      shutterTrigger: 'Shutter',
      stats: [
        { value: '180+', label: 'Commissions Completed' },
        { value: '2 Regions', label: 'Pahang & Klang Valley' },
        { value: '48 hrs', label: 'Sneak-Peek Turnaround' },
        { value: '5–14 Days', label: 'Full Graded Gallery Delivery' },
      ],
      marqueeItems: [
        'Selected Works',
        'Wedding & Solemnisation',
        'Sports Action',
        'Automotive & Night Builds',
        'Temerloh, Pahang',
        'Klang Valley',
      ],
      selectedWorksKicker: 'Selected Works',
      selectedWorksTitle: 'Frames defined by timing, emotion, and light.',
      exploreAllWorks: 'Explore Full Gallery',
      disciplinesKicker: 'Shoot Disciplines',
      disciplinesTitle: 'Built for fast action and quiet vows alike.',
      disciplinesBody:
        'Whether freezing a championship embrace under stadium floodlights or documenting family emotion at an Akad Nikah in Pahang, every assignment receives full pre-shoot planning and clean tonal grading.',
      readAbout: 'Read About RASAGRAPH',
      enquireBtn: 'Book Now',
      testimonialsKicker: 'Client Stories',
      testimonialsTitle: 'Trusted across Pahang & Klang Valley',
      ctaKicker: 'Available for 2026 / 2027 Commissions',
      ctaTitle: 'Planning a wedding, matchday, or automotive feature?',
      ctaBody:
        'Share your shoot type, preferred date, time, and location in Pahang or Klang Valley. We reply within 24 hours.',
      ctaButton: 'Book Now',
      whatsappBtn: 'WhatsApp',
    },
    gallery: {
      kicker: 'Photography Archive',
      title: 'Curated Emotion & Field Gallery',
      subtitle:
        'All 179 curated frames from the official RASAGRAPH PORTFOLIO album—spanning stadium football, SUKMA futsal, field hockey, netball, handball, softball, Le Tour de Langkawi cycling, road runs, and documentary moments.',
      categories: [
        { key: 'All', label: 'All' },
        { key: 'Football', label: 'Football & Futsal' },
        { key: 'Court & Field', label: 'Hockey, Netball & Softball' },
        { key: 'Cycling & Run', label: 'Cycling & Run' },
        { key: 'Editorial', label: 'Editorial & Events' },
      ],
      seriesCountSingular: 'Frame',
      seriesCountPlural: 'Frames',
      emptyTitle: 'No works in this category yet',
      emptyBody: 'Switch to All to explore the full curated archive.',
    },
    gear: {
      kicker: 'Interactive 3D Kit Studio',
      title: 'Inside The RASAGRAPH Camera Suitcase',
      subtitle:
        'Click the camera suitcase in 3D space to open the cover and inspect the Canon R10 body along with our Sigma and Canon lenses.',
      openBagBtn: 'Open Suitcase',
      closeBagBtn: 'Close Suitcase',
      resetCamBtn: 'Reset View',
      hideControls: 'Hide Controls',
      showControls: 'Show Controls',
      closedHint: 'Click the 3D suitcase to open & inspect gear',
      openHint: 'Click any lens or camera body to spotlight & inspect specs',
      bagLabel: 'RASAGRAPH Hard Case',
      bagDesc:
        'Protective camera suitcase carrying our Canon R10 mirrorless body, Sigma 70-200mm f/2.6 & 17-50mm f/2.8 EX zooms, and Canon EF 50mm f/1.8 prime.',
      specFocal: 'Mount & Optics',
      specRole: 'Field Assignment',
      bookWithKit: 'Book With This Kit',
    },
    about: {
      kicker: 'About Studio',
      title: 'RASAGRAPH — Based in Temerloh, Built for Everywhere Between Coast and City.',
      lead:
        'RASAGRAPH is an independent photography practice under RASAGRAPH RESOURCES, rooted in Temerloh, Pahang and serving clients across Pahang and the Klang Valley.',
      p1: 'Our work spans tournament and national-level sports coverage (SUKMA, Le Tour de Langkawi, state football and hockey), Malay and modern weddings, night and rolling automotive commissions, and quiet editorial portraits. Regardless of the subject, the goal stays identical: genuine human emotion, disciplined framing, and clean tonal grading.',
      p2: 'Operating from central Pahang gives us rapid road access both eastward toward Kuantan and Pekan and westward across the Titiwangsa range into Kuala Lumpur, Petaling Jaya, Shah Alam, and Putrajaya.',
      homeBase: 'Home Base',
      coverageCorridor: 'Coverage Corridor',
      registeredEntity: 'SSM Registration',
      followSocials: 'Follow Us',
      steps: [
        {
          index: '01.',
          title: 'Location & Light Planning',
          body: 'Before every session we align on sun angles, venue timelines, or stadium lighting conditions so key moments are never missed.',
        },
        {
          index: '02.',
          title: 'Unobtrusive Direction',
          body: 'Natural prompts over stiff posing. On tournament pitches and wedding aisles alike, we stay agile so genuine emotion and motion take center stage.',
        },
        {
          index: '03.',
          title: 'Archival Grading & Delivery',
          body: 'Every delivered frame is individually balanced for natural skin tones, jersey vibrancy, or monochrome contrast, backed up across dual drives.',
        },
      ],
      ctaPrompt: 'Have a date in mind across Pahang or Klang Valley?',
      ctaButton: 'Book Now',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      title: 'Booking, Travel & Delivery Clarity',
      subtitle:
        'Everything you need to know about commissioning RASAGRAPH across Temerloh, Pahang, and the Klang Valley.',
      categories: [
        { key: 'All', label: 'All' },
        { key: 'Booking', label: 'Booking' },
        { key: 'Coverage', label: 'Coverage' },
        { key: 'Delivery', label: 'Delivery' },
        { key: 'Pricing', label: 'Pricing' },
      ],
      ctaTitle: 'Need a custom quotation or multi-day schedule?',
      ctaBody:
        'Tell us your shoot date, location, and requirements—we respond within 24 hours.',
      ctaButton: 'Book Now',
    },
    terms: {
      kicker: 'Studio Agreement',
      title: 'Terms & Conditions',
      effective: 'Effective 2026 · Applicable to all photography commissions booked with',
      clauseIndex: 'Clause Index',
      ctaTitle: 'Questions regarding licensing or NDA coverage?',
      ctaButton: 'Book Now',
    },
    enquire: {
      kicker: 'Booking & Enquiry',
      title: 'Book Now — Reserve Your Shoot Date',
      subtitle:
        'Select your shoot category, preferred date, location, and timing. We cover all of Pahang and Klang Valley from our base in Temerloh.',
      step1Title: '01. Type of Shoot',
      shootOptions: [
        { value: 'Wedding', label: 'Wedding' },
        { value: 'Sports', label: 'Sports' },
        { value: 'Automotive', label: 'Automotive' },
        { value: 'Portrait & Editorial', label: 'Portrait & Editorial' },
        { value: 'Events & Corporate', label: 'Events & Corporate' },
        { value: 'Others', label: 'Others' },
      ],
      customShootLabel: 'Specify your shoot type',
      customShootPlaceholder: 'e.g., Product launch, architecture, graduation, family...',
      step2Title: '02. Date, Time & Location',
      dateLabel: 'Preferred Date',
      timeLabel: 'Preferred Start Time',
      quickTimeLabel: 'Quick time:',
      timePresets: [
        { label: 'Dawn · 06:30', value: '06:30' },
        { label: 'Morning · 09:30', value: '09:30' },
        { label: 'Golden Hour · 17:30', value: '17:30' },
        { label: 'Night · 20:00', value: '20:00' },
      ],
      locationLabel: 'Shoot Location / Venue',
      locationPlaceholder: 'Type venue name or search on Google Maps below...',
      mapSearchPlaceholder: 'Search venue, stadium, hall, or address on Google Maps...',
      mapUseCurrent: 'Use My Location',
      mapLocating: 'Locating...',
      mapGeoError: 'Unable to access your current location. Search or click the map to drop a pin.',
      mapHint: 'Click anywhere on the map or drag the white pin to set the exact shoot spot.',
      mapPinnedCoords: 'Pin',
      mapOpenPreview: 'View in Maps',
      step3Title: '03. Your Contact & Specific Details',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email Address',
      optionalLabel: '(Optional)',
      phoneLabel: 'Phone / WhatsApp',
      messageLabel: 'Specific Shoot Details & Brief',
      messagePlaceholder:
        'Share key details for your shoot—estimated duration, venue name, vehicle model, tournament schedule, or moodboard notes...',
      requiredLegend: 'indicates required fields',
      termsPrefix: 'By submitting a booking request, you acknowledge our',
      termsLink: 'Terms & Conditions',
      submitBtn: 'Book Now',
      validationMissing: 'Please complete the required fields: shoot date, location, full name, and phone/WhatsApp.',
      validationOther: 'Please specify your shoot type under "Others".',
      confirmedTitle: 'Booking Request Prepared for RASAGRAPH',
      confirmedBody:
        'Your booking brief is neatly formatted below. Send it directly via WhatsApp or Email so we can confirm availability for your date.',
      summaryType: 'Shoot Type',
      summaryDateTime: 'Date & Time',
      summaryLocation: 'Location',
      summaryContact: 'Client Contact',
      summaryDetails: 'Specific Details',
      whatsappPreviewLabel: 'WhatsApp Message Preview',
      sendWhatsapp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      copyMessage: 'Copy Message',
      copiedMessage: 'Copied',
      submitAnother: 'Submit Another Request',
      sidebarTitle: 'Direct Studio Contact',
      phoneWhatsappLabel: 'Phone & WhatsApp',
      emailLabelShort: 'Email',
      baseCoverageLabel: 'Base & Coverage Area',
      coversPrefix: 'Covers entire',
    },
    modal: {
      client: 'Client / Event',
      deliverables: 'Deliverables',
      telemetry: 'Capture Telemetry',
      albumSource: 'Album Source',
      openAlbum: 'View Full Google Photos Album',
      bookSimilar: 'Book Now — Similar Shoot',
    },
    footer: {
      navHeading: 'Navigation',
      contactHeading: 'Direct Booking & Studio',
      basedIn: 'Based in',
      covers: 'Covers',
      rights: 'All rights reserved.',
    },
  },
  ms: {
    nav: {
      home: 'Utama',
      gallery: 'Galeri',
      gear: 'Peralatan',
      about: 'Tentang',
      faq: 'Soalan Lazim',
      terms: 'Terma',
      enquire: 'Tempah Slot',
      enquireNow: 'Tempah Slot',
    },
    home: {
      covering: 'Liputan',
      heroKicker: 'Studio Fotografi · Perkahwinan · Sukan · Automotif · Editorial',
      heroHeadline: 'RASAGRAPH',
      heroLead:
        'Gabungan kata “Rasa” dan “Graph” (fotografi)—RASAGRAPH merakam detik supaya setiap foto membangkitkan rasa dan pengalaman yang benar-benar dihayati.',
      bookShoot: 'Tempah Slot',
      viewGallery: 'Lihat Galeri Penuh',
      featuredCaptionLabel: 'Di Tepi Padang',
      featuredCaptionTitle: 'RASAGRAPH — Pahang & Lembah Klang',
      shutterTrigger: 'Shutter',
      stats: [
        { value: '180+', label: 'Tugasan Diselesaikan' },
        { value: '2 Wilayah', label: 'Pahang & Lembah Klang' },
        { value: '48 jam', label: 'Pratonton Awal Pantas' },
        { value: '5–14 Hari', label: 'Serahan Galeri Penuh' },
      ],
      marqueeItems: [
        'Karya Terpilih',
        'Perkahwinan & Akad Nikah',
        'Aksi Sukan',
        'Automotif & Siri Malam',
        'Temerloh, Pahang',
        'Lembah Klang',
      ],
      selectedWorksKicker: 'Karya Terpilih',
      selectedWorksTitle: 'Bingkai yang dibentuk oleh ketepatan masa, emosi, dan cahaya.',
      exploreAllWorks: 'Terokai Galeri Penuh',
      disciplinesKicker: 'Bidang Penggambaran',
      disciplinesTitle: 'Dibina untuk aksi pantas dan detik penuh emosi.',
      disciplinesBody:
        'Sama ada membekukan dakapan kemenangan di bawah lampu limpah stadium atau merakam kasih keluarga di majlis Akad Nikah di Pahang, setiap tugasan menerima perancangan lokasi dan suntingan warna yang teliti.',
      readAbout: 'Kenali RASAGRAPH',
      enquireBtn: 'Tempah Slot',
      testimonialsKicker: 'Testimoni Klien',
      testimonialsTitle: 'Dipercayai di seluruh Pahang & Lembah Klang',
      ctaKicker: 'Tempahan Dibuka untuk 2026 / 2027',
      ctaTitle: 'Merancang majlis perkahwinan, kejohanan sukan, atau sesi automotif?',
      ctaBody:
        'Kongsi jenis penggambaran, tarikh pilihan, masa, dan lokasi anda di Pahang atau Lembah Klang. Kami membalas dalam masa 24 jam.',
      ctaButton: 'Tempah Slot',
      whatsappBtn: 'WhatsApp',
    },
    gallery: {
      kicker: 'Arkib Fotografi',
      title: 'Galeri Emosi & Karya Lapangan Terpilih',
      subtitle:
        'Kesemua 179 bingkai pilihan daripada album rasmi PORTFOLIO RASAGRAPH—merangkumi bola sepak stadium, futsal SUKMA, hoki padang, bola jaring, bola baling, sofbol, Le Tour de Langkawi, larian jalanan, dan detik dokumentari.',
      categories: [
        { key: 'All', label: 'Semua' },
        { key: 'Football', label: 'Bola Sepak & Futsal' },
        { key: 'Court & Field', label: 'Hoki, Bola Jaring & Sofbol' },
        { key: 'Cycling & Run', label: 'Lumba Basikal & Larian' },
        { key: 'Editorial', label: 'Editorial & Acara' },
      ],
      seriesCountSingular: 'Foto',
      seriesCountPlural: 'Foto',
      emptyTitle: 'Tiada karya dalam kategori ini',
      emptyBody: 'Tukar ke Semua untuk menerokai keseluruhan arkib pilihan.',
    },
    gear: {
      kicker: 'Studio Peralatan 3D Interaktif',
      title: 'Di Dalam Beg Kamera RASAGRAPH',
      subtitle:
        'Klik beg kamera dalam ruang 3D untuk membuka penutup dan melihat Canon R10 serta lensa Sigma dan Canon kami untuk tugasan di Pahang & Lembah Klang.',
      openBagBtn: 'Buka Beg Kamera',
      closeBagBtn: 'Tutup Beg',
      resetCamBtn: 'Set Semula Paparan',
      hideControls: 'Sembunyi Kawalan',
      showControls: 'Papar Kawalan',
      closedHint: 'Klik beg 3D untuk buka & periksa peralatan',
      openHint: 'Klik mana-mana lensa atau kamera untuk melihat spesifikasi',
      bagLabel: 'Beg Keselamatan RASAGRAPH',
      bagDesc:
        'Beg kamera pelapik khas yang memuatkan badan Canon R10, lensa Sigma 70-200mm f/2.6 & 17-50mm f/2.8 EX, serta Canon EF 50mm f/1.8.',
      specFocal: 'Optik & Lekapan',
      specRole: 'Kegunaan Lapangan',
      bookWithKit: 'Tempah Dengan Set Ini',
    },
    about: {
      kicker: 'Tentang Studio',
      title: 'RASAGRAPH — Berpangkalan di Temerloh, Bersedia ke Pantai Timur & Ibu Kota.',
      lead:
        'RASAGRAPH ialah studio fotografi bebas di bawah RASAGRAPH RESOURCES, berakar di Temerloh, Pahang dan berkhidmat untuk klien di seluruh Pahang serta Lembah Klang.',
      p1: 'Kerja kami merangkumi liputan kejohanan sukan peringkat negeri dan kebangsaan (SUKMA, Le Tour de Langkawi, bola sepak dan hoki), majlis perkahwinan tradisional serta moden, penggambaran automotif malam, dan potret editorial. Matlamatnya sentiasa sama: emosi manusia yang jujur, komposisi berdisiplin, dan tona warna yang kemas.',
      p2: 'Beroperasi dari tengah Pahang memberi kami akses pantas sama ada ke timur menuju Kuantan dan Pekan atau ke barat merentasi Banjaran Titiwangsa ke Kuala Lumpur, Petaling Jaya, Shah Alam, dan Putrajaya.',
      homeBase: 'Pangkalan Utama',
      coverageCorridor: 'Kawasan Liputan',
      registeredEntity: 'Pendaftaran SSM',
      followSocials: 'Ikuti Kami',
      steps: [
        {
          index: '01.',
          title: 'Perancangan Lokasi & Cahaya',
          body: 'Sebelum setiap sesi, kami menyemak arah matahari, atur cara majlis, atau pencahayaan stadium supaya detik penting tidak terlepas.',
        },
        {
          index: '02.',
          title: 'Arahan Semula Jadi',
          body: 'Panduan santai tanpa gaya kaku. Di padang kejohanan mahupun pelamin perkahwinan, kami bergerak pantas agar emosi dan aksi sebenar terserlah.',
        },
        {
          index: '03.',
          title: 'Suntingan & Arkib Selamat',
          body: 'Setiap foto yang diserahkan dilaraskan secara individu untuk tona kulit semula jadi atau kontras monokrom, serta disandar pada dwi-pemacu.',
        },
      ],
      ctaPrompt: 'Sudah ada tarikh di Pahang atau Lembah Klang?',
      ctaButton: 'Tempah Slot',
    },
    faq: {
      kicker: 'Soalan Lazim',
      title: 'Maklumat Tempahan, Perjalanan & Serahan',
      subtitle:
        'Segala yang perlu anda ketahui tentang menempah RASAGRAPH di Temerloh, Pahang, dan Lembah Klang.',
      categories: [
        { key: 'All', label: 'Semua' },
        { key: 'Booking', label: 'Tempahan' },
        { key: 'Coverage', label: 'Liputan' },
        { key: 'Delivery', label: 'Serahan' },
        { key: 'Pricing', label: 'Harga' },
      ],
      ctaTitle: 'Perlukan sebut harga khas atau jadual berbilang hari?',
      ctaBody:
        'Beritahu kami tarikh, lokasi, dan keperluan anda—kami akan membalas dalam 24 jam.',
      ctaButton: 'Tempah Slot',
    },
    terms: {
      kicker: 'Perjanjian Studio',
      title: 'Terma & Syarat',
      effective: 'Berkuat kuasa 2026 · Terpakai untuk semua tugasan fotografi bersama',
      clauseIndex: 'Indeks Klausa',
      ctaTitle: 'Ada soalan berkaitan hak penggunaan atau privasi?',
      ctaButton: 'Tempah Slot',
    },
    enquire: {
      kicker: 'Tempahan & Pertanyaan',
      title: 'Tempah Slot Penggambaran Anda',
      subtitle:
        'Pilih jenis penggambaran, tarikh pilihan, lokasi, dan masa. Kami membuat liputan di seluruh Pahang dan Lembah Klang dari Temerloh.',
      step1Title: '01. Jenis Penggambaran',
      shootOptions: [
        { value: 'Wedding', label: 'Perkahwinan' },
        { value: 'Sports', label: 'Sukan' },
        { value: 'Automotive', label: 'Automotif' },
        { value: 'Portrait & Editorial', label: 'Potret & Editorial' },
        { value: 'Events & Corporate', label: 'Acara & Korporat' },
        { value: 'Others', label: 'Lain-lain' },
      ],
      customShootLabel: 'Nyatakan jenis penggambaran anda',
      customShootPlaceholder: 'cth., Pelancaran produk, seni bina, konvokesyen, keluarga...',
      step2Title: '02. Tarikh, Masa & Lokasi',
      dateLabel: 'Tarikh Pilihan',
      timeLabel: 'Masa Mula Pilihan',
      quickTimeLabel: 'Pilihan pantas:',
      timePresets: [
        { label: 'Subuh · 06:30', value: '06:30' },
        { label: 'Pagi · 09:30', value: '09:30' },
        { label: 'Petang · 17:30', value: '17:30' },
        { label: 'Malam · 20:00', value: '20:00' },
      ],
      locationLabel: 'Lokasi / Tempat Penggambaran',
      locationPlaceholder: 'Taip nama tempat atau cari di Google Maps di bawah...',
      mapSearchPlaceholder: 'Cari dewan, stadium, lokasi, atau alamat di Google Maps...',
      mapUseCurrent: 'Guna Lokasi Semasa',
      mapLocating: 'Mengesan...',
      mapGeoError: 'Tidak dapat mengakses lokasi semasa. Sila cari atau klik peta untuk letak pin.',
      mapHint: 'Klik di mana-mana pada peta atau seret pin putih untuk menetapkan lokasi tepat.',
      mapPinnedCoords: 'Pin',
      mapOpenPreview: 'Buka di Maps',
      step3Title: '03. Maklumat Hubungan & Butiran Khusus',
      nameLabel: 'Nama Penuh',
      namePlaceholder: 'Nama anda',
      emailLabel: 'Alamat E-mel',
      optionalLabel: '(Pilihan)',
      phoneLabel: 'Telefon / WhatsApp',
      messageLabel: 'Butiran Khusus & Keperluan Sesi',
      messagePlaceholder:
        'Kongsi butiran penting—anggaran jam, nama dewan atau stadium, model kereta, atur cara acara, atau rujukan moodboard...',
      requiredLegend: 'menandakan ruangan wajib diisi',
      termsPrefix: 'Dengan menghantar tempahan ini, anda bersetuju dengan',
      termsLink: 'Terma & Syarat',
      submitBtn: 'Tempah Slot',
      validationMissing: 'Sila lengkapkan ruangan wajib: tarikh, lokasi, nama penuh, dan telefon/WhatsApp.',
      validationOther: 'Sila nyatakan jenis penggambaran di bawah "Lain-lain".',
      confirmedTitle: 'Tempahan Slot Sedia untuk RASAGRAPH',
      confirmedBody:
        'Ringkasan tempahan anda telah disusun kemas di bawah. Hantar terus melalui WhatsApp atau E-mel supaya kami dapat mengesahkan kekosongan tarikh anda.',
      summaryType: 'Jenis Penggambaran',
      summaryDateTime: 'Tarikh & Masa',
      summaryLocation: 'Lokasi',
      summaryContact: 'Maklumat Klien',
      summaryDetails: 'Butiran Khusus',
      whatsappPreviewLabel: 'Pratonton Mesej WhatsApp',
      sendWhatsapp: 'Hantar melalui WhatsApp',
      sendEmail: 'Hantar melalui E-mel',
      copyMessage: 'Salin Mesej',
      copiedMessage: 'Disalin',
      submitAnother: 'Hantar Tempahan Lain',
      sidebarTitle: 'Hubungi Studio Secara Terus',
      phoneWhatsappLabel: 'Telefon & WhatsApp',
      emailLabelShort: 'E-mel',
      baseCoverageLabel: 'Pangkalan & Kawasan Liputan',
      coversPrefix: 'Meliputi seluruh',
    },
    modal: {
      client: 'Klien / Acara',
      deliverables: 'Serahan',
      telemetry: 'Telemetri Kamera',
      albumSource: 'Sumber Album',
      openAlbum: 'Lihat Album Penuh Google Photos',
      bookSimilar: 'Tempah Slot Sesi Serupa',
    },
    footer: {
      navHeading: 'Navigasi',
      contactHeading: 'Tempahan Terus & Studio',
      basedIn: 'Berpangkalan di',
      covers: 'Liputan',
      rights: 'Hak cipta terpelihara.',
    },
  },
};

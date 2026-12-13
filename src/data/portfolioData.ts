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
  weddingIman: 'https://photos.app.goo.gl/PenNkyocSYQXj6eV8',
  shotShell: 'https://photos.app.goo.gl/i9Wk9q9mDVgFbBwB9',
  ltdl2026: 'https://photos.app.goo.gl/sUkLCEotF7fhaSgA8',
  sukmaFutsal: 'https://photos.app.goo.gl/38kcUmhKoAbKGwT69',
  sukmaGirls: 'https://photos.app.goo.gl/cfU8CPQmKij23B486',
  veteranFinal: 'https://photos.app.goo.gl/mFEGdYcBVnL2v8t89',
  randomMoreh: 'https://photos.app.goo.gl/9JMeVs4F3gKnnLyd6',
  bmg: 'https://photos.app.goo.gl/sbTvfjbkiyr8tuAZA',
  flow: 'https://photos.app.goo.gl/2r4qyS89wL2bCXXB7',
  ssnPahang: 'https://photos.app.goo.gl/2qRUwY3NZYg9dnk4A',
  smidinHoki: 'https://photos.app.goo.gl/ZjUzwSU1BjCCZXJQA',
  pahangKelantan: 'https://photos.app.goo.gl/BPZoC8hxLDov6vn6A',
};

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  // Top 6 featured on Home + full 27 in Gallery
  {
    id: 'sukma-embrace',
    title: {
      en: 'Embrace Under Stadium Lights',
      ms: 'Dakapan Kemenangan Di Bawah Lampu Stadium',
    },
    category: 'Sports',
    album: 'Final SUKMA Selangor Girls',
    albumUrl: ALBUM_LINKS.sukmaGirls,
    categoryLabel: {
      en: 'Sports · Emotion & Victory',
      ms: 'Sukan · Emosi & Kemenangan',
    },
    location: 'Selangor Stadium',
    year: '2026',
    client: 'SUKMA Selangor Girls',
    imageUrl: '/assets/gallery/sports_sukma_embrace.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-2',
    cameraSpecs: '200mm · f/2.8 · 1/1000s · ISO 2500',
    summary: {
      en: 'Raw joy and shared relief captured between teammates at the final whistle.',
      ms: 'Kegembiraan tulus dan kelegaan yang dikongsi bersama rakan sepasukan ketika wisel penamat.',
    },
    narrative: {
      en: 'From the SUKMA Selangor Girls Final album. Warm floodlight bokeh frames three players embracing tightly after giving everything on the pitch.',
      ms: 'Daripada album Final SUKMA Selangor Girls. Cahaya bokeh stadium membingkai tiga pemain yang berpelukan erat selepas berjuang habis-habisan di padang.',
    },
    deliverables: {
      en: 'Tournament Finals Editorial Gallery',
      ms: 'Galeri Editorial Kejohanan Akhir',
    },
  },
  {
    id: 'wedding-iman-walk',
    title: {
      en: 'Procession of Joy — Iman & Ikin',
      ms: 'Perarakan Bahagia — Iman & Ikin',
    },
    category: 'Wedding',
    album: 'Wedding Iman & Ikin',
    albumUrl: ALBUM_LINKS.weddingIman,
    categoryLabel: {
      en: 'Wedding · Ceremonial Walk',
      ms: 'Perkahwinan · Perarakan Pengantin',
    },
    location: 'Pahang',
    year: '2025',
    client: 'Iman & Ikin',
    imageUrl: '/assets/gallery/wedding_iman_walk.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '35mm · f/2.2 · 1/1250s · ISO 200',
    summary: {
      en: 'Newlyweds walking side-by-side in classic black songket flanked by family smiles.',
      ms: 'Pasangan pengantin melangkah seiring dalam busana songket hitam diiringi senyuman keluarga.',
    },
    narrative: {
      en: 'Captured during the midday arrival procession for Iman & Ikin on 27 December 2025, preserving genuine warmth between family elders and friends.',
      ms: 'Dirakam ketika perarakan ketibaan Iman & Ikin pada 27 Disember 2025, mengekalkan kehangatan hubungan keluarga serta sahabat handai.',
    },
    deliverables: {
      en: '300+ Curated Wedding Frames',
      ms: '300+ Foto Perkahwinan Terpilih',
    },
  },
  {
    id: 'ltdl-climb-2026',
    title: {
      en: 'Out of the Saddle — LTdL Ascent',
      ms: 'Mendaki Bukit — Le Tour de Langkawi',
    },
    category: 'Sports',
    album: 'LTdL 2026',
    albumUrl: ALBUM_LINKS.ltdl2026,
    categoryLabel: {
      en: 'Cycling · Pro Peloton',
      ms: 'Lumba Basikal · Peloton Pro',
    },
    location: 'Pahang Mountain Stage',
    year: '2026',
    client: 'Le Tour de Langkawi 2026',
    imageUrl: '/assets/gallery/sports_ltdl_climb.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '135mm · f/2.8 · 1/1600s · ISO 400',
    summary: {
      en: 'Pure grit and uphill cadence shadowed closely by broadcast moto crews.',
      ms: 'Kecekalan dan kayuhan bertenaga mendaki cerun sambil diiringi motosikal penyiaran.',
    },
    narrative: {
      en: 'From Le Tour de Langkawi 2026. Shot along the steep gradient where every grimace and standing pedal stroke tells the story of the climb.',
      ms: 'Daripada liputan Le Tour de Langkawi 2026. Dirakam di laluan cerun curam di mana setiap ekspresi dan kayuhan berdiri menceritakan cabaran pendakian.',
    },
    deliverables: {
      en: 'Stage Press & Editorial Series',
      ms: 'Siri Editorial & Akhbar Peringkat',
    },
  },
  {
    id: 'auto-shell-dark',
    title: {
      en: 'Midnight Gloss — Station Reflections',
      ms: 'Kilauan Tengah Malam — Pantulan Stesen',
    },
    category: 'Automotive',
    album: 'Shot at Shell',
    albumUrl: ALBUM_LINKS.shotShell,
    categoryLabel: {
      en: 'Automotive · Night Static',
      ms: 'Automotif · Statik Malam',
    },
    location: 'Klang Valley / Pahang',
    year: '2026',
    client: 'Shot at Shell Feature',
    imageUrl: '/assets/gallery/auto_shell_dark.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '50mm · f/1.8 · 1/200s · ISO 800',
    summary: {
      en: 'Mirror-like metallic paintwork sculpting overhead station lights after hours.',
      ms: 'Cat metalik berkilau bak cermin memantulkan cahaya lampu stesen pada waktu malam.',
    },
    narrative: {
      en: 'From the Shot at Shell night feature. Clean low-angle framing uses station canopy lighting to trace every body line and deep-dish wheel rim.',
      ms: 'Daripada siri malam Shot at Shell. Sudut rendah memanfaatkan pencahayaan kanopi stesen bagi menyerlahkan garisan badan dan rim kereta.',
    },
    deliverables: {
      en: 'Night Automotive Showcase',
      ms: 'Pameran Automotif Malam',
    },
  },
  {
    id: 'futsal-save-final',
    title: {
      en: 'Full-Stretch Denial — SUKMA Final',
      ms: 'Tampanan Penuh — Final SUKMA',
    },
    category: 'Sports',
    album: 'WPKL SUKMA Futsal Wanita',
    albumUrl: ALBUM_LINKS.sukmaFutsal,
    categoryLabel: {
      en: 'Futsal · Finals Reflex',
      ms: 'Futsal · Refleks Pentas Akhir',
    },
    location: 'Klang Valley Arena',
    year: '2026',
    client: 'WPKL SUKMA Futsal Wanita',
    imageUrl: '/assets/gallery/sports_futsal_save.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '135mm · f/2.0 · 1/1600s · ISO 2000',
    summary: {
      en: 'Split-second floor save frozen mid-split during the women’s futsal final.',
      ms: 'Penyelamatan saat akhir di atas gelanggang dirakam tepat ketika penjaga gol melunjur.',
    },
    narrative: {
      en: 'Courtside reflex shot from the WPKL SUKMA Women’s Futsal Final, capturing the goalkeeper’s intense eyes locked on the ball inches from the line.',
      ms: 'Rakaman pantas di tepi gelanggang Final Futsal Wanita SUKMA WPKL, merakam tumpuan mata penjaga gol terhadap bola di garisan gol.',
    },
    deliverables: {
      en: '300+ Championship Court Frames',
      ms: '300+ Foto Kejohanan Gelanggang',
    },
  },
  {
    id: 'pahang-kelantan-celebration',
    title: {
      en: 'Stadium Roar — Goal Celebration',
      ms: 'Sorakan Stadium — Raikan Gol',
    },
    category: 'Sports',
    album: 'Pahang vs Kelantan',
    albumUrl: ALBUM_LINKS.pahangKelantan,
    categoryLabel: {
      en: 'Football · Night Floodlights',
      ms: 'Bola Sepak · Lampu Limpah Malam',
    },
    location: 'Pahang Stadium',
    year: '2026',
    client: 'Pahang vs Kelantan Matchday',
    imageUrl: '/assets/gallery/pahang_kelantan_celebration.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '200mm · f/2.8 · 1/1250s · ISO 3200',
    summary: {
      en: 'Electric team celebration captured seconds after finding the net under floodlights.',
      ms: 'Detik keriangan pasukan dirakam beberapa saat selepas menjaringkan gol di bawah lampu stadium.',
    },
    narrative: {
      en: 'From the Pahang vs Kelantan night fixture. Positioned behind the touchline to catch raw camaraderie and raised fists as players sprinted toward the supporters.',
      ms: 'Daripada perlawanan malam Pahang menentang Kelantan. Dirakam dari tepi padang bagi menangkap semangat setiakawan dan sorakan pemain ke arah penyokong.',
    },
    deliverables: {
      en: '300+ Matchday Editorial Frames',
      ms: '300+ Foto Editorial Perlawanan',
    },
  },

  // Remaining 21 Gallery Frames
  {
    id: 'wedding-iman-pelamin',
    title: {
      en: 'Quiet Poise on the Pelamin',
      ms: 'Ketenteraman Di Atas Pelamin',
    },
    category: 'Wedding',
    album: 'Wedding Iman & Ikin',
    albumUrl: ALBUM_LINKS.weddingIman,
    categoryLabel: {
      en: 'Wedding · Couple Portrait',
      ms: 'Perkahwinan · Potret Pasangan',
    },
    location: 'Pahang',
    year: '2025',
    client: 'Iman & Ikin',
    imageUrl: '/assets/gallery/wedding_iman_pelamin.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '50mm · f/2.0 · 1/400s · ISO 500',
    summary: {
      en: 'Soft natural window light framing the bride and groom in traditional black attire.',
      ms: 'Cahaya lembut semula jadi membingkai pasangan pengantin dalam busana hitam tradisional.',
    },
    narrative: {
      en: 'A serene portrait between guests greeting the dais, highlighting subtle hand henna details, woven rattan textures, and warm expressions.',
      ms: 'Potret tenang di celah-celah kunjungan tetamu, menonjolkan perincian inai, anyaman rotan, serta senyuman hangat pengantin.',
    },
    deliverables: {
      en: '300+ Curated Wedding Frames',
      ms: '300+ Foto Perkahwinan Terpilih',
    },
  },
  {
    id: 'wedding-iman-family',
    title: {
      en: 'Sisters & Mother’s Blessing',
      ms: 'Restu Ibu & Saudara',
    },
    category: 'Wedding',
    album: 'Wedding Iman & Ikin',
    albumUrl: ALBUM_LINKS.weddingIman,
    categoryLabel: {
      en: 'Wedding · Candid Family',
      ms: 'Perkahwinan · Keluarga Spontan',
    },
    location: 'Pahang',
    year: '2025',
    client: 'Iman & Ikin',
    imageUrl: '/assets/gallery/wedding_iman_family.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '35mm · f/2.2 · 1/320s · ISO 640',
    summary: {
      en: 'Unscripted laughter and tender family warmth gathered inside the hall.',
      ms: 'Gelak tawa spontan dan kemesraan keluarga yang dirakam di dalam dewan majlis.',
    },
    narrative: {
      en: 'Candid documentary moment showing generations sharing stories and gentle teasing right before the main reception.',
      ms: 'Momen dokumentari jujur yang memperlihatkan kemesraan ibu dan anak-anak berkongsi cerita sebelum majlis bersanding.',
    },
    deliverables: {
      en: '300+ Curated Wedding Frames',
      ms: '300+ Foto Perkahwinan Terpilih',
    },
  },
  {
    id: 'veteran-final-unity',
    title: {
      en: 'Respect Beyond the Final Whistle',
      ms: 'Hormat Melangkaui Wisel Penamat',
    },
    category: 'Sports',
    album: 'Final Liga Veteran Temerloh',
    albumUrl: ALBUM_LINKS.veteranFinal,
    categoryLabel: {
      en: 'Football · Brotherhood',
      ms: 'Bola Sepak · Persaudaraan',
    },
    location: 'Temerloh, Pahang',
    year: '2025',
    client: 'Liga Veteran Temerloh',
    imageUrl: '/assets/gallery/sports_veteran_unity.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '85mm · f/2.8 · 1/1000s · ISO 320',
    summary: {
      en: 'Opposing kits, arms around shoulders—true community football spirit in Temerloh.',
      ms: 'Berbeza jersi namun saling merangkul bahu—semangat sejati bola sepak komuniti Temerloh.',
    },
    narrative: {
      en: 'Shot after the 2025 Temerloh Veteran League Final, capturing lifelong friendships that outshine ninety minutes of fierce competition.',
      ms: 'Dirakam selepas Final Liga Veteran Temerloh 2025, mengabadikan persahabatan sejati yang mengatasi persaingan sembilan puluh minit.',
    },
    deliverables: {
      en: 'League Final Documentary Set',
      ms: 'Set Dokumentari Final Liga',
    },
  },
  {
    id: 'futsal-sisters',
    title: {
      en: 'Shoulder to Shoulder — Court Walk',
      ms: 'Bahu Ke Bahu — Selepas Perlawanan',
    },
    category: 'Sports',
    album: 'WPKL SUKMA Futsal Wanita',
    albumUrl: ALBUM_LINKS.sukmaFutsal,
    categoryLabel: {
      en: 'Futsal · Team Bond',
      ms: 'Futsal · Ikatan Pasukan',
    },
    location: 'Klang Valley Arena',
    year: '2026',
    client: 'WPKL SUKMA Futsal Wanita',
    imageUrl: '/assets/gallery/sports_futsal_sisters.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-2',
    cameraSpecs: '135mm · f/2.0 · 1/1000s · ISO 1600',
    summary: {
      en: 'Quiet teammate reassurance walking back across the court after an intense clash.',
      ms: 'Kata-kata semangat antara rakan sepasukan ketika berjalan meninggalkan gelanggang.',
    },
    narrative: {
      en: 'Vertical portrait from the SUKMA futsal finals capturing emotional support between teammates regardless of the scoreboard.',
      ms: 'Potret menegak dari pentas akhir futsal SUKMA yang menonjolkan sokongan moral antara rakan sepasukan.',
    },
    deliverables: {
      en: 'Championship Court Archive',
      ms: 'Arkib Kejohanan Gelanggang',
    },
  },
  {
    id: 'auto-shell-red',
    title: {
      en: 'Crimson Stance — Titanium Tip',
      ms: 'Garang Merah — Sentuhan Titanium',
    },
    category: 'Automotive',
    album: 'Shot at Shell',
    albumUrl: ALBUM_LINKS.shotShell,
    categoryLabel: {
      en: 'Automotive · Street Build',
      ms: 'Automotif · Jentera Jalanan',
    },
    location: 'Klang Valley / Pahang',
    year: '2026',
    client: 'Shot at Shell Feature',
    imageUrl: '/assets/gallery/auto_shell_red.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '50mm · f/2.0 · 1/250s · ISO 640',
    summary: {
      en: 'Rear three-quarter angle balancing crimson bodywork against dark asphalt.',
      ms: 'Sudut tiga suku belakang yang mengimbangi warna merah menyala dengan asfalt gelap.',
    },
    narrative: {
      en: 'Clean static study emphasizing matched red forged wheels, blue-burnt exhaust tip, and crisp night lighting.',
      ms: 'Kajian statik kemas menonjolkan padanan rim merah, hujung ekzos biru terbakar, serta pencahayaan malam yang tajam.',
    },
    deliverables: {
      en: 'Night Automotive Showcase',
      ms: 'Pameran Automotif Malam',
    },
  },
  {
    id: 'ltdl-duo-climb',
    title: {
      en: 'Teammates in Sync — Mountain Pace',
      ms: 'Seiring Mendaki — Rentak Pasukan',
    },
    category: 'Sports',
    album: 'LTdL 2026',
    albumUrl: ALBUM_LINKS.ltdl2026,
    categoryLabel: {
      en: 'Cycling · Team Tempo',
      ms: 'Lumba Basikal · Tempo Pasukan',
    },
    location: 'Pahang Mountain Stage',
    year: '2026',
    client: 'Le Tour de Langkawi 2026',
    imageUrl: '/assets/gallery/sports_ltdl_duo.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '200mm · f/2.8 · 1/1600s · ISO 400',
    summary: {
      en: 'Pair of riders matching cadence side-by-side through lush rainforest switchbacks.',
      ms: 'Dua pelumba menyelaraskan rentak kayuhan bersebelahan di selekoh hutan hujan.',
    },
    narrative: {
      en: 'Crisp telephoto compression frames the teal jerseys cleanly against deep green foliage during the queen stage climb.',
      ms: 'Pemampatan telefoto yang tajam memisahkan jersi pasukan daripada latar kehijauan hutan semasa peringkat pendakian.',
    },
    deliverables: {
      en: 'Stage Press & Editorial Series',
      ms: 'Siri Editorial & Akhbar Peringkat',
    },
  },
  {
    id: 'auto-flow-white',
    title: {
      en: 'Brutalist Concrete & Pearl White',
      ms: 'Konkrit Brutalis & Putih Mutiara',
    },
    category: 'Automotive',
    album: 'Flow',
    albumUrl: ALBUM_LINKS.flow,
    categoryLabel: {
      en: 'Automotive · Architectural',
      ms: 'Automotif · Seni Bina',
    },
    location: 'Pahang',
    year: '2026',
    client: 'Flow Showcase',
    imageUrl: '/assets/gallery/auto_flow_white.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-2',
    cameraSpecs: '85mm · f/2.0 · 1/1000s · ISO 200',
    summary: {
      en: 'Minimalist three-quarter profile parked beneath clean geometric concrete lines.',
      ms: 'Profil tiga suku minimalis di hadapan garisan konkrit seni bina yang bersih.',
    },
    narrative: {
      en: 'From the Flow series. Soft overcast light reveals every contour and bronze wheel spoke without harsh midday glare.',
      ms: 'Daripada siri Flow. Cahaya mendung yang lembut menyerlahkan setiap lekuk badan dan jejari rim gangsa tanpa silau berlebihan.',
    },
    deliverables: {
      en: 'Editorial Automotive Feature',
      ms: 'Rencana Automotif Editorial',
    },
  },
  {
    id: 'editorial-stadium-mps',
    title: {
      en: 'Empty Terrace Symmetry — Stadium MPS',
      ms: 'Simetri Teres Kosong — Stadium MPS',
    },
    category: 'Editorial',
    album: 'Final SUKMA Selangor Girls',
    albumUrl: ALBUM_LINKS.sukmaGirls,
    categoryLabel: {
      en: 'Editorial · Architecture',
      ms: 'Editorial · Seni Bina',
    },
    location: 'Selayang, Klang Valley',
    year: '2026',
    client: 'SUKMA Monograph',
    imageUrl: '/assets/gallery/editorial_stadium_mps.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-2',
    cameraSpecs: '50mm · f/4.0 · 1/500s · ISO 320',
    summary: {
      en: 'Quiet steel trusses and blue seating rows photographed before the crowd arrives.',
      ms: 'Kekuda besi dan deretan kerusi biru dirakam penuh simetri sebelum kehadiran penonton.',
    },
    narrative: {
      en: 'Architectural pause before matchday roar—clean lines and industrial shadows transform the stadium stand into pure geometry.',
      ms: 'Detik sunyi sebelum sorakan perlawanan—garisan kemas dan bayang struktur menjadikan tempat duduk stadium sebuah karya geometri.',
    },
    deliverables: {
      en: 'Architectural Monograph Plate',
      ms: 'Karya Monograf Seni Bina',
    },
  },
  {
    id: 'ssn-pahang-mist-14',
    title: {
      en: 'Stillness in Fog — #14',
      ms: 'Ketenangan Dalam Kabus — #14',
    },
    category: 'Editorial',
    album: 'SSN Pahang Girls Final',
    albumUrl: ALBUM_LINKS.ssnPahang,
    categoryLabel: {
      en: 'Editorial · Atmosphere',
      ms: 'Editorial · Suasana',
    },
    location: 'Pahang Turf',
    year: '2026',
    client: 'SSN Pahang Girls Final',
    imageUrl: '/assets/gallery/ssn_pahang_mist_14.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '135mm · f/2.0 · 1/1250s · ISO 640',
    summary: {
      en: 'Minimalist silhouette of player #14 standing quietly amid heavy morning mist.',
      ms: 'Siluet minimalis pemain #14 berdiri tenang di tengah kabus tebal pagi.',
    },
    narrative: {
      en: 'A quiet pause amidst tournament tension—negative space and cool mist turn a matchday frame into a fine-art sports study.',
      ms: 'Detik hening di tengah ketegangan kejohanan—ruang kosong dan kabus pagi menjadikan foto perlawanan ini sebuah karya seni sukan.',
    },
    deliverables: {
      en: 'Monograph Exhibition Plate',
      ms: 'Karya Pameran Monograf',
    },
  },
  {
    id: 'auto-moreh-night',
    title: {
      en: 'Late-Night Moreh & Headlight Glow',
      ms: 'Sesi Moreh Malam & Cahaya Lampu',
    },
    category: 'Automotive',
    album: 'Random Moreh',
    albumUrl: ALBUM_LINKS.randomMoreh,
    categoryLabel: {
      en: 'Automotive · Street Culture',
      ms: 'Automotif · Budaya Jalanan',
    },
    location: 'Temerloh, Pahang',
    year: '2026',
    client: 'Random Moreh Night Meet',
    imageUrl: '/assets/gallery/auto_moreh_night.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '35mm · f/1.8 · 1/160s · ISO 1250',
    summary: {
      en: 'Warm candid silhouette of an enthusiast checking the cabin after midnight.',
      ms: 'Momen jujur pemilik jentera meninjau ruang dalaman kereta selepas sesi moreh tengah malam.',
    },
    narrative: {
      en: 'From the Random Moreh night gathering—streetlights, illuminated storefront windows, and authentic car-meet camaraderie.',
      ms: 'Daripada perhimpunan malam Random Moreh—lampu jalan, cahaya kedai, dan keakraban komuniti automotif tempatan.',
    },
    deliverables: {
      en: 'Street Documentary Frame',
      ms: 'Foto Dokumentari Jalanan',
    },
  },
  {
    id: 'ssn-pahang-briefing',
    title: {
      en: 'Morning Mist Tactical Huddle',
      ms: 'Taklimat Taktikal Dalam Kabus Pagi',
    },
    category: 'Sports',
    album: 'SSN Pahang Girls Final',
    albumUrl: ALBUM_LINKS.ssnPahang,
    categoryLabel: {
      en: 'Field Hockey · Final',
      ms: 'Hoki Padang · Peringkat Akhir',
    },
    location: 'Pahang Turf',
    year: '2026',
    client: 'SSN Pahang Girls Final',
    imageUrl: '/assets/gallery/ssn_pahang_briefing.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '35mm · f/2.8 · 1/1000s · ISO 800',
    summary: {
      en: 'Pre-whistle tactical huddle framed against cool dawn fog and vibrant turf.',
      ms: 'Taklimat taktikal sebelum wisel permulaan berlatarkan kabus pagi dan padang tiruan.',
    },
    narrative: {
      en: 'Selected from the SSN Pahang Girls Final album. Wide framing captures the coach’s composure and the team’s unified focus.',
      ms: 'Dipilih daripada album SSN Pahang Girls Final. Komposisi luas menonjolkan ketenangan jurulatih serta fokus sepasukan.',
    },
    deliverables: {
      en: 'Tournament Finals Archive',
      ms: 'Arkib Kejohanan Akhir',
    },
  },
  {
    id: 'auto-shell-purple',
    title: {
      en: 'Deep Violet Curbside Angle',
      ms: 'Sudut Rendah Ungu Metalik',
    },
    category: 'Automotive',
    album: 'Shot at Shell',
    albumUrl: ALBUM_LINKS.shotShell,
    categoryLabel: {
      en: 'Automotive · Detail Study',
      ms: 'Automotif · Perincian Sudut',
    },
    location: 'Pahang / Klang Valley',
    year: '2026',
    client: 'Shot at Shell Feature',
    imageUrl: '/assets/gallery/auto_shell_purple.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '50mm · f/1.8 · 1/200s · ISO 800',
    summary: {
      en: 'Tilted low-ground study tracing fender flare, bronze wheel lip, and wet curb glow.',
      ms: 'Sudut rendah menonjolkan garisan fender, bibir rim, serta kilauan jalan selepas hujan.',
    },
    narrative: {
      en: 'Tight composition celebrating stance, rim dish depth, and rich metallic purple tones under sodium streetlamps.',
      ms: 'Komposisi rapat meraikan gaya stance, kelebaran rim, dan tona ungu metalik di bawah lampu jalan.',
    },
    deliverables: {
      en: 'Night Automotive Showcase',
      ms: 'Pameran Automotif Malam',
    },
  },
  {
    id: 'smidin-hoki-sprint',
    title: {
      en: 'Full Stride — Team Run',
      ms: 'Langkah Sepadu — Larian Pasukan',
    },
    category: 'Sports',
    album: 'Smidin Girls Hoki',
    albumUrl: ALBUM_LINKS.smidinHoki,
    categoryLabel: {
      en: 'Field Hockey · Action',
      ms: 'Hoki Padang · Aksi',
    },
    location: 'Pahang',
    year: '2026',
    client: 'Smidin Girls Hockey',
    imageUrl: '/assets/gallery/smidin_hoki_sprint.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '135mm · f/2.8 · 1/2000s · ISO 400',
    summary: {
      en: 'High-shutter action freezing synchronized stride and sticks mid-celebration.',
      ms: 'Kelajuan pengatup tinggi membekukan langkah serentak pasukan hoki Smidin.',
    },
    narrative: {
      en: 'From the Smidin Girls Hockey album. Crisp side-angle tracking isolated the red jerseys in mid-air momentum across the bright turf.',
      ms: 'Daripada album Smidin Girls Hoki. Sudut sisi berjaya merakam jersi merah dalam momentum larian pantas merentas padang.',
    },
    deliverables: {
      en: 'Full Tournament Coverage',
      ms: 'Liputan Kejohanan Penuh',
    },
  },
  {
    id: 'auto-bmg-cockpit',
    title: {
      en: 'Gauge Cluster & RASAGRAPH Decal',
      ms: 'Meter Kokpit & Lencana RASAGRAPH',
    },
    category: 'Editorial',
    album: 'BMG',
    albumUrl: ALBUM_LINKS.bmg,
    categoryLabel: {
      en: 'Automotive · Interior Detail',
      ms: 'Automotif · Perincian Dalaman',
    },
    location: 'Temerloh, Pahang',
    year: '2026',
    client: 'BMG Build Monograph',
    imageUrl: '/assets/gallery/auto_bmg_cockpit.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '50mm · f/2.2 · 1/320s · ISO 400',
    summary: {
      en: 'Tactile interior close-up spotlighting aftermarket gauges and studio signature.',
      ms: 'Rakaman dekat kokpit yang menonjolkan gugusan meter tambahan dan tandatangan studio.',
    },
    narrative: {
      en: 'Clean monochrome-leaning cabin detail from the BMG series, focusing on texture, matte dash grain, and driver-oriented instruments.',
      ms: 'Perincian kabin dari siri BMG yang memfokuskan tekstur papan pemuka matte dan instrumen pemandu.',
    },
    deliverables: {
      en: 'Custom Build Monograph',
      ms: 'Monograf Binaan Khas',
    },
  },
  {
    id: 'futsal-coach-watch',
    title: {
      en: 'Eyes on the Court — Coach’s Perspective',
      ms: 'Renungan Jurulatih Di Tepi Gelanggang',
    },
    category: 'Sports',
    album: 'WPKL SUKMA Futsal Wanita',
    albumUrl: ALBUM_LINKS.sukmaFutsal,
    categoryLabel: {
      en: 'Futsal · Sideline Story',
      ms: 'Futsal · Kisah Tepi Gelanggang',
    },
    location: 'Klang Valley Arena',
    year: '2026',
    client: 'WPKL SUKMA Futsal Wanita',
    imageUrl: '/assets/gallery/sports_futsal_coach.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '50mm · f/2.8 · 1/800s · ISO 1600',
    summary: {
      en: 'Back-shoulder framing connecting the coach’s stance with players and cheering stands.',
      ms: 'Komposisi belakang bahu yang menghubungkan fokus jurulatih, pemain, dan penonton.',
    },
    narrative: {
      en: 'Storytelling frame from behind the touchline showing quiet tactical tension while supporters fill the upper gallery.',
      ms: 'Bingkai penceritaan dari belakang garisan yang memaparkan ketegangan taktikal sambil penyokong memenuhi ruang tempat duduk.',
    },
    deliverables: {
      en: 'Championship Court Archive',
      ms: 'Arkib Kejohanan Gelanggang',
    },
  },
  {
    id: 'ltdl-bend',
    title: {
      en: 'Apex of the Switchback',
      ms: 'Puncak Selekoh Pergunungan',
    },
    category: 'Sports',
    album: 'LTdL 2026',
    albumUrl: ALBUM_LINKS.ltdl2026,
    categoryLabel: {
      en: 'Cycling · Mountain Stage',
      ms: 'Lumba Basikal · Peringkat Gunung',
    },
    location: 'Pahang Mountain Stage',
    year: '2026',
    client: 'Le Tour de Langkawi 2026',
    imageUrl: '/assets/gallery/sports_ltdl_bend.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '135mm · f/2.8 · 1/1600s · ISO 400',
    summary: {
      en: 'Solo breakaway rider leaning through bold yellow chevron road markings.',
      ms: 'Pelumba solo mencondongkan badan di selekoh berlatarkan garisan jalan kuning terang.',
    },
    narrative: {
      en: 'Graphic road lines and warning signage frame the lone rider pushing hard up the humid mountain pass.',
      ms: 'Garisan jalan raya yang kontras membingkai pelumba solo yang memecut mendaki laluan pergunungan.',
    },
    deliverables: {
      en: 'Stage Press & Editorial Series',
      ms: 'Siri Editorial & Akhbar Peringkat',
    },
  },
  {
    id: 'pahang-kelantan-supporters',
    title: {
      en: 'Grandstand Sea of Yellow & Blue',
      ms: 'Lautan Penyokong Kuning Biru',
    },
    category: 'Sports',
    album: 'Pahang vs Kelantan',
    albumUrl: ALBUM_LINKS.pahangKelantan,
    categoryLabel: {
      en: 'Documentary · Supporters',
      ms: 'Dokumentari · Penyokong',
    },
    location: 'Pahang Stadium',
    year: '2026',
    client: 'Pahang vs Kelantan Matchday',
    imageUrl: '/assets/gallery/pahang_kelantan_supporters.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '85mm · f/2.8 · 1/500s · ISO 2000',
    summary: {
      en: 'Packed stadium terrace capturing the intensity of East Coast football supporters.',
      ms: 'Teres stadium yang penuh sesak merakam semangat penyokong bola sepak Pantai Timur.',
    },
    narrative: {
      en: 'Every great fixture lives in the stands as much as on the grass. Photographed across the main terrace during peak second-half momentum.',
      ms: 'Setiap perlawanan hebat hidup di tempat duduk penonton sebagaimana di atas padang. Dirakam di teres utama ketika momentum separuh masa kedua.',
    },
    deliverables: {
      en: 'Match Atmosphere Archive',
      ms: 'Arkib Suasana Perlawanan',
    },
  },
  {
    id: 'auto-flow-blue',
    title: {
      en: 'Blue Build & Driver — Morning Stillness',
      ms: 'Jentera Biru & Pemilik — Ketenangan Pagi',
    },
    category: 'Automotive',
    album: 'Flow',
    albumUrl: ALBUM_LINKS.flow,
    categoryLabel: {
      en: 'Automotive · Owner Portrait',
      ms: 'Automotif · Potret Pemilik',
    },
    location: 'Pahang',
    year: '2026',
    client: 'Flow Showcase',
    imageUrl: '/assets/gallery/auto_flow_blue.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '85mm · f/2.0 · 1/1000s · ISO 200',
    summary: {
      en: 'Natural portrait of car and builder framed against modern civic stone.',
      ms: 'Potret semula jadi jentera dan pemiliknya berlatarkan seni bina moden.',
    },
    narrative: {
      en: 'Because every modified car reflects its builder—framed with breathing room to honor both machine and craftsman.',
      ms: 'Kerana setiap jentera modifikasi mencerminkan pemiliknya—dirakam dengan ruang seimbang untuk menghargai jentera dan pembina.',
    },
    deliverables: {
      en: 'Editorial Automotive Feature',
      ms: 'Rencana Automotif Editorial',
    },
  },
  {
    id: 'sukma-girls-action',
    title: {
      en: 'Twilight Control — Number 17',
      ms: 'Kawalan Senja — Nombor 17',
    },
    category: 'Sports',
    album: 'Final SUKMA Selangor Girls',
    albumUrl: ALBUM_LINKS.sukmaGirls,
    categoryLabel: {
      en: 'Football · Match Action',
      ms: 'Bola Sepak · Aksi Perlawanan',
    },
    location: 'Selangor Stadium',
    year: '2026',
    client: 'SUKMA Selangor Girls',
    imageUrl: '/assets/gallery/sports_sukma_action.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '200mm · f/2.8 · 1/1250s · ISO 1600',
    summary: {
      en: 'First-touch composure under dusk stadium atmosphere.',
      ms: 'Ketenangan kawalan sentuhan pertama di bawah cahaya senja stadium.',
    },
    narrative: {
      en: 'Clean vertical isolation capturing pink boots, sharp focus on the ball, and fading dusk sky across the stands.',
      ms: 'Isolasi menegak yang merakam fokus tajam pada bola, kasut merah jambu, dan langit senja di atas tempat duduk stadium.',
    },
    deliverables: {
      en: 'Tournament Finals Editorial Gallery',
      ms: 'Galeri Editorial Kejohanan Akhir',
    },
  },
  {
    id: 'ltdl-ascent-vertical',
    title: {
      en: 'Into the Rainforest Incline',
      ms: 'Menuju Cerun Hutan Hujan',
    },
    category: 'Sports',
    album: 'LTdL 2026',
    albumUrl: ALBUM_LINKS.ltdl2026,
    categoryLabel: {
      en: 'Cycling · Vertical Climb',
      ms: 'Lumba Basikal · Pendakian Menegak',
    },
    location: 'Pahang Mountain Stage',
    year: '2026',
    client: 'Le Tour de Langkawi 2026',
    imageUrl: '/assets/gallery/sports_ltdl_ascent.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '135mm · f/2.8 · 1/1250s · ISO 400',
    summary: {
      en: 'Solitary rider climbing steadily toward lush emerald canopy.',
      ms: 'Pelumba tunggal mendaki dengan tenang menuju kanopi hutan hijau.',
    },
    narrative: {
      en: 'Captured from behind to emphasize the sheer elevation and solitude of an individual mountain effort.',
      ms: 'Dirakam dari arah belakang untuk menekankan ketinggian cerun serta kesunyian usaha mendaki gunung.',
    },
    deliverables: {
      en: 'Stage Press & Editorial Series',
      ms: 'Siri Editorial & Akhbar Peringkat',
    },
  },
  {
    id: 'pahang-kelantan-control',
    title: {
      en: 'Midfield Poise — Number 15',
      ms: 'Kawalan Tengah Padang — Nombor 15',
    },
    category: 'Sports',
    album: 'Pahang vs Kelantan',
    albumUrl: ALBUM_LINKS.pahangKelantan,
    categoryLabel: {
      en: 'Football · Match Action',
      ms: 'Bola Sepak · Aksi Perlawanan',
    },
    location: 'Pahang Stadium',
    year: '2026',
    client: 'Pahang vs Kelantan Matchday',
    imageUrl: '/assets/gallery/pahang_kelantan_control.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '300mm · f/2.8 · 1/1600s · ISO 2500',
    summary: {
      en: 'Isolated close-control dribble under evening stadium lights.',
      ms: 'Kawalan bola kemas di tengah padang di bawah cahaya lampu limpah malam.',
    },
    narrative: {
      en: 'Long-telephoto match coverage separating the ball carrier cleanly from stadium banners and opposing defenders.',
      ms: 'Liputan lensa telefoto memisahkan pemain pembawa bola dengan jelas daripada latar papan iklan dan pertahanan lawan.',
    },
    deliverables: {
      en: 'Press & Club Match Gallery',
      ms: 'Galeri Akhbar & Kelab',
    },
  },
  {
    id: 'ssn-pahang-huddle',
    title: {
      en: 'Hands Raised in Unity',
      ms: 'Tangan Diangkat Bersatu',
    },
    category: 'Editorial',
    album: 'SSN Pahang Girls Final',
    albumUrl: ALBUM_LINKS.ssnPahang,
    categoryLabel: {
      en: 'Documentary · Team Spirit',
      ms: 'Dokumentari · Semangat Berpasukan',
    },
    location: 'Pahang Turf',
    year: '2026',
    client: 'SSN Pahang Girls Final',
    imageUrl: '/assets/gallery/ssn_pahang_huddle.jpg',
    gridSpanClass: 'md:col-span-1 md:row-span-1',
    cameraSpecs: '50mm · f/2.0 · 1/1600s · ISO 640',
    summary: {
      en: 'Vertical documentary frame of the squad rallying together under morning mist.',
      ms: 'Bingkai dokumentari menegak skuad berhimpun memberi semangat di bawah kabus pagi.',
    },
    narrative: {
      en: 'Captured immediately after the final whistle in the SSN Pahang Girls Final album, preserving authentic team spirit and emotion.',
      ms: 'Dirakam sejurus selepas wisel penamat dalam album SSN Pahang Girls Final, mengekalkan semangat sepasukan yang tulen.',
    },
    deliverables: {
      en: 'Print-Ready Vertical Plates',
      ms: 'Foto Menegak Resolusi Cetak',
    },
  },
  {
    id: 'ssn-pahang-chase',
    title: {
      en: 'Mist Chase — Midfield Battle',
      ms: 'Perebutan Dalam Kabus',
    },
    category: 'Sports',
    album: 'SSN Pahang Girls Final',
    albumUrl: ALBUM_LINKS.ssnPahang,
    categoryLabel: {
      en: 'Field Hockey · Match Action',
      ms: 'Hoki Padang · Aksi Perlawanan',
    },
    location: 'Pahang Turf',
    year: '2026',
    client: 'SSN Pahang Girls Final',
    imageUrl: '/assets/gallery/ssn_pahang_chase.jpg',
    gridSpanClass: 'md:col-span-2 md:row-span-1',
    cameraSpecs: '200mm · f/2.8 · 1/1600s · ISO 800',
    summary: {
      en: 'Fast breakaway challenge as opposing forwards collide across wet turf.',
      ms: 'Serangan pantas di bahagian tengah padang ketika kedua-dua pasukan merebut bola.',
    },
    narrative: {
      en: 'Frozen stick work and determined body positioning framed through cool morning haze during the SSN Pahang final.',
      ms: 'Gerakan kayu hoki dan kawalan badan yang pantas dirakam merentasi kabus pagi perlawanan akhir SSN Pahang.',
    },
    deliverables: {
      en: 'Tournament Finals Archive',
      ms: 'Arkib Kejohanan Akhir',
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

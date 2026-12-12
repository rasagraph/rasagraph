import { LocalizedText, ShootTypeOption } from '../types/portfolio';

export type GearItemId =
  | 'canon-rs10'
  | 'canon-kit-18-45'
  | 'tamron-70-200'
  | 'tamron-28-75'
  | 'canon-50-18';

export interface GearItemSpec {
  id: GearItemId;
  brand: string;
  name: string;
  shortLabel: string;
  opticsLabel: LocalizedText;
  roleTitle: LocalizedText;
  description: LocalizedText;
  recommendedShoot: ShootTypeOption;
  /** Local bay coordinate inside the 3D camera bag */
  bayPosition: [number, number, number];
  /** Ideal camera offset when inspecting this piece */
  focusOffset: [number, number, number];
}

export const STUDIO_GEAR_ITEMS: GearItemSpec[] = [
  {
    id: 'canon-rs10',
    brand: 'CANON',
    name: 'Canon RS10 (EOS R10)',
    shortLabel: 'Canon RS10',
    opticsLabel: {
      en: '24.2MP APS-C · Dual Pixel CMOS AF II · Up to 23 FPS',
      ms: '24.2MP APS-C · Dual Pixel CMOS AF II · Sehingga 23 FPS',
    },
    roleTitle: {
      en: 'Primary Camera Body',
      ms: 'Badan Kamera Utama',
    },
    description: {
      en: 'Lightweight high-speed mirrorless body powering our stadium sidelines, rolling automotive shoots, and rapid Akad Nikah candid moments.',
      ms: 'Kamera mirrorless pantas dan ringan yang menggerakkan liputan tepi padang stadium, automotif bergerak, serta detik jujur Akad Nikah.',
    },
    recommendedShoot: 'Sports',
    bayPosition: [-1.05, 0.42, 0.25],
    focusOffset: [-1.45, 2.35, 3.1],
  },
  {
    id: 'canon-kit-18-45',
    brand: 'CANON ORIGINAL',
    name: 'Canon RF-S 18-45mm f/4.5-6.3 IS STM',
    shortLabel: 'Canon Kit 18-45mm',
    opticsLabel: {
      en: 'Original Canon Kit Lens · 4-Stop Optical IS · Compact',
      ms: 'Lensa Kit Asal Canon · Penstabil Optik 4-Stop · Kompak',
    },
    roleTitle: {
      en: 'Everyday Walkaround & Wide Venue',
      ms: 'Liputan Harian & Sudut Luas Dewan',
    },
    description: {
      en: 'Ultra-compact original Canon RF-S kit zoom kept ready for venue establishing frames, tight automotive interiors, and behind-the-scenes stories.',
      ms: 'Lensa kit asal Canon RF-S yang sangat kompak untuk sudut luas lokasi majlis, ruang kokpit kereta, dan penceritaan di sebalik tabir.',
    },
    recommendedShoot: 'Portrait & Editorial',
    bayPosition: [-1.05, 0.44, -0.58],
    focusOffset: [-1.35, 2.25, 2.85],
  },
  {
    id: 'tamron-70-200',
    brand: 'TAMRON',
    name: 'Tamron SP 70-200mm f/2.8 Di VC USD G2',
    shortLabel: 'Tamron 70-200mm f/2.8',
    opticsLabel: {
      en: 'Constant f/2.8 Telephoto · VC Stabilization · Weather-Sealed',
      ms: 'Telefoto f/2.8 Malar · Penstabil VC · Kalis Cuaca',
    },
    roleTitle: {
      en: 'Sports Action & Compressed Bridal Portraits',
      ms: 'Aksi Sukan & Potret Pengantin Jarak Jauh',
    },
    description: {
      en: 'Our flagship telephoto workhorse for freezing SUKMA goal celebrations, Le Tour de Langkawi climbs, and intimate ceremony emotion from afar.',
      ms: 'Lensa telefoto utama kami untuk membekukan aksi SUKMA, kayuhan Le Tour de Langkawi, serta emosi majlis dari jarak jauh.',
    },
    recommendedShoot: 'Sports',
    bayPosition: [0.05, 0.5, 0.0],
    focusOffset: [0.4, 2.55, 3.45],
  },
  {
    id: 'tamron-28-75',
    brand: 'TAMRON',
    name: 'Tamron 28-75mm f/2.8 Di III G2',
    shortLabel: 'Tamron 28-75mm f/2.8',
    opticsLabel: {
      en: 'Constant f/2.8 Standard Zoom · Linear VXD Focus',
      ms: 'Zoom Standard f/2.8 Malar · Fokus Pantas VXD',
    },
    roleTitle: {
      en: 'Weddings, Events & Rolling Automotive',
      ms: 'Perkahwinan, Acara & Automotif Bergerak',
    },
    description: {
      en: 'Versatile fast-aperture standard zoom balancing sharp environmental wedding storytelling with crisp rolling car campaigns across Klang Valley.',
      ms: 'Lensa serba boleh berbukaan pantas untuk kisah perkahwinan penuh emosi dan sesi automotif di sekitar Lembah Klang serta Pahang.',
    },
    recommendedShoot: 'Wedding',
    bayPosition: [1.02, 0.48, -0.35],
    focusOffset: [1.55, 2.35, 3.1],
  },
  {
    id: 'canon-50-18',
    brand: 'CANON ORIGINAL',
    name: 'Canon RF 50mm f/1.8 STM',
    shortLabel: 'Canon RF 50mm f/1.8',
    opticsLabel: {
      en: 'Fast f/1.8 Prime · Natural Perspective · Stepping Motor',
      ms: 'Prima f/1.8 Pantas · Perspektif Semula Jadi · STM',
    },
    roleTitle: {
      en: 'Night Automotive & Low-Light Portraits',
      ms: 'Automotif Malam & Potret Cahaya Rendah',
    },
    description: {
      en: 'Razor-sharp 50mm prime for late-night Shell & Moreh automotive meets, shallow depth-of-field portraits, and candlelit reception details.',
      ms: 'Lensa prima 50mm yang tajam untuk sesi automotif malam di Shell & Moreh, potret bokeh lembut, dan butiran majlis malam.',
    },
    recommendedShoot: 'Automotive',
    bayPosition: [1.02, 0.42, 0.55],
    focusOffset: [1.45, 2.2, 2.9],
  },
];

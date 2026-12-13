import { LocalizedText, ShootTypeOption } from '../types/portfolio';

export type GearItemId =
  | 'canon-r10'
  | 'sigma-70-200'
  | 'sigma-17-50'
  | 'canon-ef-50';

export interface GearItemSpec {
  id: GearItemId;
  brand: string;
  name: string;
  shortLabel: string;
  opticsLabel: LocalizedText;
  roleTitle: LocalizedText;
  description: LocalizedText;
  recommendedShoot: ShootTypeOption;
  /** Local bay coordinate inside the 3D camera suitcase */
  bayPosition: [number, number, number];
  /** Ideal camera offset when inspecting this piece */
  focusOffset: [number, number, number];
}

export const STUDIO_GEAR_ITEMS: GearItemSpec[] = [
  {
    id: 'canon-r10',
    brand: 'CANON',
    name: 'Canon R10',
    shortLabel: 'Canon R10',
    opticsLabel: {
      en: '24.2MP APS-C · Dual Pixel CMOS AF II · Up to 23 FPS',
      ms: '24.2MP APS-C · Dual Pixel CMOS AF II · Sehingga 23 FPS',
    },
    roleTitle: {
      en: 'Primary Mirrorless Camera Body',
      ms: 'Badan Kamera Mirrorless Utama',
    },
    description: {
      en: 'Lightweight, high-speed mirrorless body powering our stadium touchlines, rolling automotive shoots, and rapid Akad Nikah candid moments.',
      ms: 'Kamera mirrorless pantas dan ringan yang menggerakkan liputan tepi padang stadium, automotif bergerak, serta detik jujur Akad Nikah.',
    },
    recommendedShoot: 'Sports',
    bayPosition: [-1.04, 0.44, 0.0],
    focusOffset: [-1.55, 2.35, 3.05],
  },
  {
    id: 'sigma-70-200',
    brand: 'SIGMA EX',
    name: 'SIGMA 70-200mm f/2.6 APO EX HSM',
    shortLabel: 'Sigma 70-200mm f2.6',
    opticsLabel: {
      en: 'APO Telephoto Zoom · HSM Ultrasonic Focus · EX Series',
      ms: 'Zoom Telefoto APO · Fokus Pantas HSM · Siri EX',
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
    bayPosition: [0.02, 0.52, -0.02],
    focusOffset: [0.35, 2.55, 3.45],
  },
  {
    id: 'sigma-17-50',
    brand: 'SIGMA EX',
    name: 'SIGMA 17-50mm f/2.8 EX DC OS HSM',
    shortLabel: 'Sigma 17-50mm f2.8',
    opticsLabel: {
      en: 'Constant f/2.8 Standard Zoom · Optical Stabilizer · HSM',
      ms: 'Zoom Standard f/2.8 Malar · Penstabil Optik OS · HSM',
    },
    roleTitle: {
      en: 'Weddings, Events & Automotive Campaigns',
      ms: 'Perkahwinan, Acara & Kempen Automotif',
    },
    description: {
      en: 'Versatile fast-aperture standard zoom balancing sharp environmental wedding storytelling with dynamic automotive framing across Pahang and Klang Valley.',
      ms: 'Lensa serba boleh berbukaan f/2.8 untuk penceritaan perkahwinan serta penggambaran automotif di Pahang dan Lembah Klang.',
    },
    recommendedShoot: 'Wedding',
    bayPosition: [1.06, 0.48, -0.38],
    focusOffset: [1.55, 2.35, 3.1],
  },
  {
    id: 'canon-ef-50',
    brand: 'CANON EF',
    name: 'Canon EF 50mm f/1.8',
    shortLabel: 'Canon EF 50mm f1.8',
    opticsLabel: {
      en: 'Fast f/1.8 Prime · Natural Perspective · Lightweight Glass',
      ms: 'Prima f/1.8 Pantas · Perspektif Semula Jadi · Ringan',
    },
    roleTitle: {
      en: 'Night Automotive & Low-Light Portraits',
      ms: 'Automotif Malam & Potret Cahaya Rendah',
    },
    description: {
      en: 'Razor-sharp 50mm prime for late-night Shell & Moreh automotive meets, shallow depth-of-field portraits, and moody editorial details.',
      ms: 'Lensa prima 50mm yang tajam untuk sesi automotif malam di Shell & Moreh, potret bokeh lembut, dan butiran editorial.',
    },
    recommendedShoot: 'Automotive',
    bayPosition: [1.06, 0.43, 0.5],
    focusOffset: [1.45, 2.2, 2.9],
  },
];

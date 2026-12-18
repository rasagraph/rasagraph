export type Language = 'en' | 'ms';

export type PageRoute = 'home' | 'gallery' | 'gear' | 'about' | 'faq' | 'terms' | 'enquire';

export type GalleryCategoryFilter =
  | 'All'
  | 'Football'
  | 'Court & Field'
  | 'Cycling & Run'
  | 'Editorial';

export type ShootTypeOption =
  | 'Wedding'
  | 'Sports'
  | 'Automotive'
  | 'Portrait & Editorial'
  | 'Events & Corporate'
  | 'Others';

export interface LocalizedText {
  en: string;
  ms: string;
}

export interface PortfolioWork {
  id: string;
  title: LocalizedText;
  category: Exclude<GalleryCategoryFilter, 'All'>;
  album: string;
  albumUrl: string;
  categoryLabel: LocalizedText;
  location: string;
  year: string;
  client: string;
  imageUrl: string;
  gridSpanClass: string;
  cameraSpecs: string;
  summary: LocalizedText;
  narrative: LocalizedText;
  deliverables: LocalizedText;
}

export interface ServiceDiscipline {
  index: string;
  title: LocalizedText;
  category: ShootTypeOption;
  coverage: LocalizedText;
  description: LocalizedText;
}

export interface Testimonial {
  id: string;
  quote: LocalizedText;
  clientName: string;
  role: LocalizedText;
  location: string;
}

export interface FaqItem {
  id: string;
  category: 'Booking' | 'Coverage' | 'Delivery' | 'Pricing';
  question: LocalizedText;
  answer: LocalizedText;
}

export interface TermClause {
  number: string;
  title: LocalizedText;
  paragraphs: { en: string[]; ms: string[] };
}

export interface EnquirySubmission {
  id: string;
  createdAt: string;
  name: string;
  email?: string;
  phone: string;
  shootType: ShootTypeOption;
  customShootType?: string;
  date: string;
  time: string;
  location: string;
  locationCoords?: { lat: number; lng: number };
  message: string;
}

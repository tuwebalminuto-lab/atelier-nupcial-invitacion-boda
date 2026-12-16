import { RsvpSubmission, ThemeId, ThemePalette, WeddingConfig } from '../types/wedding';

export const WEDDING_IMAGES = {
  heroCouple: '/src/assets/images/hero_couple_editorial_1797156309834.jpg',
  ceremonyCourtyard: '/src/assets/images/venue_ceremony_chapel_1797156308500.jpg',
  receptionTerrace: '/src/assets/images/venue_reception_villa_1797156310993.jpg',
  stationeryDetail: '/src/assets/images/detail_stationery_floral_1797156310884.jpg',
} as const;

export const THEMES: Record<ThemeId, ThemePalette> = {
  classic: {
    id: 'classic',
    name: 'Classic Wax & Ivory',
    subtitle: 'Marfil cálido, champán y sello burdeos',
    isDark: false,
    canvas: '#FAF7F2',
    surface: '#F1ECE1',
    surfaceElevated: '#FFFFFF',
    text: '#23201E',
    textMuted: '#685F57',
    accent: '#B6986C',
    accentText: '#23201E',
    seal: '#6E262E',
    sealHighlight: '#8C3841',
    border: 'rgba(35, 32, 30, 0.12)',
    swatches: ['#FAF7F2', '#F1ECE1', '#B6986C', '#6E262E'],
  },
  mediterranean: {
    id: 'mediterranean',
    name: 'Mediterranean Dolce Vita',
    subtitle: 'Blanco lino, azul costero y oliva',
    isDark: false,
    canvas: '#FCFBF7',
    surface: '#F4EFE6',
    surfaceElevated: '#FFFFFF',
    text: '#1E3A5F',
    textMuted: '#4D627D',
    accent: '#C99A2E',
    accentText: '#1E3A5F',
    seal: '#6D7F59',
    sealHighlight: '#83986C',
    border: 'rgba(30, 58, 95, 0.12)',
    swatches: ['#FCFBF7', '#F4EFE6', '#1E3A5F', '#6D7F59'],
  },
  garden: {
    id: 'garden',
    name: 'Romantic Garden',
    subtitle: 'Rosa empolvado, ciruela y salvia',
    isDark: false,
    canvas: '#FDF8F7',
    surface: '#F6EAE8',
    surfaceElevated: '#FFFFFF',
    text: '#4A2C35',
    textMuted: '#785761',
    accent: '#7C8C78',
    accentText: '#FFFFFF',
    seal: '#5E3440',
    sealHighlight: '#7D4757',
    border: 'rgba(74, 44, 53, 0.12)',
    swatches: ['#FDF8F7', '#F6EAE8', '#4A2C35', '#7C8C78'],
  },
  noir: {
    id: 'noir',
    name: 'Editorial Noir',
    subtitle: 'Carbón profundo, hueso y oro suave',
    isDark: true,
    canvas: '#121212',
    surface: '#1C1C1C',
    surfaceElevated: '#232323',
    text: '#F5F2EB',
    textMuted: '#B2ACA1',
    accent: '#C8A97E',
    accentText: '#121212',
    seal: '#9C7E54',
    sealHighlight: '#B89668',
    border: 'rgba(245, 242, 235, 0.14)',
    swatches: ['#121212', '#1C1C1C', '#F5F2EB', '#C8A97E'],
  },
};

export const DEFAULT_WEDDING_CONFIG: WeddingConfig = {
  brideName: 'Sofía',
  groomName: 'Mateo',
  weddingDate: '2027-06-19',
  ceremonyTime: '17:30',
  estateName: 'Finca Son Marroig',
  cityName: 'Deià, Mallorca',
  poeticQuote: 'Hay lugares donde el tiempo se detiene y comienza para siempre.',
  themeId: 'classic',
};

export const INITIAL_DEMO_RSVPS: RsvpSubmission[] = [
  {
    id: 'demo-1',
    guestName: 'Elena Valcárcel & Javier Ruiz',
    attending: 'yes',
    guestsCount: 1,
    dietaryNotes: 'Sin gluten para Elena',
    djSong: 'Volare — Gipsy Kings',
    message: 'Qué ilusión celebrar vuestro amor frente al mar de Mallorca.',
    createdAt: '2026-12-10T18:20:00.000Z',
  },
  {
    id: 'demo-2',
    guestName: 'Lucía Mendoza',
    attending: 'yes',
    guestsCount: 0,
    dietaryNotes: 'Menú vegetariano',
    djSong: 'September — Earth, Wind & Fire',
    message: 'Contando los días para brindar juntos bajo los olivos.',
    createdAt: '2026-12-11T11:05:00.000Z',
  },
];

export function formatSpanishWeddingDate(dateStr: string): string {
  if (!dateStr) return '19 de junio de 2027';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function getCoupleMonogram(bride: string, groom: string): string {
  const b = (bride.trim()[0] || 'S').toUpperCase();
  const g = (groom.trim()[0] || 'M').toUpperCase();
  return `${b} & ${g}`;
}

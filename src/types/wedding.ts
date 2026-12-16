export type ThemeId = 'classic' | 'mediterranean' | 'garden' | 'noir';

export type ViewportMode = 'fullscreen' | 'mobile';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  subtitle: string;
  isDark: boolean;
  canvas: string;
  surface: string;
  surfaceElevated: string;
  text: string;
  textMuted: string;
  accent: string;
  accentText: string;
  seal: string;
  sealHighlight: string;
  border: string;
  swatches: [string, string, string, string];
}

export interface WeddingConfig {
  brideName: string;
  groomName: string;
  weddingDate: string; // YYYY-MM-DD
  ceremonyTime: string; // HH:mm
  estateName: string;
  cityName: string;
  poeticQuote: string;
  themeId: ThemeId;
}

export interface RsvpSubmission {
  id: string;
  guestName: string;
  attending: 'yes' | 'no';
  guestsCount: number;
  dietaryNotes: string;
  djSong: string;
  message: string;
  createdAt: string;
}

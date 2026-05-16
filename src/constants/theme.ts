// src/constants/theme.ts

export const Colors = {
  // Primary warm tones
  primary: '#C8783A',       // Burnt sienna orange
  primaryDark: '#A05C28',
  primaryLight: '#E8A06A',
  primaryFaded: '#C8783A22',

  // Accent
  accent: '#E8C547',        // Warm gold
  accentDark: '#BFA030',

  // Neutrals - warm-tinted
  dark: '#1A0E0A',          // Deep espresso
  darkCard: '#231510',
  darkSurface: '#2E1C15',
  darkBorder: '#3D2820',

  // Light
  light: '#FFF8F2',         // Warm cream
  lightCard: '#FFFFFF',
  lightSurface: '#F5EDE6',
  lightBorder: '#E8D8CC',

  // Text
  textDark: '#1A0E0A',
  textMedium: '#6B4A3A',
  textLight: '#9E7A6A',
  textInverse: '#FFF8F2',

  // Status
  success: '#4CAF84',
  error: '#E05C5C',
  warning: '#E8C547',
  info: '#5B8FD4',

  // UI
  overlay: 'rgba(26, 14, 10, 0.55)',
  overlayLight: 'rgba(26, 14, 10, 0.25)',
  shadow: 'rgba(26, 14, 10, 0.18)',
  favorite: '#E05C5C',
  star: '#E8C547',
};

export const DarkColors = {
  background: '#1A0E0A',
  card: '#231510',
  surface: '#2E1C15',
  border: '#3D2820',
  text: '#FFF8F2',
  textSecondary: '#C4A090',
  textMuted: '#7A5A4A',
  inputBg: '#2E1C15',
  tabBar: '#231510',
  statusBar: 'light',
};

export const LightColors = {
  background: '#FFF8F2',
  card: '#FFFFFF',
  surface: '#F5EDE6',
  border: '#E8D8CC',
  text: '#1A0E0A',
  textSecondary: '#6B4A3A',
  textMuted: '#9E7A6A',
  inputBg: '#F5EDE6',
  tabBar: '#FFFFFF',
  statusBar: 'dark',
};

export const Fonts = {
  display: 'Playfair Display',   // Elegant serif
  heading: 'Cormorant',
  body: 'Nunito',
  mono: 'SpaceMono',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  full: 999,
};

export const Shadows = {
  sm: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  md: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.20,
    shadowRadius: 20,
    elevation: 8,
  },
};

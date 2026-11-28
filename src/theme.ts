// Design tokens matching the Figma "ExamDuo" file exactly
export const colors = {
  // Brand blues
  primary: '#1cb0f6',           // Bright Duolingo-style cyan/blue
  primaryDark: '#0071ac',       // Hero gradient start
  primaryLight: '#06a2eb',      // Hero gradient end
  primarySoft: '#ddf4ff',       // Light blue tint for active chips/badges
  primaryText: '#147fac',       // Blue text on light blue backgrounds
  primaryBorder: '#1cb0f6',
  buttonShadow: '#1899d6',      // 3D bottom border for buttons
  primaryDeep: '#016899',       // Active tab label

  // Neutrals
  background: '#ffffff',
  surface: '#ffffff',
  surfaceSoft: '#f7fcff',       // Topper card bg
  inputBg: '#f4f4f4',           // Search input
  tabTrackBg: '#f2f2f2',        // Sub-tabs track
  border: '#e5e5e5',            // Standard border
  borderLight: '#ededed',

  // Typography
  text: '#3f3f3f',              // Default text
  textPrimary: '#3f3f3f',       // Main headers & text
  textBody: '#4b4b4b',
  textSecondary: '#6c6c6c',     // Subtitles, inactive chips
  textMuted: '#8a8a8a',         // Dates, small labels
  textPlaceholder: 'rgba(41,41,41,0.5)',

  // Accents
  orangeBadgeBg: '#fff1dc',
  orangeBadgeText: '#e88200',
  strikethrough: '#9a9a9a',
  dotInactive: '#d8d8d8',
  success: '#12b76a',
  danger: '#f04438',
  star: '#fdb022',
};

export const radius = {
  xs: 4,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 16,
  card: 20,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
} as const;

/**
 * BellaData design tokens, extracted from the Figma "BellaData - Design System" file.
 * Names mirror the Figma variables (e.g. `action/primary` -> `colors.action.primary`).
 */

export const colors = {
  action: {
    primary: '#493788',
    hover: '#231B48',
    disabled: '#EDE7F9',
  },
  surface: {
    canvas: '#FCFAFD',
    card: '#FFFFFF',
    accent: '#EDE7F9',
    subtle: '#F8F6FB',
  },
  text: {
    heading: '#231B48',
    primary: '#29243B',
    secondary: '#686276',
    placeholder: '#686276',
    disabled: '#686276',
    onAction: '#FFFFFF',
  },
  border: {
    default: '#E5E0EE',
    focus: '#493788',
    error: '#B4233A',
  },
  feedback: {
    error: '#B4233A',
    success: '#286349',
  },
  avatar: {
    rose: '#F4E4EB',
    roseText: '#934D67',
    blue: '#E5EEF8',
    blueText: '#4D6F93',
    amber: '#F7EDD8',
    amberText: '#916D2D',
    online: '#4BA17C',
  },
} as const;

export const space = {
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  24: 24,
  32: 32,
  48: 48,
  64: 64,
} as const;

export const radius = {
  sm: 12,
  md: 16,
  lg: 28,
  pill: 32,
  full: 999,
} as const;

export const sizes = {
  control: 54,
  touch: 44,
  avatar: 46,
  iconButton: 48,
} as const;

type TextStyleToken = {
  fontSize: number;
  lineHeight: number;
  fontWeight: '500' | '600' | '700' | '800' | '400';
  letterSpacing?: number;
};

export const typography = {
  display: { fontSize: 48, lineHeight: 54, fontWeight: '800' },
  headingScreen: { fontSize: 36, lineHeight: 40, fontWeight: '800', letterSpacing: -1.62 },
  headingSection: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
  headingCard: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  bodyDefault: { fontSize: 15, lineHeight: 24, fontWeight: '400' },
  bodySmall: { fontSize: 13, lineHeight: 20, fontWeight: '400' },
  labelControl: { fontSize: 14, lineHeight: 20, fontWeight: '700' },
  labelField: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
  labelCaption: { fontSize: 11, lineHeight: 16, fontWeight: '500' },
  labelEyebrow: { fontSize: 12, lineHeight: 18, fontWeight: '800', letterSpacing: 1.44 },
} as const satisfies Record<string, TextStyleToken>;

/** BellaData/Elevation/Action — purple shadow at 23%, y 12, blur 28. */
export const elevation = {
  action: {
    shadowColor: '#493788',
    shadowOpacity: 0.23,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  card: {
    shadowColor: '#231B48',
    shadowOpacity: 0.09,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4,
  },
} as const;

export const Colors = {
  // Dark UI palette — purple accent
  primary: '#7b1fa2', // vibrant purple for CTA
  primaryDark: '#5a0f86',
  accent: '#9b4bdc',
  background: '#0b0f14', // charcoal / near-black background
  card: '#0f1418',
  surface: '#0d1114',
  textPrimary: '#ffffff',
  textSecondary: '#bfc7d1',
  muted: '#879097',
  danger: '#d32f2f',
  success: '#3bb143',
  successBackground: '#0f2916',
  errorBackground: '#2b0f0f',
  border: 'rgba(255,255,255,0.06)',
  disabled: '#2b3136',
};

export const Spacing = {
  tiny: 8,
  small: 12,
  base: 16,
  large: 24,
  xlarge: 32,
};

export const Radii = {
  sm: 12,
  md: 16,
  lg: 20,
};

export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 6,
  },
  glow: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 0,
  },
};
export const Theme = { Colors, Spacing, Radii, Shadows };

export default Theme;

// expose to global as a fallback to avoid ReferenceError in runtime environments
try {
  // @ts-ignore
  if (typeof global !== 'undefined' && !(global as any).Theme) {
    // @ts-ignore
    (global as any).Theme = Theme;
    // also expose Colors for any direct references
    // @ts-ignore
    (global as any).Colors = Colors;
  }
} catch (e) {
  // ignore
}

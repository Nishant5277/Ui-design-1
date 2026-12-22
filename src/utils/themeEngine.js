export const DEFAULT_BG_HEX = '#F6F4EC';
export const DEFAULT_FONT_ID = 'editorial';

export const BG_PRESETS = [
  { id: 'cream', name: 'Regain Cream', hex: '#F6F4EC' },
  { id: 'cloud', name: 'Cloud', hex: '#F8F9FB' },
  { id: 'sand', name: 'Warm Sand', hex: '#F5EFE6' },
  { id: 'mint', name: 'Mint Mist', hex: '#ECF6F1' },
  { id: 'sky', name: 'Sky Frost', hex: '#ECF2FA' },
  { id: 'lavender', name: 'Lavender', hex: '#F2EEFA' },
  { id: 'blush', name: 'Rose Blush', hex: '#FAEDF1' },
  { id: 'midnight', name: 'Midnight', hex: '#161A20' },
];

export const FONT_PRESETS = [
  {
    id: 'editorial',
    name: 'Editorial',
    sample: 'Playfair + Inter',
    displayFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
    family: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  {
    id: 'jakarta',
    name: 'Modern Sans',
    sample: 'Plus Jakarta',
    displayFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    family: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'lora',
    name: 'Classic Serif',
    sample: 'Lora Serif',
    displayFamily: "'Lora', Georgia, 'Times New Roman', serif",
    family: "'Lora', Georgia, 'Times New Roman', serif",
  },
  {
    id: 'space',
    name: 'Geometric',
    sample: 'Space Grotesk',
    displayFamily: "'Space Grotesk', 'Inter', sans-serif",
    family: "'Space Grotesk', 'Inter', sans-serif",
  },
  {
    id: 'nunito',
    name: 'Soft Rounded',
    sample: 'Nunito',
    displayFamily: "'Nunito', 'Plus Jakarta Sans', sans-serif",
    family: "'Nunito', 'Plus Jakarta Sans', sans-serif",
  },
  {
    id: 'mono',
    name: 'Tech Mono',
    sample: 'JetBrains Mono',
    displayFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
    family: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  },
];

export const CUSTOM_FONT_SUGGESTIONS = [
  'Poppins',
  'Playfair Display',
  'Roboto Slab',
  'Fira Code',
  'Georgia',
  'Courier New',
];

const SYSTEM_FONTS = new Set([
  'arial',
  'helvetica',
  'georgia',
  'times new roman',
  'times',
  'courier new',
  'courier',
  'verdana',
  'tahoma',
  'trebuchet ms',
  'segoe ui',
  'system-ui',
  'sans-serif',
  'serif',
  'monospace',
]);

export function loadGoogleFontIfNeeded(fontName) {
  const clean = (fontName || '').trim().replace(/^['"]|['"]$/g, '');
  if (!clean || SYSTEM_FONTS.has(clean.toLowerCase())) return;
  const existing = document.getElementById('custom-google-font');
  const encoded = encodeURIComponent(clean).replace(/%20/g, '+');
  const href = `https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600;1,700&display=swap`;
  if (existing) {
    if (existing.getAttribute('href') !== href) existing.setAttribute('href', href);
    return;
  }
  const link = document.createElement('link');
  link.id = 'custom-google-font';
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
  );
}

function mixHex(hexA, hexB, weightB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex(
    a.r * (1 - weightB) + b.r * weightB,
    a.g * (1 - weightB) + b.g * weightB,
    a.b * (1 - weightB) + b.b * weightB
  );
}

function hexToRgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function buildThemeVars(bgHex, fontConfig) {
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(bgHex) ? bgHex : DEFAULT_BG_HEX;
  const {
    fontId = DEFAULT_FONT_ID,
    customFontFamily = '',
    fontStyle = 'normal',
    letterSpacing = 'normal',
  } = typeof fontConfig === 'string' ? { fontId: fontConfig } : fontConfig || {};

  let resolvedFamily;
  let resolvedDisplayFamily;

  if (fontId === 'custom' && customFontFamily.trim()) {
    const cleaned = customFontFamily.trim().replace(/^['"]|['"]$/g, '');
    resolvedFamily = `'${cleaned}', 'Plus Jakarta Sans', sans-serif`;
    resolvedDisplayFamily = resolvedFamily;
  } else {
    const fontObj = FONT_PRESETS.find((f) => f.id === fontId) || FONT_PRESETS[0];
    resolvedFamily = fontObj.family;
    resolvedDisplayFamily = fontObj.displayFamily || fontObj.family;
  }

  const spacingValue =
    letterSpacing === 'tight' ? '-0.02em' : letterSpacing === 'wide' ? '0.03em' : '0em';

  const lum = getLuminance(safeHex);
  const isDark = lum < 0.35;

  const baseFontVars = {
    '--app-font': resolvedFamily,
    '--app-display-font': resolvedDisplayFamily,
    '--font-body': resolvedFamily,
    '--font-display': resolvedDisplayFamily,
    '--app-font-style': fontStyle === 'italic' ? 'italic' : 'normal',
    '--app-letter-spacing': spacingValue,
  };

  if (isDark) {
    const outer = mixHex(safeHex, '#000000', 0.32);
    const card = mixHex(safeHex, '#ffffff', 0.075);
    const inset = mixHex(safeHex, '#ffffff', 0.045);
    const tile = mixHex(safeHex, '#ffffff', 0.11);
    const nav = hexToRgba(mixHex(safeHex, '#000000', 0.12), 0.96);
    const glass = hexToRgba(safeHex, 0.94);

    return {
      isDark: true,
      ...baseFontVars,
      '--bg-outer': outer,
      '--bg-viewport': `radial-gradient(circle at top, ${mixHex(safeHex, '#ffffff', 0.05)} 0%, ${outer} 100%)`,
      '--bg-app': safeHex,
      '--bg-cream': safeHex,
      '--bg-cream-deep': tile,
      '--bg-cream-glass': glass,
      '--bg-card': card,
      '--surface-white': card,
      '--bg-inset': inset,
      '--surface-chip': tile,
      '--bg-tile': tile,
      '--bg-nav': nav,
      '--surface-nav': nav,
      '--shell-ring': mixHex(safeHex, '#ffffff', 0.12),
      '--border-subtle': 'rgba(255, 255, 255, 0.10)',
      '--border-strong': 'rgba(255, 255, 255, 0.18)',
      '--ink-primary': '#F3F5F8',
      '--ink-900': '#F3F5F8',
      '--ink-charcoal': '#F3F5F8',
      '--ink-on-charcoal': '#161A20',
      '--ink-secondary': '#A7B1BD',
      '--ink-700': '#C2CBD5',
      '--ink-500': '#A7B1BD',
      '--ink-muted': '#7F8A97',
      '--ink-400': '#7F8A97',
      '--track-muted': mixHex(safeHex, '#ffffff', 0.14),
      '--accent-primary': '#2D5A43',
      '--accent-active-text': '#96E0BA',
      '--accent-pill-dark': '#96E0BA',
      '--accent-badge-soft': mixHex(safeHex, '#96E0BA', 0.16),
      '--shadow-card': '0 6px 24px rgba(0, 0, 0, 0.30)',
    };
  }

  const outer = mixHex(safeHex, '#000000', 0.065);
  const card = mixHex(safeHex, '#ffffff', 0.86);
  const inset = mixHex(safeHex, '#ffffff', 0.55);
  const tile = mixHex(safeHex, '#000000', 0.055);
  const nav = hexToRgba(mixHex(safeHex, '#ffffff', 0.9), 0.96);
  const glass = hexToRgba(safeHex, 0.94);

  return {
    isDark: false,
    ...baseFontVars,
    '--bg-outer': outer,
    '--bg-viewport': `radial-gradient(circle at top, ${mixHex(safeHex, '#ffffff', 0.25)} 0%, ${outer} 100%)`,
    '--bg-app': safeHex,
    '--bg-cream': safeHex,
    '--bg-cream-deep': tile,
    '--bg-cream-glass': glass,
    '--bg-card': card,
    '--surface-white': card,
    '--bg-inset': inset,
    '--surface-chip': mixHex(safeHex, '#000000', 0.03),
    '--bg-tile': tile,
    '--bg-nav': nav,
    '--surface-nav': nav,
    '--shell-ring': mixHex(safeHex, '#ffffff', 0.72),
    '--border-subtle': 'rgba(17, 24, 39, 0.08)',
    '--border-strong': 'rgba(17, 24, 39, 0.15)',
    '--ink-primary': '#181E1A',
    '--ink-900': '#181E1A',
    '--ink-charcoal': '#282E33',
    '--ink-on-charcoal': '#FFFFFF',
    '--ink-secondary': '#5E6660',
    '--ink-700': '#464E48',
    '--ink-500': '#68706A',
    '--ink-muted': '#858D87',
    '--ink-400': '#858D87',
    '--track-muted': mixHex(safeHex, '#000000', 0.08),
    '--accent-primary': '#244032',
    '--accent-active-text': '#244032',
    '--accent-pill-dark': '#181E1A',
    '--accent-badge-soft': '#E9EFEA',
    '--shadow-card': '0 4px 20px rgba(24, 36, 28, 0.045)',
  };
}

export interface ThemeConfig {
  warnaPrimary?: string | null
  warnaPrimaryDark?: string | null
  warnaAccent?: string | null
  warnaSidebarStart?: string | null
  warnaSidebarEnd?: string | null
}

export const DEFAULT_THEME_CONFIG = {
  warnaPrimary: '#2563eb',
  warnaPrimaryDark: '#1e3a8a',
  warnaAccent: '#3b82f6',
} as const

const HEX_REGEX = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/

export function isValidHex(value?: string | null): value is string {
  if (!value) return false
  return HEX_REGEX.test(value.trim())
}

/**
 * Normalize a 3-char or 6-char hex string into lowercase #rrggbb format.
 */
export function normalizeHex(hex: string): string {
  const trimmed = hex.trim().toLowerCase()
  if (trimmed.length === 4) {
    const r = trimmed[1]
    const g = trimmed[2]
    const b = trimmed[3]
    return `#${r}${r}${g}${g}${b}${b}`
  }
  return trimmed
}

function hexToRgb(hex: string): [number, number, number] {
  const norm = normalizeHex(hex)
  const r = parseInt(norm.slice(1, 3), 16)
  const g = parseInt(norm.slice(3, 5), 16)
  const b = parseInt(norm.slice(5, 7), 16)
  return [r, g, b]
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)))
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
  )
}

/**
 * Linearly interpolate between hexA and hexB where weightA is in [0, 1].
 */
export function mixHex(hexA: string, hexB: string, weightA: number): string {
  const w = Math.max(0, Math.min(1, weightA))
  const [r1, g1, b1] = hexToRgb(hexA)
  const [r2, g2, b2] = hexToRgb(hexB)
  return rgbToHex(
    r1 * w + r2 * (1 - w),
    g1 * w + g2 * (1 - w),
    b1 * w + b2 * (1 - w)
  )
}

/**
 * Build CSS custom properties for the school's dynamic color theme, including
 * the full 50..950 scale mapped to Tailwind v4 `--color-blue-*`.
 */
export function buildThemeCssVars(theme?: ThemeConfig | null): Record<string, string> {
  const primary = isValidHex(theme?.warnaPrimary)
    ? normalizeHex(theme!.warnaPrimary!)
    : DEFAULT_THEME_CONFIG.warnaPrimary
  const primaryDark = isValidHex(theme?.warnaPrimaryDark)
    ? normalizeHex(theme!.warnaPrimaryDark!)
    : DEFAULT_THEME_CONFIG.warnaPrimaryDark
  const accent = isValidHex(theme?.warnaAccent)
    ? normalizeHex(theme!.warnaAccent!)
    : DEFAULT_THEME_CONFIG.warnaAccent

  const theme50 = mixHex(primary, '#ffffff', 0.08)
  const theme100 = mixHex(primary, '#ffffff', 0.16)
  const theme200 = mixHex(primary, '#ffffff', 0.30)
  const theme300 = mixHex(primary, '#ffffff', 0.48)
  const theme400 = mixHex(primary, '#ffffff', 0.68)
  const theme500 = mixHex(primary, '#ffffff', 0.86)
  const theme600 = primary
  const theme700 = mixHex(primary, primaryDark, 0.70)
  const theme800 = mixHex(primary, primaryDark, 0.35)
  const theme900 = primaryDark
  const theme950 = mixHex(primaryDark, '#000000', 0.68)

  const vars: Record<string, string> = {
    '--primary': primary,
    '--primary-dark': primaryDark,
    '--primary-emphasis': primaryDark,
    '--color-primary': primary,
    '--color-primaryemphasis': primaryDark,
    '--navy': primaryDark,
    '--royal-blue': primary,
    '--secondary': accent,
    '--theme-accent': accent,
    '--sidebar': primaryDark,
    '--sidebar-primary': primary,
    '--sidebar-ring': theme500,
    '--theme-50': theme50,
    '--theme-100': theme100,
    '--theme-200': theme200,
    '--theme-300': theme300,
    '--theme-400': theme400,
    '--theme-500': theme500,
    '--theme-600': theme600,
    '--theme-700': theme700,
    '--theme-800': theme800,
    '--theme-900': theme900,
    '--theme-950': theme950,
  }

  if (isValidHex(theme?.warnaSidebarStart)) {
    vars['--sidebar-start'] = normalizeHex(theme!.warnaSidebarStart!)
  }
  if (isValidHex(theme?.warnaSidebarEnd)) {
    vars['--sidebar-end'] = normalizeHex(theme!.warnaSidebarEnd!)
  }

  return vars
}

import { type GlobalThemeOverrides } from 'naive-ui'

/**
 * Naive UI computes derived colors (hover, alpha variants...) from concrete values,
 * so the palette from style.css is mirrored here as plain hex strings.
 */
const FONT = `'Inter Variable', ui-sans-serif, system-ui, sans-serif`

const shared: GlobalThemeOverrides = {
  common: {
    fontFamily: FONT,
    borderRadius: '8px',
    borderRadiusSmall: '6px',
    fontWeightStrong: '600',
  },
  Button: {
    fontWeight: '500',
    borderRadiusMedium: '8px',
  },
  Card: {
    borderRadius: '14px',
  },
  Drawer: {
    headerPadding: '20px 28px',
    bodyPadding: '20px 28px',
    footerPadding: '16px 28px',
  },
  Dialog: {
    borderRadius: '14px',
  },
  Tag: {
    borderRadius: '6px',
  },
}

export const lightThemeOverrides: GlobalThemeOverrides = {
  ...shared,
  common: {
    ...shared.common,
    primaryColor: '#2563eb',
    primaryColorHover: '#1d4ed8',
    primaryColorPressed: '#1e40af',
    primaryColorSuppl: '#3b82f6',
    infoColor: '#2563eb',
    infoColorHover: '#1d4ed8',
    infoColorPressed: '#1e40af',
    infoColorSuppl: '#3b82f6',
    successColor: '#16a34a',
    warningColor: '#d97706',
    errorColor: '#dc2626',
    errorColorHover: '#ef4444',
    textColorBase: '#0f172a',
    textColor1: '#0f172a',
    textColor2: '#334155',
    textColor3: '#5b6678',
    bodyColor: '#f3f6fb',
    cardColor: '#ffffff',
    modalColor: '#ffffff',
    popoverColor: '#ffffff',
    tableColor: '#ffffff',
    borderColor: '#e3e8f0',
    dividerColor: '#e3e8f0',
    hoverColor: '#eef4ff',
  },
}

/** Inputs in dark mode get a darker well and a visible border (Naive UI draws none by default) */
const DARK_FIELD = {
  color: '#0f1729',
  colorFocus: '#0f1729',
  colorDisabled: '#141c2f',
  border: '1px solid #4a5a80',
  borderHover: '1px solid #6577a3',
  borderFocus: '1px solid #4f8cff',
  boxShadowFocus: '0 0 0 3px rgba(79, 140, 255, 0.25)',
  placeholderColor: '#7d8aa3',
}

const DARK_SELECTION = {
  ...DARK_FIELD,
  colorActive: '#0f1729',
  borderActive: '1px solid #4f8cff',
  boxShadowActive: '0 0 0 3px rgba(79, 140, 255, 0.25)',
}

export const darkThemeOverrides: GlobalThemeOverrides = {
  ...shared,
  common: {
    ...shared.common,
    primaryColor: '#4f8cff',
    primaryColorHover: '#6d9fff',
    primaryColorPressed: '#3b7bf0',
    primaryColorSuppl: '#4f8cff',
    infoColor: '#4f8cff',
    infoColorHover: '#6d9fff',
    infoColorPressed: '#3b7bf0',
    infoColorSuppl: '#4f8cff',
    successColor: '#22c55e',
    warningColor: '#f59e0b',
    errorColor: '#f87171',
    errorColorHover: '#fca5a5',
    textColorBase: '#e8edf6',
    textColor1: '#e8edf6',
    textColor2: '#ccd4e2',
    textColor3: '#a9b4c7',
    placeholderColor: '#7d8aa3',
    bodyColor: '#0b1120',
    cardColor: '#151d31',
    modalColor: '#1a2439',
    popoverColor: '#212c44',
    tableColor: '#151d31',
    inputColor: '#0f1729',
    borderColor: '#3d4b69',
    dividerColor: '#2c3852',
    hoverColor: 'rgba(79, 140, 255, 0.12)',
    // Popovers, dropdowns, modals and drawers get an edge line, so they separate from the page
    boxShadow2: '0 0 0 1px #3d4b69, 0 12px 32px -8px rgba(0, 0, 0, 0.65)',
    boxShadow3: '0 0 0 1px #3d4b69, 0 24px 64px -12px rgba(0, 0, 0, 0.75)',
  },
  Button: {
    ...shared.Button,
    // Darker fill than the text primary, so white labels keep 4.5:1 contrast
    colorPrimary: '#2f6fe8',
    colorHoverPrimary: '#3b7bf0',
    colorPressedPrimary: '#2563eb',
    colorFocusPrimary: '#3b7bf0',
    borderPrimary: '1px solid #2f6fe8',
    borderHoverPrimary: '1px solid #3b7bf0',
    borderPressedPrimary: '1px solid #2563eb',
    borderFocusPrimary: '1px solid #3b7bf0',
    textColorPrimary: '#ffffff',
    textColorHoverPrimary: '#ffffff',
    textColorPressedPrimary: '#ffffff',
    textColorFocusPrimary: '#ffffff',
    border: '1px solid #4a5a80',
  },
  Card: {
    ...shared.Card,
    borderColor: '#2c3852',
  },
  Input: DARK_FIELD,
  InputNumber: { peers: { Input: DARK_FIELD } },
  DatePicker: { peers: { Input: DARK_FIELD } },
  Select: { peers: { InternalSelection: DARK_SELECTION } },
  DataTable: {
    thColor: '#1a2439',
    tdColorHover: '#1a2439',
    borderColor: '#2c3852',
  },
  Switch: {
    railColor: '#3d4b69',
  },
  Radio: {
    buttonColorActive: '#2f6fe8',
    buttonBorderColorActive: '#2f6fe8',
    buttonTextColorActive: '#ffffff',
  },
}

/** Chart palette – blue identity first, then well separated hues. */
export const CHART_PALETTE = [
  '#2563eb',
  '#06b6d4',
  '#8b5cf6',
  '#f59e0b',
  '#10b981',
  '#ec4899',
  '#64748b',
  '#ef4444',
  '#84cc16',
  '#0ea5e9',
]

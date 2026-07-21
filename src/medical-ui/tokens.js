export const medicalTokens = {
  color: {
    background: "#0F172A",
    surface: "#FFFFFF",
    surfaceElevated: "rgba(255, 255, 255, 0.92)",
    surfaceMuted: "#F8FAFC",
    textPrimary: "#0F172A",
    textSecondary: "#475569",
    textMuted: "#64748B",
    textInverse: "#FFFFFF",
    border: "#CBD5E1",
    borderStrong: "#94A3B8",
    focusRing: "#38BDF8",
    primary: "#2563EB",
    primaryHover: "#1D4ED8",
    primaryMuted: "#DBEAFE",
    success: "#16A34A",
    successMuted: "#DCFCE7",
    warning: "#D97706",
    warningMuted: "#FEF3C7",
    danger: "#DC2626",
    dangerMuted: "#FEE2E2",
    info: "#0891B2",
    infoMuted: "#CFFAFE",
    disabled: "#CBD5E1",
    overlay: "rgba(15, 23, 42, 0.72)"
  },
  spacing: {
    2: "2px",
    4: "4px",
    8: "8px",
    12: "12px",
    16: "16px",
    20: "20px",
    24: "24px",
    32: "32px",
    40: "40px",
    48: "48px"
  },
  radius: {
    small: "8px",
    medium: "12px",
    large: "16px",
    full: "999px"
  },
  typography: {
    caption: "12px",
    bodySmall: "13px",
    body: "15px",
    bodyLarge: "17px",
    label: "14px",
    headingSmall: "18px",
    headingMedium: "22px",
    headingLarge: "28px",
    stepLabel: "12px"
  },
  componentSize: {
    inputHeight: "44px",
    buttonHeight: "44px",
    compactButtonHeight: "36px",
    bottomNavigationHeight: "76px",
    iconSmall: "16px",
    iconMedium: "20px",
    iconLarge: "28px"
  }
};

export const medicalCssVariables = {
  "--medical-color-background": medicalTokens.color.background,
  "--medical-color-surface": medicalTokens.color.surface,
  "--medical-color-surface-elevated": medicalTokens.color.surfaceElevated,
  "--medical-color-surface-muted": medicalTokens.color.surfaceMuted,
  "--medical-color-text-primary": medicalTokens.color.textPrimary,
  "--medical-color-text-secondary": medicalTokens.color.textSecondary,
  "--medical-color-text-muted": medicalTokens.color.textMuted,
  "--medical-color-text-inverse": medicalTokens.color.textInverse,
  "--medical-color-border": medicalTokens.color.border,
  "--medical-color-border-strong": medicalTokens.color.borderStrong,
  "--medical-color-focus-ring": medicalTokens.color.focusRing,
  "--medical-color-primary": medicalTokens.color.primary,
  "--medical-color-primary-hover": medicalTokens.color.primaryHover,
  "--medical-color-primary-muted": medicalTokens.color.primaryMuted,
  "--medical-color-success": medicalTokens.color.success,
  "--medical-color-success-muted": medicalTokens.color.successMuted,
  "--medical-color-warning": medicalTokens.color.warning,
  "--medical-color-warning-muted": medicalTokens.color.warningMuted,
  "--medical-color-danger": medicalTokens.color.danger,
  "--medical-color-danger-muted": medicalTokens.color.dangerMuted,
  "--medical-color-info": medicalTokens.color.info,
  "--medical-color-info-muted": medicalTokens.color.infoMuted,
  "--medical-color-disabled": medicalTokens.color.disabled,
  "--medical-color-overlay": medicalTokens.color.overlay
};


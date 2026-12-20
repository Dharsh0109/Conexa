// CONEXA Design Tokens — mirrors tailwind.config.js custom palette

export const colors = {
  sage: {
    50: '#f4f7f4', 100: '#e4ece3', 200: '#c8d9c6', 300: '#a0bc9d',
    400: '#729970', 500: '#527a50', 600: '#3f6040', 700: '#344d35',
    800: '#2b3e2c', 900: '#243325',
  },
  olive: {
    50: '#f5f5f0', 100: '#e8e8dc', 200: '#d0d0b8', 300: '#b0b08a',
    400: '#8f8f62', 500: '#6b6b45', 600: '#545438', 700: '#3e3e2a',
    800: '#2e2e1f', 900: '#1e1e14',
  },
  cream: {
    50: '#fdfcf8', 100: '#faf7f0', 200: '#f3ede0', 300: '#e8dfc8',
    400: '#d9ccac', 500: '#c8b88a',
  },
  sand: {
    50: '#faf8f4', 100: '#f2ede3', 200: '#e5dac8', 300: '#d4c4a8',
    400: '#bfa882', 500: '#a88e62',
  },
  terracotta: {
    50: '#fdf6f2', 100: '#fae8de', 200: '#f4ccb4', 300: '#eca882',
    400: '#e07d50', 500: '#c85e32', 600: '#a84828', 700: '#863620',
  },
  moss: {
    50: '#f2f4ef', 100: '#dde3d6', 200: '#bac8ae', 300: '#8fa67e',
    400: '#678354', 500: '#4a6340', 600: '#384d30', 700: '#283822',
    800: '#1c2718', 900: '#111810',
  },
}

export const tokens = {
  bgPage:        colors.cream[100],
  bgCard:        '#ffffff',
  bgCardAlt:     colors.sand[100],
  bgSidebar:     colors.olive[700],
  bgSidebarHover:colors.olive[800],

  textPrimary:   colors.moss[700],
  textSecondary: colors.moss[500],
  textMuted:     colors.moss[300],
  textInverse:   colors.cream[100],

  accentPrimary: colors.sage[500],
  accentHover:   colors.sage[600],
  accentCta:     colors.terracotta[400],
  accentCtaHover:colors.terracotta[500],

  borderDefault: colors.sand[200],
  borderSubtle:  colors.sand[100],
}

export default tokens

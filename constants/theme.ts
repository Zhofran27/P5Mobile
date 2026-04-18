import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#FFFFFF',
    background: '#0D0D12',
    tint: '#8B5CF6',
    icon: '#6B6B7A',
    tabIconDefault: '#6B6B7A',
    tabIconSelected: '#8B5CF6',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0D0D12',
    tint: '#8B5CF6',
    icon: '#6B6B7A',
    tabIconDefault: '#6B6B7A',
    tabIconSelected: '#8B5CF6',
  },
};

export const NocturnalColors = {
  bg: '#0D0D12',
  surface: '#16161E',
  surface2: '#1E1E28',
  accent: '#8B5CF6',
  accentDim: '#6D45C8',
  text: '#FFFFFF',
  textMuted: '#6B6B7A',
  textSub: '#9A9AA8',
  border: '#2A2A35',
  green: '#4ADE80',
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

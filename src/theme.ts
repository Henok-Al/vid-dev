export const C = {
  bg: '#0c1120',
  bg2: '#111a2e',
  panel: '#0a0f1c',
  panelBorder: 'rgba(120,160,220,0.22)',
  cyan: '#5fd4ff',
  cyanDim: 'rgba(95,212,255,0.35)',
  purple: '#b18cff',
  yellow: '#ffd740',
  red: '#ff4d5e',
  green: '#4ade80',
  orange: '#ff9d45',
  text: '#e8eef8',
  muted: '#7c8aa5',
  dim: '#3d4a63',
};

export const FONT = '"JetBrains Mono", "Fira Code", Menlo, monospace';

export const glow = (color: string, strength = 1): string => {
  const s = (n: number) => `0 0 ${n * strength}px `;
  return `${s(8)}${color}, ${s(24)}${color}, ${s(56)}${color}`;
};

export const textGlow = (color: string, strength = 1): string =>
  `0 0 ${6 * strength}px rgba(255,255,255,0.9), ${glow(color, strength)}`;

export const BG_GRADIENT =
  'radial-gradient(ellipse 90% 80% at 50% 45%, #131c33 0%, #0d1324 55%, #080c17 100%)';

export const GRID_BG: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(rgba(90,130,200,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(90,130,200,0.05) 1px, transparent 1px)',
  backgroundSize: '64px 64px',
};

// deterministic pseudo-random from seed
export const rand = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

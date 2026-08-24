import React from 'react';
import { useFrame, interpolate, Easing, random } from '@rendiv/core';
import { C, FONT, textGlow, rand } from '../theme';

export const NeonPanel: React.FC<{
  label?: string; w?: number | string; h?: number | string; color?: string;
  children?: React.ReactNode; style?: React.CSSProperties; delay?: number; dim?: boolean;
}> = ({ label, w = 420, h = 260, color = C.cyan, children, style, delay = 0, dim = false }) => {
  const frame = useFrame();
  const op = interpolate(frame, [delay, delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y = interpolate(frame, [delay, delay + 16], [24, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  const corner = (sx: number, sy: number): React.CSSProperties => ({
    position: 'absolute', width: 18, height: 18, [sx < 0 ? 'left' : 'right']: 8, [sy < 0 ? 'top' : 'bottom']: 8,
    borderTop: sy < 0 ? `2px solid ${color}` : 'none', borderBottom: sy > 0 ? `2px solid ${color}` : 'none',
    borderLeft: sx < 0 ? `2px solid ${color}` : 'none', borderRight: sx > 0 ? `2px solid ${color}` : 'none',
    opacity: 0.9,
  } as React.CSSProperties);
  return (
    <div style={{
      width: typeof w === 'number' ? w : undefined, height: typeof h === 'number' ? h : undefined,
      position: 'relative', border: `1.5px solid ${color}55`, borderRadius: 6,
      background: `linear-gradient(160deg, ${color}0d, rgba(8,12,22,0.85))`,
      boxShadow: dim ? 'none' : `0 0 26px ${color}22, inset 0 0 30px rgba(0,0,0,0.35)`,
      opacity: op, transform: `translateY(${y}px)`, padding: 24, boxSizing: 'border-box', ...style,
    }}>
      {label && <div style={{ position: 'absolute', top: -11, left: 20, fontFamily: FONT, fontSize: 13, letterSpacing: '0.2em', color, background: C.bg, padding: '0 8px' }}>{label}</div>}
      <div style={corner(-1, -1)} /><div style={corner(1, -1)} /><div style={corner(-1, 1)} /><div style={corner(1, 1)} />
      {children}
    </div>
  );
};

export const Grid256: React.FC<{
  size?: number; cols?: number; seed?: number; activeColor?: string; showAll?: boolean; allColor?: string;
  cell?: number; gap?: number;
}> = ({ size = 560, cols = 16, seed = 1, activeColor = C.cyan, showAll = false, allColor = C.red, cell, gap = 5 }) => {
  const frame = useFrame();
  const c = cell ?? (size - gap * (cols - 1)) / cols;
  const total = cols * cols;
  // 8 active experts change every 30 frames (1s)
  const token = Math.floor(frame / 30);
  const active = new Set<number>();
  for (let k = 0; k < 8; k++) active.add(Math.floor(rand(seed * 97 + token * 13 + k * 7) * total));
  const cells = [];
  for (let i = 0; i < total; i++) {
    const on = showAll || active.has(i);
    const col = showAll ? allColor : activeColor;
    const pop = on ? interpolate(frame % 30, [0, 6], [0.6, 1], { extrapolateRight: 'clamp' }) : 1;
    cells.push(
      <div key={i} style={{
        width: c, height: c, borderRadius: 3,
        background: on ? col : 'rgba(90,120,180,0.13)',
        boxShadow: on ? `0 0 10px ${col}, 0 0 22px ${col}55` : 'none',
        transform: `scale(${pop})`,
      }} />
    );
  }
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${c}px)`, gap }}>{cells}</div>;
};

// horizontal bar chart (speed · tokens/second)
export const BarChart: React.FC<{
  bars: { label: string; value: number; color: string; flag: string; sub?: string }[];
  max?: number; start?: number; stagger?: number;
}> = ({ bars, max = 25, start = 20, stagger = 30 }) => {
  const frame = useFrame();
  const H = 560, W = 1560, axisX = 120;
  return (
    <div style={{ position: 'relative', width: W, height: H + 140 }}>
      {[0, 5, 10, 15, 20, 25].map((v) => {
        const y = H - (v / max) * H;
        return (
          <React.Fragment key={v}>
            <div style={{ position: 'absolute', left: 20, top: y - 12, fontFamily: FONT, fontSize: 18, color: C.muted, width: 60, textAlign: 'right' }}>{v}</div>
            <div style={{ position: 'absolute', left: axisX, top: y, width: W - axisX - 40, height: 1, background: 'rgba(120,150,200,0.12)' }} />
          </React.Fragment>
        );
      })}
      {bars.map((b, i) => {
        const p = interpolate(frame, [start + i * stagger, start + i * stagger + 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
        const bw = 170, bx = axisX + 140 + i * 330;
        const bh = (b.value / max) * H * p;
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: bx, top: H - bh, width: bw, height: bh, background: `linear-gradient(180deg, ${b.color}, ${b.color}88)`, borderRadius: '6px 6px 0 0', boxShadow: `0 0 30px ${b.color}44` }} />
            <div style={{ position: 'absolute', left: bx, top: H - bh - 74, width: bw, textAlign: 'center', opacity: p }}>
              <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 800, color: b.color, textShadow: textGlow(b.color) }}>{Math.round(b.value * p)}</div>
              <div style={{ fontFamily: FONT, fontSize: 15, color: C.muted, letterSpacing: '0.1em' }}>TOK/S</div>
            </div>
            <div style={{ position: 'absolute', left: bx - 30, top: H + 18, width: bw + 60, textAlign: 'center', fontFamily: FONT, fontSize: 19, color: C.muted, opacity: p }}>{b.flag}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// VRAM usage bar with scale
export const VramBar: React.FC<{
  used: number; total?: number; color?: string; start?: number; label?: string;
}> = ({ used, total = 6, color = C.cyan, start = 15, label = 'GTX 1060 · VRAM' }) => {
  const frame = useFrame();
  const p = interpolate(frame, [start, start + 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  const W = 1360, H = 64;
  const ticks = Array.from({ length: total + 1 }, (_, i) => i);
  return (
    <div style={{ position: 'relative', width: W }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
        <span style={{ fontFamily: FONT, fontSize: 20, color: C.text, letterSpacing: '0.12em' }}>{label}</span>
        <span style={{ fontFamily: FONT, fontSize: 40, fontWeight: 800, color, textShadow: textGlow(color) }}>
          {(used * p).toFixed(1)} <span style={{ fontSize: 22, color: C.muted, fontWeight: 400 }}>/ {total.toFixed(1)} GB</span>
        </span>
      </div>
      <div style={{ position: 'relative', width: W, height: H, background: 'rgba(90,120,180,0.08)', borderRadius: 6, overflow: 'hidden' }}>
        <div style={{ width: `${(used * p / total) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${color}cc, ${color})`, boxShadow: `0 0 30px ${color}55` }} />
        <div style={{ position: 'absolute', left: `${(used * p / total) * 100}%`, top: 0, bottom: 0, width: 3, background: '#fff', opacity: 0.7 }} />
      </div>
      <div style={{ position: 'relative', width: W, height: 30, marginTop: 8 }}>
        {ticks.map((t) => (
          <div key={t} style={{ position: 'absolute', left: `${(t / total) * 100}%`, top: 0, fontFamily: FONT, fontSize: 15, color: C.muted, transform: 'translateX(-50%)' }}>{t} GB</div>
        ))}
      </div>
    </div>
  );
};

// vertical stacked memory bar (model/kv/compute)
export const StackBar: React.FC<{
  w?: number; h?: number; segments: { label: string; gb: number; color: string }[];
  start?: number; totalLabel?: string;
}> = ({ w = 300, h = 560, segments, start = 15, totalLabel }) => {
  const frame = useFrame();
  const total = segments.reduce((a, s) => a + s.gb, 0);
  let yOff = 0;
  return (
    <div style={{ position: 'relative', width: w + 20 }}>
      <div style={{ position: 'absolute', top: -34, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 15, color: C.muted, letterSpacing: '0.1em' }}>VRAM · 6 GB</div>
      <div style={{ width: w, height: h, borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(120,150,210,0.3)', display: 'flex', flexDirection: 'column' }}>
        {segments.map((s, i) => {
          const p = interpolate(frame, [start + i * 10, start + i * 10 + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          const hh = (s.gb / total) * h;
          const top = yOff;
          yOff += hh;
          return (
            <div key={i} style={{
              position: 'absolute', left: 0, width: w, height: hh * p, top,
              background: `linear-gradient(180deg, ${s.color}dd, ${s.color}99)`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ fontFamily: FONT, fontSize: 13, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.12em' }}>{s.label}</div>
              <div style={{ fontFamily: FONT, fontSize: 20, fontWeight: 800, color: '#fff' }}>{s.gb.toFixed(1)} GB</div>
            </div>
          );
        })}
      </div>
      {totalLabel && <div style={{ marginTop: 14, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.text }}>{totalLabel}</div>}
    </div>
  );
};

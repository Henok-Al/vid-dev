import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, textGlow } from '../theme';

export type TermLine = {
  segments: { t: string; c?: string; glow?: boolean }[];
  start: number; // local frame to start typing
  cps?: number;
};

export const Terminal: React.FC<{
  title?: string; width?: number | string; lines: TermLine[];
  style?: React.CSSProperties; live?: boolean; bodyStyle?: React.CSSProperties;
}> = ({ title = 'llama-server', width = 1100, lines, style, live = true, bodyStyle }) => {
  const frame = useFrame();
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, 12], [30, 0], { extrapolateRight: 'clamp', easing: Easing.easeOut });
  return (
    <div style={{
      width, background: 'rgba(7,11,20,0.92)', border: '1px solid rgba(110,150,210,0.25)',
      borderRadius: 10, boxShadow: '0 0 40px rgba(40,80,160,0.18), 0 20px 60px rgba(0,0,0,0.5)',
      opacity: op, transform: `translateY(${y}px)`, overflow: 'hidden', ...style,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderBottom: '1px solid rgba(110,150,210,0.15)' }}>
        {['#ff5f56', '#ffbd2e', '#27c93f'].map((c) => (
          <div key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c, opacity: 0.9 }} />
        ))}
        <div style={{ fontFamily: FONT, fontSize: 14, color: C.muted, marginLeft: 10, letterSpacing: '0.08em' }}>{title}</div>
        {live && <div style={{ marginLeft: 'auto', fontFamily: FONT, fontSize: 12, color: C.red, letterSpacing: '0.15em' }}>• LIVE</div>}
      </div>
      <div style={{ padding: '26px 30px', minHeight: 120, ...bodyStyle }}>
        {lines.map((ln, i) => {
          const n = Math.max(0, Math.floor((frame - ln.start) * ((ln.cps ?? 40) / 30)));
          const full = ln.segments.map((s) => s.t).join('');
          const shown = full.slice(0, n);
          return (
            <div key={i} style={{ fontFamily: FONT, fontSize: 26, lineHeight: 1.75, whiteSpace: 'pre-wrap', minHeight: 26 }}>
              {(() => {
                let used = 0;
                return ln.segments.map((s, j) => {
                  const segLen = s.t.length;
                  const take = Math.max(0, Math.min(segLen, n - used));
                  used += segLen;
                  if (take <= 0) return null;
                  return (
                    <span key={j} style={{ color: s.c ?? C.text, textShadow: s.glow ? textGlow(s.c ?? C.text, 0.7) : 'none' }}>
                      {s.t.slice(0, take)}
                    </span>
                  );
                });
              })()}
              {n > 0 && n < full.length && <span style={{ color: C.cyan }}>▎</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Gauge: React.FC<{
  value: number; // target value
  max: number; // gauge max
  startFrame?: number; dur?: number;
  size?: number; ticks?: number[]; label?: string; color?: string;
}> = ({ value, max, startFrame = 20, dur = 40, size = 420, ticks = [0, 5, 10], label = 'TOK / S', color = C.cyan }) => {
  const frame = useFrame();
  const p = interpolate(frame, [startFrame, startFrame + dur], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut,
  });
  const cur = value * p;
  const R = size / 2 - 30;
  const cx = size / 2, cy = size / 2;
  const ang = (v: number) => -210 + (v / max) * 240; // degrees, sweep 240°
  const rad = (a: number) => (a * Math.PI) / 180;
  const needleLen = R - 14;
  const nx = cx + needleLen * Math.cos(rad(ang(cur) - 90));
  const ny = cy + needleLen * Math.sin(rad(ang(cur) - 90));
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={cx} cy={cy} r={R + 16} fill="rgba(8,12,22,0.85)" stroke="rgba(110,150,210,0.25)" strokeWidth={2} />
        <circle cx={cx} cy={cy} r={R + 16} fill="none" stroke={color} strokeWidth={1.5} opacity={0.25} />
        {Array.from({ length: 25 }).map((_, i) => {
          const a = rad(ang((i / 24) * max) - 90);
          const r1 = R - 2, r2 = R - (i % 6 === 0 ? 18 : 10);
          return <line key={i} x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)} x2={cx + r2 * Math.cos(a)} y2={cy + r2 * Math.sin(a)} stroke={i % 6 === 0 ? C.text : C.dim} strokeWidth={i % 6 === 0 ? 3 : 2} />;
        })}
        {ticks.map((t) => {
          const a = rad(ang(t) - 90);
          const r = R - 38;
          return <text key={t} x={cx + r * Math.cos(a)} y={cy + r * Math.sin(a) + 6} fill={C.muted} fontSize={20} fontFamily={FONT} textAnchor="middle">{t}</text>;
        })}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={color} strokeWidth={5} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
        <circle cx={cx} cy={cy} r={10} fill={color} style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center' }}>
        <span style={{ fontFamily: FONT, fontSize: 84, fontWeight: 800, color, textShadow: textGlow(color) }}>
          {cur.toFixed(1)}
        </span>
        <span style={{ fontFamily: FONT, fontSize: 26, color: C.muted, marginLeft: 10 }}>{label}</span>
      </div>
    </div>
  );
};

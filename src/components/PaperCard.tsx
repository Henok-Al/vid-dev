import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, rand } from '../theme';

// white research-paper card (TurboQuant / DFlash)
export const PaperCard: React.FC<{
  kicker: string; badge?: string; title: string; sub: string;
  children?: React.ReactNode; footer?: React.ReactNode; w?: number;
}> = ({ kicker, badge, title, sub, children, footer, w = 1180 }) => {
  const frame = useFrame();
  const op = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, 16], [40, 0], { extrapolateRight: 'clamp', easing: Easing.easeOut });
  const rot = interpolate(frame, [0, 16], [-2.5, 0], { extrapolateRight: 'clamp', easing: Easing.easeOut });
  return (
    <div style={{
      width: w, background: 'linear-gradient(180deg, #f6f8fb, #e8edf5)', borderRadius: 14,
      padding: '44px 56px', opacity: op, transform: `translateY(${y}px) rotate(${rot}deg)`,
      boxShadow: '0 30px 80px rgba(0,0,0,0.55), 0 0 60px rgba(120,160,255,0.12)',
      color: '#101623',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
        <span style={{ width: 12, height: 12, borderRadius: 6, background: '#3b82f6', display: 'inline-block' }} />
        <span style={{ fontFamily: FONT, fontSize: 16, fontWeight: 700, letterSpacing: '0.14em', color: '#3b4a63' }}>{kicker}</span>
        {badge && <span style={{ fontFamily: FONT, fontSize: 13, fontWeight: 700, border: '1.5px solid #3b82f6', color: '#3b82f6', borderRadius: 5, padding: '2px 10px', letterSpacing: '0.1em' }}>{badge}</span>}
      </div>
      <div style={{ fontFamily: FONT, fontSize: 64, fontWeight: 800, color: '#0c1220', letterSpacing: '-0.01em' }}>{title}</div>
      <div style={{ fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: '#4a5872', marginTop: 6 }}>{sub}</div>
      <div style={{ marginTop: 30, background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.18)', borderRadius: 10, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 40 }}>
        {children}
      </div>
      {footer}
    </div>
  );
};

// small K/V vectors -> bars diagram used in TurboQuant card
export const KvDiagram: React.FC<{ start?: number }> = ({ start = 20 }) => {
  const frame = useFrame();
  const dots = Array.from({ length: 7 }, (_, i) => ({ x: 30 + rand(i + 1) * 150, y: 20 + rand(i + 9) * 70, r: 7 + rand(i + 3) * 5 }));
  const p = interpolate(frame, [start, start + 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  return (
    <>
      <div style={{ position: 'relative', width: 210, height: 110 }}>
        <div style={{ fontFamily: FONT, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', color: '#3b4a63', position: 'absolute', top: -24, left: 0 }}>K / V VECTORS</div>
        {dots.map((d, i) => <div key={i} style={{ position: 'absolute', left: d.x, top: d.y, width: d.r * 2, height: d.r * 2, borderRadius: d.r, background: '#3b82f6', opacity: 0.85 }} />)}
      </div>
      <div style={{ fontSize: 34, color: '#3b82f6', opacity: p }}>→</div>
      <div style={{ position: 'relative', width: 300, height: 110 }}>
        <div style={{ fontFamily: FONT, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', color: '#3b4a63', position: 'absolute', top: -24, left: 0 }}>4-BIT BUCKETS</div>
        <div style={{ position: 'absolute', left: 0, bottom: 22, display: 'flex', alignItems: 'flex-end', gap: 6 }}>
          {Array.from({ length: 16 }).map((_, i) => {
            const hh = 18 + rand(i + 21) * 66 * p;
            return <div key={i} style={{ width: 11, height: hh, background: '#3b82f6', borderRadius: 2, opacity: 0.9 }} />;
          })}
        </div>
        <div style={{ fontFamily: FONT, fontSize: 12, color: '#6b7a94', position: 'absolute', bottom: 0, left: 0 }}>random rotation + quantize</div>
      </div>
    </>
  );
};

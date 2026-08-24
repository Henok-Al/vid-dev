import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, textGlow } from '../theme';

export const Hud: React.FC<{
  tl?: string; tr?: string; bl?: string; br?: string;
  accent?: string; tint?: string;
}> = ({ tl, tr, bl, br, accent = C.cyanDim, tint }) => {
  const frame = useFrame();
  const op = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const arm = 46;
  const off = 28;
  const corner: React.CSSProperties = { position: 'absolute', width: arm, height: arm, opacity: op * 0.8 };
  const line = (w: number, h: number, x: number, y: number): React.CSSProperties => ({
    position: 'absolute', left: x, top: y, width: w, height: h, background: tint ?? accent,
  });
  const label: React.CSSProperties = {
    position: 'absolute', fontFamily: FONT, fontSize: 15, letterSpacing: '0.18em',
    color: tint ?? C.muted, whiteSpace: 'pre',
  };
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: op }}>
      {/* corner brackets */}
      <div style={{ ...corner, left: off, top: off }}><div style={line(arm, 2, 0, 0)} /><div style={line(2, arm, 0, 0)} /></div>
      <div style={{ ...corner, right: off, top: off }}><div style={line(arm, 2, 0, 0)} /><div style={line(2, arm, arm - 2, 0)} /></div>
      <div style={{ ...corner, left: off, bottom: off }}><div style={line(arm, 2, 0, arm - 2)} /><div style={line(2, arm, 0, 0)} /></div>
      <div style={{ ...corner, right: off, bottom: off }}><div style={line(arm, 2, 0, arm - 2)} /><div style={line(2, arm, arm - 2, 0)} /></div>
      {tl && <div style={{ ...label, left: 52, top: 34 }}>{tl}</div>}
      {tr && <div style={{ ...label, right: 52, top: 34, textAlign: 'right' }}>{tr}</div>}
      {bl && <div style={{ ...label, left: 52, bottom: 34, fontSize: 13, opacity: 0.55 }}>{bl}</div>}
      {br && <div style={{ ...label, right: 52, bottom: 34, fontSize: 13, opacity: 0.55 }}>{br}</div>}
    </div>
  );
};

export const GlowTitle: React.FC<{
  text: string; color?: string; size?: number; weight?: number;
  letterSpacing?: string; glowColor?: string; style?: React.CSSProperties;
  delay?: number; duration?: number;
}> = ({ text, color = C.text, size = 96, weight = 800, letterSpacing = '0.02em', glowColor, style, delay = 0, duration = 18 }) => {
  const frame = useFrame();
  const op = interpolate(frame, [delay, delay + duration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  const y = interpolate(frame, [delay, delay + duration], [26, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  return (
    <div style={{
      fontFamily: FONT, fontSize: size, fontWeight: weight, color, letterSpacing,
      opacity: op, transform: `translateY(${y}px)`,
      textShadow: textGlow(glowColor ?? color, 1.15), margin: 0, ...style,
    }}>{text}</div>
  );
};

export const Typewriter: React.FC<{
  text: string; start: number; cps?: number; color?: string; size?: number;
  weight?: number; glowColor?: string; cursor?: boolean; style?: React.CSSProperties;
}> = ({ text, start, cps = 28, color = C.text, size = 40, weight = 700, glowColor, cursor = true, style }) => {
  const frame = useFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((frame - start) * (cps / 30))));
  const done = n >= text.length;
  const cursorOn = cursor && (Math.floor(frame / 8) % 2 === 0 || !done);
  return (
    <div style={{ fontFamily: FONT, fontSize: size, fontWeight: weight, color, textShadow: glowColor ? textGlow(glowColor, 0.9) : 'none', whiteSpace: 'pre-wrap', ...style }}>
      {text.slice(0, n)}
      {cursorOn && <span style={{ color: C.cyan, textShadow: textGlow(C.cyan) }}>▎</span>}
    </div>
  );
};

export const Chip: React.FC<{
  label: string; color?: string; filled?: boolean; size?: number; style?: React.CSSProperties; delay?: number;
}> = ({ label, color = C.cyan, filled = false, size = 17, style, delay = 0 }) => {
  const frame = useFrame();
  const op = interpolate(frame, [delay, delay + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sc = interpolate(frame, [delay, delay + 12], [0.85, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  return (
    <div style={{
      fontFamily: FONT, fontSize: size, fontWeight: 700, letterSpacing: '0.08em',
      color: filled ? '#0a0f1c' : color, background: filled ? color : 'rgba(10,16,28,0.75)',
      border: `1.5px solid ${color}`, borderRadius: 6, padding: '10px 18px',
      boxShadow: filled ? `0 0 18px ${color}66` : `0 0 12px ${color}33, inset 0 0 12px ${color}11`,
      opacity: op, transform: `scale(${sc})`, whiteSpace: 'nowrap', ...style,
    }}>{label}</div>
  );
};

// small mono label with letter spacing (section headers)
export const MicroLabel: React.FC<{ text: string; color?: string; size?: number; style?: React.CSSProperties; delay?: number }> = ({ text, color = C.muted, size = 20, style, delay = 0 }) => {
  const frame = useFrame();
  const op = interpolate(frame, [delay, delay + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ fontFamily: FONT, fontSize: size, letterSpacing: '0.3em', color, opacity: op, ...style }}>{text}</div>;
};

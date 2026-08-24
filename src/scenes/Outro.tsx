import React from 'react';
import { useFrame, interpolate, Easing, staticFile } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Terminal } from '../components/Terminal';

const Fill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    {tint && <div style={{ position: 'absolute', inset: 0, opacity: 0.12, background: `radial-gradient(circle at 50% 50%, ${tint}, transparent 65%)` }} />}
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </div>
);

/* S59 · ONE COMMAND (150f) */
export const SceneOneCmd: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <MicroLabel text="ONE COMMAND · FIVE FLAGS THAT MATTER" color={C.cyan} size={32} delay={0} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.1em' }} />
      <Terminal width={1380} title="docker run // one command" live={false} lines={[
        { start: 6, cps: 9, segments: [{ t: '$ docker run --rm -it --gpus all -v ./models:/models \\', c: C.text }] },
        { start: 90, cps: 9, segments: [{ t: '  ghcr.io/ggerganov/llama.cpp:server-cuda \\', c: C.text }] },
        { start: 170, cps: 9, segments: [{ t: '  -m /models/qwen3-vl-32b.gguf --ngl 999 ', c: C.cyan, glow: true }, { t: '--n-cpu-moe 35', c: C.purple, glow: true }, { t: ' \\', c: C.muted }] },
        { start: 260, cps: 9, segments: [{ t: '  ', c: C.text }, { t: '--no-mmap --mlock', c: C.green, glow: true }, { t: ' \\', c: C.muted }] },
        { start: 330, cps: 9, segments: [{ t: '  ', c: C.text }, { t: '--cache-type-k turbo4 --cache-type-v turbo3', c: C.cyan, glow: true }, { t: ' \\', c: C.muted }] },
        { start: 410, cps: 9, segments: [{ t: '  -c 262144 --host 0.0.0.0', c: C.yellow, glow: true }] },
      ]} />
      <div style={{ position: 'absolute', bottom: 90, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 12 }}>
        {[['1/5', C.cyan], ['2/5', C.purple], ['3/5', C.green], ['4/5', C.yellow], ['5/5', C.red]].map(([l, c], i) => <Chip key={l} label={l} color={c as string} size={18} delay={i * 16} />)}
      </div>
      <Hud tl="SUMMARY // ONE COMMAND" tr="SCENE 59" bl="RENDER 00:11:00" br="5 FLAGS" />
    </Fill>
  );
};

/* S60 · FOUR NUMBERS (150f) */
export const SceneFourNums: React.FC = () => {
  const frame = useFrame();
  const nums = [
    { t: '35B PARAMETERS', c: C.cyan, start: 10 },
    { t: '6 GB VRAM', c: C.purple, start: 40 },
    { t: '256K CONTEXT', c: C.yellow, start: 70 },
    { t: '17 / s TOKENS', c: C.red, start: 100 },
  ];
  return (
    <Fill>
      <MicroLabel text="-- THE FOUR NUMBERS --" color={C.text} size={36} delay={0} style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.2em' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 40 }}>
        {nums.map((n) => {
          const p = interpolate(frame, [n.start, n.start + 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          return <div key={n.t} style={{ opacity: p, transform: `scaleX(${0.7 + p * 0.3})`, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: n.c, textShadow: textGlow(n.c), letterSpacing: '0.05em' }}>{n.t}</div>;
        })}
      </div>
      <Hud tl="RECAP // 4 NUMBERS" tr="SCENE 60" bl="RENDER 00:11:10" br="35B · 6GB · 256K · 17" />
    </Fill>
  );
};

/* S61 · GTX 1060 (150f) */
export const SceneGtx1060: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill tint={C.cyan}>
      <div style={{ position: 'relative', opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <img src={staticFile('rig.png')} style={{ width: 760, display: 'block', borderRadius: 10, border: `2px solid ${C.cyan}`, boxShadow: `0 0 40px ${C.cyan}44` }} />
        <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.cyan, textShadow: textGlow(C.cyan), letterSpacing: '0.1em' }}>RELEASED 2016</div>
      </div>
      <Hud tl="THE HERO // GTX 1060" tr="SCENE 61" bl="RENDER 00:11:15" br="2016" />
    </Fill>
  );
};

/* S62 · B-ROLL (2202f) */
export const SceneBRoll: React.FC = () => {
  const frame = useFrame();
  const segs = [
    { img: 'broll1.png', dur: 700, cap: 'this is the floor — anything newer goes up', live: '15.6 TOK/S · LIVE' },
    { img: 'broll2.png', dur: 700, cap: 'what you can actually run is bigger than what they tell you', live: 'DESKTOP' },
    { img: 'broll3.png', dur: 700, cap: 'a real app, running locally, no cloud', live: 'TODO APP' },
  ];
  const total = 2100;
  const t = frame % total;
  let acc = 0, idx = 0, local = 0;
  for (let i = 0; i < segs.length; i++) { if (t >= acc) { idx = i; local = t - acc; } acc += segs[i].dur; }
  const seg = segs[idx];
  const fade = Math.min(1, Math.min(local, segs[idx].dur - local) / 60);
  const next = segs[(idx + 1) % segs.length];
  return (
    <Fill tint={C.cyan}>
      <div style={{ position: 'relative', width: 1100, height: 620, opacity: fade }}>
        <img src={staticFile(seg.img)} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12, border: `2px solid ${C.cyan}66`, boxShadow: `0 0 50px ${C.cyan}33` }} />
        <div style={{ position: 'absolute', top: 14, right: 18, fontFamily: FONT, fontSize: 14, color: C.red, letterSpacing: '0.15em' }}>● {seg.live}</div>
        <div style={{ position: 'absolute', bottom: 14, left: 18, right: 18, fontFamily: FONT, fontSize: 22, color: C.text, background: 'rgba(8,12,22,0.7)', padding: '10px 16px', borderRadius: 8 }}>{seg.cap}</div>
      </div>
      <Hud tl="B-ROLL // LIVE DEMO" tr="SCENE 62" bl="RENDER 00:11:18" br="1060" />
    </Fill>
  );
};

/* S63 · COMING UP (498f) */
export const SceneComingUp: React.FC = () => {
  const frame = useFrame();
  const steps = [
    { v: 10, t: 'tok/s', c: C.muted, start: 30 },
    { v: 25, t: 'tok/s', c: C.cyan, start: 150 },
    { v: 32, t: 'tok/s', c: C.green, start: 320 },
  ];
  return (
    <Fill tint={C.purple}>
      <MicroLabel text="COMING UP" color={C.purple} size={48} delay={0} style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.3em' }} />
      <div style={{ display: 'flex', gap: 40, marginTop: 40, alignItems: 'center' }}>
        {steps.map((s) => {
          const p = interpolate(frame, [s.start, s.start + 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          const cur = s.start === 30 ? 10 : s.start === 150 ? Math.round(10 + (frame - 150) / 170 * 15) : 32;
          return <div key={s.t} style={{ opacity: p, transform: `scale(${p})`, fontFamily: FONT, fontSize: 90, fontWeight: 800, color: s.c, textShadow: textGlow(s.c) }}>{s.start === 320 ? 32 : cur}<span style={{ fontSize: 30, color: C.muted }}> {s.t}</span></div>;
        })}
      </div>
      <MicroLabel text="worth coming back to" color={C.yellow} size={28} delay={360} style={{ position: 'absolute', bottom: 120, letterSpacing: '0.12em' }} />
      <Hud tl="TEASER // NEXT TIME" tr="SCENE 63" bl="RENDER 00:12:05" br="→ 32 tok/s" accent={C.purple} />
    </Fill>
  );
};

/* S64 · OVER TO YOU (609f) */
export const SceneOverToYou: React.FC = () => {
  const frame = useFrame();
  const prompt = 'what should I throw at this thing?';
  const sugg = ['codebase Q&A', 'long-doc summarization', 'local agent loops'];
  const typed = Math.max(0, Math.min(prompt.length, Math.floor((frame - 40) * 0.7)));
  const showSugg = frame > 200;
  return (
    <Fill tint={C.cyan}>
      <GlowTitle text="OVER TO YOU" color={C.cyan} size={110} delay={0} glowColor={C.cyan} />
      <div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontFamily: FONT, fontSize: 48, color: C.green }}>$</span>
        <span style={{ fontFamily: FONT, fontSize: 44, color: C.text }}>{prompt.slice(0, typed)}{frame % 16 < 8 && typed < prompt.length ? '▎' : ''}</span>
      </div>
      <div style={{ opacity: interpolate(frame, [200, 240], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), display: 'flex', gap: 18, marginTop: 40, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1100 }}>
        {sugg.map((s, i) => <Chip key={s} label={s} color={[C.cyan, C.purple, C.yellow][i] as string} size={22} delay={200 + i * 20} />)}
      </div>
      <div style={{ position: 'absolute', bottom: 60, right: 70, display: 'flex', alignItems: 'center', gap: 14, opacity: interpolate(frame, [240, 280], [0, 1]) }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#5fd4ff,#b18cff)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${C.cyan}66` }}><span style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#0a0f1c' }}>C</span></div>
        <span style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text }}>CODACUS</span>
      </div>
      <Hud tl="OUTRO // YOUR TURN" tr="SCENE 64" bl="RENDER 00:12:25" br="THE END" />
    </Fill>
  );
};

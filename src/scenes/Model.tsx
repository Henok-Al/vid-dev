import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow, rand } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Grid256, NeonPanel } from '../components/Panels';
import { staticFile } from '@rendiv/core';

const Fill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </div>
);

/* S05 · QWEN 3.6 (846f) */
export const SceneQwen: React.FC = () => {
  const frame = useFrame();
  const badges = [
    { t: '35B TOTAL PARAMETERS', c: C.cyan, start: 140 },
    { t: '3B ACTIVE PER TOKEN', c: C.purple, start: 200 },
    { t: 'MOE · MIXTURE OF EXPERTS', c: C.yellow, start: 260 },
  ];
  return (
    <Fill style={{ flexDirection: 'column', gap: 30 }}>
      <Typewriter text="Qwen 3.6 35B-A3B" start={6} cps={9} size={120} weight={800} glowColor={C.cyan} style={{ textShadow: glow(C.cyan, 1.3) }} />
      <MicroLabel text="• THE MODEL" color={C.text} size={26} delay={70} style={{ letterSpacing: '0.4em' }} />
      <div style={{ display: 'flex', gap: 26, marginTop: 24 }}>
        {badges.map((b) => {
          const p = interpolate(frame, [b.start, b.start + 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          return (
            <div key={b.t} style={{
              opacity: p, transform: `scaleX(${0.6 + p * 0.4})`,
              background: 'rgba(8,13,24,0.94)', border: `2px solid ${b.c}`, borderRadius: 999,
              boxShadow: `0 0 26px ${b.c}44`, padding: '16px 34px', whiteSpace: 'nowrap',
            }}>
              <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textShadow: `0 0 12px ${b.c}`, letterSpacing: '0.06em' }}>{b.t}</div>
            </div>
          );
        })}
      </div>
      <Hud tl="THE MODEL // QWEN 3.6 35B-A3B" tr="SCENE 05" bl="RENDER 00:00:35" br="MOE // 256 EXPERTS" />
    </Fill>
  );
};

/* S06 · 256 EXPERT GRID (438f) */
export const SceneGrid: React.FC = () => {
  const frame = useFrame();
  const tokP = interpolate(frame, [0, 438], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tokenCount = Math.floor(frame / 30) + 1;
  return (
    <Fill>
      <div style={{ display: 'flex', gap: 70, alignItems: 'center' }}>
        <div style={{ transform: `scale(${0.6 + tokP * 0.4})`, opacity: tokP }}>
          <Grid256 size={600} seed={3} />
        </div>
        <div style={{ width: 720, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <MicroLabel text="NOW SHOWING" color={C.text} size={30} delay={0} style={{ letterSpacing: '0.3em' }} />
          <div style={{ fontFamily: FONT, fontSize: 34, lineHeight: 1.4, color: C.text, maxWidth: 640 }}>
            this is what Qwen 3.6 is doing.
          </div>
          <div style={{ fontFamily: FONT, fontSize: 26, color: C.muted, lineHeight: 1.45, maxWidth: 620 }}>
            every single token, a different 8 wake up.
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 10 }}>
            {[['CTX', '262144'], ['EXPERTS', '256'], ['ROUTER', 'top-p'], ['SEED', 'random']].map(([k, v]) => (
              <div key={k} style={{ background: 'rgba(8,13,24,0.8)', border: '1px solid rgba(110,150,210,0.2)', borderRadius: 8, padding: '14px 20px' }}>
                <div style={{ fontFamily: FONT, fontSize: 13, color: C.muted, letterSpacing: '0.15em' }}>{k}</div>
                <div style={{ fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.cyan }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: FONT, fontSize: 22, color: C.yellow, letterSpacing: '0.1em', marginTop: 6 }}>256 SPECIALISTS · 8 AWAKE</div>
          <div style={{ width: 520, height: 16, background: 'rgba(90,120,180,0.1)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ width: `${tokP * 100}%`, height: '100%', background: `linear-gradient(90deg,${C.cyan}66,${C.cyan})` }} />
          </div>
          <div style={{ fontFamily: FONT, fontSize: 14, color: C.muted }}>TOKEN {tokenCount}</div>
        </div>
      </div>
      <Hud tl="VISUAL // 256 EXPERTS" tr="SCENE 06" bl="RENDER 00:01:03" br="MOE // ACTIVE ROUTING" />
    </Fill>
  );
};

/* S07 · THE RIG (828f) */
export const SceneRig: React.FC = () => {
  const frame = useFrame();
  const sc = interpolate(frame, [0, 828], [1.04, 1.14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tr = interpolate(frame, [0, 828], [0, -24], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <Fill tint={C.red}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.16, background: `radial-gradient(circle at 50% 50%, ${C.red}55, transparent 60%)` }} />
      <div style={{ opacity: op, transform: `scale(${sc}) translateY(${tr}px)`, width: 1180 }}>
        <div style={{ position: 'relative', border: `2px solid ${C.red}`, borderRadius: 10, padding: 10, boxShadow: `0 0 50px ${C.red}33` }}>
          <img src={staticFile('rig.png')} style={{ width: '100%', display: 'block', borderRadius: 6 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 26 }}>
          <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.red, textShadow: glow(C.red, 1.1), letterSpacing: '0.04em' }}>
            THE RIG <span style={{ fontSize: 38, color: C.text }}>(8 YEARS OLD)</span>
          </div>
        </div>
      </div>
      <Hud tl="8 YEARS OLD / BUDGET RIG" tr="SCENE 07" bl="RENDER 00:01:18" br="GTX 1060 // 6GB" accent={C.red} />
    </Fill>
  );
};

/* S08 · SPEC SHEET (366f) */
export const SceneSpecs: React.FC = () => {
  const frame = useFrame();
  const lines = [
    { name: 'GTX 1060', c: C.cyan, spec: '6 GB VRAM · PCIE GEN 3', start: 30 },
    { name: 'I3-8100', c: C.purple, spec: '4 CORES · NO HYPER-THREADING', start: 80 },
    { name: '24 GB', c: C.yellow, spec: 'DDR4 RAM', start: 130 },
  ];
  return (
    <Fill style={{ flexDirection: 'column', gap: 24 }}>
      <MicroLabel text="-- SPEC SHEET --" color={C.text} size={40} delay={0} style={{ letterSpacing: '0.3em', marginBottom: 20 }} />
      {lines.map((l) => {
        const p = interpolate(frame, [l.start, l.start + 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
        return (
          <div key={l.name} style={{ width: 820, opacity: p, transform: `translateX(${(1 - p) * -50}px)`, display: 'flex', alignItems: 'baseline', gap: 24, borderBottom: `1px solid ${l.c}33`, paddingBottom: 12 }}>
            <span style={{ fontFamily: FONT, fontSize: 52, fontWeight: 800, color: l.c, textShadow: glow(l.c, 0.9), minWidth: 280 }}>{l.name}</span>
            <span style={{ fontFamily: FONT, fontSize: 28, color: C.muted, letterSpacing: '0.08em' }}>{l.spec}</span>
          </div>
        );
      })}
      <div style={{ fontFamily: FONT, fontSize: 26, color: C.red, letterSpacing: '0.15em', marginTop: 16, textShadow: glow(C.red, 0.6) }}>• NOTHING IMPRESSIVE IN 2026 •</div>
      <Hud tl="HARDWARE // SPEC SHEET" tr="SCENE 08" bl="RENDER 00:01:45" br="GTX 1060 // I3-8100" />
    </Fill>
  );
};

/* S09 · FLOOR NOT CEILING (225f) */
export const SceneFloor: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill style={{ flexDirection: 'column', gap: 40 }}>
      <div style={{ width: 1180 }}>
        <Typewriter text="if your setup is better — and it probably is — your numbers will be better than mine." start={8} cps={42} size={40} weight={700} />
      </div>
      <div style={{ opacity: interpolate(frame, [110, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <Chip label="→ A FLOOR, NOT A CEILING" color={C.yellow} filled size={30} delay={110} />
      </div>
      <div style={{ position: 'absolute', bottom: 150, display: 'flex', gap: 16, opacity: interpolate(frame, [140, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        {['NOT A MINIMUM', 'BETTER HW?', 'BETTER NUMBERS'].map((t) => <Chip key={t} label={t} color={C.dim} size={15} />)}
      </div>
      <Hud tl="REALITY CHECK / HUMILITY" tr="SCENE 09" bl="RENDER 00:02:01" br="FLOOR // NOT CEILING" />
    </Fill>
  );
};

/* S10 · SPLIT THE MODEL (435f) */
export const SceneSplit: React.FC = () => {
  const frame = useFrame();
  const gpuP = interpolate(frame, [60, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  const cpuP = interpolate(frame, [60, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  const layers = Array.from({ length: 40 }, (_, i) => i);
  const layerBox = (w: number, h: number, color: string, op: number) => (
    <div style={{ width: w, height: h, background: `linear-gradient(180deg, ${color}, ${color}99)`, borderRadius: 4, boxShadow: `0 0 16px ${color}55`, opacity: op }} />
  );
  return (
    <Fill>
      <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
        <div style={{ width: 360, position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(8, 1fr)', gap: 6, background: 'rgba(8,13,24,0.9)', border: `2px solid ${C.cyan}`, borderRadius: 8, padding: 12, boxShadow: `0 0 30px ${C.cyan}33` }}>
            {layers.map((i) => layerBox(54, 40, C.cyan, i < 20 ? gpuP : 0.12))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 14, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.cyan, letterSpacing: '0.1em' }}>40 LAYERS <span style={{ color: C.text, fontSize: 18 }}>· TEAL=GPU TOP</span></div>
        </div>
        <div style={{ width: 360, position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(8, 1fr)', gap: 6, background: 'rgba(8,13,24,0.9)', border: `2px solid ${C.purple}`, borderRadius: 8, padding: 12, boxShadow: `0 0 30px ${C.purple}33` }}>
            {layers.map((i) => layerBox(54, 40, C.purple, i >= 20 ? cpuP : 0.12))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 14, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.purple, letterSpacing: '0.1em' }}>40 LAYERS <span style={{ color: C.text, fontSize: 18 }}>· PURPLE=CPU BOT</span></div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 130, left: 120, opacity: gpuP }}>
        <NeonPanel label="GPU" w={320} h={150} color={C.cyan} delay={60}><div style={{ fontFamily: FONT, fontSize: 22, color: C.cyan }}>GPU</div><div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text }}>6 GB VRAM</div></NeonPanel>
      </div>
      <div style={{ position: 'absolute', bottom: 130, right: 120, opacity: cpuP }}>
        <NeonPanel label="CPU + RAM" w={340} h={150} color={C.purple} delay={60}><div style={{ fontFamily: FONT, fontSize: 22, color: C.purple }}>CPU + RAM</div><div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text }}>32 GB SYSTEM</div></NeonPanel>
      </div>
      <MicroLabel text="split the model in half" color={C.text} size={34} delay={90} style={{ position: 'absolute', bottom: 80, letterSpacing: '0.15em' }} />
      <Hud tl="LAYOUT // GPU + CPU SPLIT" tr="SCENE 10" bl="RENDER 00:02:08" br="40 LAYERS // 20+20" />
    </Fill>
  );
};

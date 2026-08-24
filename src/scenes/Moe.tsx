import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow, rand } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Terminal, Gauge } from '../components/Terminal';
import { NeonPanel, Grid256, BarChart } from '../components/Panels';

const Fill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    {tint && <div style={{ position: 'absolute', inset: 0, opacity: 0.12, background: `radial-gradient(circle at 50% 50%, ${tint}, transparent 65%)` }} />}
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </div>
);

/* S14 · DENSE vs MOE (750f) */
export const SceneDenseMoe: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <MicroLabel text="TOKEN #1 · TICK_BURST_100" color={C.text} size={24} delay={0} style={{ position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.2em' }} />
      <div style={{ display: 'flex', gap: 60 }}>
        <NeonPanel label="DENSE MODEL" w={560} h={470} color={C.red} delay={10}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16,1fr)', gridTemplateRows: 'repeat(16,1fr)', gap: 4, height: 320 }}>
            {Array.from({ length: 256 }).map((_, i) => <div key={i} style={{ background: C.red, boxShadow: `0 0 6px ${C.red}66`, borderRadius: 2 }} />)}
          </div>
          <div style={{ marginTop: 20, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red, textShadow: textGlow(C.red) }}>35B / 35B FIRED</div>
          <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted }}>every neuron · every token</div>
        </NeonPanel>
        <NeonPanel label="MIXTURE OF EXPERTS" w={560} h={470} color={C.cyan} delay={40}>
          <div style={{ opacity: 1 }}><Grid256 size={320} seed={7} /></div>
          <div style={{ marginTop: 20, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.cyan, textShadow: textGlow(C.cyan) }}>3B / 35B FIRED</div>
          <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted }}>a handful per token</div>
        </NeonPanel>
      </div>
      <div style={{ position: 'absolute', bottom: 90, left: '50%', transform: 'translateX(-50%)' }}>
        <Chip label="TOKEN → 1 of 256 · 8 awake" color={C.cyan} size={20} />
      </div>
      <Hud tl="ARCHITECTURE // DENSE vs MOE" tr="SCENE 14" bl="RENDER 00:03:05" br="8/256 EXPERTS" />
    </Fill>
  );
};

/* S15 · 3B ACTIVE / 32B ASLEEP (750f) */
export const SceneThreeB: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill style={{ flexDirection: 'column', gap: 40 }}>
      <div style={{ transform: `scale(${0.7 + Math.min(1, frame / 50) * 0.3})` }}><Grid256 size={720} seed={11} /></div>
      <GlowTitle text="3B ACTIVE · 32B ASLEEP" color={C.cyan} size={80} delay={20} glowColor={C.cyan} />
      <MicroLabel text="▶ THIS IS WHAT QWEN 3.6 IS DOING" color={C.text} size={28} delay={80} style={{ letterSpacing: '0.2em' }} />
      <Hud tl="THE TRICK // EXPERT SELECTION" tr="SCENE 15" bl="RENDER 00:03:25" br="3B / 35B" />
    </Fill>
  );
};

/* S16 · ANATOMY OF A LAYER (300f) */
export const SceneAnatomy: React.FC = () => {
  const frame = useFrame();
  const chips = [
    { t: 'attn', c: C.cyan, start: 20 }, { t: 'gate', c: C.purple, start: 50 },
    { t: 'norm', c: C.yellow, start: 80 }, { t: 'q-proj', c: C.green, start: 110 },
    { t: 'k-proj', c: C.orange, start: 140 },
  ];
  return (
    <Fill>
      <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {chips.map((ch) => {
            const p = interpolate(frame, [ch.start, ch.start + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
            return <Chip key={ch.t} label={ch.t} color={ch.c} size={26} delay={ch.start} />;
          })}
        </div>
        <NeonPanel label="FFN · 256 EXPERTS" w={700} h={400} color={C.cyan} delay={40}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16,1fr)', gridTemplateRows: 'repeat(16,1fr)', gap: 4, height: 320 }}>
            {Array.from({ length: 256 }).map((_, i) => <div key={i} style={{ background: i % 7 === 0 ? C.cyan : 'rgba(90,120,180,0.13)', borderRadius: 2, boxShadow: i % 7 === 0 ? `0 0 6px ${C.cyan}` : 'none' }} />)}
          </div>
          <div style={{ marginTop: 16, fontFamily: FONT, fontSize: 22, color: C.cyan }}>256 experts · 8 awake per token</div>
        </NeonPanel>
      </div>
      <Hud tl="ANATOMY // LAYER BREAKDOWN" tr="SCENE 16" bl="RENDER 00:03:35" br="FFN // 256 EXPERTS" />
    </Fill>
  );
};

/* S17 · FAST PATH / SLEEP BANK (180f) */
export const SceneFastPath: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <div style={{ position: 'relative', width: 1500, height: 600 }}>
        <div style={{ position: 'absolute', top: 40, left: 40, opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <NeonPanel label="FAST_PATH" w={420} h={180} color={C.cyan} delay={10}>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.cyan }}>GPU</div>
            <div style={{ fontFamily: FONT, fontSize: 20, color: C.text }}>backbone · fast</div>
          </NeonPanel>
        </div>
        <div style={{ position: 'absolute', bottom: 40, right: 40, opacity: interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <NeonPanel label="SLEEP_BANK" w={420} h={180} color={C.purple} delay={60}>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.purple }}>CPU + RAM</div>
            <div style={{ fontFamily: FONT, fontSize: 20, color: C.text }}>FFN · experts · sleeping</div>
          </NeonPanel>
        </div>
        <svg style={{ position: 'absolute', inset: 0 }} width={1500} height={600}>
          <path d="M 260 130 C 750 200, 750 400, 1240 470" stroke={C.cyan} strokeWidth={3} strokeDasharray="10 8" fill="none" opacity={0.6} />
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const x = 260 + (1240 - 260) * t, y = 130 + (470 - 130) * t;
            return <circle key={t} cx={x} cy={y} r={5} fill={C.cyan} />;
          })}
        </svg>
      </div>
      <MicroLabel text="BACKBONE ON GPU · EXPERTS IN RAM" color={C.text} size={30} delay={90} style={{ position: 'absolute', bottom: 80, letterSpacing: '0.12em' }} />
      <Hud tl="SMART SPLIT // DATA FLOW" tr="SCENE 17" bl="RENDER 00:03:45" br="GPU FAST / RAM SLEEP" />
    </Fill>
  );
};

/* S18 · SMART FLAGS (300f) */
export const SceneSmartFlags: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
        <Terminal width={1100} title="llama-server // smart split" lines={[
          { start: 10, cps: 22, segments: [{ t: '$ llama-server -m qwen3.6-35b-a3b.gguf', c: C.text }, { t: ' \\', c: C.muted }] },
          { start: 60, cps: 22, segments: [{ t: '    ', c: C.text }, { t: '--n-gpu-layers 999', c: C.cyan, glow: true }, { t: ' \\', c: C.muted }] },
          { start: 110, cps: 22, segments: [{ t: '    ', c: C.text }, { t: '--n-cpu-moe 41', c: C.purple, glow: true }] },
        ]} />
        <div style={{ opacity: interpolate(frame, [120, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <div style={{ width: 90, height: 90, borderRadius: 12, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${C.green}` }}>
            <span style={{ fontFamily: FONT, fontSize: 60, fontWeight: 800, color: '#0a0f1c' }}>✓</span>
          </div>
        </div>
      </div>
      <Hud tl="FLAG 4 // --n-cpu-moe 41" tr="SCENE 18" bl="RENDER 00:03:55" br="SMART SPLIT // ARMED" />
    </Fill>
  );
};

/* S19 · GAUGE → 10 (330f) */
export const SceneGauge10: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill tint={C.cyan}>
      <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
        <Terminal width={760} title="nvidia-smi // reloaded" lines={[
          { start: 6, cps: 30, segments: [{ t: '$ nvidia-smi', c: C.green }] },
          { start: 30, cps: 25, segments: [{ t: 'GTX 1060   45W / 120W  |  4.5GiB / 6.0GiB  |  7%', c: C.cyan }] },
          { start: 60, cps: 25, segments: [{ t: '0  GTX 1060   On   00000000:01:00.0  Off  ', c: C.muted }] },
          { start: 90, cps: 25, segments: [{ t: 'util 7% · mem 4.5/6.0 · temp 48C', c: C.muted }] },
        ]} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <Gauge value={10} max={10} startFrame={20} dur={70} ticks={[0, 5, 10]} color={C.cyan} label="TOK/S" />
          <div style={{ opacity: interpolate(frame, [90, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
            <Chip label="+233% FASTER" color={C.green} filled size={26} />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 100, left: '50%', transform: 'translateX(-50%)' }}>
        <Chip label="10 TOK/S · +233% FASTER" color={C.cyan} size={24} />
      </div>
      <Hud tl="RESULT // SMART SPLIT" tr="SCENE 19" bl="RENDER 00:04:05" br="10 TOK/S" />
    </Fill>
  );
};

/* S20 · CHART 2 — SMART (240f) */
export const SceneChart2: React.FC = () => {
  return (
    <Fill>
      <MicroLabel text="SPEED · TOKENS / SECOND" color={C.text} size={36} delay={0} style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.25em' }} />
      <BarChart bars={[
        { label: 'naive', value: 3, color: C.muted, flag: '--ngl 20' },
        { label: 'smart', value: 10, color: C.cyan, flag: '--n-cpu-moe 41' },
      ]} start={30} stagger={40} />
      <div style={{ position: 'absolute', bottom: 120, left: '50%', transform: 'translateX(-50%)' }}>
        <Chip label="THE SMART SPLIT" color={C.cyan} filled size={22} />
      </div>
      <Hud tl="BENCHMARK // SMART SPLIT" tr="SCENE 20" bl="RENDER 00:04:15" br="3 → 10 TOK/S" />
    </Fill>
  );
};

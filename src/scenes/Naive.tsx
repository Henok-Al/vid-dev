import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Terminal, Gauge } from '../components/Terminal';
import { NeonPanel, BarChart, VramBar } from '../components/Panels';

const Fill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    {tint && <div style={{ position: 'absolute', inset: 0, opacity: 0.12, background: `radial-gradient(circle at 50% 50%, ${tint}, transparent 65%)` }} />}
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </div>
);

/* S11 · NAIVE SPLIT (600f) */
export const SceneNaive: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <div style={{ display: 'flex', gap: 50, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 1180 }}>
          <Terminal width={'100%'} title="llama-server // --ngl 20" lines={[
            { start: 10, cps: 30, segments: [{ t: '$ llama-server -m qwen3.6-35b-a3b.gguf ', c: C.text }, { t: '--ngl 20', c: C.cyan, glow: true }] },
            { start: 50, cps: 30, segments: [{ t: '  --n-cpu-moe 99 # keep all experts on CPU', c: C.muted }] },
            { start: 80, cps: 30, segments: [{ t: '  --no-mmap --cache-type-k q8_0 --cache-type-v q8_0', c: C.muted }] },
            { start: 110, cps: 30, segments: [{ t: '> loaded 40 layers · 20 → gpu · 20 → cpu', c: C.green }] },
          ]} />
          <div style={{ opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
            <Chip label="▸ offload 20 of 40 layers to GPU (--ngl 20)" color={C.cyan} size={22} />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <NeonPanel label="nvidia-smi" w={360} h={170} color={C.orange} delay={30}>
            <div style={{ fontFamily: FONT, fontSize: 16, color: C.muted }}>GTX 1060</div>
            <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.orange, textShadow: textGlow(C.orange) }}>5.0 / 6.0 GB</div>
            <div style={{ height: 14, background: 'rgba(90,120,180,0.1)', borderRadius: 4, marginTop: 12, overflow: 'hidden' }}>
              <div style={{ width: '97%', height: '100%', background: 'linear-gradient(90deg,#ff9d45,#ff4d5e)' }} />
            </div>
            <div style={{ fontFamily: FONT, fontSize: 16, color: C.red, marginTop: 6 }}>97% used</div>
          </NeonPanel>
          <Gauge value={3} max={10} startFrame={70} dur={60} ticks={[0, 5, 10]} color={C.orange} label="TOK/S" />
          <Chip label="SATELLITE PHONE TERRITORY" color={C.orange} size={18} />
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 120, right: 120, opacity: interpolate(frame, [120, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <NeonPanel label="GENERATING" w={360} h={140} color={C.green} delay={120}>
          <div style={{ fontFamily: FONT, fontSize: 18, color: C.muted }}>The quick brown fo</div>
          <div style={{ fontFamily: FONT, fontSize: 22, color: C.green, marginTop: 6 }}>▌ streaming…</div>
        </NeonPanel>
      </div>
      <Hud tl="NAIVE // --ngl 20" tr="SCENE 11" bl="RENDER 00:02:20" br="3.0 TOK/S" />
    </Fill>
  );
};

/* S12 · PCIe BUS CHOKE (450f) */
export const ScenePcie: React.FC = () => {
  const frame = useFrame();
  const tok = Math.floor(frame / 30) + 1;
  const busy = (frame % 30) > 18;
  return (
    <Fill tint={C.red}>
      <div style={{ display: 'flex', gap: 50, alignItems: 'stretch' }}>
        <NeonPanel label="LAYER 27 · CPU-SIDE" w={360} h={420} color={C.red} delay={6}>
          <div style={{ fontFamily: FONT, fontSize: 22, color: C.text, fontWeight: 700 }}>FFN · EXPERTS</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginTop: 18 }}>
            {Array.from({ length: 16 }).map((_, i) => <div key={i} style={{ height: 34, background: i % 2 ? 'rgba(255,77,94,0.3)' : 'rgba(255,77,94,0.15)', borderRadius: 4 }} />)}
          </div>
          <div style={{ marginTop: 20, border: `2px solid ${C.red}`, borderRadius: 8, padding: '12px 16px', display: 'inline-block' }}>
            <div style={{ fontFamily: FONT, fontSize: 15, color: C.red }}>~800 MB / LAYER</div>
          </div>
        </NeonPanel>
        <div style={{ width: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          <div style={{ fontFamily: FONT, fontSize: 22, color: C.muted, letterSpacing: '0.15em' }}>PCIe BUS · GEN 3</div>
          <div style={{ position: 'relative', width: 380, height: 60 }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 26, height: 8, background: C.red, borderRadius: 4, opacity: busy ? 1 : 0.3, boxShadow: busy ? `0 0 24px ${C.red}` : 'none' }} />
            {busy && <div style={{ position: 'absolute', left: '40%', top: 14, width: 22, height: 22, borderRadius: 6, background: C.cyan, boxShadow: `0 0 20px ${C.cyan}` }} />}
            {busy && <div style={{ position: 'absolute', left: '64%', top: 14, width: 22, height: 22, borderRadius: 6, background: C.yellow, boxShadow: `0 0 20px ${C.yellow}` }} />}
          </div>
          <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red, textShadow: textGlow(C.red, 0.7) }}>▲ BUSY</div>
          <div style={{ fontFamily: FONT, fontSize: 24, color: C.muted, textAlign: 'center' }}>every token: this gets pulled to GPU</div>
        </div>
        <NeonPanel label="GPU" w={320} h={420} color={C.cyan} delay={6}>
          <div style={{ fontFamily: FONT, fontSize: 22, color: C.cyan, fontWeight: 700 }}>RTX 3090</div>
          <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted, marginTop: 20 }}>waiting for</div>
          <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted }}>expert weights…</div>
          <div style={{ marginTop: 30, fontFamily: FONT, fontSize: 20, color: C.text }}>token #{tok}</div>
        </NeonPanel>
      </div>
      <div style={{ position: 'absolute', bottom: 90, left: '50%', transform: 'translateX(-50%)' }}>
        <Chip label="⚠ EVERY TOKEN PULLS 800MB ACROSS PCIe" color={C.red} filled size={20} />
      </div>
      <Hud tl="BOTTLENECK // PCIe GEN3" tr="SCENE 12" bl="RENDER 00:02:40" br="800MB / TOKEN" accent={C.red} />
    </Fill>
  );
};

/* S13 · CHART 1 — NAIVE (300f) */
export const SceneChart1: React.FC = () => {
  return (
    <Fill>
      <MicroLabel text="SPEED · TOKENS / SECOND" color={C.text} size={36} delay={0} style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.25em' }} />
      <BarChart bars={[{ label: 'naive', value: 3, color: C.muted, flag: '--ngl 20' }]} start={30} stagger={40} />
      <div style={{ position: 'absolute', bottom: 120, left: '50%', transform: 'translateX(-50%)' }}>
        <Chip label="THE NAIVE SPLIT" color={C.muted} filled size={22} />
      </div>
      <Hud tl="BENCHMARK // NAIVE" tr="SCENE 13" bl="RENDER 00:02:55" br="3 TOK/S" />
    </Fill>
  );
};

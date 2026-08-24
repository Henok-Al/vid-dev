import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Terminal, Gauge } from '../components/Terminal';
import { NeonPanel, VramBar } from '../components/Panels';

const Fill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    {tint && <div style={{ position: 'absolute', inset: 0, opacity: 0.12, background: `radial-gradient(circle at 50% 50%, ${tint}, transparent 65%)` }} />}
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </div>
);

/* S21 · MMAP (600f) */
export const SceneMmap: React.FC = () => {
  const frame = useFrame();
  const phase = frame < 300 ? 0 : 1;
  const faultP = interpolate(frame, [330, 380], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pages = Array.from({ length: 60 });
  return (
    <Fill>
      {phase === 0 ? (
        <>
          <MicroLabel text="MMAP — THE DEFAULT" color={C.cyan} size={38} delay={0} style={{ position: 'absolute', top: 110, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.2em' }} />
          <div style={{ display: 'flex', gap: 50, alignItems: 'center' }}>
            <div style={{ width: 260, height: 260, borderRadius: '50%', border: `3px solid ${C.orange}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', boxShadow: `0 0 40px ${C.orange}44` }}>
              <div style={{ fontFamily: FONT, fontSize: 14, color: C.muted, letterSpacing: '0.15em' }}>DISK</div>
              <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.orange }}>MODEL.GGUF</div>
              <div style={{ fontFamily: FONT, fontSize: 22, color: C.text }}>20 GB</div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, width: 360 }}>
              {pages.map((_, i) => <div key={i} style={{ width: 38, height: 28, background: 'rgba(95,212,255,0.18)', borderRadius: 3, border: `1px solid ${C.cyan}33` }} />)}
            </div>
            <NeonPanel label="CPU · RAM" w={360} h={260} color={C.cyan} delay={20}>
              <div style={{ fontFamily: FONT, fontSize: 22, color: C.muted }}>MEMORY MAPPED PAGES</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gap: 4, marginTop: 14 }}>
                {Array.from({ length: 32 }).map((_, i) => <div key={i} style={{ height: 16, background: i % 3 ? 'rgba(90,120,180,0.12)' : 'rgba(95,212,255,0.3)', borderRadius: 2 }} />)}
              </div>
              <div style={{ marginTop: 14, fontFamily: FONT, fontSize: 18, color: C.yellow }}>HALF-LOADED</div>
            </NeonPanel>
          </div>
          <Chip label="DEFAULT / LAZY LOAD FROM DISK" color={C.cyan} filled size={22} />
        </>
      ) : (
        <>
          <MicroLabel text="MMAP — WHAT ACTUALLY HAPPENS" color={C.red} size={34} delay={300} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.15em' }} />
          <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
            <div style={{ width: 240, height: 240, borderRadius: '50%', border: `3px solid ${C.orange}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.7 }}><div style={{ fontFamily: FONT, fontSize: 26, color: C.orange }}>DISK</div></div>
            <NeonPanel label="PAGE FAULT" w={420} h={220} color={C.red} delay={330}>
              <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red, textShadow: textGlow(C.red) }}>⚠ MISS</div>
              <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted }}>token #142 needs expert #17</div>
              <div style={{ fontFamily: FONT, fontSize: 20, color: C.red, marginTop: 8 }}>expert #17 · MISSING → disk read</div>
            </NeonPanel>
            <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.red, opacity: faultP, textShadow: textGlow(C.red) }}>WAIT 420 ms</div>
          </div>
          <Chip label="⚠ LAZY LOAD = STALLS ON COLD EXPERTS" color={C.red} filled size={20} />
        </>
      )}
      <Hud tl={phase === 0 ? 'LOADING // MMAP DEFAULT' : 'PROBLEM // PAGE FAULTS'} tr="SCENE 21" bl="RENDER 00:04:40" br="LAZY LOAD" accent={phase === 0 ? undefined : C.red} tint={phase === 1 ? C.red : undefined} />
    </Fill>
  );
};

/* S22 · NO-MMAP (540f) */
export const SceneNoMmap: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <Typewriter text="--no-mmap" start={6} cps={14} size={96} weight={800} glowColor={C.cyan} style={{ position: 'absolute', top: 120, textShadow: glow(C.cyan, 1.2) }} />
      <div style={{ display: 'flex', gap: 50, alignItems: 'center', marginTop: 60 }}>
        <NeonPanel label="CPU · RAM EXPERT POOL" w={680} h={420} color={C.green} delay={40}>
          {Array.from({ length: 12 }).map((_, i) => {
            const p = interpolate(frame, [40 + i * 12, 60 + i * 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: p, marginBottom: 14 }}>
                <span style={{ width: 18, height: 18, borderRadius: 4, background: C.green, boxShadow: `0 0 12px ${C.green}`, display: 'inline-block' }} />
                <span style={{ fontFamily: FONT, fontSize: 22, color: C.text }}>layer #{i + 1}</span>
                <span style={{ fontFamily: FONT, fontSize: 20, color: C.muted }}>expert pool</span>
                <span style={{ marginLeft: 'auto', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.green }}>✓ PRESENT</span>
              </div>
            );
          })}
        </NeonPanel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Chip label="20 GB READ UP FRONT · ONCE" color={C.green} filled size={20} />
          <Chip label="PAGE FAULTS: ZERO" color={C.green} filled size={22} />
          <Chip label="ALL IN RAM / NO PAGE FAULTS · EVER" color={C.green} filled size={18} />
        </div>
      </div>
      <Hud tl="FLAG 2 // --no-mmap" tr="SCENE 22" bl="RENDER 00:05:00" br="EAGER LOAD" />
    </Fill>
  );
};

/* S23 · GAUGE 13.5 (210f) */
export const SceneGauge135: React.FC = () => {
  return (
    <Fill tint={C.cyan}>
      <MicroLabel text="10 → 13.5 TOK / S" color={C.cyan} size={34} delay={0} style={{ position: 'absolute', top: 110, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.1em' }} />
      <Gauge value={13.5} max={15} startFrame={20} dur={70} ticks={[0, 5, 10, 15]} color={C.cyan} label="TOK/S" />
      <Hud tl="RESULT // +3.5 TOK/S" tr="SCENE 23" bl="RENDER 00:05:18" br="13.5 TOK/S" />
    </Fill>
  );
};

/* S24 · +3.5 / 0 LINES (150f) */
export const ScenePlus35: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill style={{ flexDirection: 'column', gap: 36 }}>
      <GlowTitle text="+3.5 tok/s" color={C.green} size={120} delay={0} glowColor={C.green} />
      <div style={{ fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.text, textShadow: textGlow(C.text) }}>0 LINES OF CODE</div>
      <div style={{ display: 'flex', gap: 16, opacity: interpolate(frame, [70, 95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <Chip label="✓ NO CODE" color={C.green} size={18} />
        <Chip label="✓ NO RETRAINING" color={C.green} size={18} />
        <Chip label="✓ NO QUANTIZATION TRICKS" color={C.green} size={18} />
      </div>
      <Hud tl="FREE SPEED // NO CODE" tr="SCENE 24" bl="RENDER 00:05:25" br="+3.5 TOK/S" />
    </Fill>
  );
};

/* S25 · VRAM BAR (240f) */
export const SceneVramBar: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <MicroLabel text="MEMORY BLOCK · EXPAND" color={C.cyan} size={34} delay={0} style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.15em' }} />
      <NeonPanel label="GTX 1060 · VRAM" w={1360} h={220} color={C.cyan} delay={10}>
        <VramBar used={4.0} total={6} color={C.cyan} start={20} />
      </NeonPanel>
      <div style={{ position: 'absolute', bottom: 130, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ fontFamily: FONT, fontSize: 30, color: C.yellow }}>2 GB free</div>
        <GlowTitle text="WE'RE LEAVING ROOM ON THE TABLE" color={C.text} size={40} delay={60} />
        <MicroLabel text="FREE REAL ESTATE · WE CAN SPEND IT" color={C.cyan} size={24} delay={90} style={{ letterSpacing: '0.12em' }} />
      </div>
      <Hud tl="OBSERVATION // FREE VRAM" tr="SCENE 25" bl="RENDER 00:05:30" br="2GB FREE" />
    </Fill>
  );
};

/* S26 · SLIDER (510f) */
export const SceneSlider: React.FC = () => {
  const frame = useFrame();
  const ncpu = Math.round(interpolate(frame, [120, 360], [41, 35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeInOut }));
  const ngpu = 41 - ncpu;
  const bars = Array.from({ length: 41 });
  const sliderP = interpolate(frame, [120, 360], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Fill>
      <MicroLabel text="MOE EXPERT LAYERS" color={C.text} size={36} delay={0} style={{ position: 'absolute', top: 110, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.2em' }} />
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 360, marginTop: 40 }}>
        {bars.map((_, i) => {
          const onGpu = i >= ncpu;
          const col = onGpu ? C.green : C.red;
          const p = interpolate(frame, [20 + i, 40 + i], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return <div key={i} style={{ width: 22, height: 300 - i * 3 * p, background: `linear-gradient(180deg, ${col}, ${col}88)`, borderRadius: 3, boxShadow: `0 0 10px ${col}55` }} />;
        })}
      </div>
      <div style={{ position: 'absolute', bottom: 170, left: '50%', transform: `translateX(-50%) translateX(${-380 + sliderP * 760}px)`, width: 6, height: 360, background: C.cyan, boxShadow: `0 0 20px ${C.cyan}` }} />
      <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
        <Chip label={`CPU EXPERTS ${ncpu > 35 ? '38' : '38'}→${ncpu}`} color={C.red} size={20} />
        <Chip label={`GPU EXPERTS +3→+${ngpu}`} color={C.green} size={20} />
        <Chip label="--n-cpu-moe 35" color={C.cyan} filled size={20} />
      </div>
      <Hud tl="FLAG // --n-cpu-moe 35" tr="SCENE 26" bl="RENDER 00:05:38" br="35 CPU / 6 GPU" />
    </Fill>
  );
};

/* S27 · RESULTS (150f) */
export const SceneResults: React.FC = () => {
  const frame = useFrame();
  const cards = [
    { label: 'VRAM', val: '5.5', unit: '/ 6.0 GB', c: C.cyan, start: 10 },
    { label: 'SPEED', val: '17.0', unit: 'TOK/S', c: C.green, start: 40 },
  ];
  return (
    <Fill style={{ flexDirection: 'row', gap: 50 }}>
      {cards.map((cd) => {
        const p = interpolate(frame, [cd.start, cd.start + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
        return (
          <div key={cd.label} style={{ opacity: p, transform: `scale(${p})`, width: 460, border: `2px solid ${cd.c}`, borderRadius: 14, padding: '40px 50px', background: 'rgba(8,13,24,0.92)', boxShadow: `0 0 40px ${cd.c}44` }}>
            <div style={{ fontFamily: FONT, fontSize: 22, color: C.muted, letterSpacing: '0.2em' }}>{cd.label}</div>
            <div style={{ fontFamily: FONT, fontSize: 96, fontWeight: 800, color: cd.c, textShadow: textGlow(cd.c) }}>{cd.val}<span style={{ fontSize: 30, color: C.muted, fontWeight: 400 }}> {cd.unit}</span></div>
          </div>
        );
      })}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Chip label="+25% FASTER" color={C.green} size={24} />
        <MicroLabel text="13.5 → 17 tok/s" color={C.muted} size={22} delay={50} />
      </div>
      <Hud tl="RESULT // COMBINED" tr="SCENE 27" bl="RENDER 00:05:55" br="17 TOK/S" />
    </Fill>
  );
};

/* S28 · CONTEXT TRADE (450f) */
export const SceneContextTrade: React.FC = () => {
  const frame = useFrame();
  const shrink = interpolate(frame, [120, 360], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeInOut });
  const w0 = 520, w1 = 360;
  const isRed = frame < 200;
  return (
    <Fill>
      <MicroLabel text="▸ CONTEXT WINDOW" color={C.text} size={36} delay={0} style={{ position: 'absolute', top: 110, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.2em' }} />
      <div style={{ fontFamily: FONT, fontSize: 70, fontWeight: 800, color: isRed ? C.red : C.cyan, textShadow: textGlow(isRed ? C.red : C.cyan), transform: `scale(${1 - shrink * 0.2})` }}>
        {isRed ? '80K TOKENS' : '64K TOKENS'}
      </div>
      <div style={{ width: w0 - shrink * (w0 - w1), height: 40, background: 'rgba(90,120,180,0.1)', borderRadius: 6, overflow: 'hidden', marginTop: 30 }}>
        <div style={{ width: '100%', height: '100%', background: `linear-gradient(90deg,${isRed ? C.red : C.cyan},${isRed ? C.red : C.cyan}99)` }} />
      </div>
      <div style={{ marginTop: 30, display: 'flex', gap: 16 }}>
        <Chip label="now: ~64K tokens" color={C.cyan} size={20} />
        <Chip label="100K → 64K" color={C.red} size={20} />
      </div>
      <MicroLabel text="TRADE: CONTEXT WINDOW SHRINKS" color={C.yellow} size={26} delay={160} style={{ position: 'absolute', bottom: 110, letterSpacing: '0.12em' }} />
      <Hud tl="TRADE-OFF // CONTEXT" tr="SCENE 28" bl="RENDER 00:06:00" br="80K → 64K" />
    </Fill>
  );
};

/* S29 · REVEAL 17 (150f) */
export const SceneReveal17: React.FC = () => {
  return (
    <Fill tint={C.cyan}>
      <GlowTitle text="17 TOK/S" color={C.cyan} size={180} delay={0} glowColor={C.cyan} />
      <Hud tl="REVEAL // 17 TOK/S" tr="SCENE 29" bl="RENDER 00:06:15" br="17 TOK/S" />
    </Fill>
  );
};

/* S30 · FLAGS 3 of 5 (300f) */
export const SceneFlags3of5: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <Terminal width={1300} title="llama-server // 3 of 5" lines={[
        { start: 8, cps: 18, segments: [{ t: '$ llama-server -m qwen3.6-35b-a3b.gguf', c: C.text }, { t: ' \\', c: C.muted }] },
        { start: 60, cps: 18, segments: [{ t: '  ', c: C.text }, { t: '--n-gpu-layers 999', c: C.cyan, glow: true }, { t: ' \\', c: C.muted }] },
        { start: 110, cps: 18, segments: [{ t: '  ', c: C.text }, { t: '--n-cpu-moe 35', c: C.purple, glow: true }, { t: ' \\', c: C.muted }] },
        { start: 160, cps: 18, segments: [{ t: '  ', c: C.text }, { t: '--no-mmap', c: C.green, glow: true }] },
      ]} />
      <div style={{ opacity: interpolate(frame, [180, 205], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <Chip label="3 of 5 FLAGS ARMED" color={C.cyan} filled size={24} />
      </div>
      <Hud tl="PROGRESS // 3 / 5" tr="SCENE 30" bl="RENDER 00:06:20" br="3 FLAGS" />
    </Fill>
  );
};

import React from 'react';
import { useFrame, interpolate, Easing, Fill } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Terminal } from '../components/Terminal';

const SceneFill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <Fill style={{ background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </Fill>
);

/* ============ S01 · COLD OPEN (300f) ============ */
export const SCENE = 300;

const GpuSvg: React.FC<{ w?: number; op?: number }> = ({ w = 620, op = 1 }) => (
  <svg width={w} viewBox="0 0 620 300" style={{ opacity: op, filter: 'drop-shadow(0 24px 50px rgba(0,0,0,0.6))' }}>
    <rect x="60" y="20" width="520" height="220" rx="10" fill="#1a1f2b" stroke="#2c3444" strokeWidth="2" />
    <rect x="60" y="20" width="520" height="60" rx="10" fill="#232a38" />
    <rect x="80" y="34" width="120" height="30" rx="4" fill="#0f131c" />
    <text x="88" y="55" fill="#8fa3c4" fontSize="16" fontFamily={FONT}>GTX 1060</text>
    <circle cx="420" cy="150" r="82" fill="#11151f" stroke="#39424f" strokeWidth="3" />
    <circle cx="420" cy="150" r="66" fill="none" stroke="#2a3140" strokeWidth="8" />
    {Array.from({ length: 9 }).map((_, i) => {
      const a = (i / 9) * Math.PI * 2;
      return <path key={i} d={`M 420 150 L ${420 + 62 * Math.cos(a)} ${150 + 62 * Math.sin(a)}`} stroke="#39424f" strokeWidth="7" strokeLinecap="round" />;
    })}
    <circle cx="420" cy="150" r="16" fill="#39424f" />
    <rect x="90" y="95" width="200" height="120" rx="6" fill="#161b26" stroke="#2c3444" />
    <text x="104" y="150" fill="#4d5a70" fontSize="13" fontFamily={FONT}>NVIDIA</text>
    <rect x="150" y="240" width="330" height="16" fill="#c9a227" />
    {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={154 + i * 15} y="240" width="9" height="16" fill="#8a6f1d" />)}
    <rect x="30" y="40" width="30" height="150" rx="4" fill="#2c3444" />
  </svg>
);

export const SceneColdOpen: React.FC = () => {
  const frame = useFrame();
  const gpuOp = interpolate(frame, [24, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gpuBack = interpolate(frame, [99, 130], [1, 0.16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const line = (start: number) => interpolate(frame, [start, start + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  const rowStyle = (op: number): React.CSSProperties => ({
    display: 'flex', alignItems: 'baseline', gap: 22, opacity: op,
    transform: `translateY(${(1 - op) * 34}px)`, justifyContent: 'center',
  });
  const big = (color: string, t: string, g = true): React.CSSProperties => ({
    fontFamily: FONT, fontSize: 92, fontWeight: 800, color, textShadow: g ? glow(color, 1.3) : 'none', letterSpacing: '0.02em',
  });
  const small: React.CSSProperties = { fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, letterSpacing: '0.28em' };
  return (
    <SceneFill>
      <div style={{ position: 'absolute', top: 150, opacity: gpuBack, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginBottom: 10 }}>
          <span style={{ ...big(C.cyan, '35B') }}>35B</span>
          <span style={small}>AI MODEL</span>
        </div>
        <GpuSvg op={gpuOp} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center' }}>
        <div style={rowStyle(1)}>
          <span style={big(C.cyan, '35B')}>35B</span><span style={small}>AI MODEL</span>
        </div>
        <div style={rowStyle(line(99))}>
          <span style={big(C.purple, '8 YEARS OLD')}>8 YEARS OLD</span><span style={small}>GPU</span>
        </div>
        <div style={rowStyle(line(150))}>
          <span style={big(C.yellow, '6 GB')}>6 GB</span><span style={small}>VRAM</span>
        </div>
        <div style={rowStyle(line(204))}>
          <span style={{ ...small, fontSize: 44 }}>AT ACCEPTABLE</span>
          <span style={{ ...big(C.red, 'SPEED?'), fontSize: 96 }}>SPEED?</span>
        </div>
      </div>
      <Hud tl="LOW POWER / BUDGET / 8 YEARS" tr="RUNTIME 15:00 / VRAM 6.0 GB" bl="SCENE 01 / 64" br="CODEBASE // QWEN" />
    </SceneFill>
  );
};

/* ============ S02 · PROOF (201f) ============ */
export const SceneProof: React.FC = () => {
  const frame = useFrame();
  const barP = interpolate(frame, [40, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  const mono = { fontFamily: FONT, fontSize: 15, lineHeight: 1.65, whiteSpace: 'pre' } as React.CSSProperties;
  return (
    <SceneFill style={{ justifyContent: 'flex-start' }}>
      <div style={{ display: 'flex', gap: 26, marginTop: 90 }}>
        <div style={{ width: 880, background: 'rgba(7,11,20,0.92)', border: '1px solid rgba(110,150,210,0.25)', borderRadius: 10, padding: '20px 26px', boxShadow: '0 0 40px rgba(40,80,160,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            {['#ff5f56', '#ffbd2e', '#27c93f'].map((c) => <div key={c} style={{ width: 11, height: 11, borderRadius: 6, background: c }} />)}
            <span style={{ fontFamily: FONT, fontSize: 13, color: C.muted, marginLeft: 8 }}>nvidia-smi</span>
            <span style={{ marginLeft: 'auto', fontFamily: FONT, fontSize: 12, color: C.red }}>• LIVE</span>
          </div>
          <div style={{ ...mono, color: C.green }}>$ nvidia-smi</div>
          <div style={{ ...mono, color: C.muted, marginTop: 10 }}>{'NVIDIA-SMI 535.183.01    Driver Version: 550.163.01    CUDA Version: 12.9'}</div>
          <div style={{ ...mono, color: C.muted }}>{'GPU  Name            Persistence-M| Bus-Id         Disp.A | Volatile Uncorr. ECC'}</div>
          <div style={{ ...mono, color: C.muted }}>{'Fan  Temp  Perf  Pwr:Usage/Cap|   Memory-Usage  | GPU-Util  Compute M.'}</div>
          <div style={{ ...mono, color: C.text }}>{'  0  GeForce GTX 1060   On   00000000:01:00.0  Off |                  N/A'}</div>
          <div style={{ ...mono, color: C.text }}>{' 42%  67C   P2    54W / 120W  |  5028MiB / 6144MiB    | 97%      Default'}</div>
          <div style={{ marginTop: 18, fontFamily: FONT, fontSize: 14, letterSpacing: '0.2em', color: C.muted }}>VRAM</div>
          <div style={{ marginTop: 8, height: 26, background: 'rgba(90,120,180,0.1)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ width: `${97 * barP}%`, height: '100%', background: 'linear-gradient(90deg,#ff9d45,#ff4d5e)' }} />
          </div>
          <div style={{ ...mono, color: C.red, marginTop: 8 }}>{'100%  [#### ] 5.0GB'}</div>
          <div style={{ display: 'flex', gap: 60, marginTop: 16 }}>
            <div><div style={{ ...mono, color: C.muted, fontSize: 13 }}>CITY MEMORY</div><div style={{ ...mono, color: C.yellow, fontSize: 16 }}>5.0GB / 6.0GB</div></div>
            <div><div style={{ ...mono, color: C.muted, fontSize: 13 }}>EXPERT 20.0%</div><div style={{ ...mono, color: C.text, fontSize: 16 }}>7.0M / 6.0</div></div>
          </div>
        </div>
        <div style={{ width: 880, background: 'rgba(7,11,20,0.92)', border: '1px solid rgba(110,150,210,0.25)', borderRadius: 10, padding: '20px 26px', boxShadow: '0 0 40px rgba(40,80,160,0.15)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontFamily: FONT, fontSize: 13, color: C.muted, letterSpacing: '0.15em' }}>ASSISTANT</span>
            <span style={{ fontFamily: FONT, fontSize: 12, color: C.muted }}>STREAM  17.5</span>
          </div>
          <Typewriter
            size={17} weight={400} start={12} cps={110}
            text={'Sure. To run a 30B Mixture-of-Experts model on a 6GB GPU, the trick is MoE expert offloading. Keep every routing layer on GPU. Combined with KV-cache quantization, this gives you full 256K context at acceptable speed. > what about latency under load?  PCIe Gen3 sits around 14 GB/s. Per-token expert fetch averages 1.2 GB. At 17 tokens/s...'}
          />
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 90, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ border: '1.5px solid rgba(95,212,255,0.5)', borderRadius: 8, padding: '14px 40px', background: 'rgba(8,14,26,0.85)' }}>
          <span style={{ fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.cyan, textShadow: textGlow(C.cyan) }}>17.5</span>
          <span style={{ fontFamily: FONT, fontSize: 20, color: C.muted, marginLeft: 12 }}>TOK/S</span>
        </div>
        <div style={{ width: 760, height: 22, borderRadius: 4, overflow: 'hidden', background: 'rgba(90,120,180,0.1)' }}>
          <div style={{ width: `${barP * 100}%`, height: '100%', background: 'linear-gradient(90deg,#1b3a5c,#5fd4ff)' }} />
        </div>
      </div>
      <Hud tl="PROOF: IT WORKS / 60 FPS RENDER" tr="DEMO // ACTIVE" bl="RENDER 00:00:10" br="SCENE 02" />
    </SceneFill>
  );
};

/* ============ S03 · FOUR PILLARS (198f) ============ */
const PillarCard: React.FC<{ title: string[]; sub: string; color: string; rot: number; x: string; y: string; delay: number; tag: string }> = ({ title, sub, color, rot, x, y, delay, tag }) => {
  const frame = useFrame();
  const p = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: 400,
      transform: `rotate(${rot}deg) scale(${p})`, opacity: p,
      background: 'rgba(8,13,24,0.92)', border: `2px solid ${color}`, borderRadius: 12,
      boxShadow: `0 0 34px ${color}55, inset 0 0 24px ${color}11`, padding: '30px 34px',
    }}>
      <div style={{ position: 'absolute', top: 10, left: 14, fontFamily: FONT, fontSize: 11, color: `${color}99`, letterSpacing: '0.15em' }}>{tag}</div>
      <div style={{ position: 'absolute', top: 10, right: 14, fontFamily: FONT, fontSize: 11, color: `${color}66` }}>v1.0</div>
      <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text, textShadow: `0 0 14px ${color}`, lineHeight: 1.25, marginTop: 12 }}>{title.map((t) => <div key={t}>{t}</div>)}</div>
      <div style={{ fontFamily: FONT, fontSize: 13, color: `${color}bb`, marginTop: 14, letterSpacing: '0.12em' }}>▸ {sub}</div>
    </div>
  );
};

export const ScenePillars: React.FC = () => {
  const frame = useFrame();
  const block = interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  return (
    <SceneFill>
      <PillarCard title={['MOE', 'OFFLOADING']} sub="EXPERT_BANK // ACTIVE" color={C.cyan} rot={-8} x="7%" y="18%" delay={12} tag="PILLAR 01" />
      <PillarCard title={['EAGER', 'LOADING']} sub="ALL PAGES // NOW" color={C.purple} rot={5} x="66%" y="16%" delay={40} tag="PILLAR 02" />
      <PillarCard title={['EXPERT', 'MIGRATION']} sub="HOT SWAP // 2s" color={C.yellow} rot={-5} x="18%" y="52%" delay={68} tag="PILLAR 03" />
      <PillarCard title={['KV CACHE', 'COMPRESSION']} sub="K: Q8 → Q // 2GB+" color={C.green} rot={6} x="53%" y="54%" delay={96} tag="PILLAR 04" />
      <div style={{
        position: 'absolute', bottom: 60, left: '50%', transform: `translateX(-50%) scale(${block})`,
        width: 56, height: 64, borderRadius: 8, border: '2px solid #5fd4ff',
        background: 'linear-gradient(180deg, rgba(95,212,255,0.9), rgba(95,212,255,0.4))',
        boxShadow: `0 0 30px ${C.cyan}88`,
      }} />
      <Hud tl="COMPARISON MODE / 4 PILLARS" tr="PHASE // 00" bl="RENDER 00:00:16" br="SCENE 03" />
    </SceneFill>
  );
};

/* ============ S04 · LLAMA.CPP (363f) ============ */
export const SceneLlamaCpp: React.FC = () => {
  const frame = useFrame();
  const bars = [
    { t: 'runs on anything', c: C.cyan, tag: 'FLAG #1', right: '▲ PORTABLE // C', start: 150 },
    { t: 'every flag exposed', c: C.purple, tag: 'FLAG #2', right: '▲ TUNABLE // 100+', start: 205 },
    { t: 'hackable', c: C.yellow, tag: 'FLAG #3', right: '▲ FORKS // 3000+', start: 260 },
  ];
  return (
    <SceneFill style={{ flexDirection: 'column', gap: 40 }}>
      <Typewriter text="llama.cpp" start={6} cps={11} size={150} weight={800} glowColor="#bfe9ff" style={{ textShadow: glow('#dceeff', 1.4) }} />
      <MicroLabel text="• THE ENGINE" color={C.text} size={26} delay={70} style={{ letterSpacing: '0.4em' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 26 }}>
        {bars.map((b) => {
          const p = interpolate(frame, [b.start, b.start + 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          return (
            <div key={b.t} style={{
              width: 780, opacity: p, transform: `scaleX(${0.7 + p * 0.3})`,
              background: 'rgba(8,13,24,0.94)', border: `2px solid ${b.c}`, borderRadius: 8,
              boxShadow: `0 0 30px ${b.c}44`, padding: '18px 30px', position: 'relative',
              display: 'flex', alignItems: 'center',
            }}>
              <div style={{ position: 'absolute', top: -10, left: 18, fontFamily: FONT, fontSize: 12, color: b.c, background: C.bg, padding: '0 8px', letterSpacing: '0.15em' }}>{b.tag}</div>
              <div style={{ position: 'absolute', top: -10, right: 18, fontFamily: FONT, fontSize: 11, color: `${b.c}88`, background: C.bg, padding: '0 8px' }}>{b.right}</div>
              <div style={{ fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, width: '100%', textAlign: 'center', textShadow: `0 0 12px ${b.c}` }}>{b.t}</div>
            </div>
          );
        })}
      </div>
      <Hud tl="THE ENGINE // C / CUDA / METAL" tr="SCENE 04" bl="RENDER 00:00:23" br="GGML // OPEN SOURCE" />
    </SceneFill>
  );
};

import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow, rand } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Terminal, Gauge } from '../components/Terminal';
import { NeonPanel, StackBar, Grid256 } from '../components/Panels';
import { PaperCard, KvDiagram } from '../components/PaperCard';

const Fill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    {tint && <div style={{ position: 'absolute', inset: 0, opacity: 0.12, background: `radial-gradient(circle at 50% 50%, ${tint}, transparent 65%)` }} />}
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </div>
);

/* S31 · MIDROLL SUBSCRIBE (300f) */
export const SceneMidroll: React.FC = () => {
  const frame = useFrame();
  const subbed = frame > 130;
  return (
    <Fill>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <div style={{ width: 140, height: 140, borderRadius: '50%', background: 'linear-gradient(135deg,#5fd4ff,#b18cff)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 50px ${C.cyan}66` }}>
          <span style={{ fontFamily: FONT, fontSize: 50, fontWeight: 800, color: '#0a0f1c' }}>C</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Typewriter text="▸ SUBSCRIBE" start={6} cps={20} size={72} weight={800} glowColor={C.red} color={C.red} />
          {subbed ? null : <MicroLabel text="old hardware experiments · every couple weeks" color={C.muted} size={22} delay={80} />}
          {subbed ? <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Chip label="✓ SUBSCRIBED" color={C.green} filled size={30} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: FONT, fontSize: 28, color: C.text }}>+1 SUBSCRIBER</span>
              <span style={{ fontFamily: FONT, fontSize: 24, color: C.muted }}>7,243 → 7,244</span>
            </div>
          </div> : null}
        </div>
      </div>
      <Hud tl="INTERMISSION // SUBSCRIBE" tr="SCENE 31" bl="RENDER 00:06:30" br="CODACUS" />
    </Fill>
  );
};

/* S32 · STUCK (450f) */
export const SceneStuck: React.FC = () => {
  return (
    <Fill tint={C.red}>
      <MicroLabel text="CONTEXT WINDOW · STUCK" color={C.text} size={40} delay={0} style={{ position: 'absolute', top: 110, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.15em' }} />
      <div style={{ width: 1400, height: 70, background: 'rgba(90,120,180,0.1)', borderRadius: 8, overflow: 'hidden', position: 'relative', marginTop: 60 }}>
        <div style={{ width: `${(64 / 256) * 100}%`, height: '100%', background: `linear-gradient(90deg,${C.red},${C.red}99)`, boxShadow: `0 0 30px ${C.red}55` }} />
        <div style={{ position: 'absolute', left: `${(64 / 256) * 100}%`, top: -10, bottom: -10, width: 4, background: C.text }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: 1400, marginTop: 10 }}>
        <span style={{ fontFamily: FONT, fontSize: 18, color: C.muted }}>0</span>
        <span style={{ fontFamily: FONT, fontSize: 18, color: C.muted }}>256K</span>
      </div>
      <div style={{ marginTop: 40, fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.red, textShadow: textGlow(C.red) }}>64K STUCK</div>
      <MicroLabel text="VRAM FULL · CANNOT GROW" color={C.yellow} size={28} delay={60} style={{ letterSpacing: '0.12em' }} />
      <Hud tl="LIMIT // CONTEXT FROZEN" tr="SCENE 32" bl="RENDER 00:06:40" br="64K MAX" accent={C.red} />
    </Fill>
  );
};

/* S33 · GPU MEMORY GROWTH (450f) */
export const SceneGpuMem: React.FC = () => {
  const frame = useFrame();
  const grow = interpolate(frame, [120, 360], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Fill>
      <MicroLabel text="GPU MEMORY · 6.0 GB TOTAL · N-CPU-MOE 35" color={C.text} size={28} delay={0} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.1em' }} />
      <div style={{ display: 'flex', gap: 40, alignItems: 'center', marginTop: 40 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Chip label="2x context = 2x memory" color={C.yellow} filled size={20} />
          <div style={{ width: 480, height: 320, background: 'rgba(8,13,24,0.9)', border: `2px solid ${C.cyan}`, borderRadius: 10, padding: 20 }}>
            {[{ l: 'MODEL WEIGHTS', gb: 4.0, c: '#3b82f6' }, { l: 'KV CACHE', gb: 0.9, c: C.orange }].map((s) => (
              <div key={s.l} style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 20 }}><span style={{ color: C.muted }}>{s.l}</span><span style={{ color: s.c, fontWeight: 700 }}>{s.gb} GB</span></div>
                <div style={{ height: 22, background: 'rgba(90,120,180,0.1)', borderRadius: 4, marginTop: 6, overflow: 'hidden' }}><div style={{ width: `${(s.gb / 6) * 100}%`, height: '100%', background: s.c }} /></div>
              </div>
            ))}
            <div style={{ fontFamily: FONT, fontSize: 18, color: C.yellow, marginTop: 10 }}>small now — but grows with every token</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg width={260} height={260}>
            <circle cx={130} cy={130} r={110} fill="rgba(8,13,24,0.9)" stroke={`${C.cyan}55`} strokeWidth={2} />
            <circle cx={130} cy={130} r={110} fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.3} strokeDasharray={`${2 * Math.PI * 110 * 0.8} ${2 * Math.PI * 110}`} transform="rotate(-90 130 130)" />
          </svg>
          <div style={{ marginTop: -180, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.cyan }}>~80%</div>
          <div style={{ fontFamily: FONT, fontSize: 22, color: C.muted }}>VRAM USED</div>
        </div>
      </div>
      <Hud tl="ANALYSIS // KV GROWTH" tr="SCENE 33" bl="RENDER 00:06:48" br="KV CACHE GROWS" />
    </Fill>
  );
};

/* S34 · KV LADDER (450f) */
export const SceneLadder: React.FC = () => {
  const frame = useFrame();
  const rows = [
    { n: 'FP16', tag: 'LOSSLESS · HUGE', c: C.muted, start: 20 },
    { n: 'Q8', tag: 'I WAS HERE · NEGLIGIBLE LOSS', c: C.cyan, start: 70, here: true },
    { n: 'Q4', tag: 'NORMALLY: ANSWERS SLIP', c: C.yellow, start: 120 },
    { n: 'Q3', tag: 'NORMALLY: BROKEN', c: C.red, start: 170 },
  ];
  return (
    <Fill>
      <MicroLabel text="KV CACHE · QUANTIZATION LADDER" color={C.text} size={34} delay={0} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.15em' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 40, width: 900 }}>
        {rows.map((r) => {
          const p = interpolate(frame, [r.start, r.start + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          return (
            <div key={r.n} style={{ opacity: p, transform: `translateX(${(1 - p) * -40}px)`, display: 'flex', alignItems: 'center', gap: 24, border: `2px solid ${r.c}`, borderRadius: 10, padding: '22px 30px', background: 'rgba(8,13,24,0.92)', boxShadow: `0 0 24px ${r.c}33` }}>
              <span style={{ fontFamily: FONT, fontSize: 40, fontWeight: 800, color: r.c, textShadow: `0 0 14px ${r.c}`, minWidth: 120 }}>{r.n}</span>
              <span style={{ fontFamily: FONT, fontSize: 24, color: C.text }}>{r.tag}</span>
              {r.here && <span style={{ marginLeft: 'auto', fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.cyan, border: `1px solid ${C.cyan}`, borderRadius: 5, padding: '2px 10px' }}>← YOU ARE HERE</span>}
            </div>
          );
        })}
      </div>
      <Hud tl="KV QUANT // THE LADDER" tr="SCENE 34" bl="RENDER 00:06:55" br="Q8 // CURRENT" />
    </Fill>
  );
};

/* S35 · TURBOQUANT PAPER (510f) */
export const SceneTurboQuant: React.FC = () => {
  return (
    <Fill>
      <PaperCard kicker="GOOGLE DEEPMIND · RESEARCH [ICLR 2026]" title="TurboQuant" sub="Zandieh et al. · ICLR 2026" footer={<div style={{ marginTop: 26, display: 'flex', alignItems: 'center', gap: 16 }}><div style={{ width: 48, height: 48, borderRadius: 8, background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>▦</div><span style={{ fontFamily: FONT, fontSize: 22, color: '#1e3a8a', fontWeight: 600 }}>compress the KV cache, keep the math</span></div>}>
        <KvDiagram />
      </PaperCard>
      <Hud tl="RESEARCH // TURBOQUANT" tr="SCENE 35" bl="RENDER 00:07:05" br="ICLR 2026" />
    </Fill>
  );
};

/* S36 · TURBO FLAGS (540f) */
export const SceneTurboFlags: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <Terminal width={1400} title="llama-server // turboquant" lines={[
        { start: 8, cps: 14, segments: [{ t: '$ llama-server --n-gpu-layers 999 --n-cpu-moe 41', c: C.text }, { t: ' \\', c: C.muted }] },
        { start: 120, cps: 14, segments: [{ t: '  ', c: C.text }, { t: '--no-mmap --cache-type-k turbo4 --cache-type-v turbo3', c: C.cyan, glow: true }, { t: ' ', c: C.text }, { t: '✓', c: C.green }] },
      ]} />
      <div style={{ opacity: interpolate(frame, [220, 245], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <Chip label="K = 4 bit · V = 3 bit · GQA-aware (8:1)" color={C.cyan} filled size={22} />
      </div>
      <Hud tl="FLAG 5 // TURBOQUANT" tr="SCENE 36" bl="RENDER 00:07:15" br="K4 V3" />
    </Fill>
  );
};

/* S37 · CTX 256K (600f) */
export const SceneCtx256: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <div style={{ display: 'flex', gap: 50, alignItems: 'center' }}>
        <Terminal width={900} title="docker run // ctx 256k" lines={[
          { start: 6, cps: 12, segments: [{ t: '$ docker run ghcr.io/ggml-org/llama.cpp:server-cuda \\', c: C.text }] },
          { start: 70, cps: 12, segments: [{ t: '    -m qwen3.6-35b-a3b.gguf \\', c: C.text }] },
          { start: 130, cps: 12, segments: [{ t: '    ', c: C.text }, { t: '--ctx-size 262144', c: C.yellow, glow: true }, { t: ' \\', c: C.muted }] },
          { start: 200, cps: 12, segments: [{ t: '    --cache-type-k turbo4 --cache-type-v turbo3', c: C.cyan }] },
          { start: 270, cps: 16, segments: [{ t: 'loading model...', c: C.muted }] },
          { start: 300, cps: 16, segments: [{ t: 'kv_cache: 0.5 GB · compute: 0.8 GB', c: C.muted }] },
          { start: 340, cps: 16, segments: [{ t: '✓ model loaded · 262144 ctx · ready', c: C.green }] },
        ]} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <StackBar w={300} h={520} totalLabel="5.3 GB" segments={[{ label: 'MODEL', gb: 4.0, color: '#3b82f6' }, { label: 'KV CACHE', gb: 0.5, color: C.orange }, { label: 'COMPUTE', gb: 0.8, color: C.purple }]} />
          <Chip label="+1 FLAG / CONTEXT × 2" color={C.green} filled size={20} />
        </div>
      </div>
      <Hud tl="FLAG // --ctx-size 262144" tr="SCENE 37" bl="RENDER 00:07:25" br="256K CTX" />
    </Fill>
  );
};

/* S38 · OOM (150f) */
export const SceneOOM: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill tint={C.red}>
      <Terminal width={1100} title="llama-server // FAILED" live={false} lines={[
        { start: 6, cps: 16, segments: [{ t: '$ docker run ... ', c: C.text }, { t: '--ctx-size 262144', c: C.red, glow: true }] },
        { start: 60, cps: 16, segments: [{ t: 'CUDA error: out of memory', c: C.red }] },
        { start: 90, cps: 16, segments: [{ t: 'current allocation: 6144 MiB', c: C.red }] },
      ]} />
      <MicroLabel text="THE WALL // 6GB ISN'T ENOUGH" color={C.red} size={28} delay={60} style={{ letterSpacing: '0.12em' }} />
      <Hud tl="FAILURE // OOM" tr="SCENE 38" bl="RENDER 00:07:40" br="OUT OF MEMORY" accent={C.red} />
    </Fill>
  );
};

/* S39 · WAIT 36 (360f) */
export const SceneWait36: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill tint={C.yellow}>
      <div style={{ fontFamily: FONT, fontSize: 90, fontWeight: 800, color: C.yellow, textShadow: textGlow(C.yellow), opacity: interpolate(frame, [6, 30], [0, 1]) }}>wait.</div>
      <div style={{ opacity: interpolate(frame, [90, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), marginTop: 30 }}>
        <Chip label="what if we drop one more layer to the CPU?" color={C.yellow} size={22} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 40, opacity: interpolate(frame, [150, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <span style={{ fontFamily: FONT, fontSize: 40, color: C.muted }}>--n-cpu</span>
        <span style={{ fontFamily: FONT, fontSize: 110, fontWeight: 800, color: C.green, textShadow: textGlow(C.green) }}>35 → 36</span>
      </div>
      <Hud tl="INSIGHT // ONE MORE LAYER" tr="SCENE 39" bl="RENDER 00:07:45" br="35 → 36" />
    </Fill>
  );
};

/* S40 · BEFORE / AFTER (390f) */
export const SceneBeforeAfter: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <MicroLabel text="THE TRADE · BEFORE / AFTER" color={C.text} size={34} delay={0} style={{ position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.15em' }} />
      <div style={{ display: 'flex', gap: 50, alignItems: 'center', marginTop: 30 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Chip label="BEFORE · 64K · Q8" color={C.red} size={22} />
          <div style={{ marginTop: 20 }}><StackBar w={260} h={440} totalLabel="5.4 GB" segments={[{ label: 'MODEL', gb: 4.0, color: '#3b82f6' }, { label: 'KV', gb: 0.9, color: C.orange }, { label: 'COMPUTE', gb: 0.5, color: C.purple }]} /></div>
        </div>
        <div style={{ fontFamily: FONT, fontSize: 80, color: C.cyan }}>→</div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Chip label="AFTER · 256K · TurboQuant" color={C.green} size={20} />
          <div style={{ marginTop: 20 }}><StackBar w={260} h={440} totalLabel="5.3 GB" segments={[{ label: 'MODEL', gb: 3.9, color: '#3b82f6' }, { label: 'KV', gb: 0.4, color: C.orange }, { label: 'COMPUTE', gb: 1.0, color: C.purple }]} /></div>
        </div>
      </div>
      <div style={{ marginTop: 30, display: 'flex', gap: 18 }}>
        <Chip label="4× CONTEXT" color={C.green} filled size={22} />
        <Chip label="1.5× CACHE" color={C.green} filled size={22} />
        <Chip label="SAME 6 GB" color={C.cyan} filled size={22} />
      </div>
      <Hud tl="RESULT // BEFORE vs AFTER" tr="SCENE 40" bl="RENDER 00:07:55" br="256K · 6GB" />
    </Fill>
  );
};

/* S41 · GAUGE 17 (300f) */
export const SceneGauge17: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill tint={C.cyan}>
      <Gauge value={17} max={20} startFrame={20} dur={70} ticks={[0, 5, 10, 15, 20]} color={C.cyan} label="TOK/S" />
      <div style={{ position: 'absolute', bottom: 120, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 16 }}>
        <Chip label="CONTEXT 256K" color={C.green} filled size={22} />
        <Chip label="= same" color={C.green} size={22} />
      </div>
      <MicroLabel text="17 TOK/S · UNCHANGED / CONTEXT UP · SPEED UNCHANGED" color={C.text} size={22} delay={90} style={{ position: 'absolute', bottom: 70, letterSpacing: '0.08em' }} />
      <Hud tl="REVEAL // SPEED HELD" tr="SCENE 41" bl="RENDER 00:08:05" br="17 TOK/S" />
    </Fill>
  );
};

/* S42 · DEMO 256K (450f) */
export const SceneDemo256: React.FC = () => {
  const frame = useFrame();
  const response = 'Summary: The document covers a quarter million tokens of input · processing on a single 1060 · context held intact · accuracy preserved.';
  const codeRows = Array.from({ length: 24 });
  return (
    <Fill>
      <MicroLabel text="PASTE A SMALL BOOK → ASK QUESTIONS" color={C.text} size={30} delay={0} style={{ position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.12em' }} />
      <div style={{ display: 'flex', gap: 40, marginTop: 30, alignItems: 'stretch' }}>
        <NeonPanel label="entire_codebase.md" w={720} h={560} color={C.cyan} delay={10}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 18, color: C.muted, marginBottom: 10 }}>
            <span>256,093 tokens</span><span style={{ color: C.yellow }}>scrolling…</span>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 14, lineHeight: 1.5, color: C.dim, height: 460, overflow: 'hidden' }}>
            {codeRows.map((_, i) => <div key={i}>const fn{i} = (a, b) =&gt; a + b; // module {i + 1}: {i % 3 === 0 ? 'router' : i % 2 ? 'expert' : 'attn'} layer config loaded</div>)}
          </div>
        </NeonPanel>
        <NeonPanel label="qwen3-coder-30b · streaming" w={720} h={560} color={C.green} delay={40}>
          <Typewriter text={response} start={60} cps={60} size={26} weight={400} glowColor={C.green} color={C.text} />
          <div style={{ marginTop: 30 }}><Chip label="256K ON A 1060" color={C.yellow} filled size={22} /></div>
        </NeonPanel>
      </div>
      <Hud tl="DEMO // 256K CONTEXT" tr="SCENE 42" bl="RENDER 00:08:15" br="256K · 1060" />
    </Fill>
  );
};

/* S43 · COMMAND 4 of 5 (300f) */
export const SceneCmd4of5: React.FC = () => {
  const frame = useFrame();
  const ctxCount = Math.round(interpolate(frame, [60, 240], [137834, 218906], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <Fill>
      <MicroLabel text="THE COMMAND SO FAR" color={C.text} size={34} delay={0} style={{ position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.15em' }} />
      <div style={{ display: 'flex', gap: 40, alignItems: 'center', marginTop: 30 }}>
        <Terminal width={1000} title="llama-server // 4 of 5" lines={[
          { start: 6, cps: 12, segments: [{ t: '$ llama-server --n-gpu-layers 999 \\', c: C.text }] },
          { start: 50, cps: 12, segments: [{ t: '  --n-cpu-moe 35 --no-mmap \\', c: C.text }] },
          { start: 95, cps: 12, segments: [{ t: '  ', c: C.text }, { t: '--cache-type-k turbo4 --cache-type-v turbo3', c: C.cyan, glow: true }] },
        ]} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Chip label="4 of 5" color={C.cyan} filled size={24} />
          <NeonPanel label="CONTEXT WINDOW" w={360} h={150} color={C.yellow} delay={40}>
            <div style={{ fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.yellow }}>{ctxCount.toLocaleString()}</div>
            <div style={{ height: 12, background: 'rgba(90,120,180,0.1)', borderRadius: 4, marginTop: 8, overflow: 'hidden' }}><div style={{ width: `${(ctxCount / 262144) * 100}%`, height: '100%', background: C.yellow }} /></div>
          </NeonPanel>
          <Chip label="SPEED 17 tok/s" color={C.green} size={20} />
        </div>
      </div>
      <MicroLabel text="one paper · two flags · free real estate" color={C.yellow} size={24} delay={160} style={{ position: 'absolute', bottom: 110, letterSpacing: '0.1em' }} />
      <Hud tl="PROGRESS // 4 / 5" tr="SCENE 43" bl="RENDER 00:08:25" br="4 FLAGS" />
    </Fill>
  );
};

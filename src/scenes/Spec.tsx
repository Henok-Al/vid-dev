import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Terminal, Gauge } from '../components/Terminal';
import { NeonPanel } from '../components/Panels';
import { PaperCard } from '../components/PaperCard';

const Fill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    {tint && <div style={{ position: 'absolute', inset: 0, opacity: 0.12, background: `radial-gradient(circle at 50% 50%, ${tint}, transparent 65%)` }} />}
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </div>
);

/* S50 · FAILURE LOG (300f) */
export const SceneFailLog: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill tint={C.red}>
      <MicroLabel text="// FAILURE LOG · ATTEMPT 06 · FAILED" color={C.red} size={26} delay={0} style={{ position: 'absolute', top: 100, left: 120, letterSpacing: '0.1em' }} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, marginTop: 40 }}>
        <div style={{ fontFamily: FONT, fontSize: 24, color: C.muted, letterSpacing: '0.15em' }}>SPEED · LAST READING · FAILED RUN</div>
        <div style={{ fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, opacity: 0.35 }}>17 tok/s</div>
        <GlowTitle text="THE THING THAT DIDN'T WORK" color={C.red} size={56} delay={60} glowColor={C.red} />
      </div>
      <Hud tl="POST-MORTEM // ATTEMPT 06" tr="SCENE 50" bl="RENDER 00:09:35" br="FAILED" accent={C.red} />
    </Fill>
  );
};

/* S51 · SPECULATIVE DECODING IDEA (450f) */
export const SceneSpecIdea: React.FC = () => {
  const frame = useFrame();
  const tokens = Array.from({ length: 8 });
  return (
    <Fill tint={C.yellow}>
      <MicroLabel text="/// SPECULATIVE DECODING · THE IDEA" color={C.yellow} size={30} delay={0} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.12em' }} />
      <div style={{ display: 'flex', gap: 50, alignItems: 'center', marginTop: 30 }}>
        <div style={{ width: 420, border: `2px solid ${C.cyan}`, borderRadius: 14, padding: '30px 36px', background: 'rgba(8,13,24,0.92)', boxShadow: `0 0 30px ${C.cyan}44` }}>
          <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted, letterSpacing: '0.15em' }}>TINY MODEL</div>
          <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.cyan, textShadow: textGlow(C.cyan) }}>800M</div>
          <div style={{ fontFamily: FONT, fontSize: 24, color: C.cyan, marginTop: 10 }}>DRAFTER</div>
          <div style={{ fontFamily: FONT, fontSize: 18, color: C.muted, marginTop: 8 }}>guesses 8 tokens fast</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {tokens.map((_, i) => <span key={i} style={{ fontFamily: FONT, fontSize: 26, color: C.yellow, opacity: interpolate(frame, [i * 8 + 60, i * 8 + 75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>tok</span>)}
          <span style={{ fontFamily: FONT, fontSize: 44, color: C.yellow, marginTop: 6 }}>→</span>
        </div>
        <div style={{ width: 420, border: `2px solid ${C.purple}`, borderRadius: 14, padding: '30px 36px', background: 'rgba(8,13,24,0.92)', boxShadow: `0 0 30px ${C.purple}44` }}>
          <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted, letterSpacing: '0.15em' }}>BIG MODEL</div>
          <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.purple, textShadow: textGlow(C.purple) }}>35B</div>
          <div style={{ fontFamily: FONT, fontSize: 24, color: C.purple, marginTop: 10 }}>TARGET</div>
          <div style={{ fontFamily: FONT, fontSize: 18, color: C.muted, marginTop: 8 }}>verifies all 8 in one batched pass</div>
        </div>
      </div>
      <MicroLabel text="8 TOKENS AT ONCE / NORMALLY · 2-4x SPEEDUP" color={C.yellow} size={26} delay={160} style={{ position: 'absolute', bottom: 110, letterSpacing: '0.1em' }} />
      <Hud tl="THEORY // SPECULATIVE DECODE" tr="SCENE 51" bl="RENDER 00:09:45" br="800M DRAFTER" />
    </Fill>
  );
};

/* S52 · DRAFT TERMINAL (450f) */
export const SceneDraftTerm: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <Terminal width={1360} title="llama-server // drafter" lines={[
        { start: 6, cps: 8, segments: [{ t: '$ llama-server --ngl 99 --n-cpu-moe 41 --no-mmap \\', c: C.text }] },
        { start: 200, cps: 8, segments: [{ t: '  --cache-type-k q4_0 --cache-type-v q4_0 \\', c: C.text }] },
        { start: 360, cps: 8, segments: [{ t: '  ', c: C.text }, { t: '--model-draft Qwen3.5-0.6B-Q5_K_S.gguf', c: C.cyan, glow: true }] },
      ]} />
      <div style={{ opacity: interpolate(frame, [520, 545], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <Chip label="QWEN 3.5 800M / AS DRAFTER · SAME TOKENIZER" color={C.cyan} filled size={20} />
      </div>
      <Hud tl="SETUP // 800M DRAFTER" tr="SCENE 52" bl="RENDER 00:09:55" br="Q3.5 0.6B" />
    </Fill>
  );
};

/* S53 · DRAFT ACCEPTANCE 65% (300f) */
export const ScenePct65: React.FC = () => {
  const frame = useFrame();
  const dots = [
    { ok: true, start: 40 }, { ok: true, start: 90 }, { ok: false, start: 140 },
  ];
  return (
    <Fill>
      <MicroLabel text="DRAFT ACCEPTANCE RATE" color={C.text} size={34} delay={0} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.15em' }} />
      <div style={{ fontFamily: FONT, fontSize: 220, fontWeight: 800, color: C.text, textShadow: textGlow(C.text), opacity: interpolate(frame, [40, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>~65%</div>
      <div style={{ display: 'flex', gap: 20, marginTop: 10 }}>
        {dots.map((d, i) => {
          const p = interpolate(frame, [d.start, d.start + 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          return <div key={i} style={{ width: 90, height: 90, borderRadius: '50%', border: `3px solid ${d.ok ? C.green : C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p, transform: `scale(${p})`, boxShadow: `0 0 24px ${d.ok ? C.green : C.red}55`, fontSize: 48, fontWeight: 800, color: d.ok ? C.green : C.red }}>{d.ok ? '✓' : '✗'}</div>;
        })}
      </div>
      <MicroLabel text="TWO OUT OF THREE GUESSES LANDED" color={C.muted} size={26} delay={160} style={{ position: 'absolute', bottom: 110, letterSpacing: '0.1em' }} />
      <Hud tl="METRIC // ACCEPTANCE" tr="SCENE 53" bl="RENDER 00:10:05" br="~65%" />
    </Fill>
  );
};

/* S54 · CHART DROP (150f) */
export const SceneChartDrop: React.FC = () => {
  const frame = useFrame();
  const y = interpolate(frame, [20, 130], [17, 14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeInOut });
  const p = interpolate(frame, [20, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Fill tint={C.red}>
      <svg width={900} height={460}>
        <line x1={80} y1={40} x2={80} y2={400} stroke={C.muted} strokeWidth={2} />
        <line x1={80} y1={400} x2={820} y2={400} stroke={C.muted} strokeWidth={2} />
        <path d={`M 80 60 L ${80 + 740 * p} ${400 - ((y - 0) / 25) * 360}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 6" />
        <circle cx={80 + 740 * p} cy={400 - (y / 25) * 360} r={10} fill={C.red} />
      </svg>
      <div style={{ position: 'absolute', left: 100, top: 60, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red }}>{y.toFixed(1)} tok/s</div>
      <Hud tl="REALITY // NO SPEEDUP" tr="SCENE 54" bl="RENDER 00:10:15" br="17 → 14" accent={C.red} />
    </Fill>
  );
};

/* S55 · MEMORY THRASH (750f) */
export const SceneThrash: React.FC = () => {
  const frame = useFrame();
  const toks = Array.from({ length: 8 });
  const experts = Array.from({ length: 8 });
  return (
    <Fill tint={C.red}>
      <MicroLabel text="WHY THIS MODEL · BOTH HATE BATCHES" color={C.text} size={30} delay={0} style={{ position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.1em' }} />
      <div style={{ display: 'flex', gap: 50, alignItems: 'stretch', marginTop: 30 }}>
        <NeonPanel label="MOE EXPERTS" w={620} h={520} color={C.red} delay={20}>
          <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.red, textShadow: textGlow(C.red) }}>64 fetches per layer</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>{toks.map((_, i) => <Chip key={i} label={`tok${i + 1}`} color={C.orange} size={14} />)}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16,1fr)', gridTemplateRows: 'repeat(16,1fr)', gap: 3, height: 260, marginTop: 16, position: 'relative' }}>
            {experts.flatMap((_, e) => toks.map((_, t) => <div key={`${e}-${t}`} style={{ background: C.red, borderRadius: 2, opacity: 0.5, boxShadow: `0 0 4px ${C.red}` }} />))}
            <svg width={'100%'} height={'100%'} style={{ position: 'absolute', inset: 0 }} viewBox="0 0 100 100" preserveAspectRatio="none">
              {toks.map((_, t) => <path key={t} d={`M ${t * 12 + 5} 5 L ${t * 12 + 5} 95`} stroke={C.orange} strokeWidth={0.6} strokeDasharray="2 2" opacity={0.6} />)}
            </svg>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted, marginTop: 14 }}>8 tokens × 8 experts = 64 fetches over PCIe</div>
        </NeonPanel>
        <NeonPanel label="SSM LAYERS" w={620} h={520} color={C.purple} delay={60}>
          <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.purple, textShadow: textGlow(C.purple) }}>sequential by design</div>
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ height: 10, background: i % 3 === 0 ? C.purple : 'rgba(177,140,255,0.25)', borderRadius: 3, width: `${60 + (i % 5) * 8}%` }} />)}
          </div>
          <div style={{ fontFamily: FONT, fontSize: 20, color: C.muted, marginTop: 16 }}>48 horizontal passes · must finish in order</div>
        </NeonPanel>
      </div>
      <div style={{ position: 'absolute', bottom: 100, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 16 }}>
        <Chip label="MEMORY THRASH" color={C.red} filled size={20} />
        <MicroLabel text="PCIe BUS CHOKES" color={C.yellow} size={24} delay={120} style={{ letterSpacing: '0.1em' }} />
      </div>
      <MicroLabel text="BOTH HATE BATCHES / 40 layers are SSM · Q3K · attention" color={C.muted} size={20} delay={180} style={{ position: 'absolute', bottom: 50, letterSpacing: '0.08em' }} />
      <Hud tl="ROOT CAUSE // PCIe CHOKE" tr="SCENE 55" bl="RENDER 00:10:20" br="THRASH" accent={C.red} />
    </Fill>
  );
};

/* S56 · SSM STATE (300f) */
export const SceneSSM: React.FC = () => {
  const frame = useFrame();
  const states = ['h0', 'h1', 'h2', 'ATT', 'h4', 'h5', 'ATT', 'h7'];
  return (
    <Fill tint={C.purple}>
      <MicroLabel text="STATE SPACE LAYER · ONE POSITION AT A TIME" color={C.text} size={28} delay={0} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.1em' }} />
      <div style={{ fontFamily: FONT, fontSize: 22, fontStyle: 'italic', color: C.muted, marginBottom: 30 }}>state at step N feeds into step N+1</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1300 }}>
        {states.map((s, i) => {
          const isAtt = s === 'ATT';
          const p = interpolate(frame, [i * 24 + 20, i * 24 + 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          return (
            <React.Fragment key={i}>
              <div style={{ opacity: p, transform: `scale(${p})`, width: isAtt ? 120 : 110, height: 90, borderRadius: 10, border: `2px solid ${isAtt ? C.cyan : C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: isAtt ? 30 : 36, fontWeight: 800, color: isAtt ? C.cyan : C.red, boxShadow: `0 0 24px ${isAtt ? C.cyan : C.red}55` }}>{s}</div>
              {i < states.length - 1 && <span style={{ fontFamily: FONT, fontSize: 36, color: C.muted }}>→</span>}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ marginTop: 30, display: 'flex', gap: 16 }}>
        <Chip label="30 / 40 SSM LAYERS" color={C.purple} filled size={22} />
        <MicroLabel text="ONE AT A TIME" color={C.cyan} size={26} delay={220} style={{ letterSpacing: '0.15em' }} />
      </div>
      <Hud tl="MECHANISM // SSM SEQUENTIAL" tr="SCENE 56" bl="RENDER 00:10:35" br="30/40 SSM" accent={C.purple} />
    </Fill>
  );
};

/* S57 · VERIFICATION MATH (450f) */
export const SceneVerify: React.FC = () => {
  const frame = useFrame();
  const bars = [
    { l: 'SOLO TARGET', v: 1.0, c: C.muted, start: 40 },
    { l: 'SPEC-DECODE BATCH', v: 1.6, c: C.red, start: 110 },
  ];
  return (
    <Fill tint={C.red}>
      <MicroLabel text="PER-TOKEN VERIFICATION TIME" color={C.text} size={32} delay={0} style={{ position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.12em' }} />
      <div style={{ display: 'flex', gap: 40, marginTop: 30, alignItems: 'flex-end', height: 360 }}>
        {bars.map((b) => {
          const p = interpolate(frame,([b.start, b.start + 40] as [number,number]),[0,1] as [number,number],{ extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          return (
            <div key={b.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 800, color: b.c, marginBottom: 10 }}>{b.v.toFixed(1)}x</div>
              <div style={{ width: 220, height: 280 * p * (b.v / 1.6), background: `linear-gradient(180deg, ${b.c}, ${b.c}88)`, borderRadius: '8px 8px 0 0', boxShadow: `0 0 24px ${b.c}44` }} />
              <div style={{ fontFamily: FONT, fontSize: 18, color: C.muted, marginTop: 12, textAlign: 'center', maxWidth: 240 }}>{b.l}</div>
            </div>
          );
        })}
        <div style={{ fontFamily: FONT, fontSize: 50, fontWeight: 800, color: C.red, textDecoration: 'line-through', marginBottom: 40 }}>1.6x</div>
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
        <Chip label="BATCH = VERIFY_SOLO" color={C.red} size={18} />
        <NeonPanel label="BENCHMARK" w={420} h={70} color={C.muted} delay={160}><span style={{ fontFamily: FONT, fontSize: 18, color: C.muted }}>RTX 3090 / 19 configs / SAME RESULT · EVERY TIME</span></NeonPanel>
      </div>
      <GlowTitle text="THE MATH GOES THE WRONG WAY" color={C.red} size={40} delay={200} glowColor={C.red} />
      <div style={{ position: 'absolute', top: 200, right: 200, transform: 'rotate(-12deg)', opacity: interpolate(frame, [200, 230], [0, 1]) }}>
        <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 800, color: C.red, border: `4px solid ${C.red}`, padding: '10px 30px', textShadow: textGlow(C.red) }}>NET NEGATIVE</div>
      </div>
      <Hud tl="VERDICT // SPEC-DECODE FAILS" tr="SCENE 57" bl="RENDER 00:10:45" br="NET NEGATIVE" accent={C.red} />
    </Fill>
  );
};

/* S58 · DFLASH PAPER (300f) */
export const SceneDFlash: React.FC = () => {
  return (
    <Fill>
      <PaperCard kicker="ICLR 2026 · ARXIV PREPRINT · ZANDIEH ET AL. [SOON]" title="DFlash" sub="block diffusion drafter — generates 8 tokens in one shot" footer={<div style={{ marginTop: 22, fontFamily: FONT, fontSize: 18, color: '#1e3a8a', fontWeight: 600 }}>✓ working drafter for Qwen 3.6 27B dense — same trick, finally landing</div>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontFamily: FONT, fontSize: 16, fontWeight: 700, letterSpacing: '0.1em', color: '#3b4a63' }}>BLOCK DIFFUSION · 8 TOKENS PARALLEL</div>
          <div style={{ display: 'flex', gap: 6 }}>
            {Array.from({ length: 8 }).map((_, i) => <span key={i} style={{ fontFamily: FONT, fontSize: 14, background: '#3b82f6', color: '#fff', borderRadius: 4, padding: '4px 8px' }}>tok{i + 1}</span>)}
          </div>
          <div style={{ fontFamily: FONT, fontSize: 15, color: '#4a5872', fontStyle: 'italic' }}>ONE SHOT · NOT ONE AT A TIME</div>
        </div>
      </PaperCard>
      <div style={{ position: 'absolute', bottom: 100, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 16 }}>
        <Chip label="DIFFERENT DRAFTER COMING" color={C.cyan} filled size={20} />
        <Chip label="WORTH COMING BACK TO" color={C.yellow} filled size={20} />
      </div>
      <Hud tl="RESEARCH // DFLASH" tr="SCENE 58" bl="RENDER 00:10:55" br="COMING SOON" />
    </Fill>
  );
};

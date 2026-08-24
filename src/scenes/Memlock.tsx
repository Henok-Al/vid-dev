import React from 'react';
import { useFrame, interpolate, Easing } from '@rendiv/core';
import { C, FONT, BG_GRADIENT, GRID_BG, textGlow, glow } from '../theme';
import { Hud, GlowTitle, Typewriter, Chip, MicroLabel } from '../components/Hud';
import { Terminal } from '../components/Terminal';
import { NeonPanel } from '../components/Panels';

const Fill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; tint?: string }> = ({ children, style, tint }) => (
  <div style={{ position: 'absolute', inset: 0, display: 'flex', background: BG_GRADIENT, alignItems: 'center', justifyContent: 'center', ...style }}>
    {tint && <div style={{ position: 'absolute', inset: 0, opacity: 0.12, background: `radial-gradient(circle at 50% 50%, ${tint}, transparent 65%)` }} />}
    <div style={{ position: 'absolute', inset: 0, ...GRID_BG }} />
    {children}
  </div>
);

/* S44 · MLOCKED 12 KB (450f) */
export const SceneMlocked12: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <MicroLabel text="SYSTEM STATUS · UPTIME 18H" color={C.text} size={28} delay={0} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.12em' }} />
      <Terminal width={1000} title="cat /proc/meminfo" lines={[
        { start: 6, cps: 20, segments: [{ t: '$ cat /proc/meminfo | grep Mlocked', c: C.text }] },
        { start: 70, cps: 24, segments: [{ t: 'Mlocked: ', c: C.muted }, { t: '12 kB', c: C.red, glow: true }] },
      ]} />
      <div style={{ marginTop: 40, opacity: interpolate(frame, [120, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), border: `2px solid ${C.red}`, borderRadius: 200, padding: '16px 40px' }}>
        <span style={{ fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.red, textShadow: textGlow(C.red) }}>12 KB · BASICALLY NOTHING</span>
      </div>
      <Hud tl="STATUS // MLOCKED 12KB" tr="SCENE 44" bl="RENDER 00:08:35" br="12 KB" accent={C.red} />
    </Fill>
  );
};

/* S45 · PAGED OUT (600f) */
export const ScenePagedOut: React.FC = () => {
  const frame = useFrame();
  const t = Math.floor(frame / 30); // seconds-ish
  return (
    <Fill tint={C.purple}>
      <MicroLabel text="SYSTEM IDLE · 6H LATER" color={C.text} size={30} delay={0} style={{ position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.12em' }} />
      <div style={{ display: 'flex', gap: 40, alignItems: 'center', marginTop: 30 }}>
        <NeonPanel label="CPU · RAM" w={520} h={420} color={C.blue ?? C.cyan} delay={10}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gridTemplateRows: 'repeat(12,1fr)', gap: 4, height: 320 }}>
            {Array.from({ length: 144 }).map((_, i) => {
              const fade = Math.max(0, interpolate(frame, [120 + (i % 12) * 8, 300 + (i % 12) * 8], [1, 0.15], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
              return <div key={i} style={{ background: C.cyan, opacity: fade * 0.5, borderRadius: 2 }} />;
            })}
          </div>
          <div style={{ marginTop: 14, fontFamily: FONT, fontSize: 18, color: C.muted }}>kernel → paging out → SWAP/DISK</div>
        </NeonPanel>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.purple, textShadow: textGlow(C.purple) }}>SLOW</div>
          <svg width={200} height={200}><path d="M30 100 L170 100" stroke={C.purple} strokeWidth={3} strokeDasharray="8 6" /><path d="M150 80 L170 100 L150 120" fill="none" stroke={C.purple} strokeWidth={3} /></svg>
          <Chip label="SWAP / DISK" color={C.purple} size={18} />
        </div>
      </div>
      <MicroLabel text="PAGED OUT / KERNEL DOESN'T KNOW" color={C.purple} size={26} delay={160} style={{ position: 'absolute', bottom: 100, letterSpacing: '0.1em' }} />
      <Hud tl="PROBLEM // SILENT PAGING" tr="SCENE 45" bl="RENDER 00:08:45" br="IDLE 6H" accent={C.purple} />
    </Fill>
  );
};

/* S46 · MEMLOCK 3 LAYERS (450f) */
export const SceneMemlock3: React.FC = () => {
  const frame = useFrame();
  const chain = ['PROXMOX host', 'LXC', 'DOCKER', 'LLAMA.CPP'];
  const rows = [
    { layer: 'LXC', file: '/etc/pve/lxc/100.conf', text: 'lxc.prlimit.memlock: unlimited', c: C.cyan, start: 40 },
    { layer: 'DOCKER', file: 'docker run', text: '--cap-add=IPC_LOCK', c: C.purple, start: 90 },
    { layer: 'LLAMA.CPP', file: 'llama-server', text: '--mlock', c: C.green, start: 140 },
  ];
  return (
    <Fill>
      <MicroLabel text="memlock · 3 layers" color={C.cyan} size={36} delay={0} style={{ position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.15em' }} />
      <div style={{ display: 'flex', gap: 14, marginTop: 20 }}>
        {chain.map((c, i) => (
          <React.Fragment key={c}>
            <Chip label={c} color={i === chain.length - 1 ? C.green : C.muted} size={22} delay={i * 20} />
            {i < chain.length - 1 && <span style={{ fontFamily: FONT, fontSize: 32, color: C.muted, alignSelf: 'center' }}>→</span>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 30 }}>
        {rows.map((r) => {
          const p = interpolate(frame, [r.start, r.start + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
          return (
            <div key={r.layer} style={{ opacity: p, transform: `translateX(${(1 - p) * -30}px)`, display: 'flex', alignItems: 'center', gap: 20, border: `1.5px solid ${r.c}`, borderRadius: 8, padding: '18px 26px', background: 'rgba(8,13,24,0.9)', width: 980 }}>
              <span style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: r.c, width: 140 }}>{r.layer}</span>
              <span style={{ fontFamily: FONT, fontSize: 18, color: C.muted, width: 260 }}>{r.file}</span>
              <span style={{ fontFamily: FONT, fontSize: 22, color: r.c }}>{r.text}</span>
            </div>
          );
        })}
      </div>
      <MicroLabel text="3 LAYERS ONE CHAIN" color={C.text} size={26} delay={190} style={{ position: 'absolute', bottom: 100, letterSpacing: '0.1em' }} />
      <Hud tl="FLAG 1 // --mlock CHAIN" tr="SCENE 46" bl="RENDER 00:08:55" br="3 LAYERS" />
    </Fill>
  );
};

/* S47 · MLOCKED 14.2 GB (300f) */
export const SceneMlocked: React.FC = () => {
  const frame = useFrame();
  const fillP = interpolate(frame, [40, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.easeOut });
  return (
    <Fill tint={C.green}>
      <MicroLabel text="LOCKED · 14.2 GB" color={C.green} size={30} delay={0} style={{ position: 'absolute', top: 90, right: 120, letterSpacing: '0.12em' }} />
      <div style={{ display: 'flex', gap: 40, alignItems: 'center', marginTop: 30 }}>
        <NeonPanel label="CPU · RAM" w={520} h={420} color={C.green} delay={10}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12,1fr)', gridTemplateRows: 'repeat(12,1fr)', gap: 4, height: 320 }}>
            {Array.from({ length: 144 }).map((_, i) => {
              const on = interpolate(frame, [40 + (i % 12) * 5, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return <div key={i} style={{ background: C.green, opacity: on * 0.5, borderRadius: 2, boxShadow: on ? `0 0 6px ${C.green}88` : 'none' }} />;
            })}
          </div>
          <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>🔒</span>
            <span style={{ fontFamily: FONT, fontSize: 20, color: C.green }}>all experts pinned</span>
          </div>
        </NeonPanel>
        <Terminal width={760} title="cat /proc/meminfo" lines={[
          { start: 6, cps: 18, segments: [{ t: '$ cat /proc/meminfo | grep Mlocked', c: C.text }] },
          { start: 60, cps: 20, segments: [{ t: 'Mlocked: 14886692 kB', c: C.green, glow: true }] },
          { start: 100, cps: 20, segments: [{ t: '≈ 14.2 GB · all experts pinned', c: C.green }] },
        ]} />
      </div>
      <Chip label="MLOCKED / KERNEL FORBIDDEN" color={C.green} filled size={22} />
      <Hud tl="RESULT // PAGES PINNED" tr="SCENE 47" bl="RENDER 00:09:05" br="14.2 GB LOCKED" />
    </Fill>
  );
};

/* S48 · PRODUCTION GRADE (750f) */
export const SceneProduction: React.FC = () => {
  const frame = useFrame();
  const sweep = interpolate(frame, [80, 300], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Fill tint={C.cyan}>
      <MicroLabel text="PRODUCTION GRADE" color={C.cyan} size={40} delay={0} style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.3em' }} />
      <GlowTitle text="usable, not just possible." color={C.text} size={88} delay={40} glowColor={C.cyan} />
      <div style={{ position: 'relative', width: 1000, height: 6, background: `${C.cyan}33`, marginTop: 30, borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ width: `${sweep * 100}%`, height: '100%', background: C.cyan, boxShadow: `0 0 20px ${C.cyan}` }} />
      </div>
      <MicroLabel text="THE COLD-OPEN PROMISE · KEPT" color={C.cyan} size={28} delay={260} style={{ position: 'absolute', bottom: 120, letterSpacing: '0.15em' }} />
      <Hud tl="PAYOFF // PRODUCTION" tr="SCENE 48" bl="RENDER 00:09:15" br="USABLE" />
    </Fill>
  );
};

/* S49 · FULL COMMAND (450f) */
export const SceneFullCmd: React.FC = () => {
  const frame = useFrame();
  return (
    <Fill>
      <div style={{ position: 'absolute', top: 90, left: 120, opacity: interpolate(frame, [6, 26], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <Chip label="17 tok/s STABLE · PRODUCTION" color={C.green} filled size={22} />
      </div>
      <div style={{ position: 'absolute', top: 90, right: 120, opacity: interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <Chip label="5 of 5 ✓" color={C.cyan} filled size={24} />
      </div>
      <MicroLabel text="THE FULL COMMAND" color={C.text} size={36} delay={20} style={{ position: 'absolute', top: 160, left: '50%', transform: 'translateX(-50%)', letterSpacing: '0.2em' }} />
      <Terminal width={1360} title="docker run // full" lines={[
        { start: 40, cps: 9, segments: [{ t: '$ docker run --gpus all --cap-add=IPC_LOCK \\', c: C.text }] },
        { start: 160, cps: 9, segments: [{ t: '  ghcr.io/ggml-org/llama.cpp:server-cuda \\', c: C.text }] },
        { start: 280, cps: 9, segments: [{ t: '  -m qwen3-coder-30b-a3b.gguf \\', c: C.text }] },
        { start: 360, cps: 9, segments: [{ t: '  --n-cpu-moe 35 --no-mmap ', c: C.cyan, glow: true }, { t: '--mlock ', c: C.green, glow: true }, { t: '[LOCK] \\', c: C.muted }] },
        { start: 460, cps: 9, segments: [{ t: '  --cache-type-k turbo4 --cache-type-v turbo3', c: C.purple, glow: true }] },
      ]} />
      <div style={{ opacity: interpolate(frame, [560, 590], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <Chip label="🔒 OPTIMIZATION COMPLETE" color={C.green} filled size={24} />
        <MicroLabel text="fifth flag · the one that makes the other four worth using" color={C.muted} size={20} delay={590} style={{ letterSpacing: '0.08em', marginTop: 10 }} />
      </div>
      <Hud tl="FINAL // 5 / 5 FLAGS" tr="SCENE 49" bl="RENDER 00:09:25" br="FULL CMD" />
    </Fill>
  );
};

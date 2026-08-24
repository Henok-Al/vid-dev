import React from 'react';
import { setRootComponent, Composition, Sequence, Audio, Fill, staticFile } from '@rendiv/core';
import { useFont } from '@rendiv/google-fonts';

import { SceneColdOpen, SceneProof, ScenePillars, SceneLlamaCpp } from './scenes/Intro';
import { SceneQwen, SceneGrid, SceneRig, SceneSpecs, SceneFloor, SceneSplit } from './scenes/Model';
import { SceneNaive, ScenePcie, SceneChart1 } from './scenes/Naive';
import { SceneDenseMoe, SceneThreeB, SceneAnatomy, SceneFastPath, SceneSmartFlags, SceneGauge10, SceneChart2 } from './scenes/Moe';
import {
  SceneMmap, SceneNoMmap, SceneGauge135, ScenePlus35, SceneVramBar, SceneSlider,
  SceneResults, SceneContextTrade, SceneReveal17, SceneFlags3of5,
} from './scenes/Mmap';
import {
  SceneMidroll, SceneStuck, SceneGpuMem, SceneLadder, SceneTurboQuant, SceneTurboFlags,
  SceneCtx256, SceneOOM, SceneWait36, SceneBeforeAfter, SceneGauge17, SceneDemo256, SceneCmd4of5,
} from './scenes/Kv';
import {
  SceneMlocked12, ScenePagedOut, SceneMemlock3, SceneMlocked, SceneProduction, SceneFullCmd,
} from './scenes/Memlock';
import {
  SceneFailLog, SceneSpecIdea, SceneDraftTerm, ScenePct65, SceneChartDrop, SceneThrash, SceneSSM, SceneVerify, SceneDFlash,
} from './scenes/Spec';
import {
  SceneOneCmd, SceneFourNums, SceneGtx1060, SceneBRoll, SceneComingUp, SceneOverToYou,
} from './scenes/Outro';

const Fonts: React.FC = () => {
  // Load JetBrains Mono at every weight used across the project so the
  // FONT family resolves to the real webfont (holdRender waits for load).
  useFont({ family: 'JetBrains Mono', weight: 400 });
  useFont({ family: 'JetBrains Mono', weight: 700 });
  useFont({ family: 'JetBrains Mono', weight: 800 });
  return null;
};

const S: [React.FC, number, number][] = [
  [SceneColdOpen, 0, 300],
  [SceneProof, 300, 201],
  [ScenePillars, 501, 198],
  [SceneLlamaCpp, 699, 363],
  [SceneQwen, 1062, 846],
  [SceneGrid, 1908, 438],
  [SceneRig, 2346, 828],
  [SceneSpecs, 3174, 366],
  [SceneFloor, 3540, 225],
  [SceneSplit, 3765, 435],
  [SceneNaive, 4200, 600],
  [ScenePcie, 4800, 450],
  [SceneChart1, 5250, 300],
  [SceneDenseMoe, 5550, 750],
  [SceneThreeB, 6300, 750],
  [SceneAnatomy, 7050, 300],
  [SceneFastPath, 7350, 180],
  [SceneSmartFlags, 7530, 300],
  [SceneGauge10, 7830, 330],
  [SceneChart2, 8160, 240],
  [SceneMmap, 8400, 600],
  [SceneNoMmap, 9000, 540],
  [SceneGauge135, 9540, 210],
  [ScenePlus35, 9750, 150],
  [SceneVramBar, 9900, 240],
  [SceneSlider, 10140, 510],
  [SceneResults, 10650, 150],
  [SceneContextTrade, 10800, 450],
  [SceneReveal17, 11250, 150],
  [SceneFlags3of5, 11400, 300],
  [SceneMidroll, 11700, 300],
  [SceneStuck, 12000, 450],
  [SceneGpuMem, 12450, 450],
  [SceneLadder, 12900, 450],
  [SceneTurboQuant, 13350, 510],
  [SceneTurboFlags, 13860, 540],
  [SceneCtx256, 14400, 600],
  [SceneOOM, 15000, 150],
  [SceneWait36, 15150, 360],
  [SceneBeforeAfter, 15510, 390],
  [SceneGauge17, 15900, 300],
  [SceneDemo256, 16200, 450],
  [SceneCmd4of5, 16650, 300],
  [SceneMlocked12, 16950, 450],
  [ScenePagedOut, 17400, 600],
  [SceneMemlock3, 18000, 450],
  [SceneMlocked, 18450, 300],
  [SceneProduction, 18750, 750],
  [SceneFullCmd, 19500, 450],
  [SceneFailLog, 19950, 300],
  [SceneSpecIdea, 20250, 450],
  [SceneDraftTerm, 20700, 450],
  [ScenePct65, 21150, 300],
  [SceneChartDrop, 21450, 150],
  [SceneThrash, 21600, 750],
  [SceneSSM, 22350, 300],
  [SceneVerify, 22650, 450],
  [SceneDFlash, 23100, 300],
  [SceneOneCmd, 23400, 150],
  [SceneFourNums, 23550, 150],
  [SceneGtx1060, 23700, 150],
  [SceneBRoll, 23850, 2202],
  [SceneComingUp, 26052, 498],
  [SceneOverToYou, 26550, 609],
];

const VideoRecreation: React.FC = () => (
  <Fill>
    <Fonts />
    <Audio src={staticFile('ref-audio.m4a')} />
    {S.map(([Comp, from, dur], i) => (
      <Sequence key={i} from={from} durationInFrames={dur} name={`S${String(i + 1).padStart(2, '0')}`}>
        <Comp />
      </Sequence>
    ))}
  </Fill>
);

const Root: React.FC = () => (
  <Composition
    id="MyVideo"
    component={VideoRecreation}
    durationInFrames={27159}
    fps={30}
    width={1920}
    height={1080}
  />
);

setRootComponent(Root);

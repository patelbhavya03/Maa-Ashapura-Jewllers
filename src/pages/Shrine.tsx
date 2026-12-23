import type {CSSProperties} from 'react';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {VStack} from '@astryxdesign/core/Layout';
import art from '../assets/maa-aashapura.webp';
import {Tilt} from '../motion/Tilt';

// Outlines traced on the 1200 x 1500 artwork. The right half mirrors the left.
type P = [number, number];
const W = 1200;
const H = 1500;
const mirror = (left: P[]): P[] => [...left, ...[...left].reverse().map(([x, y]): P => [W - x, y])];
const path = (pts: P[]) => 'M' + pts.map(([x, y]) => `${(x / W).toFixed(4)} ${(y / H).toFixed(4)}`).join('L') + 'Z';

const outline = mirror([
  [122, 1437], [122, 1378], [135, 1222], [158, 1216], [158, 248], [141, 185], [158, 135], [128, 90], [160, 56], [205, 50], [240, 92], [600, 88],
]);
const opening = mirror([
  [252, 1216], [246, 1130], [243, 1050], [238, 965], [232, 650], [236, 590], [240, 505], [262, 492], [272, 446], [318, 425], [340, 384], [392, 366], [420, 334], [476, 324], [508, 300], [562, 291], [600, 300],
]);
const garland = mirror([
  [600, 1076], [548, 1052], [572, 1015], [566, 940], [560, 912], [520, 880], [488, 815], [462, 740], [438, 650], [420, 570], [404, 480], [396, 398], [420, 334], [476, 324], [508, 300], [562, 291], [600, 300],
]);

const layer: CSSProperties = {position: 'absolute', inset: 0, pointerEvents: 'none'};
const picture: CSSProperties = {display: 'block', width: '100%', height: '100%', objectFit: 'cover'};

/** The shrine in three real layers: the sanctum, the garlands and crown, and the carved frame in front. */
export function Shrine() {
  return (
    <Tilt max={9} scroll={9} style={{width: '100%', maxWidth: 'max(300px, 66dvh)', marginInline: 'auto'}}>
      <svg width="0" height="0" aria-hidden="true" style={{position: 'absolute'}}>
        <clipPath id="shrine-garland" clipPathUnits="objectBoundingBox">
          <path d={path(garland)} />
        </clipPath>
        <clipPath id="shrine-frame" clipPathUnits="objectBoundingBox">
          <path d={path(outline) + path(opening)} clipRule="evenodd" />
        </clipPath>
      </svg>
      <AspectRatio ratio={W / H} style={{overflow: 'visible', transformStyle: 'preserve-3d'}}>
        <img
          src={art}
          alt="Illustrated shrine of Maa Aashapura: her face on a vermilion ground under a golden crown, with garlands, lamps and flowers inside a carved golden frame"
          style={{...picture, borderRadius: 'var(--radius-page)', boxShadow: 'var(--shadow-high)'}}
        />
        <VStack aria-hidden="true" style={{...layer, transform: 'translateZ(26px)', filter: 'drop-shadow(0 10px 10px rgb(70 5 0 / 0.45))'}}>
          <img src={art} alt="" style={{...picture, clipPath: 'url(#shrine-garland)'}} />
        </VStack>
        <VStack aria-hidden="true" style={{...layer, transform: 'translateZ(58px)', filter: 'drop-shadow(0 16px 16px rgb(70 5 0 / 0.5))'}}>
          <img src={art} alt="" style={{...picture, clipPath: 'url(#shrine-frame)'}} />
        </VStack>
      </AspectRatio>
    </Tilt>
  );
}

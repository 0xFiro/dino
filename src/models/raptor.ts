import type { Scene } from '@babylonjs/core/scene';
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { buildDinoMesh, type LimbDef } from './dinoBuilder';

const B = '#3a5a8c'; // blue body
const D = '#2a3d5c'; // dark accents
const L = '#6b8ab5'; // lighter belly
const E = '#ff4444'; // red eyes
const C = '#cccccc'; // claws

export function createRaptorMesh(scene: Scene): TransformNode {
  const limbs: LimbDef[] = [
    // Slim torso
    { name: 'body', type: 'box', size: [0.8, 0.7, 1.6], color: B, position: [0, 1.6, 0] },
    { name: 'belly', type: 'box', size: [0.65, 0.5, 1.3], color: L, position: [0, -0.1, 0], parent: 'body' },

    // Head - elongated
    { name: 'head', type: 'box', size: [0.55, 0.5, 0.9], color: B, position: [0, 0.35, -1.0], parent: 'body' },
    { name: 'snout', type: 'box', size: [0.4, 0.3, 0.6], color: B, position: [0, -0.05, -0.55], parent: 'head' },
    { name: 'jaw', type: 'box', size: [0.35, 0.15, 0.5], color: D, position: [0, -0.2, 0], parent: 'snout' },

    // Eyes
    { name: 'eyeL', type: 'sphere', size: [0.14, 0.14, 0.14], color: E, position: [-0.25, 0.15, -0.2], parent: 'head' },
    { name: 'eyeR', type: 'sphere', size: [0.14, 0.14, 0.14], color: E, position: [0.25, 0.15, -0.2], parent: 'head' },

    // Tail - long and thin
    { name: 'tail1', type: 'box', size: [0.4, 0.35, 1.2], color: B, position: [0, 0.05, 1.2], parent: 'body' },
    { name: 'tail2', type: 'box', size: [0.25, 0.22, 1.0], color: B, position: [0, 0, 0.9], parent: 'tail1' },
    { name: 'tail3', type: 'box', size: [0.15, 0.15, 0.8], color: D, position: [0, 0, 0.7], parent: 'tail2' },

    // Left leg - long, powerful
    { name: 'legLU', type: 'box', size: [0.3, 0.85, 0.35], color: B, position: [-0.3, -0.65, 0.2], parent: 'body' },
    { name: 'legLL', type: 'box', size: [0.25, 0.75, 0.3], color: D, position: [0, -0.7, 0.05], parent: 'legLU' },
    { name: 'footL', type: 'box', size: [0.35, 0.1, 0.5], color: D, position: [0, -0.38, -0.08], parent: 'legLL' },
    { name: 'clawL', type: 'box', size: [0.08, 0.2, 0.08], color: C, position: [0.1, -0.28, -0.25], parent: 'legLL', rotation: [0.6, 0, 0] },

    // Right leg
    { name: 'legRU', type: 'box', size: [0.3, 0.85, 0.35], color: B, position: [0.3, -0.65, 0.2], parent: 'body' },
    { name: 'legRL', type: 'box', size: [0.25, 0.75, 0.3], color: D, position: [0, -0.7, 0.05], parent: 'legRU' },
    { name: 'footR', type: 'box', size: [0.35, 0.1, 0.5], color: D, position: [0, -0.38, -0.08], parent: 'legRL' },
    { name: 'clawR', type: 'box', size: [0.08, 0.2, 0.08], color: C, position: [-0.1, -0.28, -0.25], parent: 'legRL', rotation: [0.6, 0, 0] },

    // Arms with claws
    { name: 'armL', type: 'box', size: [0.12, 0.4, 0.12], color: L, position: [-0.38, -0.05, -0.5], parent: 'body' },
    { name: 'handL', type: 'box', size: [0.06, 0.18, 0.06], color: C, position: [0, -0.25, -0.05], parent: 'armL', rotation: [0.4, 0, 0] },
    { name: 'armR', type: 'box', size: [0.12, 0.4, 0.12], color: L, position: [0.38, -0.05, -0.5], parent: 'body' },
    { name: 'handR', type: 'box', size: [0.06, 0.18, 0.06], color: C, position: [0, -0.25, -0.05], parent: 'armR', rotation: [0.4, 0, 0] },

    // Stripes
    { name: 'stripe1', type: 'box', size: [0.82, 0.08, 0.3], color: D, position: [0, 0.35, -0.2], parent: 'body' },
    { name: 'stripe2', type: 'box', size: [0.82, 0.08, 0.3], color: D, position: [0, 0.35, 0.3], parent: 'body' },
  ];

  return buildDinoMesh('Raptor', limbs, scene);
}

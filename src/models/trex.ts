import type { Scene } from '@babylonjs/core/scene';
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { buildDinoMesh, type LimbDef } from './dinoBuilder';

const G = '#4a7c59'; // green body
const D = '#2d5a3d'; // dark green accents
const B = '#6b9b5a'; // belly / lighter
const E = '#ffcc00'; // eyes
const T = '#ffffff'; // teeth

export function createTRexMesh(scene: Scene): TransformNode {
  const limbs: LimbDef[] = [
    // Torso - rounded, chunky
    { name: 'body', type: 'box', size: [1.4, 1.2, 2.2], color: G, position: [0, 2.0, 0] },
    { name: 'belly', type: 'box', size: [1.2, 0.8, 1.8], color: B, position: [0, -0.15, 0], parent: 'body' },

    // Head
    { name: 'head', type: 'box', size: [1.0, 0.85, 1.2], color: G, position: [0, 0.5, -1.3], parent: 'body' },
    { name: 'snout', type: 'box', size: [0.8, 0.5, 0.7], color: G, position: [0, -0.1, -0.7], parent: 'head' },
    { name: 'jaw', type: 'box', size: [0.75, 0.25, 0.65], color: D, position: [0, -0.35, -0.05], parent: 'snout' },

    // Teeth
    { name: 'teethU', type: 'box', size: [0.6, 0.08, 0.5], color: T, position: [0, -0.25, -0.05], parent: 'snout' },
    { name: 'teethL', type: 'box', size: [0.55, 0.06, 0.45], color: T, position: [0, 0.12, 0], parent: 'jaw' },

    // Eyes
    { name: 'eyeL', type: 'sphere', size: [0.18, 0.18, 0.18], color: E, position: [-0.42, 0.2, -0.25], parent: 'head' },
    { name: 'eyeR', type: 'sphere', size: [0.18, 0.18, 0.18], color: E, position: [0.42, 0.2, -0.25], parent: 'head' },
    { name: 'pupilL', type: 'sphere', size: [0.09, 0.09, 0.09], color: '#111111', position: [-0.46, 0.2, -0.3], parent: 'head' },
    { name: 'pupilR', type: 'sphere', size: [0.09, 0.09, 0.09], color: '#111111', position: [0.46, 0.2, -0.3], parent: 'head' },

    // Brow ridges
    { name: 'browL', type: 'box', size: [0.25, 0.1, 0.2], color: D, position: [-0.38, 0.38, -0.25], parent: 'head' },
    { name: 'browR', type: 'box', size: [0.25, 0.1, 0.2], color: D, position: [0.38, 0.38, -0.25], parent: 'head' },

    // Tail - three segments
    { name: 'tail1', type: 'box', size: [0.8, 0.7, 1.4], color: G, position: [0, 0.0, 1.5], parent: 'body' },
    { name: 'tail2', type: 'box', size: [0.55, 0.5, 1.2], color: G, position: [0, 0.0, 1.1], parent: 'tail1' },
    { name: 'tail3', type: 'box', size: [0.3, 0.3, 1.0], color: D, position: [0, 0.0, 0.9], parent: 'tail2' },

    // Left leg
    { name: 'legLU', type: 'box', size: [0.45, 1.0, 0.5], color: G, position: [-0.5, -0.9, 0.3], parent: 'body' },
    { name: 'legLL', type: 'box', size: [0.38, 0.9, 0.42], color: D, position: [0, -0.85, 0.05], parent: 'legLU' },
    { name: 'footL', type: 'box', size: [0.5, 0.15, 0.6], color: D, position: [0, -0.45, -0.1], parent: 'legLL' },

    // Right leg
    { name: 'legRU', type: 'box', size: [0.45, 1.0, 0.5], color: G, position: [0.5, -0.9, 0.3], parent: 'body' },
    { name: 'legRL', type: 'box', size: [0.38, 0.9, 0.42], color: D, position: [0, -0.85, 0.05], parent: 'legRU' },
    { name: 'footR', type: 'box', size: [0.5, 0.15, 0.6], color: D, position: [0, -0.45, -0.1], parent: 'legRL' },

    // Tiny arms
    { name: 'armL', type: 'box', size: [0.15, 0.45, 0.15], color: B, position: [-0.65, -0.15, -0.7], parent: 'body' },
    { name: 'armR', type: 'box', size: [0.15, 0.45, 0.15], color: B, position: [0.65, -0.15, -0.7], parent: 'body' },

    // Spinal ridge
    { name: 'ridge1', type: 'box', size: [0.15, 0.2, 0.3], color: D, position: [0, 0.65, -0.3], parent: 'body' },
    { name: 'ridge2', type: 'box', size: [0.12, 0.18, 0.25], color: D, position: [0, 0.65, 0.2], parent: 'body' },
    { name: 'ridge3', type: 'box', size: [0.1, 0.15, 0.2], color: D, position: [0, 0.65, 0.7], parent: 'body' },
  ];

  const mesh = buildDinoMesh('TRex', limbs, scene);
  return mesh;
}

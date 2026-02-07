import type { Scene } from '@babylonjs/core/scene';
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { buildDinoMesh, type LimbDef } from './dinoBuilder';

const O = '#c4853c'; // orange body
const D = '#8b5e28'; // dark accents
const L = '#e6b86a'; // light belly/membrane
const E = '#ffffff'; // eyes
const K = '#1a1a1a'; // beak

export function createPteranodonMesh(scene: Scene): TransformNode {
  const limbs: LimbDef[] = [
    // Slim body
    { name: 'body', type: 'box', size: [0.6, 0.45, 1.3], color: O, position: [0, 2.5, 0] },
    { name: 'belly', type: 'box', size: [0.5, 0.3, 1.0], color: L, position: [0, -0.1, 0], parent: 'body' },

    // Head with crest
    { name: 'head', type: 'box', size: [0.4, 0.35, 0.6], color: O, position: [0, 0.2, -0.8], parent: 'body' },
    { name: 'crest', type: 'box', size: [0.08, 0.3, 0.8], color: D, position: [0, 0.25, 0.15], parent: 'head' },
    { name: 'beak', type: 'box', size: [0.15, 0.12, 0.7], color: K, position: [0, -0.08, -0.5], parent: 'head' },

    // Eyes
    { name: 'eyeL', type: 'sphere', size: [0.12, 0.12, 0.12], color: E, position: [-0.18, 0.08, -0.15], parent: 'head' },
    { name: 'eyeR', type: 'sphere', size: [0.12, 0.12, 0.12], color: E, position: [0.18, 0.08, -0.15], parent: 'head' },
    { name: 'pupilL', type: 'sphere', size: [0.06, 0.06, 0.06], color: '#111111', position: [-0.21, 0.08, -0.18], parent: 'head' },
    { name: 'pupilR', type: 'sphere', size: [0.06, 0.06, 0.06], color: '#111111', position: [0.21, 0.08, -0.18], parent: 'head' },

    // Left wing - arm + membrane
    { name: 'wingArmL', type: 'box', size: [2.0, 0.08, 0.35], color: O, position: [-1.2, 0.1, -0.1], parent: 'body' },
    { name: 'wingMemL', type: 'box', size: [2.2, 0.03, 0.9], color: L, position: [-1.3, -0.02, 0.2], parent: 'body' },
    { name: 'wingTipL', type: 'box', size: [0.5, 0.04, 0.6], color: D, position: [-2.3, 0.0, 0.15], parent: 'body' },

    // Right wing
    { name: 'wingArmR', type: 'box', size: [2.0, 0.08, 0.35], color: O, position: [1.2, 0.1, -0.1], parent: 'body' },
    { name: 'wingMemR', type: 'box', size: [2.2, 0.03, 0.9], color: L, position: [1.3, -0.02, 0.2], parent: 'body' },
    { name: 'wingTipR', type: 'box', size: [0.5, 0.04, 0.6], color: D, position: [2.3, 0.0, 0.15], parent: 'body' },

    // Short legs
    { name: 'legL', type: 'box', size: [0.12, 0.4, 0.12], color: D, position: [-0.2, -0.35, 0.2], parent: 'body' },
    { name: 'legR', type: 'box', size: [0.12, 0.4, 0.12], color: D, position: [0.2, -0.35, 0.2], parent: 'body' },
    { name: 'footL', type: 'box', size: [0.18, 0.06, 0.25], color: K, position: [0, -0.2, -0.05], parent: 'legL' },
    { name: 'footR', type: 'box', size: [0.18, 0.06, 0.25], color: K, position: [0, -0.2, -0.05], parent: 'legR' },

    // Short tail
    { name: 'tail', type: 'box', size: [0.2, 0.15, 0.5], color: O, position: [0, 0, 0.75], parent: 'body' },
  ];

  return buildDinoMesh('Pteranodon', limbs, scene);
}

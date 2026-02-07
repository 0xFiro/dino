import type { Scene } from '@babylonjs/core/scene';
import type { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator';
import type { PhysicsWorld } from '../core/physics';
import { createRoom } from '../world/room';
import { createFurniture } from '../world/furniture';
import { createBoundaries } from '../world/boundaries';

export function buildEnvironment(
  scene: Scene,
  physics: PhysicsWorld,
): ShadowGenerator {
  const shadowGen = createRoom(scene);
  createBoundaries(scene, physics);
  createFurniture(scene, shadowGen, physics);
  return shadowGen;
}

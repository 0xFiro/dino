import { PhysicsAggregate } from '@babylonjs/core/Physics/v2/physicsAggregate';
import { PhysicsShapeType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin';
import { HavokPlugin } from '@babylonjs/core/Physics/v2/Plugins/havokPlugin';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { GRAVITY } from '../constants';
import '@babylonjs/core/Physics/joinedPhysicsEngineComponent';

export class PhysicsWorld {
  private plugin: HavokPlugin | null = null;

  async init(scene: Scene): Promise<void> {
    const havok = await import('@babylonjs/havok');
    const havokInstance = await havok.default();
    this.plugin = new HavokPlugin(true, havokInstance);
    scene.enablePhysics(new Vector3(0, GRAVITY, 0), this.plugin);
  }

  createAggregate(
    mesh: Mesh,
    shapeType: PhysicsShapeType,
    options: { mass: number; restitution?: number; friction?: number },
  ): PhysicsAggregate {
    return new PhysicsAggregate(mesh, shapeType, {
      mass: options.mass,
      restitution: options.restitution ?? 0.1,
      friction: options.friction ?? 0.6,
    });
  }
}

export { PhysicsShapeType };

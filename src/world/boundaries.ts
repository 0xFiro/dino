import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';
import type { PhysicsWorld } from '../core/physics';
import { PhysicsShapeType } from '../core/physics';
import { ROOM_WIDTH, ROOM_DEPTH, ROOM_HEIGHT } from '../constants';

export function createBoundaries(scene: Scene, physics: PhysicsWorld): void {
  // Floor physics
  const floorCollider = MeshBuilder.CreateGround('floorCollider', {
    width: ROOM_WIDTH,
    height: ROOM_DEPTH,
  }, scene);
  floorCollider.isVisible = false;
  floorCollider.position.y = 0;
  physics.createAggregate(floorCollider, PhysicsShapeType.BOX, { mass: 0, friction: 0.8 });

  // Invisible walls
  const wallDefs = [
    { name: 'wallN', w: ROOM_WIDTH, h: ROOM_HEIGHT, d: 0.5, pos: new Vector3(0, ROOM_HEIGHT / 2, -ROOM_DEPTH / 2) },
    { name: 'wallS', w: ROOM_WIDTH, h: ROOM_HEIGHT, d: 0.5, pos: new Vector3(0, ROOM_HEIGHT / 2, ROOM_DEPTH / 2) },
    { name: 'wallE', w: 0.5, h: ROOM_HEIGHT, d: ROOM_DEPTH, pos: new Vector3(ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 0) },
    { name: 'wallW', w: 0.5, h: ROOM_HEIGHT, d: ROOM_DEPTH, pos: new Vector3(-ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 0) },
  ];

  for (const def of wallDefs) {
    const wall = MeshBuilder.CreateBox(def.name, {
      width: def.w,
      height: def.h,
      depth: def.d,
    }, scene);
    wall.position = def.pos;
    wall.isVisible = false;
    physics.createAggregate(wall, PhysicsShapeType.BOX, { mass: 0 });
  }
}

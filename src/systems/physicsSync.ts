import { System, type EcsWorld } from '../core/ecs';
import { TransformComponent } from '../components/transform';
import { MeshRendererComponent } from '../components/meshRenderer';
import { PhysicsBodyComponent } from '../components/physicsBody';

export class PhysicsSyncSystem extends System {
  update(world: EcsWorld, _dt: number): void {
    const entities = world.query(PhysicsBodyComponent, TransformComponent, MeshRendererComponent);

    for (const entity of entities) {
      const meshComp = entity.get<MeshRendererComponent>(MeshRendererComponent)!;
      const transform = entity.get<TransformComponent>(TransformComponent)!;
      const node = meshComp.rootNode;

      // Sync transform component from mesh (which is driven by physics)
      transform.position.copyFrom(node.position);

      // Keep rotation from mesh (MovementSystem handles facing direction)
    }
  }
}

import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { System, type EcsWorld } from '../core/ecs';
import { MovementComponent } from '../components/movement';
import { PhysicsBodyComponent } from '../components/physicsBody';
import { MeshRendererComponent } from '../components/meshRenderer';
import { StaminaComponent } from '../components/stamina';

export class MovementSystem extends System {
  update(world: EcsWorld, dt: number): void {
    const entities = world.query(MovementComponent, PhysicsBodyComponent, MeshRendererComponent);

    for (const entity of entities) {
      const movement = entity.get<MovementComponent>(MovementComponent)!;
      const physBody = entity.get<PhysicsBodyComponent>(PhysicsBodyComponent)!;
      const meshComp = entity.get<MeshRendererComponent>(MeshRendererComponent)!;
      const stamina = entity.get<StaminaComponent>(StaminaComponent);
      const body = physBody.aggregate.body;

      // Check stamina for sprint
      let canSprint = movement.isSprinting;
      if (stamina && stamina.stamina <= 0) {
        canSprint = false;
      }

      const speed = canSprint ? movement.runSpeed : movement.walkSpeed;
      const dirLen = movement.direction.length();

      if (dirLen > 0.01) {
        const vel = body.getLinearVelocity();
        body.setLinearVelocity(new Vector3(
          movement.direction.x * speed,
          vel.y,
          movement.direction.z * speed,
        ));

        // Face movement direction
        const targetAngle = Math.atan2(movement.direction.x, movement.direction.z);
        const angleDiff = targetAngle - movement.facingAngle;
        // Normalize angle difference to [-PI, PI]
        const normalizedDiff = Math.atan2(Math.sin(angleDiff), Math.cos(angleDiff));
        movement.facingAngle += normalizedDiff * Math.min(1, movement.turnSpeed * dt);

        meshComp.rootNode.rotation.y = movement.facingAngle;
      } else {
        // Stop horizontal movement
        const vel = body.getLinearVelocity();
        body.setLinearVelocity(new Vector3(0, vel.y, 0));
      }

      // Jump
      if (movement.wantsJump && movement.isGrounded) {
        const vel = body.getLinearVelocity();
        body.setLinearVelocity(new Vector3(vel.x, movement.jumpForce, vel.z));
        movement.isGrounded = false;
        movement.wantsJump = false;
      }

      // Ground check — simple Y velocity check
      const currentVel = body.getLinearVelocity();
      const pos = meshComp.rootNode.position;
      if (pos.y <= 0.1 && currentVel.y <= 0.05) {
        movement.isGrounded = true;
      }
    }
  }
}

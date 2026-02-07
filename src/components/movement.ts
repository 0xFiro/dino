import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Component } from '../core/ecs';

export class MovementComponent extends Component {
  static readonly type = 'Movement';
  direction = new Vector3(0, 0, 0);
  baseWalkSpeed: number;
  baseRunSpeed: number;
  walkSpeed: number;
  runSpeed: number;
  jumpForce: number;
  isSprinting = false;
  isGrounded = true;
  wantsJump = false;
  facingAngle = 0;
  turnSpeed = 10;

  constructor(walk: number, run: number, jump: number) {
    super();
    this.baseWalkSpeed = walk;
    this.baseRunSpeed = run;
    this.walkSpeed = walk;
    this.runSpeed = run;
    this.jumpForce = jump;
  }
}

import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';
import {
  CAMERA_DISTANCE,
  CAMERA_HEIGHT_OFFSET,
  CAMERA_LERP_SPEED,
  CAMERA_MIN_PITCH,
  CAMERA_MAX_PITCH,
  CAMERA_SENSITIVITY,
  CAMERA_LOOK_AHEAD,
} from '../constants';

export class ThirdPersonCamera {
  readonly camera: FreeCamera;
  private yaw = Math.PI;
  private pitch = 0.3;

  constructor(scene: Scene) {
    this.camera = new FreeCamera('thirdPersonCam', new Vector3(0, 10, -15), scene);
    this.camera.minZ = 0.1;
    this.camera.maxZ = 200;
    this.camera.fov = 1.0;
    // Disable default camera controls — we handle input ourselves
    this.camera.inputs.clear();
  }

  update(targetPos: Vector3, mouseDX: number, mouseDY: number, dt: number): void {
    this.yaw += mouseDX * CAMERA_SENSITIVITY;
    this.pitch = Math.max(
      CAMERA_MIN_PITCH,
      Math.min(CAMERA_MAX_PITCH, this.pitch - mouseDY * CAMERA_SENSITIVITY),
    );

    const offsetX = Math.sin(this.yaw) * Math.cos(this.pitch) * CAMERA_DISTANCE;
    const offsetY = Math.sin(this.pitch) * CAMERA_DISTANCE + CAMERA_HEIGHT_OFFSET;
    const offsetZ = Math.cos(this.yaw) * Math.cos(this.pitch) * CAMERA_DISTANCE;

    const idealPos = new Vector3(
      targetPos.x + offsetX,
      targetPos.y + offsetY,
      targetPos.z + offsetZ,
    );

    const lerpFactor = 1 - Math.exp(-CAMERA_LERP_SPEED * dt);
    this.camera.position = Vector3.Lerp(this.camera.position, idealPos, lerpFactor);

    const lookTarget = new Vector3(
      targetPos.x,
      targetPos.y + CAMERA_LOOK_AHEAD,
      targetPos.z,
    );
    this.camera.setTarget(lookTarget);
  }

  getForwardDirection(): Vector3 {
    return new Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
  }

  getRightDirection(): Vector3 {
    return new Vector3(-Math.cos(this.yaw), 0, Math.sin(this.yaw));
  }
}

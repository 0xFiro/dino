import { Vector3, Quaternion } from '@babylonjs/core/Maths/math.vector';
import { Component } from '../core/ecs';

export class TransformComponent extends Component {
  static readonly type = 'Transform';
  position = new Vector3(0, 0, 0);
  rotation = new Quaternion();
  scale = new Vector3(1, 1, 1);
}

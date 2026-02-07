import type { PhysicsAggregate } from '@babylonjs/core/Physics/v2/physicsAggregate';
import { Component } from '../core/ecs';

export class PhysicsBodyComponent extends Component {
  static readonly type = 'PhysicsBody';
  constructor(public readonly aggregate: PhysicsAggregate) {
    super();
  }
}

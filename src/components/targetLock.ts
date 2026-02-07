import { Component } from '../core/ecs';

export class TargetLockComponent extends Component {
  static readonly type = 'TargetLock';
  lockedEntityId: number | null = null;
}

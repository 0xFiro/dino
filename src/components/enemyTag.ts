import { Component } from '../core/ecs';
import type { DinoSpecies } from '../types';

export class EnemyTagComponent extends Component {
  static readonly type = 'EnemyTag';
  constructor(public readonly species: DinoSpecies) {
    super();
  }
}

import { Component } from '../core/ecs';
import type { ActivePerk } from '../types';

export class PerkComponent extends Component {
  static readonly type = 'Perk';
  perks: ActivePerk[] = [];
}

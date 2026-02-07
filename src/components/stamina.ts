import { Component } from '../core/ecs';

export class StaminaComponent extends Component {
  static readonly type = 'Stamina';
  stamina: number;
  maxStamina: number;
  regenRate: number;
  sprintDrainRate: number;

  constructor(max: number, regen: number, drain: number) {
    super();
    this.stamina = max;
    this.maxStamina = max;
    this.regenRate = regen;
    this.sprintDrainRate = drain;
  }
}

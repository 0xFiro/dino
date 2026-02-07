import { Component } from '../core/ecs';
import { AttackType } from '../types';

export interface CombatConfig {
  normalDamage: number;
  specialDamage: number;
  normalCooldown: number;
  specialCooldown: number;
  attackDuration: number;
  attackRange: number;
  specialRange: number;
}

export class CombatComponent extends Component {
  static readonly type = 'Combat';
  currentAttack = AttackType.None;
  normalDamage: number;
  specialDamage: number;
  normalCooldown: number;
  specialCooldown: number;
  normalCooldownTimer = 0;
  specialCooldownTimer = 0;
  attackDuration: number;
  attackTimer = 0;
  attackRange: number;
  specialRange: number;
  hasHitThisSwing = false;

  constructor(config: CombatConfig) {
    super();
    this.normalDamage = config.normalDamage;
    this.specialDamage = config.specialDamage;
    this.normalCooldown = config.normalCooldown;
    this.specialCooldown = config.specialCooldown;
    this.attackDuration = config.attackDuration;
    this.attackRange = config.attackRange;
    this.specialRange = config.specialRange;
  }
}

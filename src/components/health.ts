import { Component } from '../core/ecs';
import { INVINCIBILITY_DURATION } from '../constants';

export class HealthComponent extends Component {
  static readonly type = 'Health';
  hp: number;
  maxHp: number;
  invincibleTimer = 0;
  isDead = false;
  deathTimer = 0;

  constructor(maxHp: number) {
    super();
    this.hp = maxHp;
    this.maxHp = maxHp;
  }

  takeDamage(amount: number): boolean {
    if (this.invincibleTimer > 0 || this.isDead) return false;
    this.hp = Math.max(0, this.hp - amount);
    this.invincibleTimer = INVINCIBILITY_DURATION;
    if (this.hp <= 0) {
      this.isDead = true;
    }
    return true;
  }
}

import { Component } from '../core/ecs';
import { AiPhase } from '../types';
import { AI_PATROL_RADIUS, AI_RETREAT_HP_THRESHOLD, AI_RETREAT_DURATION } from '../constants';

export class AiStateComponent extends Component {
  static readonly type = 'AiState';
  phase = AiPhase.Patrol;
  detectionRange: number;
  attackRange: number;
  retreatHpThreshold = AI_RETREAT_HP_THRESHOLD;
  retreatDuration = AI_RETREAT_DURATION;
  patrolCenterX: number;
  patrolCenterZ: number;
  patrolRadius = AI_PATROL_RADIUS;
  patrolTargetX = 0;
  patrolTargetZ = 0;
  stateTimer = 0;

  constructor(
    spawnX: number,
    spawnZ: number,
    detectionRange: number,
    attackRange: number,
  ) {
    super();
    this.patrolCenterX = spawnX;
    this.patrolCenterZ = spawnZ;
    this.patrolTargetX = spawnX;
    this.patrolTargetZ = spawnZ;
    this.detectionRange = detectionRange;
    this.attackRange = attackRange;
  }
}

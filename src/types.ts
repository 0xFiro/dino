export enum DinoSpecies {
  TRex = 'trex',
  Raptor = 'raptor',
  Pteranodon = 'pteranodon',
}

export enum AttackType {
  None = 0,
  Normal = 1,
  Special = 2,
}

export enum AiPhase {
  Patrol = 'patrol',
  Chase = 'chase',
  Attack = 'attack',
  Retreat = 'retreat',
}

export enum PerkType {
  Movement = 'movement',
  Visibility = 'visibility',
  Airborne = 'airborne',
}

export interface PerkDefinition {
  id: string;
  type: PerkType;
  modifier: number;
  duration: number;
  cooldown: number;
}

export interface ActivePerk {
  definition: PerkDefinition;
  remainingDuration: number;
  cooldownTimer: number;
  isActive: boolean;
}

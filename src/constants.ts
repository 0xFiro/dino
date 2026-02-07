// World dimensions
export const ROOM_WIDTH = 40;
export const ROOM_DEPTH = 40;
export const ROOM_HEIGHT = 12;
export const WALL_THICKNESS = 0.5;

// Physics
export const GRAVITY = -20;
export const FIXED_TIMESTEP = 1 / 60;

// Player (T-Rex)
export const PLAYER_HP = 100;
export const PLAYER_STAMINA = 100;
export const PLAYER_STAMINA_REGEN = 15;
export const PLAYER_STAMINA_DRAIN = 25;
export const PLAYER_WALK_SPEED = 6;
export const PLAYER_RUN_SPEED = 12;
export const PLAYER_JUMP_FORCE = 10;
export const PLAYER_NORMAL_DAMAGE = 15;
export const PLAYER_SPECIAL_DAMAGE = 30;
export const PLAYER_NORMAL_COOLDOWN = 0.8;
export const PLAYER_SPECIAL_COOLDOWN = 5;
export const PLAYER_ATTACK_RANGE = 3.5;
export const PLAYER_SPECIAL_RANGE = 8;
export const PLAYER_ATTACK_DURATION = 0.4;

// Raptor
export const RAPTOR_HP = 60;
export const RAPTOR_WALK_SPEED = 7;
export const RAPTOR_RUN_SPEED = 14;
export const RAPTOR_JUMP_FORCE = 8;
export const RAPTOR_DAMAGE = 10;
export const RAPTOR_COOLDOWN = 0.6;
export const RAPTOR_ATTACK_RANGE = 2.5;
export const RAPTOR_DETECTION_RANGE = 14;
export const RAPTOR_SPEED_MULTIPLIER = 1.3;

// Pteranodon
export const PTERANODON_HP = 40;
export const PTERANODON_WALK_SPEED = 5;
export const PTERANODON_RUN_SPEED = 10;
export const PTERANODON_JUMP_FORCE = 6;
export const PTERANODON_DAMAGE = 12;
export const PTERANODON_COOLDOWN = 1.0;
export const PTERANODON_ATTACK_RANGE = 4;
export const PTERANODON_DETECTION_RANGE = 18;
export const PTERANODON_FLIGHT_DURATION = 4;
export const PTERANODON_FLIGHT_COOLDOWN = 8;

// AI
export const AI_PATROL_RADIUS = 8;
export const AI_RETREAT_HP_THRESHOLD = 0.25;
export const AI_RETREAT_DURATION = 3;

// Camera
export const CAMERA_DISTANCE = 10;
export const CAMERA_HEIGHT_OFFSET = 5;
export const CAMERA_LOOK_AHEAD = 2;
export const CAMERA_LERP_SPEED = 5;
export const CAMERA_MIN_PITCH = -0.5;
export const CAMERA_MAX_PITCH = 1.2;
export const CAMERA_SENSITIVITY = 0.003;

// Combat
export const INVINCIBILITY_DURATION = 0.5;
export const DEATH_REMOVE_DELAY = 3;

// Collision groups
export const COL_ENVIRONMENT = 1;
export const COL_PLAYER = 2;
export const COL_ENEMY = 4;

let nextEntityId = 0;

export abstract class Component {
  static readonly type: string;
}

export class Entity {
  readonly id: number;
  private components = new Map<string, Component>();
  alive = true;

  constructor() {
    this.id = nextEntityId++;
  }

  add<T extends Component>(component: T): this {
    const ctor = component.constructor as typeof Component;
    this.components.set(ctor.type, component);
    return this;
  }

  get<T extends Component>(ctor: { readonly type: string }): T | undefined {
    return this.components.get(ctor.type) as T | undefined;
  }

  has(ctor: { readonly type: string }): boolean {
    return this.components.has(ctor.type);
  }

  remove(ctor: { readonly type: string }): void {
    this.components.delete(ctor.type);
  }
}

export abstract class System {
  abstract update(world: EcsWorld, dt: number): void;
}

export class EcsWorld {
  private entities: Entity[] = [];
  private systems: System[] = [];
  private pendingAdd: Entity[] = [];
  private pendingRemove: Set<number> = new Set();

  addEntity(entity: Entity): void {
    this.pendingAdd.push(entity);
  }

  removeEntity(entity: Entity): void {
    entity.alive = false;
    this.pendingRemove.add(entity.id);
  }

  addSystem(system: System): void {
    this.systems.push(system);
  }

  query(...componentTypes: { readonly type: string }[]): Entity[] {
    return this.entities.filter(
      (e) => e.alive && componentTypes.every((ct) => e.has(ct)),
    );
  }

  getEntityById(id: number): Entity | undefined {
    return this.entities.find((e) => e.id === id && e.alive);
  }

  update(dt: number): void {
    // Flush pending additions
    if (this.pendingAdd.length > 0) {
      this.entities.push(...this.pendingAdd);
      this.pendingAdd = [];
    }

    // Run systems
    for (const system of this.systems) {
      system.update(this, dt);
    }

    // Flush pending removals
    if (this.pendingRemove.size > 0) {
      this.entities = this.entities.filter((e) => !this.pendingRemove.has(e.id));
      this.pendingRemove.clear();
    }
  }
}

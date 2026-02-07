import type { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { Component } from '../core/ecs';

export class MeshRendererComponent extends Component {
  static readonly type = 'MeshRenderer';
  constructor(public readonly rootNode: TransformNode) {
    super();
  }
}

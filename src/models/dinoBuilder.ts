import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { TransformNode } from '@babylonjs/core/Meshes/transformNode';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';

export interface LimbDef {
  name: string;
  type: 'box' | 'sphere' | 'cylinder' | 'capsule';
  size: [number, number, number];
  color: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  parent?: string;
}

export function buildDinoMesh(
  name: string,
  limbs: LimbDef[],
  scene: Scene,
): TransformNode {
  const root = new TransformNode(name, scene);
  const parts = new Map<string, TransformNode>();
  parts.set('root', root);

  for (const limb of limbs) {
    let mesh: Mesh;
    const [sx, sy, sz] = limb.size;

    switch (limb.type) {
      case 'box':
        mesh = MeshBuilder.CreateBox(limb.name, { width: sx, height: sy, depth: sz }, scene);
        break;
      case 'sphere':
        mesh = MeshBuilder.CreateSphere(limb.name, { diameterX: sx, diameterY: sy, diameterZ: sz, segments: 12 }, scene);
        break;
      case 'cylinder':
        mesh = MeshBuilder.CreateCylinder(limb.name, { diameter: sx, height: sy, tessellation: 12 }, scene);
        break;
      case 'capsule':
        mesh = MeshBuilder.CreateCapsule(limb.name, { radius: sx / 2, height: sy }, scene);
        break;
    }

    const mat = new StandardMaterial(`${limb.name}_mat`, scene);
    mat.diffuseColor = Color3.FromHexString(limb.color);
    mat.specularColor = new Color3(0.15, 0.15, 0.15);
    mat.roughness = 0.8;
    mesh.material = mat;
    mesh.position = new Vector3(...limb.position);
    if (limb.rotation) {
      mesh.rotation = new Vector3(...limb.rotation);
    }

    const parent = parts.get(limb.parent ?? 'root') ?? root;
    mesh.parent = parent;
    parts.set(limb.name, mesh);

    mesh.receiveShadows = true;
  }

  return root;
}

/** Create a shadow-casting ground plane under the dino for visual grounding */
export function enableShadowsOnDino(root: TransformNode, scene: Scene): void {
  const meshes = root.getChildMeshes();
  const light = scene.lights[0];
  if (light) {
    const shadowGenerator = light.getShadowGenerator() as { addShadowCaster: (mesh: Mesh) => void } | null;
    if (shadowGenerator) {
      for (const mesh of meshes) {
        shadowGenerator.addShadowCaster(mesh as Mesh);
        mesh.receiveShadows = true;
      }
    }
  }
}

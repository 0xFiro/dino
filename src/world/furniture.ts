import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';
import type { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator';
import type { PhysicsWorld } from '../core/physics';
import { PhysicsShapeType } from '../core/physics';

function addShadows(mesh: Mesh, shadowGen: ShadowGenerator): void {
  shadowGen.addShadowCaster(mesh);
  mesh.receiveShadows = true;
}

export function createFurniture(
  scene: Scene,
  shadowGen: ShadowGenerator,
  physics: PhysicsWorld,
): void {
  // -- Couch (back wall, left side) --
  const couchX = -8;
  const couchZ = 14;
  createCouch(scene, shadowGen, physics, couchX, couchZ);

  // -- Coffee table (center) --
  createTable(scene, shadowGen, physics, 0, 5);

  // -- Side table (right wall) --
  createSideTable(scene, shadowGen, physics, 14, 8);

  // -- Book stacks --
  createBookStack(scene, shadowGen, -3, 2.15, 5.2);
  createBookStack(scene, shadowGen, 2, 2.15, 4.5);

  // -- Toy blocks --
  createToyBlocks(scene, shadowGen, -5, 0, -6);

  // -- Ball --
  createBall(scene, shadowGen, 8, 0.5, -3);

  // -- Lamp on side table --
  createLamp(scene, shadowGen, 14, 3.2, 8);

  // -- Picture frames on walls --
  createPictureFrame(scene, -5, 4, 19.9, 0);
  createPictureFrame(scene, 5, 5, 19.9, 0);
}

function createCouch(
  scene: Scene,
  shadowGen: ShadowGenerator,
  physics: PhysicsWorld,
  x: number,
  z: number,
): void {
  const woodMat = new StandardMaterial('couchWoodMat', scene);
  woodMat.diffuseColor = new Color3(0.35, 0.22, 0.12);
  woodMat.specularColor = new Color3(0.15, 0.12, 0.08);

  const cushionMat = new StandardMaterial('couchCushionMat', scene);
  cushionMat.diffuseColor = new Color3(0.45, 0.38, 0.32);
  cushionMat.specularColor = new Color3(0.08, 0.08, 0.08);

  // Couch base
  const base = MeshBuilder.CreateBox('couchBase', { width: 6, height: 1.2, depth: 2.5 }, scene);
  base.material = cushionMat;
  base.position = new Vector3(x, 1.0, z);
  addShadows(base, shadowGen);
  physics.createAggregate(base, PhysicsShapeType.BOX, { mass: 0 });

  // Couch back
  const back = MeshBuilder.CreateBox('couchBack', { width: 6, height: 2.0, depth: 0.4 }, scene);
  back.material = cushionMat;
  back.position = new Vector3(x, 2.0, z + 1.2);
  addShadows(back, shadowGen);
  physics.createAggregate(back, PhysicsShapeType.BOX, { mass: 0 });

  // Armrests
  for (const side of [-1, 1]) {
    const arm = MeshBuilder.CreateBox(`couchArm${side}`, { width: 0.4, height: 1.6, depth: 2.5 }, scene);
    arm.material = cushionMat;
    arm.position = new Vector3(x + side * 3.0, 1.2, z);
    addShadows(arm, shadowGen);
    physics.createAggregate(arm, PhysicsShapeType.BOX, { mass: 0 });
  }

  // Legs
  const legPositions = [
    [x - 2.5, 0.2, z - 1.0],
    [x + 2.5, 0.2, z - 1.0],
    [x - 2.5, 0.2, z + 1.0],
    [x + 2.5, 0.2, z + 1.0],
  ];
  for (let i = 0; i < legPositions.length; i++) {
    const [lx, ly, lz] = legPositions[i]!;
    const leg = MeshBuilder.CreateCylinder(`couchLeg${i}`, { diameter: 0.2, height: 0.4, tessellation: 8 }, scene);
    leg.material = woodMat;
    leg.position = new Vector3(lx, ly, lz);
    addShadows(leg, shadowGen);
  }

  // Cushion detail lines
  for (let i = -1; i <= 1; i++) {
    const cushion = MeshBuilder.CreateBox(`cushion${i}`, { width: 1.8, height: 0.3, depth: 2.0 }, scene);
    const cMat = new StandardMaterial(`cushionDet${i}`, scene);
    cMat.diffuseColor = new Color3(0.48, 0.4, 0.34);
    cushion.material = cMat;
    cushion.position = new Vector3(x + i * 2, 1.65, z - 0.1);
    addShadows(cushion, shadowGen);
  }
}

function createTable(
  scene: Scene,
  shadowGen: ShadowGenerator,
  physics: PhysicsWorld,
  x: number,
  z: number,
): void {
  const woodMat = new StandardMaterial('tableMat', scene);
  woodMat.diffuseColor = new Color3(0.42, 0.28, 0.15);
  woodMat.specularColor = new Color3(0.25, 0.2, 0.15);

  // Table top
  const top = MeshBuilder.CreateBox('tableTop', { width: 4, height: 0.15, depth: 2.5 }, scene);
  top.material = woodMat;
  top.position = new Vector3(x, 2.0, z);
  addShadows(top, shadowGen);
  physics.createAggregate(top, PhysicsShapeType.BOX, { mass: 0 });

  // Legs
  const legPositions = [
    [x - 1.7, 1.0, z - 1.0],
    [x + 1.7, 1.0, z - 1.0],
    [x - 1.7, 1.0, z + 1.0],
    [x + 1.7, 1.0, z + 1.0],
  ];
  for (let i = 0; i < legPositions.length; i++) {
    const [lx, ly, lz] = legPositions[i]!;
    const leg = MeshBuilder.CreateCylinder(`tableLeg${i}`, { diameter: 0.15, height: 2.0, tessellation: 8 }, scene);
    leg.material = woodMat;
    leg.position = new Vector3(lx, ly, lz);
    addShadows(leg, shadowGen);
    physics.createAggregate(leg, PhysicsShapeType.CYLINDER, { mass: 0 });
  }
}

function createSideTable(
  scene: Scene,
  shadowGen: ShadowGenerator,
  physics: PhysicsWorld,
  x: number,
  z: number,
): void {
  const mat = new StandardMaterial('sideTableMat', scene);
  mat.diffuseColor = new Color3(0.5, 0.35, 0.2);

  const top = MeshBuilder.CreateBox('sideTableTop', { width: 1.5, height: 0.12, depth: 1.5 }, scene);
  top.material = mat;
  top.position = new Vector3(x, 3.0, z);
  addShadows(top, shadowGen);
  physics.createAggregate(top, PhysicsShapeType.BOX, { mass: 0 });

  const leg = MeshBuilder.CreateCylinder('sideTableLeg', { diameter: 0.3, height: 3.0, tessellation: 8 }, scene);
  leg.material = mat;
  leg.position = new Vector3(x, 1.5, z);
  addShadows(leg, shadowGen);
  physics.createAggregate(leg, PhysicsShapeType.CYLINDER, { mass: 0 });
}

function createBookStack(
  scene: Scene,
  shadowGen: ShadowGenerator,
  x: number,
  y: number,
  z: number,
): void {
  const colors = ['#cc3333', '#3366cc', '#33aa33', '#cc9933'];
  for (let i = 0; i < 4; i++) {
    const book = MeshBuilder.CreateBox(`book${x}_${i}`, {
      width: 0.9 - i * 0.05,
      height: 0.18,
      depth: 0.65,
    }, scene);
    const mat = new StandardMaterial(`bookMat${x}_${i}`, scene);
    mat.diffuseColor = Color3.FromHexString(colors[i]!);
    book.material = mat;
    book.position = new Vector3(x, y + i * 0.19, z);
    book.rotation.y = (Math.random() - 0.5) * 0.25;
    addShadows(book, shadowGen);
  }
}

function createToyBlocks(
  scene: Scene,
  shadowGen: ShadowGenerator,
  x: number,
  _y: number,
  z: number,
): void {
  const blockColors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a18cd1'];
  for (let i = 0; i < 4; i++) {
    const size = 0.4 + Math.random() * 0.3;
    const block = MeshBuilder.CreateBox(`block${i}`, { size }, scene);
    const mat = new StandardMaterial(`blockMat${i}`, scene);
    mat.diffuseColor = Color3.FromHexString(blockColors[i]!);
    mat.specularColor = new Color3(0.3, 0.3, 0.3);
    block.material = mat;
    block.position = new Vector3(
      x + (Math.random() - 0.5) * 2,
      size / 2,
      z + (Math.random() - 0.5) * 2,
    );
    block.rotation.y = Math.random() * Math.PI;
    addShadows(block, shadowGen);
  }
}

function createBall(
  scene: Scene,
  shadowGen: ShadowGenerator,
  x: number,
  y: number,
  z: number,
): void {
  const ball = MeshBuilder.CreateSphere('ball', { diameter: 1.0, segments: 16 }, scene);
  const mat = new StandardMaterial('ballMat', scene);
  mat.diffuseColor = new Color3(0.9, 0.2, 0.15);
  mat.specularColor = new Color3(0.4, 0.4, 0.4);
  ball.material = mat;
  ball.position = new Vector3(x, y, z);
  addShadows(ball, shadowGen);
}

function createLamp(
  scene: Scene,
  shadowGen: ShadowGenerator,
  x: number,
  y: number,
  z: number,
): void {
  const metalMat = new StandardMaterial('lampMat', scene);
  metalMat.diffuseColor = new Color3(0.7, 0.65, 0.55);
  metalMat.specularColor = new Color3(0.4, 0.35, 0.3);

  const base = MeshBuilder.CreateCylinder('lampBase', { diameter: 0.5, height: 0.15, tessellation: 12 }, scene);
  base.material = metalMat;
  base.position = new Vector3(x, y, z);
  addShadows(base, shadowGen);

  const stem = MeshBuilder.CreateCylinder('lampStem', { diameter: 0.08, height: 1.5, tessellation: 8 }, scene);
  stem.material = metalMat;
  stem.position = new Vector3(x, y + 0.8, z);
  addShadows(stem, shadowGen);

  const shadeMat = new StandardMaterial('shadeMat', scene);
  shadeMat.diffuseColor = new Color3(0.95, 0.9, 0.8);
  shadeMat.alpha = 0.85;

  const shade = MeshBuilder.CreateCylinder('lampShade', {
    diameterTop: 0.6,
    diameterBottom: 0.9,
    height: 0.6,
    tessellation: 12,
  }, scene);
  shade.material = shadeMat;
  shade.position = new Vector3(x, y + 1.6, z);
  addShadows(shade, shadowGen);
}

function createPictureFrame(
  scene: Scene,
  x: number,
  y: number,
  z: number,
  rotY: number,
): void {
  const frameMat = new StandardMaterial(`frameMat_${x}`, scene);
  frameMat.diffuseColor = new Color3(0.3, 0.2, 0.1);

  const frame = MeshBuilder.CreateBox(`frame_${x}`, { width: 2.5, height: 2, depth: 0.08 }, scene);
  frame.material = frameMat;
  frame.position = new Vector3(x, y, z);
  frame.rotation.y = rotY;

  // Canvas inside frame
  const canvasMat = new StandardMaterial(`canvasMat_${x}`, scene);
  canvasMat.diffuseColor = new Color3(
    0.3 + Math.random() * 0.4,
    0.3 + Math.random() * 0.3,
    0.3 + Math.random() * 0.4,
  );

  const canvas = MeshBuilder.CreateBox(`canvas_${x}`, { width: 2.2, height: 1.7, depth: 0.02 }, scene);
  canvas.material = canvasMat;
  canvas.position = new Vector3(x, y, z - 0.04);
  canvas.rotation.y = rotY;
}

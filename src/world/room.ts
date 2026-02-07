import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { PointLight } from '@babylonjs/core/Lights/pointLight';
import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator';
import type { Scene } from '@babylonjs/core/scene';
import { ROOM_WIDTH, ROOM_DEPTH, ROOM_HEIGHT } from '../constants';
import '@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent';

export function createRoom(scene: Scene): ShadowGenerator {
  // Floor - warm hardwood
  const floor = MeshBuilder.CreateGround('floor', { width: ROOM_WIDTH, height: ROOM_DEPTH, subdivisions: 4 }, scene);
  const floorMat = new StandardMaterial('floorMat', scene);
  floorMat.diffuseColor = new Color3(0.72, 0.58, 0.38);
  floorMat.specularColor = new Color3(0.2, 0.18, 0.15);
  floorMat.roughness = 0.85;
  floor.material = floorMat;
  floor.receiveShadows = true;

  // Carpet - center of room
  const carpet = MeshBuilder.CreateGround('carpet', { width: 14, height: 10, subdivisions: 2 }, scene);
  const carpetMat = new StandardMaterial('carpetMat', scene);
  carpetMat.diffuseColor = new Color3(0.55, 0.18, 0.12);
  carpetMat.specularColor = new Color3(0.05, 0.05, 0.05);
  carpetMat.roughness = 1.0;
  carpet.material = carpetMat;
  carpet.position.y = 0.02;
  carpet.receiveShadows = true;

  // Carpet border
  const carpetBorder = MeshBuilder.CreateGround('carpetBorder', { width: 15, height: 11, subdivisions: 2 }, scene);
  const borderMat = new StandardMaterial('borderMat', scene);
  borderMat.diffuseColor = new Color3(0.65, 0.25, 0.15);
  borderMat.specularColor = new Color3(0.03, 0.03, 0.03);
  carpetBorder.material = borderMat;
  carpetBorder.position.y = 0.01;
  carpetBorder.receiveShadows = true;

  // Walls (visible, to feel like a real room)
  const wallMat = new StandardMaterial('wallMat', scene);
  wallMat.diffuseColor = new Color3(0.85, 0.82, 0.75);
  wallMat.specularColor = new Color3(0.1, 0.1, 0.1);

  const wallBack = MeshBuilder.CreatePlane('wallBack', { width: ROOM_WIDTH, height: ROOM_HEIGHT }, scene);
  wallBack.material = wallMat;
  wallBack.position = new Vector3(0, ROOM_HEIGHT / 2, ROOM_DEPTH / 2);
  wallBack.receiveShadows = true;

  const wallLeft = MeshBuilder.CreatePlane('wallLeft', { width: ROOM_DEPTH, height: ROOM_HEIGHT }, scene);
  wallLeft.material = wallMat;
  wallLeft.position = new Vector3(-ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 0);
  wallLeft.rotation.y = Math.PI / 2;
  wallLeft.receiveShadows = true;

  const wallRight = MeshBuilder.CreatePlane('wallRight', { width: ROOM_DEPTH, height: ROOM_HEIGHT }, scene);
  wallRight.material = wallMat;
  wallRight.position = new Vector3(ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 0);
  wallRight.rotation.y = -Math.PI / 2;
  wallRight.receiveShadows = true;

  // Baseboard trim
  const baseboardMat = new StandardMaterial('baseboardMat', scene);
  baseboardMat.diffuseColor = new Color3(0.9, 0.88, 0.85);

  const bbBack = MeshBuilder.CreateBox('bbBack', { width: ROOM_WIDTH, height: 0.4, depth: 0.12 }, scene);
  bbBack.material = baseboardMat;
  bbBack.position = new Vector3(0, 0.2, ROOM_DEPTH / 2 - 0.06);

  const bbLeft = MeshBuilder.CreateBox('bbLeft', { width: 0.12, height: 0.4, depth: ROOM_DEPTH }, scene);
  bbLeft.material = baseboardMat;
  bbLeft.position = new Vector3(-ROOM_WIDTH / 2 + 0.06, 0.2, 0);

  const bbRight = MeshBuilder.CreateBox('bbRight', { width: 0.12, height: 0.4, depth: ROOM_DEPTH }, scene);
  bbRight.material = baseboardMat;
  bbRight.position = new Vector3(ROOM_WIDTH / 2 - 0.06, 0.2, 0);

  // Ceiling (subtle)
  const ceiling = MeshBuilder.CreateGround('ceiling', { width: ROOM_WIDTH, height: ROOM_DEPTH }, scene);
  const ceilMat = new StandardMaterial('ceilMat', scene);
  ceilMat.diffuseColor = new Color3(0.92, 0.9, 0.87);
  ceiling.material = ceilMat;
  ceiling.position.y = ROOM_HEIGHT;
  ceiling.rotation.x = Math.PI;

  // -- Lighting --

  // Main directional light (simulates ceiling fixture / window light)
  const mainLight = new DirectionalLight('mainLight', new Vector3(-0.5, -1, 0.3), scene);
  mainLight.position = new Vector3(8, ROOM_HEIGHT - 1, -5);
  mainLight.intensity = 1.2;
  mainLight.diffuse = new Color3(1.0, 0.95, 0.88);

  // Shadow generator
  const shadowGen = new ShadowGenerator(2048, mainLight);
  shadowGen.useBlurExponentialShadowMap = true;
  shadowGen.blurKernel = 16;
  shadowGen.setDarkness(0.3);

  // Hemisphere light for ambient fill
  const hemiLight = new HemisphericLight('hemiLight', new Vector3(0, 1, 0), scene);
  hemiLight.intensity = 0.5;
  hemiLight.diffuse = new Color3(0.95, 0.92, 0.85);
  hemiLight.groundColor = new Color3(0.3, 0.25, 0.2);

  // Warm point light (like a table lamp)
  const lampLight = new PointLight('lampLight', new Vector3(-10, 5, 8), scene);
  lampLight.intensity = 0.4;
  lampLight.diffuse = new Color3(1.0, 0.85, 0.6);

  // Scene ambient
  scene.ambientColor = new Color3(0.15, 0.13, 0.1);
  scene.clearColor = new Color4(0.15, 0.13, 0.1, 1);
  scene.fogMode = 0; // Disable fog for indoor scene
  scene.environmentIntensity = 0.3;

  return shadowGen;
}

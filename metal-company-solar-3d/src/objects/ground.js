import * as THREE from "three";
import { createGrassMaterial } from "../materials/proceduralMaterials.js";

export function createGround() {
  const group = new THREE.Group();
  group.name = "Ground";

  // Toka (grass procedurale)
  const groundGeo = new THREE.PlaneGeometry(200, 200);
  const groundMat = createGrassMaterial();

  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.name = "GrassGround";
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;

  group.add(ground);
  return group;
}

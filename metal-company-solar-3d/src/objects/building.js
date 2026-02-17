import * as THREE from "three";
import { createWallMaterial } from "../materials/proceduralMaterials.js";

export function createBuilding() {
  const group = new THREE.Group();
  group.name = "Building";

  // Trupi i ndërtesës (mur industrial me teksturë)
  const bodyGeo = new THREE.BoxGeometry(22, 8, 14);
  const bodyMat = createWallMaterial();
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.set(15, 4, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Çatia
  const roofGeo = new THREE.BoxGeometry(23, 0.6, 15);
  const roofMat = new THREE.MeshStandardMaterial({
    color: "#555555",
    roughness: 0.9,
    metalness: 0.2,
  });
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.name = "Roof";
  roof.position.set(15, 8.3, 0);
  roof.castShadow = true;
  roof.receiveShadow = true;
  group.add(roof);

  // Derë industriale
  const doorGeo = new THREE.BoxGeometry(4, 4, 0.2);
  const doorMat = new THREE.MeshStandardMaterial({
    color: "#2f3b52",
    roughness: 0.6,
    metalness: 0.3,
  });
  const door = new THREE.Mesh(doorGeo, doorMat);
  door.position.set(15, 2, 7.2);
  door.castShadow = true;
  group.add(door);

  return { building: group, roof };
}

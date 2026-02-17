import * as THREE from "three";
import { createAsphaltMaterial } from "../materials/proceduralMaterials.js";

export function createParking() {
  const group = new THREE.Group();
  group.name = "Parking";

  // --- ASPHALT ---
  const asphaltGeo = new THREE.PlaneGeometry(70, 40, 1, 1);
  const asphaltMat = createAsphaltMaterial();

  const asphalt = new THREE.Mesh(asphaltGeo, asphaltMat);
  asphalt.name = "Asphalt";
  asphalt.rotation.x = -Math.PI / 2;
  asphalt.position.set(-10, 0.01, 10);
  asphalt.receiveShadow = true;
  asphalt.castShadow = false;
  group.add(asphalt);

  // --- PARKING LINES ---
  const lineMat = new THREE.MeshStandardMaterial({
    color: "#f5f5f5",
    roughness: 0.6,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const lineGeo = new THREE.PlaneGeometry(0.12, 5);

  const startX = -38;
  const startZ = -6;
  const gap = 3.0;

  for (let i = 0; i < 10; i++) {
    const line = new THREE.Mesh(lineGeo, lineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(startX + i * gap, 0.015, startZ + 16);
    line.receiveShadow = true;
    group.add(line);
  }

  return group;
}

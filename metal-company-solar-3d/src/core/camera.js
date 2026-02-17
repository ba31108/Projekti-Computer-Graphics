import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export function createCamera(canvas) {
  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    500
  );

  // Pozicion fillestar i kamerës (shumë i mirë për industrial site)
  camera.position.set(22, 14, 22);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;

  // Ku shikon kamera (qendra e skenës)
  controls.target.set(0, 4, 0);

  // Limitet për user experience (mos futet nën tokë)
  controls.minDistance = 8;
  controls.maxDistance = 120;
  controls.maxPolarAngle = Math.PI / 2.05;

  return { camera, controls };
}

import * as THREE from "three";

export function createScene() {
  const scene = new THREE.Scene();

  // Default placeholder (do kontrollohet nga main.js)
  const baseColor = new THREE.Color(0x000000);

  scene.background = baseColor.clone();

  // Fog për thellësi industriale
  scene.fog = new THREE.Fog(baseColor.clone(), 60, 180);

  // (Optional future upgrade)
  // scene.environment = null; // për HDRI më vonë

  return scene;
}

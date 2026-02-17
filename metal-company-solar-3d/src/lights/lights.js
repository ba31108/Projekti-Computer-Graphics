import * as THREE from "three";

export function createLights() {
  const group = new THREE.Group();
  group.name = "Lights";

  /* ------------------------
     AMBIENT (very soft fill)
  -------------------------*/
  const ambient = new THREE.AmbientLight(0xffffff, 0.12);
  ambient.name = "Ambient";
  group.add(ambient);

  /* ------------------------
     HEMISPHERE (real sky bounce)
  -------------------------*/
  const hemi = new THREE.HemisphereLight(
    0xbfdfff,   // sky color
    0x2f2f2f,   // ground bounce (neutral dark grey)
    0.22       // lower intensity for realism
  );
  hemi.name = "Hemisphere";
  group.add(hemi);

  /* ------------------------
     SUN (Main directional light)
  -------------------------*/
  const sun = new THREE.DirectionalLight(0xffffff, 3.5);
  sun.name = "Sun";

  sun.position.set(40, 50, 25);
  sun.castShadow = true;

  /* -------- SHADOW QUALITY -------- */
  sun.shadow.mapSize.set(2048, 2048);

  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 200;

  const shadowSize = 70;
  sun.shadow.camera.left = -shadowSize;
  sun.shadow.camera.right = shadowSize;
  sun.shadow.camera.top = shadowSize;
  sun.shadow.camera.bottom = -shadowSize;

  /* -------- SHADOW FIX -------- */
  sun.shadow.radius = 4;        // softer shadows
  sun.shadow.bias = -0.00015;   // remove acne

  group.add(sun);

  return { group, sun, ambient };
}

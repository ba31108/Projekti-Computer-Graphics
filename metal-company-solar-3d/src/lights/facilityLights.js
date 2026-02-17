import * as THREE from "three";

export function createFacilityLights(building) {
  const group = new THREE.Group();
  group.name = "FacilityLights";

  // Material i “llambës” (vetëm për pamje)
  const bulbMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    emissive: "#ffffff",
    emissiveIntensity: 1.5,
  });

  const bulbGeo = new THREE.SphereGeometry(0.15, 16, 16);

  function addSpot({ x, y, z, targetX, targetY, targetZ }) {
    // llamba (objekt i vogël)
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(x, y, z);
    group.add(bulb);

    // drita
    const light = new THREE.SpotLight(0xffffff, 0, 40, Math.PI / 6, 0.4, 2);

    light.position.set(x, y, z);
    light.angle = Math.PI / 7;
    light.penumbra = 0.35;
    light.decay = 2;
    light.distance = 30;

    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);

    // target
    const target = new THREE.Object3D();
    target.position.set(targetX, targetY, targetZ);
    building.add(target);
    light.target = target;

    group.add(light);

    return light;
  }

  // 3 drita te dera / fasada
  const lights = [];

  lights.push(
    addSpot({
      x: 15,
      y: 7.8,
      z: 7.6,
      targetX: 15,
      targetY: 1.5,
      targetZ: 6.5,
    })
  );

  lights.push(
    addSpot({
      x: 21,
      y: 7.6,
      z: 5.0,
      targetX: 18,
      targetY: 1.2,
      targetZ: 2.5,
    })
  );

  lights.push(
    addSpot({
      x: 9,
      y: 7.6,
      z: 5.0,
      targetX: 12,
      targetY: 1.2,
      targetZ: 2.5,
    })
  );

  group.visible = true;

  return { group, lights };
}

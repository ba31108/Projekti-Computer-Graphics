import * as THREE from "three";

export function createFence() {
  const group = new THREE.Group();
  group.name = "Fence";

  const fenceMat = new THREE.MeshStandardMaterial({
    color: "#9aa0a6",
    metalness: 0.8,
    roughness: 0.35,
  });

  const postGeo = new THREE.CylinderGeometry(0.07, 0.07, 2.2, 10);
  const railGeo = new THREE.BoxGeometry(20, 0.08, 0.08);

  // 4 anë rrethimi (rektangël)
  const sizeX = 90;
  const sizeZ = 70;
  const y = 1.1;

  // Shtylla corners
  const corners = [
    [-sizeX / 2, y, -sizeZ / 2],
    [ sizeX / 2, y, -sizeZ / 2],
    [ sizeX / 2, y,  sizeZ / 2],
    [-sizeX / 2, y,  sizeZ / 2],
  ];

  corners.forEach((p, idx) => {
    const post = new THREE.Mesh(postGeo, fenceMat);
    post.position.set(p[0], p[1], p[2]);
    post.castShadow = true;
    group.add(post);
  });

  // Rails (sipër)
  const rail1 = new THREE.Mesh(railGeo, fenceMat);
  rail1.position.set(0, 2.0, -sizeZ / 2);
  rail1.scale.x = sizeX / 20;
  rail1.castShadow = true;
  group.add(rail1);

  const rail2 = new THREE.Mesh(railGeo, fenceMat);
  rail2.position.set(0, 2.0, sizeZ / 2);
  rail2.scale.x = sizeX / 20;
  rail2.castShadow = true;
  group.add(rail2);

  const rail3 = new THREE.Mesh(railGeo, fenceMat);
  rail3.position.set(-sizeX / 2, 2.0, 0);
  rail3.rotation.y = Math.PI / 2;
  rail3.scale.x = sizeZ / 20;
  rail3.castShadow = true;
  group.add(rail3);

  const rail4 = new THREE.Mesh(railGeo, fenceMat);
  rail4.position.set(sizeX / 2, 2.0, 0);
  rail4.rotation.y = Math.PI / 2;
  rail4.scale.x = sizeZ / 20;
  rail4.castShadow = true;
  group.add(rail4);

  return group;
}

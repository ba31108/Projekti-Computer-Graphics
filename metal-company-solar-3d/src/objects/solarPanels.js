import * as THREE from "three";

export function createSolarPanels(roof) {
  const panelGroup = new THREE.Group();
  panelGroup.name = "SolarPanels";

  const panelMat = new THREE.MeshPhysicalMaterial({
  color: "#0f2438",
  metalness: 0.2,
  roughness: 0.15,

  // "glass-like" finish
  clearcoat: 1.0,
  clearcoatRoughness: 0.05,

  // pak reflektim/ndjesi xhami
  transmission: 0.08,
  ior: 1.45,
  thickness: 0.2,

  emissive: "#071427",
  emissiveIntensity: 0.12,
});


  const panelGeo = new THREE.BoxGeometry(3.2, 0.12, 1.8);

  const rows = 3;
  const cols = 4;
  const gap = 0.4;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const panel = new THREE.Mesh(panelGeo, panelMat);
      panel.castShadow = true;
      panel.userData.type = "solarPanel";


      panel.position.set(
        -((cols - 1) * (3.2 + gap)) / 2 + c * (3.2 + gap),
        0.12,
        -((rows - 1) * (1.8 + gap)) / 2 + r * (1.8 + gap)
      );

      panelGroup.add(panel);
      const frame = new THREE.Mesh(
  new THREE.BoxGeometry(3.25, 0.16, 1.85),
  new THREE.MeshStandardMaterial({ color: "#2b2b2b", metalness: 0.7, roughness: 0.35 })
);
frame.position.copy(panel.position);
frame.position.y -= 0.03;
frame.castShadow = true;
panelGroup.add(frame);

    }
  }

  // HIERARKI: panelet bëhen fëmijë të çatisë
  roof.add(panelGroup);

  // Kënd i lehtë (realist)
  panelGroup.rotation.x = -Math.PI / 18;

  return panelGroup;
}

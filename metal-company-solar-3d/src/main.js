// src/main.js
import "./style.css";

import * as THREE from "three";
import GUI from "lil-gui";

import { createRenderer } from "./core/renderer.js";
import { createScene } from "./scene/scene.js";
import { createCamera } from "./core/camera.js";
import { setupResize } from "./core/resize.js";

import { createLights } from "./lights/lights.js";
import { createFacilityLights } from "./lights/facilityLights.js";

import { createGround } from "./objects/ground.js";
import { createParking } from "./objects/parking.js";
import { createFence } from "./objects/fence.js";
import { createBuilding } from "./objects/building.js";
import { createSolarPanels } from "./objects/solarPanels.js";

// Canvas
const canvas = document.querySelector("#webgl");

// Core
const renderer = createRenderer(canvas);
const scene = createScene();
const { camera, controls } = createCamera(canvas);
setupResize(renderer, camera);

// HUD + Info Panel
const hudEl = document.querySelector("#hud");
const infoEl = document.querySelector("#infoPanel");

// Lights
const { group: lights, sun, ambient } = createLights();
scene.add(lights);

// Objects
scene.add(createGround());
scene.add(createParking());
scene.add(createFence());

// Building + Roof
const { building, roof } = createBuilding();
scene.add(building);

// Solar panels
const solarGroup = createSolarPanels(roof);

// Facility lights
const { group: facilityGroup, lights: facilityLights } =
  createFacilityLights(building);
scene.add(facilityGroup);

// GUI
const gui = new GUI();
gui.title("Controls");

const params = {
  timeOfDay: 0.25, // 0=mesnatë, 0.25=agim, 0.5=drekë, 0.75=perëndim
  nightLights: false,      // override manual
  facilityLights: false,   // manual on/off
  autoSun: true,
  sunSpeed: 0.03,
};

gui.add(params, "timeOfDay", 0, 1, 0.001).name("Time of Day");
gui.add(params, "nightLights").name("Night Mode");
gui.add(params, "facilityLights").name("Facility Lights");
gui.add(params, "autoSun").name("Auto Sun");
gui.add(params, "sunSpeed", 0.005, 0.15, 0.001).name("Sun Speed");
gui.add({ resetTime: () => (params.timeOfDay = 0.25) }, "resetTime").name("Reset Time");

// --- Raycasting ---
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let solarEnabled = true;
let infoOpen = false;

// panel normal (lokal)
const panelNormalLocal = new THREE.Vector3(0, 1, 0);

// reuse objects
const skyColor = new THREE.Color();
const tmpQuat = new THREE.Quaternion();
const tmpVec = new THREE.Vector3();
const sunDir = new THREE.Vector3();

function openSolarPanelInfo() {
  if (!infoEl) return;

  infoOpen = true;
  infoEl.style.display = "block";

  infoEl.innerHTML = `
    <b>Solar System</b><br/>
    Status: <b id="solarStatus">${solarEnabled ? "ON" : "OFF"}</b><br/>
    Output: <b id="solarKW">0.00 kW</b><br/>
    <button id="toggleSolarBtn">${solarEnabled ? "Turn OFF" : "Turn ON"}</button>
  `;

  const btn = document.querySelector("#toggleSolarBtn");
  if (btn) {
    btn.onclick = () => {
      solarEnabled = !solarEnabled;

      const st = document.querySelector("#solarStatus");
      const btn2 = document.querySelector("#toggleSolarBtn");
      if (st) st.textContent = solarEnabled ? "ON" : "OFF";
      if (btn2) btn2.textContent = solarEnabled ? "Turn OFF" : "Turn ON";
    };
  }
}

function closeInfo() {
  infoOpen = false;
  if (infoEl) infoEl.style.display = "none";
}

window.addEventListener("pointerdown", (e) => {
  const rect = renderer.domElement.getBoundingClientRect();

  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObjects(solarGroup.children, true);
  const hitPanel = hits.find((h) => h.object?.userData?.type === "solarPanel");

  if (hitPanel) openSolarPanelInfo();
  else closeInfo();
});

// Animate
const clock = new THREE.Clock();

function animate() {
  const dt = clock.getDelta();

  // Auto Sun
  if (params.autoSun) {
    params.timeOfDay = (params.timeOfDay + dt * params.sunSpeed) % 1;
  }

  // ✅ ORBIT e saktë: 0=mesnatë, 0.25=agim, 0.5=drekë, 0.75=perëndim
  const angle = params.timeOfDay * Math.PI * 2 - Math.PI / 2;

  // dielli në orbitë
  sun.position.set(
    Math.cos(angle) * 50,
    Math.sin(angle) * 50,
    Math.sin(angle) * 30
  );

  // ✅ sunHeight 0..1 (agim/perëndim më të buta)
  const rawHeight = sun.position.y / 50; // -1..1
  const sunHeight = THREE.MathUtils.smoothstep(rawHeight, -0.15, 0.85); // 0..1

  // ✅ a është natë realisht?
  const isNightBySun = rawHeight <= 0.02;
  const isNight = params.nightLights ? true : isNightBySun;

  // Facility lights
  const shouldTurnOn = isNight || params.facilityLights;
  facilityLights.forEach((l) => (l.intensity = shouldTurnOn ? 6 : 0));

  // Day / Night look
  if (isNight) {
    sun.intensity = 0.08;
    ambient.intensity = 0.22;

    skyColor.set("#07101f");
    scene.background = skyColor;
    scene.fog.color.copy(skyColor);

    sun.color.set("#ffffff");
  } else {
    // intensitetet (nuk bie shumë poshtë)
    const minAmbient = 0.30;
    const minSun = 0.65;

    sun.intensity = Math.max(minSun, 0.75 + sunHeight * 1.15);
    ambient.intensity = Math.max(minAmbient, 0.22 + sunHeight * 0.22);

    // dielli (warm -> white)
    const hue = THREE.MathUtils.lerp(0.09, 0.12, sunHeight); // më neutral
    const sat = THREE.MathUtils.lerp(0.55, 0.12, sunHeight);
    const lig = THREE.MathUtils.lerp(0.58, 0.98, sunHeight);
    sun.color.setHSL(hue, sat, lig);

    // qielli (pak warm në agim, blu në drekë) - JO kafe
    const hueStart = 0.56; // blu/vjollcë e lehtë
    const hueMid = 0.60;   // blu
    skyColor.setHSL(
      THREE.MathUtils.lerp(hueStart, hueMid, sunHeight),
      THREE.MathUtils.lerp(0.55, 0.40, sunHeight),
      THREE.MathUtils.lerp(0.35, 0.78, sunHeight)
    );

    scene.background = skyColor;
    scene.fog.color.copy(skyColor);
  }

  // --- Solar simulation ---
  sunDir.copy(sun.position).normalize();

  // normal i paneleve (me rotation reale)
  solarGroup.getWorldQuaternion(tmpQuat);
  tmpVec.copy(panelNormalLocal).applyQuaternion(tmpQuat).normalize();

  const incidence = Math.max(0, tmpVec.dot(sunDir)); // 0..1

  // pak difuzion (edhe kur nuk është perfekt)
  const diffuseFactor = 0.10;
  const effectiveIncidence = THREE.MathUtils.clamp(
    incidence + diffuseFactor * sunHeight,
    0,
    1
  );

  const maxKW = 18;
  const efficiency = 0.82;

  let solarKW = 0;
  if (solarEnabled && !isNight) {
    const baseIrradiance = 0.03; // minimum shumë i vogël
    const heightFactor = sunHeight * (1 - baseIrradiance) + baseIrradiance;
    solarKW = maxKW * heightFactor * effectiveIncidence * efficiency;
  }

  // HUD
  if (hudEl) {
    hudEl.innerHTML = `
      <b>Metal Company Facility</b><br/>
      TimeOfDay: ${params.timeOfDay.toFixed(3)} ${params.autoSun ? "(auto)" : ""}<br/>
      Mode: ${isNight ? "Night" : "Day"}<br/>
      Facility Lights: ${shouldTurnOn ? "ON" : "OFF"}<br/>
      Solar: ${solarEnabled ? "ON" : "OFF"}<br/>
      Solar Output: <b>${solarKW.toFixed(2)} kW</b>
    `;
  }

  // InfoPanel update
  if (infoOpen) {
    const kwEl = document.querySelector("#solarKW");
    if (kwEl) kwEl.textContent = `${solarKW.toFixed(2)} kW`;
  }

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

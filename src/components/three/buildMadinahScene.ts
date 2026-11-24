import * as THREE from 'three';
import { createContactShadowTexture, createMarbleCourtyardTexture } from './threeUtils';
import type { BuiltSceneResult } from './buildMakkahScene';

export function buildMadinahScene(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean,
): BuiltSceneResult {
  const disposables: Array<{ dispose: () => void }> = [];
  const hotspotAnchors: THREE.Object3D[] = [];
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // Purposeful luminous, peaceful morning atmosphere distinct from Makkah
  scene.background = new THREE.Color('#E6DFD2');
  scene.fog = new THREE.FogExp2('#E6DFD2', 0.0125);

  // Serene sunlit morning warm/cool lighting rig
  const hemiLight = new THREE.HemisphereLight('#F7FBFF', '#C2B194', 1.15);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#FFF1D2', 1.75);
  sunLight.position.set(22, 32, 18);
  if (!isSoftwareGl) {
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 80;
    const d = 26;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
  }
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight('#CCE0D5', 0.52);
  fillLight.position.set(-18, 12, -16);
  scene.add(fillLight);

  // Materials
  const plazaTex = createMarbleCourtyardTexture(
    '#EFE9DC',
    'rgba(165, 148, 120, 0.24)',
    'rgba(45, 95, 68, 0.2)',
    false,
    maxAniso,
  );
  plazaTex.map.repeat.set(4, 4);
  plazaTex.bumpMap.repeat.set(4, 4);
  disposables.push(plazaTex.map, plazaTex.bumpMap);

  const plazaMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: plazaTex.map,
    bumpMap: plazaTex.bumpMap,
    bumpScale: 0.02,
    roughness: 0.34,
    metalness: 0.04,
  });

  const warmLimestoneMat = new THREE.MeshStandardMaterial({
    color: '#E7DAC2',
    roughness: 0.68,
    metalness: 0.05,
  });

  const sandstoneTrimMat = new THREE.MeshStandardMaterial({
    color: '#CDB793',
    roughness: 0.58,
    metalness: 0.1,
  });

  const greenDomeMat = new THREE.MeshPhysicalMaterial({
    color: '#1E543B',
    roughness: 0.36,
    metalness: 0.12,
    clearcoat: 0.25,
  });

  const canopyFabricMat = new THREE.MeshStandardMaterial({
    color: '#F6F1E7',
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const bronzeGoldMat = new THREE.MeshStandardMaterial({
    color: '#B8975A',
    roughness: 0.26,
    metalness: 0.85,
  });

  const shadowTex = createContactShadowTexture();
  disposables.push(shadowTex);
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.32,
  });

  disposables.push(
    plazaMat,
    warmLimestoneMat,
    sandstoneTrimMat,
    greenDomeMat,
    canopyFabricMat,
    bronzeGoldMat,
    contactShadowMat,
  );

  // Expansive sunlit courtyard plane (extends smoothly into horizon fog)
  const plazaGeo = new THREE.CircleGeometry(95, 48);
  const plaza = new THREE.Mesh(plazaGeo, plazaMat);
  plaza.rotation.x = -Math.PI / 2;
  plaza.receiveShadow = !isSoftwareGl;
  scene.add(plaza);
  disposables.push(plazaGeo);

  // --- COMPOSITE MASJID AN-NABAWI SANCTUARY HALL & KUBBE-I HADRA ---
  const sanctuaryGroup = new THREE.Group();
  sanctuaryGroup.position.set(1.5, 0, -4.5);

  // 1. Stepped marble plinth
  const plinthGeo = new THREE.BoxGeometry(19.5, 0.55, 12.6);
  const plinth = new THREE.Mesh(plinthGeo, sandstoneTrimMat);
  plinth.position.y = 0.275;
  plinth.receiveShadow = !isSoftwareGl;
  sanctuaryGroup.add(plinth);

  // 2. Main sanctuary volume
  const hallGeo = new THREE.BoxGeometry(18.4, 5.1, 11.4);
  const hall = new THREE.Mesh(hallGeo, warmLimestoneMat);
  hall.position.y = 0.55 + 2.55;
  hall.castShadow = !isSoftwareGl;
  hall.receiveShadow = !isSoftwareGl;
  sanctuaryGroup.add(hall);

  // 3. Cornice frieze band
  const friezeGeo = new THREE.BoxGeometry(18.8, 0.45, 11.8);
  const frieze = new THREE.Mesh(friezeGeo, sandstoneTrimMat);
  frieze.position.y = 5.75;
  sanctuaryGroup.add(frieze);

  // 4. Sculpted front arcade colonnade along +Z facade
  const frontColGeo = new THREE.CylinderGeometry(0.24, 0.28, 4.4, 12);
  for (let i = -3; i <= 3; i++) {
    const col = new THREE.Mesh(frontColGeo, sandstoneTrimMat);
    col.position.set(i * 2.5, 2.75, 5.95);
    col.castShadow = !isSoftwareGl;
    sanctuaryGroup.add(col);
  }

  // 5. Kubbe-i Hadra (Green Dome) sculpted via LatheGeometry (authentic pointed profile)
  const domePoints: THREE.Vector2[] = [
    new THREE.Vector2(2.45, 0),
    new THREE.Vector2(2.45, 0.65),
    new THREE.Vector2(2.35, 1.3),
    new THREE.Vector2(2.05, 2.05),
    new THREE.Vector2(1.48, 2.8),
    new THREE.Vector2(0.76, 3.45),
    new THREE.Vector2(0.18, 3.92),
    new THREE.Vector2(0.02, 4.15),
  ];
  const greenDomeGeo = new THREE.LatheGeometry(domePoints, 32);
  const greenDome = new THREE.Mesh(greenDomeGeo, greenDomeMat);
  greenDome.position.set(1.7, 6.2, 2.0);
  greenDome.castShadow = !isSoftwareGl;
  sanctuaryGroup.add(greenDome);

  // 6. Octagonal Dome Drum Base
  const drumGeo = new THREE.CylinderGeometry(2.62, 2.72, 0.82, 16);
  const drum = new THREE.Mesh(drumGeo, warmLimestoneMat);
  drum.position.set(1.7, 5.95, 2.0);
  sanctuaryGroup.add(drum);

  // 7. Gold Finial atop Green Dome
  const finialStemGeo = new THREE.CylinderGeometry(0.05, 0.08, 1.0, 8);
  const finialStem = new THREE.Mesh(finialStemGeo, bronzeGoldMat);
  finialStem.position.set(1.7, 10.65, 2.0);
  sanctuaryGroup.add(finialStem);

  const finialRingGeo = new THREE.TorusGeometry(0.24, 0.05, 8, 18);
  const finialRing = new THREE.Mesh(finialRingGeo, bronzeGoldMat);
  finialRing.position.set(1.7, 11.2, 2.0);
  sanctuaryGroup.add(finialRing);

  // Secondary smaller courtyard dome
  const smallDomeGeo = new THREE.SphereGeometry(1.15, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const smallDome = new THREE.Mesh(smallDomeGeo, sandstoneTrimMat);
  smallDome.position.set(-4.6, 5.95, 1.4);
  sanctuaryGroup.add(smallDome);

  disposables.push(
    plinthGeo,
    hallGeo,
    friezeGeo,
    frontColGeo,
    greenDomeGeo,
    drumGeo,
    finialStemGeo,
    finialRingGeo,
    smallDomeGeo,
  );
  scene.add(sanctuaryGroup);

  // --- COMPOSITE COURTYARD SHADE UMBRELLAS (6 Flanked Sculptural Ivory Canopies) ---
  const umbrellaCoords: Array<[number, number]> = [
    [-10.2, 6.2],
    [-4.2, 6.2],
    [9.2, 6.2],
    [-10.2, 12.2],
    [-4.2, 12.2],
    [9.2, 12.2],
  ];

  const umbBaseGeo = new THREE.CylinderGeometry(0.42, 0.56, 0.85, 8);
  const umbShaftGeo = new THREE.CylinderGeometry(0.2, 0.28, 3.9, 12);
  const umbCanopyGeo = new THREE.ConeGeometry(2.95, 1.15, 4);
  const umbCapGeo = new THREE.CylinderGeometry(0.18, 0.4, 0.35, 8);
  const umbRimEdgeGeo = new THREE.BoxGeometry(4.2, 0.08, 0.12);
  const umbShadowGeo = new THREE.PlaneGeometry(5.2, 5.2);
  disposables.push(umbBaseGeo, umbShaftGeo, umbCanopyGeo, umbCapGeo, umbRimEdgeGeo, umbShadowGeo);

  umbrellaCoords.forEach(([ux, uz]) => {
    const uGroup = new THREE.Group();
    uGroup.position.set(ux, 0, uz);

    const shadow = new THREE.Mesh(umbShadowGeo, contactShadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.025;
    uGroup.add(shadow);

    const base = new THREE.Mesh(umbBaseGeo, sandstoneTrimMat);
    base.position.y = 0.425;
    uGroup.add(base);

    const shaft = new THREE.Mesh(umbShaftGeo, warmLimestoneMat);
    shaft.position.y = 2.45;
    shaft.castShadow = !isSoftwareGl;
    uGroup.add(shaft);

    // Sculpted white-ivory umbrella canopy (visible white fabric roof)
    const canopy = new THREE.Mesh(umbCanopyGeo, canopyFabricMat);
    canopy.position.y = 4.95;
    canopy.rotation.y = Math.PI / 4;
    canopy.castShadow = !isSoftwareGl;
    uGroup.add(canopy);

    // Subtle antique gold crown cap
    const cap = new THREE.Mesh(umbCapGeo, bronzeGoldMat);
    cap.position.y = 5.6;
    uGroup.add(cap);

    // Thin perimeter gold edge trim (4 slender rails, never covering white canopy)
    const half = 2.08;
    const edgeY = 4.38;
    const e1 = new THREE.Mesh(umbRimEdgeGeo, bronzeGoldMat);
    e1.position.set(0, edgeY, half);
    const e2 = new THREE.Mesh(umbRimEdgeGeo, bronzeGoldMat);
    e2.position.set(0, edgeY, -half);
    const e3 = new THREE.Mesh(umbRimEdgeGeo, bronzeGoldMat);
    e3.rotation.y = Math.PI / 2;
    e3.position.set(half, edgeY, 0);
    const e4 = new THREE.Mesh(umbRimEdgeGeo, bronzeGoldMat);
    e4.rotation.y = Math.PI / 2;
    e4.position.set(-half, edgeY, 0);
    uGroup.add(e1, e2, e3, e4);

    scene.add(uGroup);
  });

  // --- 4 SLENDER MADINAH MINARETS ---
  const minaretPositions: Array<[number, number]> = [
    [-11.5, -10.5],
    [13.5, -10.5],
    [-12.5, 2.2],
    [14.2, 2.2],
  ];
  const minBaseGeo = new THREE.BoxGeometry(1.75, 4.8, 1.75);
  const minShaftGeo = new THREE.CylinderGeometry(0.54, 0.7, 9.6, 12);
  const minBalcGeo = new THREE.CylinderGeometry(1.02, 0.72, 0.42, 12);
  const minTopGeo = new THREE.ConeGeometry(0.46, 2.8, 12);
  disposables.push(minBaseGeo, minShaftGeo, minBalcGeo, minTopGeo);

  minaretPositions.forEach(([mx, mz]) => {
    const mGroup = new THREE.Group();
    mGroup.position.set(mx, 0, mz);

    const mBase = new THREE.Mesh(minBaseGeo, sandstoneTrimMat);
    mBase.position.y = 2.4;
    mGroup.add(mBase);

    const mShaft = new THREE.Mesh(minShaftGeo, warmLimestoneMat);
    mShaft.position.y = 9.4;
    mGroup.add(mShaft);

    const mBalc1 = new THREE.Mesh(minBalcGeo, bronzeGoldMat);
    mBalc1.position.y = 9.8;
    mGroup.add(mBalc1);

    const mBalc2 = new THREE.Mesh(minBalcGeo, bronzeGoldMat);
    mBalc2.position.y = 13.0;
    mGroup.add(mBalc2);

    const mTop = new THREE.Mesh(minTopGeo, bronzeGoldMat);
    mTop.position.y = 15.6;
    mGroup.add(mTop);

    scene.add(mGroup);
  });

  // Hotspot markers
  const beaconGeo = new THREE.OctahedronGeometry(0.24, 0);
  const beaconMat = new THREE.MeshStandardMaterial({
    color: '#1E543B',
    emissive: '#B8975A',
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.75,
  });
  disposables.push(beaconGeo, beaconMat);

  const anchorCoords: Array<[number, number, number]> = [
    [3.2, 9.6, -2.5],
    [0.5, 3.4, -2.0],
    [-6.5, 6.8, 5.5],
    [-11.5, 11.8, -10.5],
  ];

  anchorCoords.forEach(([x, y, z], idx) => {
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(x, y, z);
    beacon.userData.viewpointIndex = idx;
    beacon.layers.enable(1);
    scene.add(beacon);
    hotspotAnchors.push(beacon);
  });

  return { disposables, hotspotAnchors };
}

import * as THREE from 'three';
import {
  createContactShadowTexture,
  createKiswahTexture,
  createMarbleCourtyardTexture,
} from './threeUtils';

export interface BuiltSceneResult {
  disposables: Array<{ dispose: () => void }>;
  hotspotAnchors: THREE.Object3D[];
}

export function buildMakkahScene(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean,
): BuiltSceneResult {
  const disposables: Array<{ dispose: () => void }> = [];
  const hotspotAnchors: THREE.Object3D[] = [];
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // Deep obsidian twilight atmosphere
  scene.background = new THREE.Color('#0C0A08');
  scene.fog = new THREE.FogExp2('#0C0A08', 0.0145);

  // Balanced 3-point warm/cool studio & architectural lighting rig
  const hemiLight = new THREE.HemisphereLight('#8CA4C8', '#2A1D13', 0.72);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#FFE2B0', 1.65);
  keyLight.position.set(18, 28, 16);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 75;
    const d = 24;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#D7C5A5', 0.55);
  rimLight.position.set(-20, 14, -18);
  scene.add(rimLight);

  // Subtle sanctuary glow accents (capped <= 4)
  const warmAccent1 = new THREE.PointLight('#E5BC73', 28, 30, 1.8);
  warmAccent1.position.set(8, 6.5, 8);
  scene.add(warmAccent1);

  const warmAccent2 = new THREE.PointLight('#D4AA63', 20, 28, 1.8);
  warmAccent2.position.set(-9, 6.5, -8);
  scene.add(warmAccent2);

  // Materials
  const courtyardTex = createMarbleCourtyardTexture(
    '#DDD4C4',
    'rgba(120, 104, 84, 0.24)',
    'rgba(184, 151, 90, 0.35)',
    true,
    maxAniso,
  );
  courtyardTex.map.repeat.set(1, 1);
  courtyardTex.bumpMap.repeat.set(1, 1);
  disposables.push(courtyardTex.map, courtyardTex.bumpMap);

  const courtyardMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: courtyardTex.map,
    bumpMap: courtyardTex.bumpMap,
    bumpScale: 0.03,
    roughness: 0.28,
    metalness: 0.05,
  });

  const outerDesertMat = new THREE.MeshStandardMaterial({
    color: '#191410',
    roughness: 0.92,
    metalness: 0.02,
  });

  const sandstoneMat = new THREE.MeshStandardMaterial({
    color: '#D7C5A5',
    roughness: 0.72,
    metalness: 0.06,
  });

  const warmMarbleMat = new THREE.MeshStandardMaterial({
    color: '#EAE2D3',
    roughness: 0.32,
    metalness: 0.08,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: '#C7A258',
    roughness: 0.24,
    metalness: 0.88,
  });

  const silverMat = new THREE.MeshStandardMaterial({
    color: '#D5D8DC',
    roughness: 0.22,
    metalness: 0.9,
  });

  const kiswahTex = createKiswahTexture(maxAniso);
  disposables.push(kiswahTex.map, kiswahTex.roughnessMap);

  const kiswahMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: kiswahTex.map,
    roughnessMap: kiswahTex.roughnessMap,
    roughness: 0.86,
    metalness: 0.22,
  });

  const shadowTex = createContactShadowTexture();
  disposables.push(shadowTex);
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.48,
  });

  disposables.push(
    courtyardMat,
    outerDesertMat,
    sandstoneMat,
    warmMarbleMat,
    goldMat,
    silverMat,
    kiswahMat,
    contactShadowMat,
  );

  // Extended dark terrain horizon (prevents floating box in void)
  const outerGroundGeo = new THREE.CircleGeometry(95, 48);
  const outerGround = new THREE.Mesh(outerGroundGeo, outerDesertMat);
  outerGround.rotation.x = -Math.PI / 2;
  outerGround.position.y = -0.04;
  scene.add(outerGround);
  disposables.push(outerGroundGeo);

  // Metaf marble circular courtyard (monumental open scale)
  const metafGeo = new THREE.CylinderGeometry(28.5, 29.0, 0.06, 64);
  const metafMesh = new THREE.Mesh(metafGeo, courtyardMat);
  metafMesh.position.y = -0.01;
  metafMesh.receiveShadow = !isSoftwareGl;
  scene.add(metafMesh);
  disposables.push(metafGeo);

  // Concentric thin brass tawaf guidance rings (offset +0.028 to prevent Z-fighting)
  const guideRingGeo = new THREE.RingGeometry(9.2, 9.35, 64);
  const guideRing = new THREE.Mesh(guideRingGeo, goldMat);
  guideRing.rotation.x = -Math.PI / 2;
  guideRing.position.y = 0.028;
  scene.add(guideRing);
  disposables.push(guideRingGeo);

  const outerRingGeo = new THREE.RingGeometry(15.4, 15.52, 64);
  const outerRing = new THREE.Mesh(outerRingGeo, goldMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.028;
  scene.add(outerRing);
  disposables.push(outerRingGeo);

  // --- COMPOSITE KAABA ARCHITECTURAL MODEL (THREE.Group, 8 distinct parts) ---
  const kaabaGroup = new THREE.Group();

  // 1. Contact shadow grounded beneath Kaaba
  const kaabaShadowGeo = new THREE.PlaneGeometry(8.8, 8.8);
  const kaabaShadow = new THREE.Mesh(kaabaShadowGeo, contactShadowMat);
  kaabaShadow.rotation.x = -Math.PI / 2;
  kaabaShadow.position.y = 0.025;
  kaabaGroup.add(kaabaShadow);
  disposables.push(kaabaShadowGeo);

  // 2. Stepped Marble Shadhirwan base
  const baseGeo = new THREE.BoxGeometry(5.1, 0.36, 4.65);
  const baseMesh = new THREE.Mesh(baseGeo, warmMarbleMat);
  baseMesh.position.y = 0.18;
  baseMesh.receiveShadow = !isSoftwareGl;
  baseMesh.castShadow = !isSoftwareGl;
  kaabaGroup.add(baseMesh);
  disposables.push(baseGeo);

  // 3. Main Kiswah-clad sanctuary body
  const bodyGeo = new THREE.BoxGeometry(4.6, 5.6, 4.2);
  const bodyMesh = new THREE.Mesh(bodyGeo, kiswahMat);
  bodyMesh.position.y = 0.36 + 2.8;
  bodyMesh.castShadow = !isSoftwareGl;
  bodyMesh.receiveShadow = !isSoftwareGl;
  kaabaGroup.add(bodyMesh);
  disposables.push(bodyGeo);

  // 4. Roof parapet & marble top
  const parapetGeo = new THREE.BoxGeometry(4.74, 0.22, 4.34);
  const parapetMesh = new THREE.Mesh(parapetGeo, warmMarbleMat);
  parapetMesh.position.y = 6.02;
  kaabaGroup.add(parapetMesh);
  disposables.push(parapetGeo);

  // 5. Bab al-Kaaba (Gold Door frame & recessed panel on +X/+Z eastern facade)
  const doorFrameGeo = new THREE.BoxGeometry(0.14, 1.95, 1.12);
  const doorFrame = new THREE.Mesh(doorFrameGeo, goldMat);
  doorFrame.position.set(2.34, 2.35, 0.72);
  kaabaGroup.add(doorFrame);
  disposables.push(doorFrameGeo);

  const doorPanelGeo = new THREE.BoxGeometry(0.18, 1.72, 0.88);
  const doorPanel = new THREE.Mesh(doorPanelGeo, goldMat);
  doorPanel.position.set(2.35, 2.35, 0.72);
  kaabaGroup.add(doorPanel);
  disposables.push(doorPanelGeo);

  // 6. Hajar al-Aswad silver framing corner detail (+X, +Z corner)
  const cornerFrameGeo = new THREE.TorusGeometry(0.24, 0.06, 12, 24);
  const cornerFrame = new THREE.Mesh(cornerFrameGeo, silverMat);
  cornerFrame.position.set(2.34, 1.55, 2.12);
  cornerFrame.rotation.y = Math.PI / 4;
  kaabaGroup.add(cornerFrame);
  disposables.push(cornerFrameGeo);

  // 7. Mizab al-Rahmah (Gold rain spout on northwest face toward Hijr Ismail)
  const mizabGeo = new THREE.BoxGeometry(0.26, 0.16, 0.9);
  const mizab = new THREE.Mesh(mizabGeo, goldMat);
  mizab.position.set(-1.1, 5.88, -2.35);
  kaabaGroup.add(mizab);
  disposables.push(mizabGeo);

  scene.add(kaabaGroup);

  // --- COMPOSITE HIJR ISMAIL (HATIM) CURVED MARBLE WALL ---
  const hijrGroup = new THREE.Group();
  const arcSegments = 18;
  const arcRadius = 3.25;
  const segGeo = new THREE.BoxGeometry(0.42, 0.92, 0.56);
  const capGeo = new THREE.BoxGeometry(0.48, 0.1, 0.62);
  disposables.push(segGeo, capGeo);

  for (let i = 0; i <= arcSegments; i++) {
    const t = i / arcSegments;
    const angle = Math.PI * 0.8 + t * Math.PI * 0.9;
    const x = -2.2 + Math.cos(angle) * arcRadius;
    const z = -2.2 + Math.sin(angle) * arcRadius;

    const wallPiece = new THREE.Mesh(segGeo, warmMarbleMat);
    wallPiece.position.set(x, 0.46, z);
    wallPiece.rotation.y = -angle;
    wallPiece.castShadow = !isSoftwareGl;
    hijrGroup.add(wallPiece);

    const capPiece = new THREE.Mesh(capGeo, sandstoneMat);
    capPiece.position.set(x, 0.96, z);
    capPiece.rotation.y = -angle;
    hijrGroup.add(capPiece);
  }
  scene.add(hijrGroup);

  // --- COMPOSITE MAQAM IBRAHIM PAVILION (4 parts) ---
  const maqamGroup = new THREE.Group();
  maqamGroup.position.set(5.4, 0, 0.8);

  const maqamBaseGeo = new THREE.CylinderGeometry(0.85, 1.05, 0.35, 8);
  const maqamBase = new THREE.Mesh(maqamBaseGeo, warmMarbleMat);
  maqamBase.position.y = 0.175;
  maqamGroup.add(maqamBase);

  const maqamColumnGeo = new THREE.CylinderGeometry(0.46, 0.52, 1.45, 8);
  const maqamColumn = new THREE.Mesh(maqamColumnGeo, goldMat);
  maqamColumn.position.y = 1.05;
  maqamColumn.castShadow = !isSoftwareGl;
  maqamGroup.add(maqamColumn);

  const maqamDomeGeo = new THREE.SphereGeometry(0.5, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const maqamDome = new THREE.Mesh(maqamDomeGeo, goldMat);
  maqamDome.position.y = 1.78;
  maqamGroup.add(maqamDome);

  const maqamFinialGeo = new THREE.ConeGeometry(0.08, 0.35, 8);
  const maqamFinial = new THREE.Mesh(maqamFinialGeo, goldMat);
  maqamFinial.position.y = 2.4;
  maqamGroup.add(maqamFinial);

  disposables.push(maqamBaseGeo, maqamColumnGeo, maqamDomeGeo, maqamFinialGeo);
  scene.add(maqamGroup);

  // --- INSTANCED COLONNADE ARCADES & DOME PAVILIONS (Wide Open Perimeter) ---
  const colRadius = 26.5;
  const colCount = 44;
  const pillarGeo = new THREE.CylinderGeometry(0.32, 0.38, 5.4, 12);
  const pillarInst = new THREE.InstancedMesh(pillarGeo, sandstoneMat, colCount);

  const domeGeo = new THREE.SphereGeometry(1.15, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  const domeInst = new THREE.InstancedMesh(domeGeo, warmMarbleMat, colCount);

  const archBeamGeo = new THREE.BoxGeometry(3.85, 0.65, 1.05);
  const archBeamInst = new THREE.InstancedMesh(archBeamGeo, sandstoneMat, colCount);

  const dummy = new THREE.Object3D();
  for (let i = 0; i < colCount; i++) {
    const angle = (i / colCount) * Math.PI * 2;
    const x = Math.cos(angle) * colRadius;
    const z = Math.sin(angle) * colRadius;

    dummy.position.set(x, 2.7, z);
    dummy.rotation.set(0, -angle, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    pillarInst.setMatrixAt(i, dummy.matrix);

    const midAngle = angle + Math.PI / colCount;
    const mx = Math.cos(midAngle) * (colRadius + 0.45);
    const mz = Math.sin(midAngle) * (colRadius + 0.45);

    dummy.position.set(mx, 5.65, mz);
    dummy.rotation.set(0, -midAngle + Math.PI / 2, 0);
    dummy.updateMatrix();
    archBeamInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(mx, 5.95, mz);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    domeInst.setMatrixAt(i, dummy.matrix);
  }
  pillarInst.computeBoundingSphere();
  archBeamInst.computeBoundingSphere();
  domeInst.computeBoundingSphere();

  scene.add(pillarInst, archBeamInst, domeInst);
  disposables.push(pillarGeo, archBeamGeo, domeGeo);

  // --- 4 COMPOSITE MINARETS FRAMING THE SKYLINE ---
  const minaretPositions: Array<[number, number]> = [
    [21.5, 21.5],
    [-21.5, 21.5],
    [-21.5, -21.5],
    [21.5, -21.5],
  ];
  const mBaseGeo = new THREE.BoxGeometry(2.1, 5.2, 2.1);
  const mShaftGeo = new THREE.CylinderGeometry(0.68, 0.85, 8.8, 12);
  const mBalconyGeo = new THREE.CylinderGeometry(1.15, 0.88, 0.45, 12);
  const mSpireGeo = new THREE.ConeGeometry(0.55, 2.6, 12);
  disposables.push(mBaseGeo, mShaftGeo, mBalconyGeo, mSpireGeo);

  minaretPositions.forEach(([mx, mz]) => {
    const mGroup = new THREE.Group();
    mGroup.position.set(mx, 0, mz);

    const mBase = new THREE.Mesh(mBaseGeo, sandstoneMat);
    mBase.position.y = 2.6;
    mGroup.add(mBase);

    const mShaft = new THREE.Mesh(mShaftGeo, warmMarbleMat);
    mShaft.position.y = 9.4;
    mGroup.add(mShaft);

    const mBalcony = new THREE.Mesh(mBalconyGeo, goldMat);
    mBalcony.position.y = 11.2;
    mGroup.add(mBalcony);

    const mSpire = new THREE.Mesh(mSpireGeo, goldMat);
    mSpire.position.y = 15.0;
    mGroup.add(mSpire);

    scene.add(mGroup);
  });

  // Subtle architectural beacon markers for hotspots
  const beaconGeo = new THREE.OctahedronGeometry(0.22, 0);
  const beaconMat = new THREE.MeshStandardMaterial({
    color: '#E7C883',
    emissive: '#B8975A',
    emissiveIntensity: 0.6,
    roughness: 0.2,
    metalness: 0.8,
  });
  disposables.push(beaconGeo, beaconMat);

  const anchorCoords: Array<[number, number, number]> = [
    [0, 6.6, 0],
    [2.6, 2.6, 2.6],
    [5.4, 3.0, 0.8],
    [-3.8, 2.5, -3.8],
    [-12.5, 7.2, -12.5],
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

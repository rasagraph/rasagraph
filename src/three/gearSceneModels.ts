import * as THREE from 'three';
import { GearItemId } from '../data/gearData';

export interface GearModelRig {
  group: THREE.Group;
  highlightRing: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  restPosition: THREE.Vector3;
  materialsToHighlight: THREE.MeshStandardMaterial[];
}

export interface CameraBagRig {
  root: THREE.Group;
  lidPivot: THREE.Group;
  gearRigs: Record<GearItemId, GearModelRig>;
  clickableMeshes: THREE.Object3D[];
  dispose: () => void;
}

function createRoundedRectShape(width: number, depth: number, radius: number): THREE.Shape {
  const w = width / 2;
  const d = depth / 2;
  const r = Math.min(radius, w * 0.45, d * 0.45);
  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -d);
  shape.lineTo(w - r, -d);
  shape.quadraticCurveTo(w, -d, w, -d + r);
  shape.lineTo(w, d - r);
  shape.quadraticCurveTo(w, d, w - r, d);
  shape.lineTo(-w + r, d);
  shape.quadraticCurveTo(-w, d, -w, d - r);
  shape.lineTo(-w, -d + r);
  shape.quadraticCurveTo(-w, -d, -w + r, -d);
  return shape;
}

function createCorduraTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 4) {
    for (let x = 0; x < 256; x += 4) {
      const checker = ((x + y) / 4) % 2 === 0;
      ctx.fillStyle = checker ? '#222227' : '#121216';
      ctx.fillRect(x, y, 3, 2);
      ctx.fillStyle = checker ? '#151519' : '#26262c';
      ctx.fillRect(x, y + 2, 2, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createRibbedRubberTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#111114';
  ctx.fillRect(0, 0, 256, 64);

  for (let x = 0; x < 256; x += 6) {
    ctx.fillStyle = '#26262b';
    ctx.fillRect(x, 0, 3, 64);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(x + 3, 0, 3, 64);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createBagEmblemTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, 512, 160);

  ctx.strokeStyle = 'rgba(255,255,255,0.42)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 144);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 52px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RASAGRAPH', 256, 70);

  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '600 20px monospace';
  ctx.fillText('CANON RS10 · FIELD KIT', 256, 118);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 256, 36, 256, 256, 245);
  grad.addColorStop(0, 'rgba(0,0,0,0.78)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.34)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFloorGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(255,255,255,0.065)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function tagInteractive(obj: THREE.Object3D, tag: string, list: THREE.Object3D[]) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.userData.gearTarget = tag;
      child.castShadow = true;
      child.receiveShadow = true;
      list.push(child);
    }
  });
}

export function buildCameraBagScene(
  maxAnisotropy: number,
  isSoftwareGl: boolean,
): CameraBagRig {
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const clickableMeshes: THREE.Object3D[] = [];
  const root = new THREE.Group();

  // Shared procedural textures
  const corduraTex = track(createCorduraTexture(maxAnisotropy));
  const rubberTex = track(createRibbedRubberTexture(maxAnisotropy));
  const emblemTex = track(createBagEmblemTexture(maxAnisotropy));

  // Shared studio materials
  const corduraMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x202227,
      map: corduraTex,
      roughness: 0.88,
      metalness: 0.06,
    }),
  );
  const trimMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x0e0f12,
      roughness: 0.55,
      metalness: 0.25,
    }),
  );
  const dividerMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x3f4148,
      roughness: 0.94,
      metalness: 0.02,
    }),
  );
  const interiorFloorMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x2c2e34,
      roughness: 0.95,
      metalness: 0.02,
    }),
  );
  const brushedMetalMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      roughness: 0.22,
      metalness: 0.92,
      anisotropy: 0.65,
    }),
  );
  const gunmetalMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1a1b1f,
      roughness: 0.42,
      metalness: 0.68,
    }),
  );
  const gripRubberMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x141417,
      map: rubberTex,
      roughness: 0.9,
      metalness: 0.05,
    }),
  );
  const opticGlassMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x0a1c2e,
      metalness: 0.05,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.62,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 0.94,
    }),
  );
  const crestMat = track(
    new THREE.MeshStandardMaterial({
      map: emblemTex,
      roughness: 0.45,
      metalness: 0.2,
    }),
  );

  // =========================================================================
  // 1. CAMERA BAG BASE & DIVIDERS (4+ parts, grounded at y = 0)
  // =========================================================================
  const bagBodyGroup = new THREE.Group();

  // Rubberized bottom feet (sit at y = 0)
  const footGeo = track(new THREE.CylinderGeometry(0.14, 0.16, 0.06, 16));
  const footOffsets: [number, number][] = [
    [-1.42, -0.78],
    [1.42, -0.78],
    [-1.42, 0.78],
    [1.42, 0.78],
  ];
  footOffsets.forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, trimMat);
    foot.position.set(fx, 0.03, fz);
    bagBodyGroup.add(foot);
  });

  // Outer lower shell (hollowed perimeter walls so interior compartments read sharply)
  const basePlateGeo = track(
    new THREE.ExtrudeGeometry(createRoundedRectShape(3.38, 2.02, 0.22), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    }),
  );
  basePlateGeo.rotateX(Math.PI / 2);
  const basePlate = new THREE.Mesh(basePlateGeo, corduraMat);
  basePlate.position.set(0, 0.22, 0);
  bagBodyGroup.add(basePlate);

  // Perimeter walls around interior bay
  const wallBackGeo = track(new THREE.BoxGeometry(3.32, 0.66, 0.14));
  const wallSideGeo = track(new THREE.BoxGeometry(0.14, 0.66, 1.94));
  const backWall = new THREE.Mesh(wallBackGeo, corduraMat);
  backWall.position.set(0, 0.55, -0.94);
  const frontWall = new THREE.Mesh(wallBackGeo, corduraMat);
  frontWall.position.set(0, 0.55, 0.94);
  const leftWall = new THREE.Mesh(wallSideGeo, corduraMat);
  leftWall.position.set(-1.62, 0.55, 0);
  const rightWall = new THREE.Mesh(wallSideGeo, corduraMat);
  rightWall.position.set(1.62, 0.55, 0);
  bagBodyGroup.add(backWall, frontWall, leftWall, rightWall);

  // Interior felt floor pad
  const floorPadGeo = track(new THREE.BoxGeometry(3.12, 0.04, 1.76));
  const floorPad = new THREE.Mesh(floorPadGeo, interiorFloorMat);
  floorPad.position.set(0, 0.24, 0);
  bagBodyGroup.add(floorPad);

  // Interior Velcro Padded Dividers
  const longDivGeo = track(new THREE.BoxGeometry(0.08, 0.52, 1.72));
  const shortDivGeo = track(new THREE.BoxGeometry(0.92, 0.48, 0.07));
  const divLeft = new THREE.Mesh(longDivGeo, dividerMat);
  divLeft.position.set(-0.52, 0.5, 0);
  const divRight = new THREE.Mesh(longDivGeo, dividerMat);
  divRight.position.set(0.56, 0.5, 0);
  const divLeftCross = new THREE.Mesh(shortDivGeo, dividerMat);
  divLeftCross.position.set(-1.04, 0.48, -0.18);
  const divRightCross = new THREE.Mesh(shortDivGeo, dividerMat);
  divRightCross.position.set(1.06, 0.48, 0.1);
  bagBodyGroup.add(divLeft, divRight, divLeftCross, divRightCross);

  // Side D-ring strap anchors
  const ringGeo = track(new THREE.TorusGeometry(0.11, 0.025, 10, 24));
  [-1.71, 1.71].forEach((sx) => {
    const dRing = new THREE.Mesh(ringGeo, brushedMetalMat);
    dRing.rotation.y = Math.PI / 2;
    dRing.position.set(sx, 0.65, 0);
    bagBodyGroup.add(dRing);
  });

  tagInteractive(bagBodyGroup, 'bag', clickableMeshes);
  root.add(bagBodyGroup);

  // =========================================================================
  // 2. HINGED TOP LID (pivots cleanly open around back hinge z = -0.98)
  // =========================================================================
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.88, -0.96);

  const lidShellGeo = track(
    new THREE.ExtrudeGeometry(createRoundedRectShape(3.38, 2.02, 0.22), {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 3,
    }),
  );
  lidShellGeo.rotateX(Math.PI / 2);
  const lidMesh = new THREE.Mesh(lidShellGeo, corduraMat);
  lidMesh.position.set(0, 0.25, 0.96);
  lidPivot.add(lidMesh);

  // Top zipper trim band + metallic pulls
  const zipperBandGeo = track(new THREE.BoxGeometry(3.44, 0.06, 2.08));
  const zipperBand = new THREE.Mesh(zipperBandGeo, trimMat);
  zipperBand.position.set(0, 0.01, 0.96);
  lidPivot.add(zipperBand);

  const zipPullGeo = track(new THREE.BoxGeometry(0.12, 0.04, 0.2));
  [-0.22, 0.22].forEach((zx) => {
    const pull = new THREE.Mesh(zipPullGeo, brushedMetalMat);
    pull.position.set(zx, 0.01, 2.02);
    lidPivot.add(pull);
  });

  // Top handle (curved TubeGeometry arch)
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.48, 0.31, 0.96),
    new THREE.Vector3(-0.34, 0.5, 0.96),
    new THREE.Vector3(0, 0.54, 0.96),
    new THREE.Vector3(0.34, 0.5, 0.96),
    new THREE.Vector3(0.48, 0.31, 0.96),
  ]);
  const handleGeo = track(new THREE.TubeGeometry(handleCurve, 20, 0.06, 12, false));
  const handleMesh = new THREE.Mesh(handleGeo, trimMat);
  lidPivot.add(handleMesh);

  // Crest emblem plate on top lid
  const crestGeo = track(new THREE.PlaneGeometry(1.45, 0.45));
  const crestMesh = new THREE.Mesh(crestGeo, crestMat);
  crestMesh.rotation.x = -Math.PI / 2;
  crestMesh.position.set(0, 0.305, 1.38);
  lidPivot.add(crestMesh);

  tagInteractive(lidPivot, 'bag', clickableMeshes);
  root.add(lidPivot);

  // =========================================================================
  // 3. COMPOSITE GEAR MODELS INSIDE COMPARTMENTS
  // =========================================================================
  const gearRigs = {} as Record<GearItemId, GearModelRig>;

  function createHighlightRing(x: number, z: number, radius: number) {
    const ringGeo = track(new THREE.RingGeometry(radius * 0.85, radius, 40));
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      }),
    );
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(x, 0.268, z);
    root.add(ring);
    return ring;
  }

  // --- A. Canon RS10 Camera Body ---
  {
    const id: GearItemId = 'canon-rs10';
    const restPos = new THREE.Vector3(-1.05, 0.43, 0.32);
    const bodyGroup = new THREE.Group();
    bodyGroup.position.copy(restPos);

    const chassisMat = track(gunmetalMat.clone());
    // Ergonomic sculpted body + grip silhouette
    const bodyShape = createRoundedRectShape(0.82, 0.32, 0.06);
    const bodyGeo = track(
      new THREE.ExtrudeGeometry(bodyShape, {
        depth: 0.44,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 2,
      }),
    );
    bodyGeo.rotateX(Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, chassisMat);
    bodyMesh.position.y = 0.22;
    bodyGroup.add(bodyMesh);

    // Sculpted hand grip protrusion
    const gripGeo = track(new THREE.CylinderGeometry(0.14, 0.15, 0.44, 18));
    const gripMesh = new THREE.Mesh(gripGeo, gripRubberMat);
    gripMesh.position.set(0.32, 0.0, 0.14);
    bodyGroup.add(gripMesh);

    // EVF Viewfinder hump + silver hot shoe
    const evfGeo = track(new THREE.BoxGeometry(0.3, 0.14, 0.3));
    const evfMesh = new THREE.Mesh(evfGeo, chassisMat);
    evfMesh.position.set(-0.04, 0.29, -0.02);
    bodyGroup.add(evfMesh);

    const hotShoeGeo = track(new THREE.BoxGeometry(0.16, 0.02, 0.16));
    const hotShoe = new THREE.Mesh(hotShoeGeo, brushedMetalMat);
    hotShoe.position.set(-0.04, 0.37, -0.02);
    bodyGroup.add(hotShoe);

    // Mode dial & shutter button
    const dialGeo = track(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 20));
    const modeDial = new THREE.Mesh(dialGeo, gunmetalMat);
    modeDial.position.set(0.22, 0.26, -0.02);
    const shutterBtn = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.045, 0.045, 0.035, 16)),
      brushedMetalMat,
    );
    shutterBtn.position.set(0.32, 0.24, 0.15);
    shutterBtn.rotation.x = 0.25;
    bodyGroup.add(modeDial, shutterBtn);

    // Silver RF Lens Mount Flange + Red dot + Sensor glass
    const mountRing = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.21, 0.025, 12, 32)),
      brushedMetalMat,
    );
    mountRing.position.set(-0.04, 0.01, 0.18);
    const sensorPlane = new THREE.Mesh(
      track(new THREE.CircleGeometry(0.18, 24)),
      opticGlassMat,
    );
    sensorPlane.position.set(-0.04, 0.01, 0.175);
    const redDotMat = track(
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 }),
    );
    const redDot = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.018, 10, 10)),
      redDotMat,
    );
    redDot.position.set(-0.04, 0.22, 0.19);
    bodyGroup.add(mountRing, sensorPlane, redDot);

    // Rear LCD screen
    const lcdMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x090b10,
        roughness: 0.1,
        metalness: 0.3,
      }),
    );
    const lcd = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.54, 0.32, 0.02)),
      lcdMat,
    );
    lcd.position.set(-0.06, -0.01, -0.185);
    bodyGroup.add(lcd);

    bodyGroup.rotation.y = 0.28;
    tagInteractive(bodyGroup, id, clickableMeshes);
    root.add(bodyGroup);

    gearRigs[id] = {
      group: bodyGroup,
      highlightRing: createHighlightRing(restPos.x, restPos.z, 0.48),
      restPosition: restPos,
      materialsToHighlight: [chassisMat],
    };
  }

  // Helper to assemble realistic multi-part optical lenses
  function createLensAssembly(opts: {
    id: GearItemId;
    pos: [number, number, number];
    rot: [number, number, number];
    barrelColor: number;
    accentColor: number;
    length: number;
    radius: number;
    hasTripodCollar?: boolean;
    hasPetalHood?: boolean;
  }) {
    const restPos = new THREE.Vector3(...opts.pos);
    const lensGroup = new THREE.Group();
    lensGroup.position.copy(restPos);

    const barrelMat = track(
      new THREE.MeshStandardMaterial({
        color: opts.barrelColor,
        roughness: 0.42,
        metalness: 0.55,
      }),
    );
    const accentMat = track(
      new THREE.MeshStandardMaterial({
        color: opts.accentColor,
        roughness: 0.24,
        metalness: 0.82,
      }),
    );

    // Stepped Lathe barrel profile (horizontal after rotateX)
    const r = opts.radius;
    const L = opts.length;
    const profile = [
      new THREE.Vector2(r * 0.72, -L * 0.5),
      new THREE.Vector2(r * 0.85, -L * 0.46),
      new THREE.Vector2(r * 0.88, -L * 0.25),
      new THREE.Vector2(r * 0.96, -L * 0.1),
      new THREE.Vector2(r * 1.0, L * 0.32),
      new THREE.Vector2(r * 1.04, L * 0.48),
      new THREE.Vector2(r * 0.88, L * 0.5),
    ];
    const barrelGeo = track(new THREE.LatheGeometry(profile, 32));
    barrelGeo.rotateX(Math.PI / 2);
    const barrelMesh = new THREE.Mesh(barrelGeo, barrelMat);
    lensGroup.add(barrelMesh);

    // Ribbed zoom rubber grip sleeve
    const zoomRingGeo = track(
      new THREE.CylinderGeometry(r * 1.02, r * 1.02, L * 0.34, 32, 1, true),
    );
    zoomRingGeo.rotateX(Math.PI / 2);
    const zoomRing = new THREE.Mesh(zoomRingGeo, gripRubberMat);
    zoomRing.position.z = L * 0.08;
    lensGroup.add(zoomRing);

    // Signature brand collar ring (Tamron luminous silver/gold or Canon control ring)
    const accentRingGeo = track(
      new THREE.CylinderGeometry(r * 0.93, r * 0.93, L * 0.06, 32),
    );
    accentRingGeo.rotateX(Math.PI / 2);
    const accentRing = new THREE.Mesh(accentRingGeo, accentMat);
    accentRing.position.z = -L * 0.34;
    lensGroup.add(accentRing);

    // Rear bayonet silver mount plate
    const rearMountGeo = track(
      new THREE.CylinderGeometry(r * 0.78, r * 0.78, 0.04, 28),
    );
    rearMountGeo.rotateX(Math.PI / 2);
    const rearMount = new THREE.Mesh(rearMountGeo, brushedMetalMat);
    rearMount.position.z = -L * 0.5;
    lensGroup.add(rearMount);

    // Multi-coated front optic element
    const glassGeo = track(
      new THREE.SphereGeometry(r * 0.84, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.35),
    );
    glassGeo.rotateX(Math.PI / 2);
    glassGeo.scale(1, 1, 0.35);
    const frontGlass = new THREE.Mesh(glassGeo, opticGlassMat);
    frontGlass.position.z = L * 0.45;
    lensGroup.add(frontGlass);

    // Optional Tripod Collar & Foot (for Tamron 70-200mm f/2.8 G2)
    if (opts.hasTripodCollar) {
      const collarGeo = track(
        new THREE.CylinderGeometry(r * 0.98, r * 0.98, 0.14, 28),
      );
      collarGeo.rotateX(Math.PI / 2);
      const collar = new THREE.Mesh(collarGeo, gunmetalMat);
      collar.position.z = -L * 0.22;
      const footPost = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.12, 0.16, 0.14)),
        gunmetalMat,
      );
      footPost.position.set(0, -r * 1.05, -L * 0.22);
      const footPlate = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.16, 0.05, 0.34)),
        brushedMetalMat,
      );
      footPlate.position.set(0, -r * 1.15, -L * 0.24);
      lensGroup.add(collar, footPost, footPlate);
    }

    // Optional front hood rim
    if (opts.hasPetalHood) {
      const hoodGeo = track(
        new THREE.CylinderGeometry(r * 1.07, r * 1.03, 0.2, 32, 1, true),
      );
      hoodGeo.rotateX(Math.PI / 2);
      const hood = new THREE.Mesh(hoodGeo, trimMat);
      hood.position.z = L * 0.56;
      lensGroup.add(hood);
    }

    lensGroup.rotation.set(...opts.rot);
    tagInteractive(lensGroup, opts.id, clickableMeshes);
    root.add(lensGroup);

    gearRigs[opts.id] = {
      group: lensGroup,
      highlightRing: createHighlightRing(restPos.x, restPos.z, Math.max(r * 1.8, 0.36)),
      restPosition: restPos,
      materialsToHighlight: [barrelMat, accentMat],
    };
  }

  // --- B. Canon RF-S 18-45mm Original Kit Lens ---
  createLensAssembly({
    id: 'canon-kit-18-45',
    pos: [-1.05, 0.45, -0.56],
    rot: [Math.PI / 2, 0, 0],
    barrelColor: 0x1b1c20,
    accentColor: 0xe4e4e7,
    length: 0.44,
    radius: 0.23,
  });

  // --- C. Tamron SP 70-200mm f/2.8 Di VC USD G2 (Center Hero Telephoto) ---
  createLensAssembly({
    id: 'tamron-70-200',
    pos: [0.02, 0.52, -0.02],
    rot: [0.04, 0, 0],
    barrelColor: 0x17181c,
    accentColor: 0xd6c396, // Luminous champagne-gold Tamron ring
    length: 1.24,
    radius: 0.29,
    hasTripodCollar: true,
    hasPetalHood: true,
  });

  // --- D. Tamron 28-75mm f/2.8 Di III G2 ---
  createLensAssembly({
    id: 'tamron-28-75',
    pos: [1.05, 0.5, -0.38],
    rot: [Math.PI / 2 - 0.18, 0, 0],
    barrelColor: 0x1b1c22,
    accentColor: 0xd6c396,
    length: 0.74,
    radius: 0.25,
    hasPetalHood: true,
  });

  // --- E. Canon RF 50mm f/1.8 STM ---
  createLensAssembly({
    id: 'canon-50-18',
    pos: [1.05, 0.43, 0.5],
    rot: [Math.PI / 2, 0, 0],
    barrelColor: 0x18191d,
    accentColor: 0xc0c4cc,
    length: 0.36,
    radius: 0.22,
  });

  return {
    root,
    lidPivot,
    gearRigs,
    clickableMeshes,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

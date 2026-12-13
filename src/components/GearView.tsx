import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  PackageOpen,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { GearItemId, STUDIO_GEAR_ITEMS } from '../data/gearData';
import { UI_COPY } from '../i18n/translations';
import {
  buildCameraBagScene,
  createContactShadowTexture,
  createFloorGridTexture,
} from '../three/gearSceneModels';
import { Language, ShootTypeOption } from '../types/portfolio';

interface GearViewProps {
  lang: Language;
  onBookCategory: (category: ShootTypeOption) => void;
}

const OVERVIEW_CAM_POS = new THREE.Vector3(0.4, 3.65, 5.1);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0.52, 0);

// Reusable math helpers outside render loop
const _pointerNdc = new THREE.Vector2();
const _desiredCamPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function GearView({ lang, onBookCategory }: GearViewProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedGearId, setSelectedGearId] = useState<GearItemId | null>(null);
  const [hoveredTarget, setHoveredTarget] = useState<string | null>(null);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);

  // Synced refs so the WebGL lifecycle mounts once without tearing down on state updates
  const bagOpenRef = useRef(isBagOpen);
  const selectedGearRef = useRef<GearItemId | null>(selectedGearId);
  const cameraMoveRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: OVERVIEW_CAM_POS.clone(),
    target: OVERVIEW_TARGET.clone(),
  });
  const requestRenderRef = useRef<(() => void) | null>(null);

  const t = UI_COPY[lang].gear;
  const activeSpec = selectedGearId
    ? STUDIO_GEAR_ITEMS.find((g) => g.id === selectedGearId) ?? null
    : null;

  const focusOnTarget = (gearId: GearItemId | null, nextBagOpen: boolean) => {
    setIsBagOpen(nextBagOpen);
    setSelectedGearId(gearId);
    bagOpenRef.current = nextBagOpen;
    selectedGearRef.current = gearId;

    if (gearId && nextBagOpen) {
      const spec = STUDIO_GEAR_ITEMS.find((item) => item.id === gearId);
      if (spec) {
        cameraMoveRef.current = {
          active: true,
          pos: new THREE.Vector3(...spec.focusOffset),
          target: new THREE.Vector3(
            spec.bayPosition[0],
            spec.bayPosition[1] + 0.52,
            spec.bayPosition[2],
          ),
        };
      }
    } else {
      cameraMoveRef.current = {
        active: true,
        pos: OVERVIEW_CAM_POS.clone(),
        target: OVERVIEW_TARGET.clone(),
      };
    }

    requestRenderRef.current?.();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfafafa);
    scene.fog = new THREE.FogExp2(0xfafafa, 0.024);

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.copy(OVERVIEW_CAM_POS);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Mandatory studio environment reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minPolarAngle = 0.22;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.minDistance = 2.9;
    controls.maxDistance = 9.5;
    controls.target.copy(OVERVIEW_TARGET);
    controls.update();

    // 3-Point Studio Lighting + Contact Floor tuned for white cyclorama
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd4d4d8, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 2.2);
    keyLight.position.set(4.5, 6.8, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    const d = 4.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef6ff, 1.25);
    rimLight.position.set(-4.5, 4.2, -4.5);
    scene.add(rimLight);

    const inspectSpot = new THREE.SpotLight(0xffffff, 0, 12, Math.PI / 5, 0.55, 1.4);
    inspectSpot.position.set(0, 5.2, 1.2);
    scene.add(inspectSpot);
    scene.add(inspectSpot.target);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffffff, 2.2, 5.5, 2.2);
      softbox.position.set(0, 4.8, 2.4);
      softbox.lookAt(0, 0.4, 0);
      scene.add(softbox);
    }

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Studio grid plinth floor
    const floorTex = createFloorGridTexture(maxAnisotropy);
    const floorGeo = new THREE.PlaneGeometry(36, 36);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.88,
      metalness: 0.08,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Radial contact shadow beneath bag (y = 0.015 avoids z-fighting)
    const contactTex = createContactShadowTexture();
    const contactGeo = new THREE.PlaneGeometry(5.6, 4.0);
    contactGeo.rotateX(-Math.PI / 2);
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const contactPlane = new THREE.Mesh(contactGeo, contactMat);
    contactPlane.position.y = 0.015;
    scene.add(contactPlane);

    // Composite 3D Camera Suitcase + Canon R10 + Sigma & Canon Lenses
    const bagRig = buildCameraBagScene(maxAnisotropy, isSoftwareGl, () => {
      requestRenderRef.current?.();
    });
    scene.add(bagRig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting & Pointer Tracking
    const raycaster = new THREE.Raycaster();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverTime = 0;

    // Animation loop state (coalesced on-demand rendering)
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTickMs = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepAnimations(dt: number): boolean {
      let needsAnotherFrame = false;

      // 1. Bag lid hinge angle
      const targetLidRot = bagOpenRef.current ? -Math.PI * 0.62 : 0;
      const nextLidRot = THREE.MathUtils.damp(
        bagRig.lidPivot.rotation.x,
        targetLidRot,
        7.5,
        dt,
      );
      if (Math.abs(nextLidRot - targetLidRot) > 0.002) needsAnotherFrame = true;
      bagRig.lidPivot.rotation.x = nextLidRot;

      // 2. Highlighted gear elevation & ring opacity
      const activeId = selectedGearRef.current;
      (Object.keys(bagRig.gearRigs) as GearItemId[]).forEach((id) => {
        const rig = bagRig.gearRigs[id];
        const isSelected = bagOpenRef.current && activeId === id;
        const targetY = isSelected ? rig.restPosition.y + 0.68 : rig.restPosition.y;
        const nextY = THREE.MathUtils.damp(rig.group.position.y, targetY, 8.5, dt);
        if (Math.abs(nextY - targetY) > 0.002) needsAnotherFrame = true;
        rig.group.position.y = nextY;

        const targetRingOp = isSelected ? 0.85 : 0;
        const nextRingOp = THREE.MathUtils.damp(
          rig.highlightRing.material.opacity,
          targetRingOp,
          8.5,
          dt,
        );
        if (Math.abs(nextRingOp - targetRingOp) > 0.005) needsAnotherFrame = true;
        rig.highlightRing.material.opacity = nextRingOp;

        const targetEmissive = isSelected ? 0.14 : 0;
        rig.materialsToHighlight.forEach((mat) => {
          const cur = mat.emissive.r;
          const next = THREE.MathUtils.damp(cur, targetEmissive, 8, dt);
          mat.emissive.setRGB(next, next, next);
        });
      });

      // 3. Dedicated highlight spotlight
      if (bagOpenRef.current && activeId) {
        const rig = bagRig.gearRigs[activeId];
        inspectSpot.intensity = THREE.MathUtils.damp(inspectSpot.intensity, 18, 8, dt);
        inspectSpot.target.position.lerp(rig.group.position, Math.min(1, dt * 10));
        inspectSpot.target.updateMatrixWorld();
      } else {
        inspectSpot.intensity = THREE.MathUtils.damp(inspectSpot.intensity, 0, 8, dt);
      }
      if (
        (bagOpenRef.current && activeId && inspectSpot.intensity < 17.5) ||
        (!activeId && inspectSpot.intensity > 0.2)
      ) {
        needsAnotherFrame = true;
      }

      // 4. Scripted camera focus glide (cancelled immediately when user orbits)
      if (cameraMoveRef.current.active) {
        _desiredCamPos.copy(cameraMoveRef.current.pos);
        _desiredTarget.copy(cameraMoveRef.current.target);

        const alpha = 1 - Math.exp(-6.5 * dt);
        camera.position.lerp(_desiredCamPos, alpha);
        controls.target.lerp(_desiredTarget, alpha);

        const distPos = camera.position.distanceTo(_desiredCamPos);
        const distTgt = controls.target.distanceTo(_desiredTarget);
        if (distPos < 0.015 && distTgt < 0.015) {
          camera.position.copy(_desiredCamPos);
          controls.target.copy(_desiredTarget);
          cameraMoveRef.current.active = false;
        } else {
          needsAnotherFrame = true;
        }
      }

      if (controls.update()) {
        needsAnotherFrame = true;
      }

      return needsAnotherFrame;
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - lastTickMs) / 1000, 0.05);
        lastTickMs = now;

        const keepGoing = stepAnimations(dt);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || keepGoing)) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;

    const handleControlChange = () => requestRender();
    const handleControlStart = () => {
      cameraMoveRef.current.active = false;
    };
    controls.addEventListener('change', handleControlChange);
    controls.addEventListener('start', handleControlStart);

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y,
      );
      if (moved > 8) return; // Ignore orbit drags

      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(bagRig.clickableMeshes, false);
      if (hits.length === 0) return;

      // Prefer gear item hit if bag is open, otherwise open bag
      const gearHit = hits.find(
        (h) => h.object.userData.gearTarget && h.object.userData.gearTarget !== 'bag',
      );
      const bagHit = hits.find((h) => h.object.userData.gearTarget === 'bag');

      if (!bagOpenRef.current) {
        focusOnTarget(null, true);
      } else if (gearHit) {
        const gid = gearHit.object.userData.gearTarget as GearItemId;
        focusOnTarget(gid, true);
      } else if (bagHit) {
        focusOnTarget(null, true);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 45) return;
      lastHoverTime = now;

      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(bagRig.clickableMeshes, false);

      if (hits.length > 0) {
        const gearHit = hits.find(
          (h) => h.object.userData.gearTarget && h.object.userData.gearTarget !== 'bag',
        );
        const target = gearHit?.object.userData.gearTarget ?? hits[0].object.userData.gearTarget;
        setHoveredTarget(target ?? null);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        setHoveredTarget(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('change', handleControlChange);
      controls.removeEventListener('start', handleControlStart);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);

      controls.dispose();
      bagRig.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      floorTex.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      contactTex.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16 space-y-6">
      {/* Header */}
      <div className="pb-6 border-b border-neutral-800 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-neutral-400">{t.kicker}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-400">{t.subtitle}</p>
        </div>
      </div>

      {/* 3D Interactive Studio Stage (White Cyclorama + Collapsible Bottom Dock) */}
      <div className="relative w-full h-[72vh] min-h-[540px] max-h-[800px] rounded-2xl overflow-hidden border border-neutral-300 bg-[#fafafa] shadow-[0_0_50px_rgba(255,255,255,0.08)]">
        {/* Isolated WebGL Mount */}
        <div ref={mountRef} className="w-full h-full" />

        {/* Minimal Top-Left Viewport Hint */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 sm:right-auto max-w-md">
          <div className="inline-flex flex-col gap-1 px-4 py-2.5 rounded-xl bg-white/95 border border-neutral-300 shadow-sm">
            <span className="font-mono text-[11px] tracking-wider uppercase text-neutral-600">
              {hoveredTarget && hoveredTarget !== 'bag'
                ? STUDIO_GEAR_ITEMS.find((g) => g.id === hoveredTarget)?.name ?? t.bagLabel
                : t.bagLabel}
            </span>
            <p className="text-xs text-neutral-900 font-medium">
              {isBagOpen ? t.openHint : t.closedHint}
            </p>
          </div>
        </div>

        {/* Collapsible Bottom Control Dock (Zero Mid-Screen Occlusion) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[94%] max-w-[940px] flex flex-col items-center">
          <button
            type="button"
            onClick={() => setControlsCollapsed((prev) => !prev)}
            className="mb-1.5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-t-lg rounded-b-sm bg-[#0A0A0A]/95 border border-neutral-700 text-[11px] font-medium text-neutral-200 hover:text-white hover:border-white cursor-pointer transition-colors"
          >
            {controlsCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.showControls}</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.hideControls}</span>
              </>
            )}
          </button>

          {!controlsCollapsed && (
            <div className="w-full rounded-2xl bg-[#0A0A0A]/95 border border-neutral-800 p-3.5 sm:p-4 space-y-3 shadow-2xl">
              {/* Row 1: Bag Open/Close + Gear Selector Tabs + Reset View */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => focusOnTarget(null, !isBagOpen)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isBagOpen
                        ? 'bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700'
                        : 'bg-white text-black hover:bg-neutral-200'
                    }`}
                  >
                    <PackageOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isBagOpen ? t.closeBagBtn : t.openBagBtn}</span>
                  </button>

                  {STUDIO_GEAR_ITEMS.map((item) => {
                    const active = isBagOpen && selectedGearId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => focusOnTarget(item.id, true)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white text-black font-semibold'
                            : 'bg-black/70 text-neutral-300 border border-neutral-800 hover:border-neutral-500 hover:text-white'
                        }`}
                      >
                        {item.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => focusOnTarget(null, isBagOpen)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-600 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.resetCamBtn}</span>
                </button>
              </div>

              {/* Row 2: Active Gear / Bag Specification Readout */}
              <div className="pt-2.5 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {activeSpec ? (
                  <>
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-[11px] tracking-wider text-neutral-400">
                          {activeSpec.brand}
                        </span>
                        <h2 className="font-display text-sm sm:text-base font-semibold text-white">
                          {activeSpec.name}
                        </h2>
                      </div>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        {activeSpec.description[lang]}
                      </p>
                      <p className="font-mono text-[11px] text-neutral-400">
                        {t.specFocal}: {activeSpec.opticsLabel[lang]} · {t.specRole}:{' '}
                        {activeSpec.roleTitle[lang]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookCategory(activeSpec.recommendedShoot)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.bookWithKit}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 w-full">
                    <div className="space-y-0.5">
                      <h2 className="font-display text-sm font-semibold text-white">
                        {t.bagLabel} — Canon R10 · Sigma EX & Canon EF Kit
                      </h2>
                      <p className="text-xs text-neutral-400">{t.bagDesc}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

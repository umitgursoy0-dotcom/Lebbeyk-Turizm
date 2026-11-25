import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Info,
  RotateCcw,
  ArrowDown,
  ArrowUpRight,
  Eye,
  X,
} from 'lucide-react';
import type { ExplorerSceneConfig } from '../../data/scenes3d';
import { detectSoftwareGl, isWebGLAvailable, loadVerifiedGlbIfConfigured } from './threeUtils';
import { buildMakkahScene } from './buildMakkahScene';
import { buildMadinahScene } from './buildMadinahScene';
import { ArchitecturalPlate } from '../ArchitecturalPlate';

interface ArchitecturalExplorer3DProps {
  config: ExplorerSceneConfig;
  returnTargetId?: string;
  returnLabel?: string;
  /** Full-bleed 100vh cinematic exhibition mode for the flagship homepage */
  cinemaMode?: boolean;
  /** Optional GSAP ScrollTrigger normalized progress (0..1) driving subtle camera choreography */
  scrollProgressRef?: MutableRefObject<number>;
  /** Optional link to dedicated historical essay page */
  dossierHref?: string;
  dossierLabel?: string;
}

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _projectVec = new THREE.Vector3();

export function ArchitecturalExplorer3D({
  config,
  returnTargetId,
  returnLabel = 'Yolculuğa Devam Et',
  cinemaMode = false,
  scrollProgressRef,
  dossierHref,
  dossierLabel,
}: ArchitecturalExplorer3DProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  // In full-screen cinemaMode, keep the reading drawer closed on arrival so 100% of the architecture shines
  const [infoOpen, setInfoOpen] = useState(!cinemaMode);
  const [webglReady, setWebglReady] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [projectedHotspots, setProjectedHotspots] = useState<
    Array<{ id: string; x: number; y: number; visible: boolean }>
  >([]);

  const activeIndexRef = useRef(0);
  const triggerViewpointRef = useRef<((index: number) => void) | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);
  const syncScrollRef = useRef<(() => void) | null>(null);

  const activeViewpoint = config.viewpoints[activeIndex] ?? config.viewpoints[0];
  const isLightScene = config.id === 'madinah';

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    if (triggerViewpointRef.current) {
      triggerViewpointRef.current(activeIndex);
    }
  }, [activeIndex]);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglReady(false);
      return;
    }
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 720;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isLightScene ? 1.06 : 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflection map on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const initialVp = config.viewpoints[0];
    const camera = new THREE.PerspectiveCamera(cinemaMode ? 40 : 44, width / height, 0.2, 220);
    camera.position.set(...initialVp.cameraPosition);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialVp.targetPosition);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minPolarAngle = 0.2;
    controls.minDistance = 6.5;
    controls.maxDistance = 42;
    controls.enablePan = false;
    // In full-screen homepage cinema mode, don't trap page wheel scrolling unless user holds Ctrl/Alt
    if (cinemaMode) {
      controls.enableZoom = false;
    }
    controls.update();

    const built =
      config.id === 'makkah'
        ? buildMakkahScene(scene, renderer, isSoftwareGl)
        : buildMadinahScene(scene, renderer, isSoftwareGl);

    // Verified licensed GLB integration hook when asset URL is configured
    if (config.glbAssetUrl) {
      const glbHolder = new THREE.Group();
      scene.add(glbHolder);
      void loadVerifiedGlbIfConfigured(config.glbAssetUrl, glbHolder).then((loaded) => {
        if (loaded) requestRender();
      });
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let transitionActive = false;
    let userTookControl = false;
    let lastScrollValue = -1;
    let lastTime = performance.now();
    let lastProjectionTime = 0;

    _targetPos.set(...initialVp.cameraPosition);
    _targetLook.set(...initialVp.targetPosition);

    // Curated orbital scroll sweep around the architectural anchor
    const baseRadius = Math.hypot(
      initialVp.cameraPosition[0] - initialVp.targetPosition[0],
      initialVp.cameraPosition[2] - initialVp.targetPosition[2],
    );
    const baseAngle = Math.atan2(
      initialVp.cameraPosition[2] - initialVp.targetPosition[2],
      initialVp.cameraPosition[0] - initialVp.targetPosition[0],
    );

    function applyScrollCamera(progress: number) {
      if (userTookControl || transitionActive) return;
      const clamped = Math.max(0, Math.min(1, progress));
      // Smooth 46-degree architectural parallax sweep as visitor scrolls through chapter
      const sweepRadians = (clamped - 0.35) * 0.78;
      const angle = baseAngle + sweepRadians;
      const radiusScale = 1 - Math.sin(clamped * Math.PI) * 0.1;
      const r = baseRadius * radiusScale;
      const y = initialVp.cameraPosition[1] + (clamped - 0.35) * (isLightScene ? 2.1 : 1.6);

      _targetPos.set(
        initialVp.targetPosition[0] + Math.cos(angle) * r,
        y,
        initialVp.targetPosition[2] + Math.sin(angle) * r,
      );
      _targetLook.set(...initialVp.targetPosition);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function updateHotspotProjections(force = false) {
      const now = performance.now();
      if (!force && now - lastProjectionTime < 120) return;
      lastProjectionTime = now;

      const w = container?.clientWidth || width;
      const h = container?.clientHeight || height;
      const next = config.viewpoints.map((vp) => {
        _projectVec.set(...vp.hotspotPosition);
        _projectVec.project(camera);
        const visible = _projectVec.z < 1 && _projectVec.z > -1;
        const x = ((_projectVec.x + 1) / 2) * w;
        const y = ((-_projectVec.y + 1) / 2) * h;
        return { id: vp.id, x, y, visible };
      });
      setProjectedHotspots(next);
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
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        const scrollVal = scrollProgressRef ? scrollProgressRef.current : -1;
        const scrollMoving =
          cinemaMode &&
          !userTookControl &&
          !transitionActive &&
          scrollVal >= 0 &&
          Math.abs(scrollVal - lastScrollValue) > 0.002;

        if (scrollMoving) {
          lastScrollValue = scrollVal;
          applyScrollCamera(scrollVal);
          if (isSoftwareGl) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
          } else {
            const f = 1 - Math.exp(-6.5 * dt);
            camera.position.lerp(_targetPos, f);
            controls.target.lerp(_targetLook, f);
          }
        } else if (transitionActive) {
          if (isSoftwareGl) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
            transitionActive = false;
          } else {
            const factor = 1 - Math.exp(-5.2 * dt);
            camera.position.lerp(_targetPos, factor);
            controls.target.lerp(_targetLook, factor);
            if (
              camera.position.distanceTo(_targetPos) < 0.08 &&
              controls.target.distanceTo(_targetLook) < 0.08
            ) {
              camera.position.copy(_targetPos);
              controls.target.copy(_targetLook);
              transitionActive = false;
            }
          }
        }

        controls.update();
        renderer.render(scene, camera);
        updateHotspotProjections(!transitionActive);

        const done = () => {
          renderBusy = false;
          if (transitionActive || renderDirty) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    // Cancel scripted/scroll camera immediately when user orbits manually
    const handleControlStart = () => {
      transitionActive = false;
      userTookControl = true;
    };
    const handleControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);

    // Scroll listener to trigger on-demand scroll choreography updates
    const handleWindowScroll = () => {
      if (!cinemaMode || userTookControl || !scrollProgressRef) return;
      if (Math.abs(scrollProgressRef.current - lastScrollValue) > 0.004) {
        requestRender();
      }
    };
    if (cinemaMode && scrollProgressRef) {
      window.addEventListener('scroll', handleWindowScroll, { passive: true });
    }

    // Raycast click on 3D beacons
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    const handlePointerClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(built.hotspotAnchors, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.viewpointIndex;
        if (typeof idx === 'number') {
          userTookControl = true;
          setActiveIndex(idx);
          setInfoOpen(true);
        }
      }
    };
    renderer.domElement.addEventListener('click', handlePointerClick);

    // WebGL context loss safety
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Expose viewpoint transitions & reset to React UI controls
    triggerViewpointRef.current = (idx: number) => {
      const vp = config.viewpoints[idx];
      if (!vp) return;
      if (idx !== 0) {
        userTookControl = true;
      }
      _targetPos.set(...vp.cameraPosition);
      _targetLook.set(...vp.targetPosition);
      transitionActive = true;
      lastTime = performance.now();
      requestRender();
    };

    resetCameraRef.current = () => {
      userTookControl = false;
      setActiveIndex(0);
      const vp = config.viewpoints[0];
      _targetPos.set(...vp.cameraPosition);
      _targetLook.set(...vp.targetPosition);
      transitionActive = true;
      lastTime = performance.now();
      requestRender();
    };

    syncScrollRef.current = () => {
      if (!userTookControl) requestRender();
    };

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth || width;
      const h = container.clientHeight || height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', handleWindowScroll);
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      renderer.domElement.removeEventListener('click', handlePointerClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      envTarget.dispose();
      built.disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [config, isLightScene, cinemaMode, scrollProgressRef]);

  const handleReturnToJourney = () => {
    if (!returnTargetId) return;
    const target = document.getElementById(returnTargetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  /* =========================================================================
     CINEMA MODE — FULL-VIEWPORT 100vh ARCHITECTURAL EXHIBITION (HOMEPAGE)
     ========================================================================= */
  if (cinemaMode) {
    return (
      <div
        data-testid={`explorer-3d-${config.id}`}
        data-active-viewpoint={activeViewpoint.id}
        className={`relative h-[100svh] min-h-[700px] w-full overflow-hidden ${
          isLightScene ? 'bg-[#E6DFD2] text-[#1C1410]' : 'bg-[#0C0A08] text-[#F3ECE0]'
        }`}
      >
        {/* 100% Edge-to-Edge Interactive WebGL Architectural Canvas */}
        {webglReady && !contextLost ? (
          <>
            <div ref={canvasMountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

            {/* Whisper-light Contextual Projected Hotspot Pins */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {config.viewpoints.map((vp, idx) => {
                const pos = projectedHotspots.find((p) => p.id === vp.id);
                if (!pos || !pos.visible) return null;
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={vp.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setInfoOpen(true);
                    }}
                    aria-label={`${vp.index}. ${vp.title} bakış açısına geç`}
                    title={`${vp.index}. ${vp.title}`}
                    style={{
                      transform: `translate(${Math.round(pos.x)}px, ${Math.round(pos.y)}px) translate(-50%, -50%)`,
                    }}
                    className={`pointer-events-auto group absolute left-0 top-0 flex items-center gap-2 border px-2.5 py-1 text-[11px] tracking-[0.06em] transition-colors ${
                      isSelected
                        ? isLightScene
                          ? 'z-10 border-[#1E543B] bg-[#1C1410] text-[#F3ECE0]'
                          : 'z-10 border-[#B8975A] bg-[#0B0A09] text-[#F3ECE0]'
                        : isLightScene
                          ? 'border-[#1C1410]/30 bg-[#F5F1E9]/92 text-[#1C1410] hover:z-10 hover:border-[#1E543B]'
                          : 'border-[#D7C5A5]/35 bg-[#120F0C]/88 text-[#D7C5A5] hover:z-10 hover:border-[#B8975A] hover:text-[#F3ECE0]'
                    }`}
                  >
                    <span className="font-mono tabular-nums text-[#B8975A]">{vp.index}</span>
                    <span
                      className={`${
                        isSelected ? 'inline' : 'hidden group-hover:inline group-focus-visible:inline'
                      } whitespace-nowrap`}
                    >
                      {vp.title.split('&')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="relative h-full w-full">
            <ArchitecturalPlate
              variant={isLightScene ? 'nabawi-dome' : 'kaaba-axis'}
              alt={`${config.title} 2D Mimari Görünüm`}
              borderless
              className="h-full w-full"
            />
          </div>
        )}

        {/* Top-Edge & Top-Left Corner Editorial Vignette (crisp title legibility without occluding center architecture) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56"
          style={{
            background: isLightScene
              ? 'linear-gradient(to bottom, rgba(230,223,210,0.95) 0%, rgba(230,223,210,0.52) 55%, rgba(230,223,210,0) 100%)'
              : 'radial-gradient(62% 110% at 12% 0%, rgba(11,10,9,0.92) 0%, rgba(11,10,9,0.55) 55%, rgba(11,10,9,0) 100%), linear-gradient(to bottom, rgba(11,10,9,0.88) 0%, rgba(11,10,9,0.38) 55%, rgba(11,10,9,0) 100%)',
          }}
        />

        {/* Floating Top-Left Architectural Chapter Title & Top-Right Quiet Controls */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 mx-auto flex max-w-[1440px] flex-col gap-5 px-6 sm:flex-row sm:items-start sm:justify-between lg:top-24 lg:px-12">
          <div className="max-w-xl">
            <p
              className={`micro-kicker ${
                isLightScene ? 'text-[#1E543B]' : 'text-[#B8975A]'
              }`}
            >
              {config.chapterLabel}
            </p>
            <h2
              className={`mt-2 display-chapter ${
                isLightScene ? 'text-[#1C1410]' : 'text-[#F3ECE0]'
              }`}
            >
              {config.title}
            </h2>
            <p
              className={`mt-2 text-xs tracking-[0.04em] ${
                isLightScene ? 'text-[#1C1410]/65' : 'text-[#D7C5A5]/68'
              }`}
            >
              {config.modelStatusLabel}
            </p>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setInfoOpen((prev) => !prev)}
              aria-expanded={infoOpen}
              className={`lbk-glass--compact inline-flex items-center gap-2 border px-3.5 py-2 text-xs tracking-[0.08em] transition-colors whitespace-nowrap ${
                isLightScene
                  ? 'border-[#1C1410]/25 bg-[#F5F1E9]/92 text-[#1C1410] hover:border-[#1E543B]'
                  : 'border-[#D7C5A5]/25 bg-[#120F0C]/90 text-[#F3ECE0] hover:border-[#B8975A]'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              <span>{infoOpen ? 'Notu Gizle' : 'Mimari Not'}</span>
            </button>

            <button
              type="button"
              onClick={() => resetCameraRef.current?.()}
              aria-label="Kamerayı sıfırla"
              className={`lbk-glass--compact inline-flex items-center gap-1.5 border px-3 py-2 text-xs tracking-[0.06em] transition-colors whitespace-nowrap ${
                isLightScene
                  ? 'border-[#1C1410]/25 bg-[#F5F1E9]/92 text-[#1C1410] hover:border-[#1E543B]'
                  : 'border-[#D7C5A5]/25 bg-[#120F0C]/90 text-[#F3ECE0] hover:border-[#B8975A]'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sıfırla</span>
            </button>

            {dossierHref && dossierLabel && (
              <Link
                to={dossierHref}
                className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs tracking-[0.06em] transition-colors whitespace-nowrap ${
                  isLightScene
                    ? 'border-[#1E543B]/35 bg-[#F5F1E9]/92 text-[#1E543B] hover:bg-[#1E543B] hover:text-[#F3ECE0]'
                    : 'border-[#B8975A]/35 bg-[#120F0C]/90 text-[#B8975A] hover:bg-[#B8975A] hover:text-[#0B0A09]'
                }`}
              >
                <span>{dossierLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Sleek Contextual Right-Margin Editorial Sheet (only visible on demand, never blocks center) */}
        {infoOpen && (
          <aside
            aria-label={`${activeViewpoint.title} tarihî ve mimari bilgi`}
            className={`lbk-glass lbk-glass--plate ${isLightScene ? "lbk-glass--ivory" : "lbk-glass--obsidian"} absolute right-6 top-44 z-30 max-h-[calc(100%-15rem)] w-[min(360px,calc(100vw-3rem))] overflow-y-auto border p-6 shadow-2xl lg:right-12 lg:top-44 ${
              isLightScene
                ? 'border-[#1C1410]/18 bg-[#F6F1E7]/96 text-[#1C1410]'
                : 'border-[#D7C5A5]/20 bg-[#110D0A]/96 text-[#F3ECE0]'
            }`}
          >
            <div className="flex items-center justify-between gap-4 border-b pb-3 border-current/12">
              <p
                className={`font-mono text-[11px] tracking-[0.2em] tabular-nums ${
                  isLightScene ? 'text-[#1E543B]' : 'text-[#B8975A]'
                }`}
              >
                DURAK {activeViewpoint.index} / 0{config.viewpoints.length}
              </p>
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                aria-label="Mimari notu kapat"
                className="p-1 opacity-70 transition-opacity hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="mt-4 font-editorial text-2xl leading-tight">{activeViewpoint.title}</h3>
            <p
              className={`mt-1.5 text-xs ${
                isLightScene ? 'text-[#1C1410]/68' : 'text-[#D7C5A5]/72'
              }`}
            >
              {activeViewpoint.subtitle}
            </p>

            <div className="mt-5 space-y-4 text-xs leading-relaxed">
              <div>
                <p
                  className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                    isLightScene ? 'text-[#1E543B]' : 'text-[#B8975A]'
                  }`}
                >
                  Tarihî Bağlam
                </p>
                <p className="mt-1.5 opacity-88">{activeViewpoint.verifiedHistory}</p>
                {activeViewpoint.attributionNote && (
                  <p className="mt-2 italic opacity-68">
                    Kaynak Notu: {activeViewpoint.attributionNote}
                  </p>
                )}
              </div>

              <div className="border-t pt-4 border-current/10">
                <p
                  className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                    isLightScene ? 'text-[#1E543B]' : 'text-[#B8975A]'
                  }`}
                >
                  Mimari Okuma
                </p>
                <p className="mt-1.5 opacity-88">{activeViewpoint.architecturalNote}</p>
              </div>
            </div>

            <p className="mt-5 border-t pt-3.5 text-[11px] leading-relaxed opacity-62 border-current/10">
              {config.modelDisclaimer}
            </p>
          </aside>
        )}

        {/* Bottom-Edge Gradient Scrim for slender viewpoint rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
          style={{
            background: isLightScene
              ? 'linear-gradient(to top, rgba(230,223,210,0.96) 0%, rgba(230,223,210,0.6) 55%, rgba(230,223,210,0) 100%)'
              : 'linear-gradient(to top, rgba(11,10,9,0.95) 0%, rgba(11,10,9,0.52) 55%, rgba(11,10,9,0) 100%)',
          }}
        />

        {/* Minimal Bottom Hairline Viewpoint Rail (Row 1: all tabs + CTA; Row 2: quiet disclaimer) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[1440px] px-6 pb-5 lg:px-12 lg:pb-7">
          <div className="border-t pt-4 border-current/15">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <div
                role="tablist"
                aria-label={`${config.title} bakış açıları`}
                className="pointer-events-auto flex items-center gap-x-5 gap-y-2 overflow-x-auto pb-1 lg:pb-0"
              >
                {config.viewpoints.map((vp, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveIndex(idx);
                        setInfoOpen(true);
                      }}
                      className={`relative inline-flex items-center gap-2 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? isLightScene
                            ? 'text-[#1C1410] font-semibold'
                            : 'text-[#F3ECE0] font-medium'
                          : isLightScene
                            ? 'text-[#1C1410]/68 hover:text-[#1C1410]'
                            : 'text-[#D7C5A5]/70 hover:text-[#F3ECE0]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          selected
                            ? isLightScene
                              ? 'text-[#1E543B]'
                              : 'text-[#B8975A]'
                            : 'opacity-70'
                        }`}
                      >
                        {vp.index}
                      </span>
                      <span>{vp.title.split('&')[0].trim()}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-px transition-opacity ${
                          isLightScene ? 'bg-[#1E543B]' : 'bg-[#B8975A]'
                        } ${selected ? 'opacity-100' : 'opacity-0'}`}
                      />
                    </button>
                  );
                })}
              </div>

              {returnTargetId && (
                <button
                  type="button"
                  onClick={handleReturnToJourney}
                  className={`pointer-events-auto inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    isLightScene
                      ? 'text-[#1E543B] hover:text-[#1C1410]'
                      : 'text-[#B8975A] hover:text-[#F3ECE0]'
                  }`}
                >
                  <span>{returnLabel}</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              className={`mt-2.5 flex flex-col gap-1 text-[11px] sm:flex-row sm:items-center sm:justify-between ${
                isLightScene ? 'text-[#1C1410]/62' : 'text-[#D7C5A5]/58'
              }`}
            >
              <p>Sürükleyerek sahneyi döndürün · Mimari duraklara tıklayarak tarihî notu açın</p>
              <p>{config.worshipDisclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     STANDARD FRAMED MODE (Dedicated Inner Exhibition Page /mekke-medine)
     ========================================================================= */
  return (
    <div
      data-testid={`explorer-3d-${config.id}`}
      data-active-viewpoint={activeViewpoint.id}
      className={`relative border ${
        isLightScene
          ? 'border-[#1C1410]/15 bg-[#EFEAE0] text-[#1C1410]'
          : 'border-[#D7C5A5]/15 bg-[#0E0C0A] text-[#F3ECE0]'
      }`}
    >
      {/* Top Bar Info Strip (outside canvas center — zero occlusion) */}
      <div
        className={`flex flex-col gap-3 border-b px-6 py-4 sm:flex-row sm:items-center sm:justify-between ${
          isLightScene ? 'border-[#1C1410]/12 bg-[#E8E2D6]' : 'border-[#D7C5A5]/12 bg-[#120F0D]'
        }`}
      >
        <div>
          <p
            className={`text-xs tracking-[0.14em] ${
              isLightScene ? 'text-[#6A5533]' : 'text-[#B8975A]'
            }`}
          >
            {config.modelStatusLabel}
          </p>
          <p
            className={`mt-0.5 text-xs ${
              isLightScene ? 'text-[#1C1410]/70' : 'text-[#D7C5A5]/70'
            }`}
          >
            Sürükleyerek döndürün · Yakınlaştırın · Mimari durakları seçin
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setInfoOpen((prev) => !prev)}
            className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              isLightScene
                ? 'border-[#1C1410]/20 bg-[#F5F1E9] text-[#1C1410] hover:border-[#6A5533]'
                : 'border-[#D7C5A5]/25 bg-[#191410] text-[#F3ECE0] hover:border-[#B8975A]'
            }`}
          >
            <Info className="h-3.5 w-3.5" />
            {infoOpen ? 'Bilgi Panelini Gizle' : 'Tarihî Bilgi'}
          </button>

          <button
            type="button"
            onClick={() => resetCameraRef.current?.()}
            aria-label="Kamerayı sıfırla"
            className={`inline-flex items-center gap-1.5 border px-3 py-2 text-xs transition-colors whitespace-nowrap ${
              isLightScene
                ? 'border-[#1C1410]/20 bg-[#F5F1E9] text-[#1C1410] hover:border-[#6A5533]'
                : 'border-[#D7C5A5]/25 bg-[#191410] text-[#F3ECE0] hover:border-[#B8975A]'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Açıyı Sıfırla
          </button>

          {returnTargetId && (
            <button
              type="button"
              onClick={handleReturnToJourney}
              className="inline-flex items-center gap-1.5 bg-[#B8975A] px-3.5 py-2 text-xs font-medium text-[#0B0A09] transition-colors hover:bg-[#D7C5A5] whitespace-nowrap"
            >
              <span>{returnLabel}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main 3D Viewport Area (100% Unobstructed Center) */}
      <div className="relative h-[540px] w-full overflow-hidden sm:h-[600px] lg:h-[660px]">
        {webglReady && !contextLost ? (
          <>
            <div ref={canvasMountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {config.viewpoints.map((vp, idx) => {
                const pos = projectedHotspots.find((p) => p.id === vp.id);
                if (!pos || !pos.visible) return null;
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={vp.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setInfoOpen(true);
                    }}
                    aria-label={`${vp.index}. ${vp.title} bakış açısına geç`}
                    title={`${vp.index}. ${vp.title}`}
                    style={{
                      transform: `translate(${Math.round(pos.x)}px, ${Math.round(pos.y)}px) translate(-50%, -50%)`,
                    }}
                    className={`pointer-events-auto group absolute left-0 top-0 flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      isSelected
                        ? 'z-10 border-[#B8975A] bg-[#0B0A09] text-[#F3ECE0] shadow-lg'
                        : isLightScene
                          ? 'border-[#1C1410]/35 bg-[#F5F1E9]/95 text-[#1C1410] hover:z-10 hover:border-[#1E543B]'
                          : 'border-[#D7C5A5]/40 bg-[#16120E]/92 text-[#D7C5A5] hover:z-10 hover:border-[#B8975A] hover:text-[#F3ECE0]'
                    }`}
                  >
                    <span className="font-mono tabular-nums text-[#B8975A]">{vp.index}</span>
                    <span
                      className={`${
                        isSelected ? 'inline' : 'hidden group-hover:inline group-focus-visible:inline'
                      } whitespace-nowrap`}
                    >
                      {vp.title.split('&')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="relative h-full w-full">
            <ArchitecturalPlate
              variant={isLightScene ? 'nabawi-dome' : 'kaaba-axis'}
              alt={`${config.title} 2D Mimari Görünüm`}
              className="h-full w-full"
            />
            <div className="absolute left-6 top-6 max-w-md border border-[#B8975A]/40 bg-[#0B0A09]/92 px-5 py-4 text-xs text-[#F3ECE0]">
              <p className="font-medium text-[#B8975A]">2D Mimari Yedek Görünüm Aktif</p>
              <p className="mt-1 text-[#D7C5A5]/85">
                Cihazınızda WebGL donanım hızlandırması kullanılamadığından 3D sahne yerine yüksek
                okunabilirlikli mimari çizim ve durak rehberi sunulmaktadır.
              </p>
            </div>
          </div>
        )}

        {/* Solid Collapsible Bottom Control Dock */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex flex-col items-center px-4">
          <button
            type="button"
            onClick={() => setDockCollapsed((prev) => !prev)}
            className={`pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 border px-3 py-1 text-[11px] font-medium transition-colors ${
              isLightScene
                ? 'border-[#1C1410]/20 bg-[#F5F1E9] text-[#1C1410]'
                : 'border-[#D7C5A5]/25 bg-[#120F0C] text-[#D7C5A5]'
            }`}
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Durakları Göster</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Kontrolleri Gizle</span>
              </>
            )}
          </button>

          {!dockCollapsed && (
            <div
              role="tablist"
              aria-label={`${config.title} bakış açıları`}
              className={`lbk-glass lbk-glass--plate ${isLightScene ? "lbk-glass--ivory" : "lbk-glass--obsidian"} pointer-events-auto flex max-w-[min(940px,94vw)] flex-wrap items-center justify-center gap-1.5 border p-2 shadow-xl ${
                isLightScene
                  ? 'border-[#1C1410]/18 bg-[#F5F1E9]/98'
                  : 'border-[#D7C5A5]/20 bg-[#120F0D]/96'
              }`}
            >
              {config.viewpoints.map((vp, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={vp.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveIndex(idx);
                      setInfoOpen(true);
                    }}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-xs transition-colors whitespace-nowrap ${
                      selected
                        ? isLightScene
                          ? 'bg-[#1C1410] text-[#F3ECE0] font-medium'
                          : 'bg-[#B8975A] text-[#0B0A09] font-medium'
                        : isLightScene
                          ? 'text-[#1C1410]/80 hover:bg-[#1C1410]/10'
                          : 'text-[#D7C5A5]/85 hover:bg-[#F3ECE0]/10 hover:text-[#F3ECE0]'
                    }`}
                  >
                    <span className="font-mono tabular-nums opacity-75">{vp.index}</span>
                    <span>{vp.title}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Educational Content Panel & Honest Disclaimers */}
      {infoOpen && (
        <div
          className={`border-t px-6 py-7 lg:px-8 ${
            isLightScene ? 'border-[#1C1410]/12 bg-[#F6F2EA]' : 'border-[#D7C5A5]/12 bg-[#14100D]'
          }`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <p
                  className={`font-mono text-xs tabular-nums ${
                    isLightScene ? 'text-[#6A5533]' : 'text-[#B8975A]'
                  }`}
                >
                  Durak {activeViewpoint.index} / 0{config.viewpoints.length}
                </p>
                <button
                  type="button"
                  onClick={() => setInfoOpen(false)}
                  aria-label="Bilgi panelini kapat"
                  className="p-1 opacity-60 transition-opacity hover:opacity-100 lg:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl">{activeViewpoint.title}</h3>
              <p
                className={`text-sm ${
                  isLightScene ? 'text-[#1C1410]/75' : 'text-[#D7C5A5]/80'
                }`}
              >
                {activeViewpoint.subtitle}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <h4
                  className={`flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.1em] ${
                    isLightScene ? 'text-[#1E543B]' : 'text-[#B8975A]'
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  Tarihî Bağlam
                </h4>
                <p
                  className={`text-sm leading-relaxed ${
                    isLightScene ? 'text-[#1C1410]/85' : 'text-[#F3ECE0]/85'
                  }`}
                >
                  {activeViewpoint.verifiedHistory}
                </p>
                {activeViewpoint.attributionNote && (
                  <p
                    className={`pt-1 text-xs leading-relaxed italic ${
                      isLightScene ? 'text-[#1C1410]/65' : 'text-[#D7C5A5]/70'
                    }`}
                  >
                    Kaynak & Rivayet Notu: {activeViewpoint.attributionNote}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <h4
                  className={`flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.1em] ${
                    isLightScene ? 'text-[#1E543B]' : 'text-[#B8975A]'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Mimari Okuma
                </h4>
                <p
                  className={`text-sm leading-relaxed ${
                    isLightScene ? 'text-[#1C1410]/85' : 'text-[#F3ECE0]/85'
                  }`}
                >
                  {activeViewpoint.architecturalNote}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`mt-6 flex flex-col gap-2 border-t pt-4 text-xs sm:flex-row sm:items-center sm:justify-between ${
              isLightScene
                ? 'border-[#1C1410]/10 text-[#1C1410]/65'
                : 'border-[#D7C5A5]/10 text-[#D7C5A5]/65'
            }`}
          >
            <p>{config.modelDisclaimer}</p>
            <p className="shrink-0 font-medium">{config.worshipDisclaimer}</p>
          </div>
        </div>
      )}
    </div>
  );
}

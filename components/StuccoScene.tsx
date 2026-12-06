import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { createStuccoFinishes, stuccoMaterials } from "./stuccoFinishes";
import { createStuccoCrew, crewSize } from "./stuccoCrew";
import type { QuoteData } from "./stuccoPrice";

export default function StuccoScene({ data }: { data: QuoteData }) {
  const host = useRef<HTMLDivElement>(null);
  const update = useRef<(next: QuoteData, turn: number) => void>();
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [view, setView] = useState<"exterior" | "finish">("exterior");
  const selection = useRef({ data, view });
  useEffect(() => { selection.current = { data, view }; }, [data, view]);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setUnavailable(true);
      return;
    }
    element.appendChild(renderer.domElement);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, 2, 0.1, 50);
    const group = new THREE.Group();
    scene.add(group, new THREE.HemisphereLight(0xfff6e4, 0x797066, 2));
    const light = new THREE.DirectionalLight(0xffe9ce, 3);
    light.position.set(-4, 5, 3);
    scene.add(light);
    const base = new THREE.Mesh(new THREE.BoxGeometry(5, 0.14, 2.6), new THREE.MeshStandardMaterial({ color: 0x9e8f7b }));
    group.add(base);
    const finishes = createStuccoFinishes();
    const finish = new THREE.MeshStandardMaterial({ color: 0xdac3a6, bumpMap: finishes.sand.map, map: finishes.sand.albedo });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.42), finish);
    let crew: ReturnType<typeof createStuccoCrew> | undefined;
    let roof: THREE.Object3D | undefined;
    let chimney: THREE.Object3D | undefined;
    let foundation: THREE.Object3D | undefined;
    let windows: THREE.Object3D[] = [];
    let assets: THREE.Object3D[] = [];
    let disposed = false;
    let contextLost = false;
    let project: QuoteData | undefined;
    let finishing = false;
    let work: "project" | "repair" | "painting" | undefined;
    let finishPulse = 0;
    let areaChanged = false;
    let previousCount = 1;
    const lath = new THREE.Group();
    const lathGeometry = new THREE.BoxGeometry(0.98, 0.006, 0.009);
    const lathMaterial = new THREE.MeshStandardMaterial({ color: 0x62594c });
    for (let row = 0; row < 18; row++) {
      const strip = new THREE.Mesh(lathGeometry, lathMaterial);
      strip.position.set(0, (row - 8.5) / 20, 0.216);
      lath.add(strip);
    }
    lath.visible = false;
    wall.add(lath);
    const storyBand = new THREE.Mesh(new THREE.BoxGeometry(1, 0.025, 0.45), new THREE.MeshStandardMaterial({ color: 0xa78b70 }));
    const upperBand = storyBand.clone();
    wall.add(storyBand, upperBand);
    group.add(wall);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    let target = { width: 3, height: 1.4, rotation: -0.4, clearance: 1, bump: 0.035, color: new THREE.Color(0xdac3a6) };
    wall.scale.set(3, 1.4, 1);
    group.rotation.y = -0.4;

    function draw() {
      wall.position.y = wall.scale.y / 2 + 0.08;
      if (roof && chimney && foundation) {
        roof.scale.x = wall.scale.x + 0.22;
        roof.position.set(0, wall.scale.y + 0.08, -0.08);
        chimney.position.set(wall.scale.x * 0.29, wall.scale.y + 0.12, -0.15);
        foundation.scale.x = wall.scale.x + 0.08;
        const stories = wall.scale.y > 2.8 ? 3 : wall.scale.y > 1.75 ? 2 : 1;
        const storyHeight = wall.scale.y / stories;
        windows.forEach((window, index) => {
          const story = Math.floor(index / 2);
          window.visible = story < stories;
          window.position.set((index % 2 ? 0.39 : -0.39) * wall.scale.x, (story + 0.69) * storyHeight + 0.08, 0.239);
        });
      }
      camera.position.set(0, 2.15 + wall.scale.y * 0.45, Math.max(6.6, wall.scale.y * 2.5, wall.scale.x * 2.4 / camera.aspect));
      const focusHeight = wall.scale.y * (finishing ? 0.72 : 0.47);
      if (finishing) camera.position.set(0.28, focusHeight + 0.29, 2.2);
      else camera.position.multiplyScalar(1 - finishPulse * 0.22);
      light.position.z = finishing ? 1.15 : 3 - finishPulse * 2;
      camera.lookAt(0, focusHeight, 0.2);
      renderer.render(scene, camera);
    }

    function animate(start: number) {
      const from = { width: wall.scale.x, height: wall.scale.y, rotation: group.rotation.y, clearance: base.scale.z, bump: finish.bumpScale, color: finish.color.clone() };
      const tick = (now: number) => {
        const progress = motion.matches ? 1 : Math.min(1, (now - start) / 850);
        const eased = 1 - (1 - progress) ** 3;
        wall.scale.x = THREE.MathUtils.lerp(from.width, target.width, eased);
        wall.scale.y = THREE.MathUtils.lerp(from.height, target.height, eased);
        group.rotation.y = THREE.MathUtils.lerp(from.rotation, target.rotation, eased);
        base.scale.z = THREE.MathUtils.lerp(from.clearance, target.clearance, eased);
        finish.bumpScale = THREE.MathUtils.lerp(from.bump, target.bump, eased);
        finish.color.copy(from.color).lerp(target.color, eased);
        finishPulse = showFinish && progress < 1 ? Math.sin(Math.PI * progress) : 0;
        lath.visible = work === "project" && project?.projectType === "new-installation" && progress < 1;
        lath.scale.x = 1 - eased;
        lath.position.x = eased / 2;
        if (project) crew?.pose(project, wall.scale.x, wall.scale.y, work ? progress : 1, finish.color, finish.bumpScale, work, areaChanged ? eased : 1, previousCount);
        draw();
        frame = progress < 1 ? requestAnimationFrame(tick) : 0;
      };
      cancelAnimationFrame(frame);
      if (motion.matches) tick(start);
      else frame = requestAnimationFrame(tick);
    }

    let showFinish = false;
    update.current = (next, rotation) => {
      const previous = project;
      const changedType = previous?.projectType !== next.projectType;
      work = changedType && next.projectType ? "project"
        : previous && previous.includeRepairs !== next.includeRepairs && next.includeRepairs ? "repair"
        : previous && previous.includePainting !== next.includePainting && next.includePainting ? "painting"
        : undefined;
      areaChanged = Boolean(previous && previous.surfaceArea !== next.surfaceArea);
      previousCount = crewSize(previous?.surfaceArea ?? next.surfaceArea);
      showFinish = Boolean(previous && (previous.stuccoType !== next.stuccoType || previous.textureType !== next.textureType));
      project = next;
      finishing = rotation !== 0;
      const timelineOnly = previous && previous.timeline !== next.timeline && !work && !areaChanged && !showFinish && previous.wallHeight === next.wallHeight && previous.accessibility === next.accessibility && previous.includeRepairs === next.includeRepairs && previous.includePainting === next.includePainting;
      if (timelineOnly && !frame) return;
      const profile = finishes[next.textureType] ?? finishes.sand;
      const material = stuccoMaterials[next.stuccoType as keyof typeof stuccoMaterials] ?? stuccoMaterials.traditional;
      finish.bumpMap = profile.map;
      finish.map = profile.albedo;
      crew?.setTexture(profile.map, profile.albedo);
      target = {
        width: 2 + Math.min(2.5, Math.log1p(Math.max(0, next.surfaceArea || 0) / 450)),
        height: next.wallHeight === "three-story" ? 3.3 : next.wallHeight === "two-story" ? 2.35 : 1.4,
        rotation: rotation - 0.4,
        clearance: next.accessibility === "difficult" ? 0.50 : next.accessibility === "moderate" ? 0.72 : 1,
        bump: profile.scale * material.relief,
        color: new THREE.Color(next.includePainting || next.projectType === "painting" ? 0xf0e0cb : material.color),
      };
      storyBand.visible = target.height > 1.4;
      storyBand.position.y = target.height > 3 ? -1 / 6 : 0;
      upperBand.visible = target.height > 3;
      upperBand.position.y = 1 / 6;
      if (next.projectType === "new-installation") target.color.lerp(new THREE.Color(0xafa191), 0.30);
      if (next.projectType === "restoration") target.color.lerp(new THREE.Color(0xe8d8bc), 0.32);
      if (changedType && next.projectType === "new-installation") finish.color.set(0x827469);
      if (changedType && next.projectType === "restoration") finish.color.set(0xa58b69);
      if (changedType && next.projectType === "painting") finish.color.set(0xc4a483);
      finish.roughness = material.roughness;
      animate(performance.now());
    };

    const loader = new GLTFLoader();
    void Promise.allSettled([
      loader.loadAsync("/assets/estimator/house.glb"),
      loader.loadAsync("/assets/estimator/worker.glb"),
    ]).then(([house, worker]) => {
      const loaded = [house, worker].flatMap((result) => result.status === "fulfilled" ? [result.value.scene] : []);
      if (disposed || contextLost) { disposeModel(...loaded); return; }
      assets = loaded;
      if (house.status !== "fulfilled" || worker.status !== "fulfilled") { setUnavailable(true); return; }
      const model = house.value.scene;
      roof = model.getObjectByName("Roof");
      chimney = model.getObjectByName("Chimney");
      foundation = model.getObjectByName("Foundation");
      const windowModel = model.getObjectByName("Window");
      const scaffold = model.getObjectByName("Scaffold");
      const rig = worker.value.scene.getObjectByName("Worker");
      if (!roof || !chimney || !foundation || !windowModel || !scaffold || !rig) {
        setUnavailable(true);
        return;
      }
      assets.push(roof, chimney, foundation);
      windows = Array.from({ length: 6 }, () => windowModel.clone(true));
      group.add(roof, chimney, foundation, ...windows);
      crew = createStuccoCrew(group, finish.bumpMap!, finish.map!, rig, worker.value.animations, scaffold);
      const latest = selection.current;
      update.current?.(latest.data, latest.view === "finish" ? -0.27 : 0);
      draw();
      setReady(true);
    }).catch(() => { if (!disposed) setUnavailable(true); });

    const lost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      cancelAnimationFrame(frame);
      update.current = undefined;
      setUnavailable(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", lost);
    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
      draw();
    });
    resize.observe(element);
    return () => {
      disposed = true;
      update.current = undefined;
      resize.disconnect();
      cancelAnimationFrame(frame);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      base.geometry.dispose();
      base.material.dispose();
      wall.geometry.dispose();
      finish.dispose();
      crew?.dispose();
      disposeModel(...assets);
      lathGeometry.dispose();
      lathMaterial.dispose();
      storyBand.geometry.dispose();
      storyBand.material.dispose();
      for (const profile of Object.values(finishes)) {
        profile.map.dispose();
        profile.albedo.dispose();
      }
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => { update.current?.(data, view === "finish" ? -0.27 : 0); }, [data, view]);

  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded bg-[#e7ddcf] sm:aspect-[2/1]">
        <div ref={host} className="absolute inset-0" aria-hidden="true" />
        {(!ready || unavailable) && <Image src="/assets/estimator/preview.webp" alt="Illustration of a stucco house and repair crew" fill sizes="(max-width: 1024px) 95vw, 560px" className="object-cover" />}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-3">
        {ready && !unavailable && (["exterior", "finish"] as const).map((option) => (
          <button key={option} type="button" aria-pressed={view === option} onClick={() => setView(option)} className="min-h-11 rounded border px-3 text-sm aria-pressed:bg-muted aria-pressed:font-semibold">
            {option === "exterior" ? "Exterior view" : "Finish detail"}
          </button>
        ))}
        <p className="py-2 text-sm text-muted-foreground">
          Illustrative preview{unavailable ? "" : ` · ${crewSize(data.surfaceArea)} ${crewSize(data.surfaceArea) === 1 ? "worker" : "workers"} shown`}
        </p>
      </div>
    </div>
  );
}


function disposeModel(...roots: THREE.Object3D[]) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  for (const root of roots) {
    root.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      geometries.add(node.geometry);
      for (const material of Array.isArray(node.material) ? node.material : [node.material]) materials.add(material);
    });
  }
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

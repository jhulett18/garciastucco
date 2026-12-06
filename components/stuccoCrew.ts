import * as THREE from "three";
import type { QuoteData } from "./stuccoPrice";

export function crewSize(area: number) {
  return area >= 2000 ? 4 : area >= 1000 ? 3 : area >= 500 ? 2 : 1;
}

export function createStuccoCrew(parent: THREE.Group, bumpMap: THREE.Texture, map: THREE.Texture, worker: THREE.Object3D, clips: THREE.AnimationClip[], scaffoldModel: THREE.Object3D) {
  const geometry = new THREE.BoxGeometry();
  const finishes = Array.from({ length: 4 }, () => new THREE.MeshStandardMaterial({ bumpMap, map, bumpScale: 0.04, roughness: 0.9 }));
  const workers = finishes.map((finish, index) => {
    const body = worker.clone(true);
    const shirt = new THREE.Color([0x3487be, 0x427eb4, 0x3a8da2, 0x356aae][index]);
    body.traverse((node) => {
      if (node instanceof THREE.Mesh && node.material.name === "Work Shirt") {
        node.material = node.material.clone();
        node.material.color.copy(shirt);
      }
    });
    parent.add(body);
    const mixer = new THREE.AnimationMixer(body);
    const patch = new THREE.Mesh(geometry, finish);
    parent.add(patch);
    return {
      body, mixer, patch,
      trowel: body.getObjectByName("Trowel")!,
      scraper: body.getObjectByName("Scraper")!,
      roller: body.getObjectByName("Roller")!,
      legs: [body.getObjectByName("Leg_0")!, body.getObjectByName("Leg_1")!],
      clip: "",
    };
  });
  const scaffold = scaffoldModel.clone(true);
  parent.add(scaffold);

  function pose(data: QuoteData, width: number, height: number, progress: number, color: THREE.Color, relief: number, action?: "project" | "repair" | "painting", walk = 1, previousCount = crewSize(data.surfaceArea)) {
    const count = crewSize(data.surfaceArea);
    const painting = action === "painting" || data.projectType === "painting";
    const repair = action === "repair" || data.projectType === "repair";
    const restoring = data.projectType === "restoration";
    const active = Boolean(data.projectType);
    const elevated = height > 1.55;
    const platform = Math.max(0.7, height - 1.08);
    scaffold.visible = elevated;
    scaffold.scale.set(width, platform, 1);
    workers.forEach((entry, index) => {
      const { body, mixer, legs, trowel, scraper, roller, patch } = entry;
      body.visible = index < (walk < 1 ? Math.max(count, previousCount) : count);
      patch.visible = active && index < count;
      if (!body.visible) return;
      const lane = data.projectType === "painting" ? (index + 0.5) / count - 0.5
        : data.projectType === "repair" ? [0.04, -0.28, 0.29, -0.12][index]
        : restoring ? [-0.28, 0.25, -0.08, 0.39][index]
        : [-0.34, 0.34, -0.11, 0.12][index];
      const high = elevated && (index % 2 === 0 || count === 1);
      const job = THREE.MathUtils.clamp((progress - index * 0.08) / 0.75, 0, 1);
      const stroke = Math.sin(job * Math.PI * 5) * Math.sin(job * Math.PI);
      const entering = index >= previousCount;
      const leaving = index >= count;
      const step = entering ? 1 - walk : leaving ? walk : 0;
      const sweep = painting ? (job - 0.5) * width * 0.15 * Math.sin(job * Math.PI) : stroke * 0.07;
      body.position.set(width * lane + sweep + step * (lane < 0 ? -0.65 : 0.65), (high ? platform : 0) + 0.08, 0.48);
      body.rotation.y = -stroke * 0.24;
      const clipName = painting ? "RollerPass" : repair ? "ScrapeAndFill" : "TrowelPass";
      const clip = clips.find((item) => item.name === clipName);
      if (clip) {
        if (entry.clip !== clipName) {
          mixer.stopAllAction();
          const playback = mixer.clipAction(clip);
          playback.setLoop(THREE.LoopOnce, 0);
          playback.clampWhenFinished = true;
          playback.play();
          entry.clip = clipName;
        }
        mixer.setTime(Math.min(job, 0.999) * clip.duration);
      }
      legs.forEach((leg, side) => {
        leg.rotation.x = step > 0 ? Math.sin(walk * Math.PI * 7) * (side ? -0.35 : 0.35) : 0;
      });
      trowel.visible = active && !painting && (!repair || job >= 0.4);
      scraper.visible = active && !painting && repair && job < 0.4;
      roller.visible = active && painting;
      const coverage = repair ? width * 0.16 : width / count * (restoring ? 0.77 : 0.91);
      patch.position.set(width * lane, body.position.y + 0.53, 0.215);
      patch.scale.set(Math.max(0.03, coverage * (repair ? 1 - job * 0.63 : job)), repair ? 0.29 : Math.min(0.9, height * 0.48), 0.014);
      patch.material.color.copy(color).lerp(new THREE.Color(repair ? 0x744a34 : 0xffe7cc), repair ? 0.48 * (1 - job) + 0.06 : 0.2);
      patch.material.bumpScale = relief;
    });
  }
  return {
    pose,
    setTexture(bumpMap: THREE.Texture, map: THREE.Texture) {
      for (const finish of finishes) {
        finish.bumpMap = bumpMap;
        finish.map = map;
      }
    },
    dispose() {
      geometry.dispose();
      for (const finish of finishes) finish.dispose();
      for (const { body, mixer } of workers) {
        mixer.stopAllAction();
        mixer.uncacheRoot(body);
        body.traverse((node) => {
          if (node instanceof THREE.Mesh && node.material.name === "Work Shirt") node.material.dispose();
        });
      }
    },
  };
}

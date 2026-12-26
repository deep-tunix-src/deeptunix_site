import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildRobot, gearGeometry, LOWER, SHOULDER_Y, TOOL, UPPER } from "./parts";
import type { SceneState } from "./steps";

/** How strongly each layer shows in each state; the scene eases between them. */
type Look = {
  solid: number;
  edges: number;
  inside: number;
  explode: number;
  power: number;
  path: number;
  cell: number;
  grid: number;
};

const LOOKS: Record<SceneState, Look> = {
  intro: { solid: 1, edges: 0, inside: 1, explode: 0, power: 0, path: 0, cell: 0, grid: 0 },
  design: { solid: 0.05, edges: 1, inside: 0, explode: 0, power: 0, path: 0, cell: 0, grid: 1 },
  mechanics: { solid: 1, edges: 0, inside: 1, explode: 1, power: 0, path: 0, cell: 0, grid: 0 },
  electronics: { solid: 0.13, edges: 0.3, inside: 1, explode: 0, power: 1, path: 0, cell: 0, grid: 0 },
  software: { solid: 1, edges: 0, inside: 1, explode: 0, power: 0, path: 1, cell: 0, grid: 0 },
  automation: { solid: 1, edges: 0, inside: 1, explode: 0, power: 0, path: 0, cell: 1, grid: 0 },
};

const TRAIL = 150;
const PULSES = 7;
const BELT_X = 2.45;
const BELT_TOP = 0.52;
const PICK_Z = -0.35;
const PALLET = new THREE.Vector3(0.75, 0.14, 1.95);
const PART_H = 0.15;
const GAP = 1.05;
const CYCLE = 3.6;

const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;
const ease = (a: number, b: number, x: number) => THREE.MathUtils.smoothstep(x, a, b);

export type RobotScene = {
  setState: (state: SceneState) => void;
  dispose: () => void;
};

export function createRobotScene(container: HTMLElement, reducedMotion: boolean): RobotScene {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab";
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  room.dispose();
  pmrem.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.62;

  const sun = new THREE.DirectionalLight("#ffffff", 2.3);
  sun.position.set(-3.5, 7.5, 5);
  sun.target.position.set(1, 1, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 1, far: 20 });
  scene.add(sun, sun.target);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2),
    new THREE.ShadowMaterial({ color: "#001233", opacity: 0.2 }),
  );
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(6, 12, "#0466c8", "#0466c8");
  const gridMaterial = grid.material as THREE.LineBasicMaterial;
  gridMaterial.transparent = true;
  gridMaterial.depthWrite = false;
  grid.position.set(0.7, 0.002, -0.4);
  scene.add(grid);

  const robot = buildRobot();
  scene.add(robot.root);

  // Power: cables with pulses running from the base to the wrist
  const wireMaterial = new THREE.MeshStandardMaterial({
    color: "#0466c8", emissive: "#0466c8", emissiveIntensity: 0.5, transparent: true,
  });
  const pulseMaterial = new THREE.MeshBasicMaterial({ color: "#ff8a1f", transparent: true });
  const pulseGeometry = new THREE.SphereGeometry(0.05, 14, 10);
  const cables = robot.wires.map(({ parent, curve }) => {
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.02, 8), wireMaterial);
    const pulses = Array.from({ length: PULSES }, () => new THREE.Mesh(pulseGeometry, pulseMaterial));
    parent.add(tube, ...pulses);
    return { curve, tube, pulses };
  });

  // Software: planned path, joint frames and the trail the tool really follows
  const planned = new THREE.CatmullRomCurve3(
    [
      [2.7, 1.0, 0.9], [2.9, 2.3, 0.3], [2.1, 3.1, 0.2], [1.2, 2.5, 1.2], [1.5, 1.3, 1.9], [2.2, 0.7, 1.6],
    ].map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    true,
  );
  const planMaterial = new THREE.LineDashedMaterial({ color: "#33415c", dashSize: 0.09, gapSize: 0.07, transparent: true });
  const planLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(planned.getPoints(220)), planMaterial);
  planLine.computeLineDistances();
  const nodeMaterial = new THREE.MeshBasicMaterial({ color: "#001845", transparent: true });
  const nodeGeometry = new THREE.SphereGeometry(0.045, 16, 12);
  const pathGroup = new THREE.Group();
  pathGroup.add(planLine);
  for (const point of planned.points) {
    const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
    node.position.copy(point);
    pathGroup.add(node);
  }
  const trailMaterial = new THREE.MeshBasicMaterial({ color: "#0466c8", transparent: true });
  const trail = new THREE.InstancedMesh(new THREE.SphereGeometry(0.034, 10, 8), trailMaterial, TRAIL);
  trail.frustumCulled = false;
  const trailPoints = Array.from({ length: TRAIL }, () => new THREE.Vector3(0, -10, 0));
  let trailHead = 0;
  pathGroup.add(trail);
  scene.add(pathGroup);
  const frames = robot.joints.map((joint) => {
    const axes = new THREE.AxesHelper(0.75);
    const material = axes.material as THREE.LineBasicMaterial;
    material.transparent = true;
    material.depthTest = false;
    axes.setColors("#d9731a", "#0466c8", "#001845");
    axes.renderOrder = 5;
    joint.add(axes);
    return { axes, material };
  });

  // Automation: conveyor, parts and pallet
  const cell = new THREE.Group();
  scene.add(cell);
  const { materials } = robot;
  const box = (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    cell.add(mesh);
    return mesh;
  };
  const beltLength = 4.4;
  const beltZ = PICK_Z - beltLength / 2 + 0.6;
  box(0.72, 0.06, beltLength, materials.dark, BELT_X, BELT_TOP - 0.03, beltZ);
  for (const side of [-1, 1]) box(0.07, 0.17, beltLength + 0.1, materials.shell, BELT_X + side * 0.4, BELT_TOP - 0.05, beltZ);
  for (const z of [beltZ - beltLength / 2 + 0.4, beltZ + beltLength / 2 - 0.4]) {
    for (const side of [-1, 1]) box(0.08, BELT_TOP - 0.1, 0.08, materials.steel, BELT_X + side * 0.36, (BELT_TOP - 0.1) / 2, z);
  }
  const slatGeometry = new THREE.BoxGeometry(0.7, 0.012, 0.025);
  const slats = Array.from({ length: 16 }, () => {
    const slat = new THREE.Mesh(slatGeometry, materials.steel);
    cell.add(slat);
    return slat;
  });
  box(1.0, 0.07, 1.0, materials.shell, PALLET.x, 0.1, PALLET.z);
  for (const x of [-0.38, 0.38]) box(0.14, 0.065, 1.0, materials.dark, PALLET.x + x, 0.033, PALLET.z);
  const partGeometry = gearGeometry(20, 0.215, 0.255, 0.075, PART_H - 0.02).rotateX(Math.PI / 2);
  const makePart = () => {
    const part = new THREE.Mesh(partGeometry, materials.accent);
    part.castShadow = true;
    part.receiveShadow = true;
    cell.add(part);
    return part;
  };
  const incoming = Array.from({ length: 4 }, makePart);
  const stacked = Array.from({ length: 3 }, makePart);
  const held = makePart();

  // View
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  const look = new THREE.Vector3(1.05, 1.75, 0);
  let distance = 11;
  let orbit = 0;
  let orbitTarget = 0;
  let tilt = 0;
  let tiltTarget = 0;
  const resize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const wide = w / h > 1.05;
    camera.aspect = w / h;
    // The copy sits left on wide screens and on top on tall ones.
    if (wide) {
      distance = 11.2 * Math.max(1, 1.5 / camera.aspect);
      camera.setViewOffset(w, h, -w * 0.19, h * 0.03, w, h);
    } else {
      distance = Math.max(9.3 / camera.aspect, 14.5) * Math.max(1, 680 / h);
      camera.setViewOffset(w, h, 0, -h * (camera.aspect > 0.6 ? 0.12 : 0.18), w, h);
    }
    camera.updateProjectionMatrix();
    if (reducedMotion) requestAnimationFrame(() => frame(0));
  };

  // Pointer: moving steers the tool, dragging turns the view
  const pointer = new THREE.Vector2();
  let pointerAt = -100;
  let drag: { id: number; x: number; y: number; orbit: number; tilt: number } | null = null;
  const onMove = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    // Over the copy or the scale the arm goes back to its own motion.
    pointerAt = event.target === canvas ? clock : -100;
    if (drag && drag.id === event.pointerId) {
      orbitTarget = clamp(drag.orbit - (event.clientX - drag.x) * 0.006, -0.75, 0.75);
      tiltTarget = clamp(drag.tilt + (event.clientY - drag.y) * 0.003, -0.22, 0.5);
    }
    if (reducedMotion) frame(1);
  };
  const onDown = (event: PointerEvent) => {
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, orbit: orbitTarget, tilt: tiltTarget };
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
  };
  const onUp = () => {
    drag = null;
    canvas.style.cursor = "grab";
  };
  window.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  let state: SceneState = reducedMotion ? "automation" : "intro";
  const now: Look = { ...LOOKS[state] };
  let clock = 0;
  let stateAt = 0;
  const pose = { yaw: 0, a: 0.2, b: 1.4 };
  const target = new THREE.Vector3(2, 1.6, 0.6);
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane();
  const normal = new THREE.Vector3();
  const tipWorld = new THREE.Vector3();
  const matrix = new THREE.Matrix4();
  const scaleVector = new THREE.Vector3();
  const noTurn = new THREE.Quaternion();

  const cycleTarget = (c: number, stackY: number) => {
    const pickR = Math.hypot(BELT_X, PICK_Z);
    const placeR = Math.hypot(PALLET.x, PALLET.z);
    const pickYaw = Math.atan2(-PICK_Z, BELT_X);
    const placeYaw = Math.atan2(-PALLET.z, PALLET.x);
    const side = ease(0.3, 0.54, c) - ease(0.8, 0.99, c);
    const yaw = lerp(pickYaw, placeYaw, side);
    const r = lerp(pickR, placeR, side);
    const pickDip = ease(0.03, 0.14, c) - ease(0.21, 0.32, c);
    const placeDip = ease(0.54, 0.65, c) - ease(0.72, 0.82, c);
    const hover = 1.5;
    const y = hover - pickDip * (hover - BELT_TOP - PART_H / 2) - placeDip * (hover - stackY);
    target.set(Math.cos(yaw) * r, y, -Math.sin(yaw) * r);
  };

  function frame(delta: number) {
    const time = clock;
    const since = time - stateAt;
    const settle = delta >= 1 ? 1 : 1 - Math.exp(-delta * 4.2);
    const goal = LOOKS[state];
    (Object.keys(now) as (keyof Look)[]).forEach((key) => {
      now[key] = lerp(now[key], goal[key], settle);
    });

    // Camera
    const drift = reducedMotion ? 0 : Math.sin(time * 0.22) * 0.06;
    orbit = lerp(orbit, orbitTarget + drift + pointer.x * 0.05, settle);
    tilt = lerp(tilt, tiltTarget - pointer.y * 0.02, settle);
    // Turn a little further side-on while the gears are pulled apart
    const azimuth = 0.3 + orbit + now.explode * 0.22;
    const elevation = 0.2 + tilt;
    camera.position.set(
      look.x + Math.sin(azimuth) * Math.cos(elevation) * distance,
      look.y + Math.sin(elevation) * distance,
      look.z + Math.cos(azimuth) * Math.cos(elevation) * distance,
    );
    camera.lookAt(look);
    camera.updateMatrixWorld();

    // Where the tool should go
    const cycleTime = since / CYCLE;
    const cycle = reducedMotion ? 0.44 : cycleTime % 1;
    const count = reducedMotion ? 2 : Math.floor(cycleTime);
    const slot = count % 3;
    const stackY = PALLET.y + PART_H * (slot + 0.5);
    const steering = time - pointerAt < 3.5;
    if (state === "automation") {
      cycleTarget(cycle, stackY);
    } else if (steering) {
      raycaster.setFromCamera(pointer, camera);
      camera.getWorldDirection(normal);
      normal.y = 0;
      plane.setFromNormalAndCoplanarPoint(normal.normalize(), target.set(1.2, 1, 1.1));
      if (raycaster.ray.intersectPlane(plane, target)) {
        // The exploded view stays side-on so its parts remain readable.
        const exploded = state === "mechanics";
        target.x = clamp(target.x, exploded ? 1.7 : 0.5, 3.4);
        target.y = clamp(target.y, exploded ? 0.9 : 0.4, 2.75);
        if (exploded) target.z = 0.25;
      }
    } else if (state === "intro") {
      // Swings with the needle on the scale below
      const swing = Math.exp(-time * 1.3) * Math.cos(time * 2.9);
      target.set(1.9 - swing * 1.5, 2.1, 1.1 - Math.abs(swing) * 0.2);
    } else if (state === "software") {
      planned.getPointAt((time * 0.085) % 1, target);
    } else if (state === "mechanics") {
      target.set(2.25 + Math.sin(time * 0.5) * 0.25, 1.75 + Math.sin(time * 0.7) * 0.3, 0.25);
    } else {
      target.set(2.1 + Math.sin(time * 0.5) * 0.4, 1.7 + Math.sin(time * 0.8) * 0.5, 0.7 + Math.cos(time * 0.4) * 0.5);
    }

    // Inverse kinematics with the tool pointing down
    const radius = Math.max(1.2, Math.hypot(target.x, target.z));
    const height = target.y + TOOL - SHOULDER_Y;
    const reach = clamp(Math.hypot(radius, height), 0.9, LOWER + UPPER - 0.04);
    const inner = Math.acos(clamp((LOWER ** 2 + reach ** 2 - UPPER ** 2) / (2 * LOWER * reach), -1, 1));
    const bend = Math.PI - Math.acos(clamp((LOWER ** 2 + UPPER ** 2 - reach ** 2) / (2 * LOWER * UPPER), -1, 1));
    const speed = state === "automation" ? lerp(4, 26, ease(0, 0.9, since)) : 5.5;
    const follow = delta >= 1 ? 1 : 1 - Math.exp(-delta * speed);
    pose.yaw = lerp(pose.yaw, Math.atan2(-target.z, target.x), follow);
    pose.a = lerp(pose.a, Math.atan2(radius, height) - inner, follow);
    pose.b = lerp(pose.b, bend, follow);
    robot.turret.rotation.y = pose.yaw;
    robot.lower.rotation.z = -pose.a;
    robot.upper.rotation.z = -pose.b;
    robot.wrist.rotation.z = -(Math.PI - pose.a - pose.b);

    // Shell, internals and exploded view
    const { solid, edges, inside, explode, power, path, cell: cellOn } = now;
    const setOpacity = (material: THREE.Material, opacity: number) => {
      const clear = opacity < 0.985;
      if (material.transparent !== clear) {
        material.transparent = clear;
        material.needsUpdate = true;
      }
      material.opacity = clear ? opacity : 1;
      material.depthWrite = opacity > 0.5;
      material.visible = opacity > 0.01;
    };
    setOpacity(materials.shell, solid);
    setOpacity(materials.accent, solid);
    setOpacity(materials.dark, Math.max(solid, power * 0.75));
    setOpacity(materials.steel, Math.max(solid, inside * power * 0.8));
    setOpacity(materials.copper, inside);
    setOpacity(materials.board, inside);
    robot.outerEdges.opacity = edges * 0.85;
    robot.outerEdges.visible = edges > 0.01;
    robot.innerEdges.opacity = edges * 0.4;
    robot.innerEdges.visible = edges > 0.01;
    sun.shadow.intensity = clamp(solid, 0.25, 1);
    for (const { object, home, offset } of robot.exploders) {
      object.position.copy(home).addScaledVector(offset, explode);
    }
    for (const { object, rate } of robot.spinners) object.rotation.z += rate * Math.min(delta, 0.1) * (0.35 + explode);

    // Cables
    wireMaterial.opacity = power;
    pulseMaterial.opacity = power;
    cables.forEach(({ curve, tube, pulses }, index) => {
      tube.visible = power > 0.02;
      pulses.forEach((pulse, i) => {
        pulse.visible = tube.visible;
        curve.getPointAt((i / PULSES + time * (0.32 - index * 0.02)) % 1, pulse.position);
      });
    });

    grid.visible = now.grid > 0.01;
    gridMaterial.opacity = now.grid * 0.22;

    // Path and trail
    robot.tip.getWorldPosition(tipWorld);
    pathGroup.visible = path > 0.02;
    planMaterial.opacity = path * 0.6;
    nodeMaterial.opacity = path;
    trailMaterial.opacity = path;
    for (const { axes, material } of frames) {
      axes.visible = path > 0.02;
      material.opacity = path;
    }
    if (pathGroup.visible) {
      const last = trailPoints[(trailHead + TRAIL - 1) % TRAIL];
      if (last.distanceTo(tipWorld) > 0.035) {
        trailPoints[trailHead].copy(tipWorld);
        trailHead = (trailHead + 1) % TRAIL;
      }
      for (let i = 0; i < TRAIL; i += 1) {
        const age = i / TRAIL;
        matrix.compose(trailPoints[(trailHead + i) % TRAIL], noTurn, scaleVector.setScalar(age));
        trail.setMatrixAt(i, matrix);
      }
      trail.instanceMatrix.needsUpdate = true;
    }

    // Work cell
    cell.visible = cellOn > 0.02;
    cell.scale.setScalar(Math.max(0.001, ease(0, 1, cellOn)));
    const automatic = state === "automation";
    const carrying = automatic && cycle > 0.18 && cycle < 0.69;
    const grip = automatic ? ease(0.13, 0.18, cycle) - ease(0.68, 0.73, cycle) : 0.45;
    for (const { object, side } of robot.fingers) object.position.x = side * lerp(0.36, 0.3, grip);
    if (cell.visible) {
      const advance = ease(0.34, 0.8, cycle);
      incoming.forEach((part, i) => {
        part.visible = i > 0 || !(cycle > 0.18);
        part.position.set(BELT_X, BELT_TOP + PART_H / 2, PICK_Z - i * GAP + advance * GAP);
        part.scale.setScalar(i === 3 ? Math.max(0.001, ease(0.1, 0.5, advance)) : 1);
      });
      slats.forEach((slat, i) => {
        const spacing = beltLength / slats.length;
        const shift = (((advance + count) * GAP) % spacing) + i * spacing;
        slat.position.set(BELT_X, BELT_TOP + 0.002, beltZ - beltLength / 2 + shift);
      });
      stacked.forEach((part, i) => {
        const placed = i < slot || (i === slot && cycle >= 0.69);
        const leaving = slot === 0 && count > 0 && cycle < 0.4 && !placed;
        part.visible = placed || leaving;
        part.scale.setScalar(leaving ? Math.max(0.001, 1 - ease(0.05, 0.35, cycle)) : 1);
        part.position.set(PALLET.x, PALLET.y + PART_H * (i + 0.5), PALLET.z);
      });
      held.visible = carrying;
      held.position.copy(tipWorld);
    }

    renderer.render(scene, camera);
  }

  let request = 0;
  let previous = 0;
  const loop = (stamp: number) => {
    request = requestAnimationFrame(loop);
    const delta = Math.min((stamp - (previous || stamp)) / 1000, 0.05);
    previous = stamp;
    clock += delta;
    frame(delta);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();
  if (reducedMotion) {
    frame(1);
    frame(1);
  } else {
    request = requestAnimationFrame(loop);
  }

  return {
    setState(next) {
      if (next === state) return;
      state = next;
      stateAt = clock;
      if (next === "software") trailPoints.forEach((point) => point.set(0, -10, 0));
      if (reducedMotion) {
        frame(1);
        frame(1);
      }
    },
    dispose() {
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((object) => {
        const { geometry, material } = object as THREE.Mesh;
        geometry?.dispose();
        if (material) (Array.isArray(material) ? material : [material]).forEach((item) => item.dispose());
      });
      environment.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}

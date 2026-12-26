import * as THREE from "three";

export const SHOULDER_Y = 1.3;
export const LOWER = 2.0;
export const UPPER = 1.75;
export const TOOL = 0.86;
const TURRET_Y = 0.55;

type Kind = "shell" | "accent" | "dark" | "steel" | "copper" | "board";

export type Exploder = {
  object: THREE.Object3D;
  home: THREE.Vector3;
  offset: THREE.Vector3;
};

/** Tapered bar between two round joints, extruded along the joint axis (z). */
function linkGeometry(length: number, r0: number, r1: number, depth: number, slot: boolean) {
  const tilt = Math.asin((r0 - r1) / length);
  const shape = new THREE.Shape();
  shape.absarc(0, 0, r0, Math.PI - tilt, 2 * Math.PI + tilt, false);
  shape.absarc(0, length, r1, tilt, Math.PI - tilt, false);
  shape.closePath();
  if (slot) {
    const w = Math.min(r0, r1) * 0.45;
    const from = r0 + 0.24;
    const to = length - r1 - 0.24;
    const hole = new THREE.Path();
    hole.absarc(0, from, w, Math.PI, 2 * Math.PI, false);
    hole.absarc(0, to, w * 0.85, 0, Math.PI, false);
    hole.closePath();
    shape.holes.push(hole);
  }
  const bevel = 0.025;
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: depth - bevel * 2,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 28,
  });
  geometry.translate(0, 0, -depth / 2 + bevel);
  // Bevelled faces have no sharp edges, so the drawing outline is kept here.
  const outline: THREE.Vector3[] = [];
  for (const path of [shape, ...shape.holes]) {
    const points = path.getPoints(24);
    points.forEach((point, i) => {
      const next = points[(i + 1) % points.length];
      for (const z of [-depth / 2, depth / 2]) {
        outline.push(new THREE.Vector3(point.x, point.y, z), new THREE.Vector3(next.x, next.y, z));
      }
    });
  }
  geometry.userData.outline = new THREE.BufferGeometry().setFromPoints(outline);
  return geometry;
}

function toothOutline(target: THREE.Path, teeth: number, root: number, tip: number) {
  const pitch = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i += 1) {
    const corners: [number, number][] = [
      [0, root],
      [0.28, root],
      [0.42, tip],
      [0.72, tip],
      [0.86, root],
    ];
    corners.forEach(([t, r], j) => {
      const a = (i + t) * pitch;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0 && j === 0) target.moveTo(x, y);
      else target.lineTo(x, y);
    });
  }
  target.closePath();
}

export function gearGeometry(teeth: number, root: number, tip: number, bore: number, depth: number) {
  const shape = new THREE.Shape();
  toothOutline(shape, teeth, root, tip);
  const hole = new THREE.Path();
  hole.absarc(0, 0, bore, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.006,
    bevelThickness: 0.006,
    bevelSegments: 1,
    curveSegments: 20,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function ringGearGeometry(teeth: number, inner: number, outer: number, depth: number) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  toothOutline(hole, teeth, inner, inner - 0.026);
  shape.holes.push(hole);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 48 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

/** Cylinder whose axis is z, with softened rims. */
function drum(radius: number, depth: number) {
  const e = Math.min(0.03, depth / 4);
  const h = depth / 2;
  const points = [
    [0, -h],
    [radius - e, -h],
    [radius - e * 0.3, -h + e * 0.3],
    [radius, -h + e],
    [radius, h - e],
    [radius - e * 0.3, h - e * 0.3],
    [radius - e, h],
    [0, h],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(points, 48).rotateX(Math.PI / 2);
}

export function buildRobot() {
  const root = new THREE.Group();
  const exploders: Exploder[] = [];
  const spinners: { object: THREE.Object3D; rate: number }[] = [];
  const wires: { parent: THREE.Object3D; curve: THREE.Curve<THREE.Vector3> }[] = [];

  const make = (color: string, metalness: number, roughness: number) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const materials: Record<Kind, THREE.MeshStandardMaterial> = {
    shell: make("#f4f6f9", 0.05, 0.36),
    accent: make("#02376f", 0.15, 0.34),
    dark: make("#1c2941", 0.35, 0.42),
    steel: make("#aeb8c6", 0.85, 0.3),
    copper: make("#c9773a", 0.75, 0.34),
    board: make("#06315f", 0.1, 0.5),
  };
  const outerEdges = new THREE.LineBasicMaterial({ color: "#0353a4", transparent: true });
  const innerEdges = new THREE.LineBasicMaterial({ color: "#0466c8", transparent: true });

  const add = (
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    kind: Kind,
    position: [number, number, number] = [0, 0, 0],
    options: { inner?: boolean; edges?: boolean } = {},
  ) => {
    const mesh = new THREE.Mesh(geometry, materials[kind]);
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (options.edges !== false) {
      mesh.add(
        new THREE.LineSegments(
          (geometry.userData.outline as THREE.BufferGeometry | undefined) ?? new THREE.EdgesGeometry(geometry, 32),
          options.inner ? innerEdges : outerEdges,
        ),
      );
    }
    parent.add(mesh);
    return mesh;
  };

  const explode = (object: THREE.Object3D, x: number, y: number, z: number) => {
    exploders.push({ object, home: object.position.clone(), offset: new THREE.Vector3(x, y, z) });
  };

  /** One driven joint: gearbox towards the viewer, motor behind. */
  const joint = (parent: THREE.Object3D, y: number, r: number, face: number, spread: number) => {
    const depth = 0.17;
    const front = add(parent, drum(r, depth), "accent", [0, y, face + depth / 2]);
    add(front, drum(r * 0.42, 0.05), "shell", [0, 0, depth / 2 + 0.012]);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      add(front, drum(0.026, 0.03), "steel", [Math.cos(a) * r * 0.74, Math.sin(a) * r * 0.74, depth / 2 + 0.008], {
        edges: false,
      });
    }
    explode(front, 0, 0, spread * 1.3);

    const back = add(parent, drum(r, depth), "accent", [0, y, -face - depth / 2]);
    explode(back, 0, 0, -spread * 1.15);

    const k = r / 0.42;
    const gearbox = new THREE.Group();
    gearbox.position.set(0, y, face + depth / 2);
    parent.add(gearbox);
    add(gearbox, ringGearGeometry(42, 0.31 * k, 0.385 * k, 0.09), "steel", [0, 0, 0], { inner: true });
    const sun = add(gearbox, gearGeometry(14, 0.09 * k, 0.118 * k, 0.03 * k, 0.09), "copper", [0, 0, 0], { inner: true });
    spinners.push({ object: sun, rate: 3 });
    const carrier = new THREE.Group();
    gearbox.add(carrier);
    spinners.push({ object: carrier, rate: 0.75 });
    for (let i = 0; i < 3; i += 1) {
      const a = (i / 3) * Math.PI * 2;
      const planet = add(
        carrier,
        gearGeometry(14, 0.078 * k, 0.103 * k, 0.034 * k, 0.09),
        "steel",
        [Math.cos(a) * 0.2 * k, Math.sin(a) * 0.2 * k, 0],
        { inner: true },
      );
      spinners.push({ object: planet, rate: -3.2 });
    }
    explode(gearbox, 0, 0, spread * 0.72);

    const motor = new THREE.Group();
    motor.position.set(0, y, -face - depth / 2);
    parent.add(motor);
    const stator = new THREE.Shape();
    stator.absarc(0, 0, 0.385 * k, 0, Math.PI * 2, false);
    const bore = new THREE.Path();
    bore.absarc(0, 0, 0.32 * k, 0, Math.PI * 2, true);
    stator.holes.push(bore);
    const statorGeometry = new THREE.ExtrudeGeometry(stator, { depth: 0.12, bevelEnabled: false, curveSegments: 40 });
    statorGeometry.translate(0, 0, -0.06);
    add(motor, statorGeometry, "steel", [0, 0, 0], { inner: true });
    for (let i = 0; i < 9; i += 1) {
      const a = (i / 9) * Math.PI * 2;
      const coil = add(motor, new THREE.BoxGeometry(0.13 * k, 0.1 * k, 0.11), "copper", [
        Math.cos(a) * 0.25 * k,
        Math.sin(a) * 0.25 * k,
        0,
      ], { inner: true });
      coil.rotation.z = a;
    }
    const rotor = add(motor, drum(0.16 * k, 0.12), "dark", [0, 0, 0], { inner: true });
    spinners.push({ object: rotor, rate: 3 });
    explode(motor, 0, 0, -spread * 0.6);
  };

  // Base
  const profile = [
    [0, 0], [0.92, 0], [0.92, 0.07], [0.89, 0.1], [0.74, 0.12], [0.66, 0.2], [0.62, 0.44], [0.6, 0.5], [0, 0.5],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  add(root, new THREE.LatheGeometry(profile, 64), "shell");
  for (let i = 0; i < 8; i += 1) {
    const a = ((i + 0.5) / 8) * Math.PI * 2;
    const bolt = add(root, new THREE.CylinderGeometry(0.045, 0.045, 0.06, 6), "steel", [Math.cos(a) * 0.82, 0.13, Math.sin(a) * 0.82]);
    bolt.castShadow = false;
  }
  add(root, new THREE.CylinderGeometry(0.56, 0.56, 0.06, 56), "dark", [0, 0.525, 0]);

  // Turret and neck
  const turret = new THREE.Group();
  turret.position.y = TURRET_Y;
  root.add(turret);
  add(turret, drum(0.6, 0.2).rotateX(Math.PI / 2), "accent", [0, 0.1, 0]);
  add(turret, linkGeometry(SHOULDER_Y - TURRET_Y - 0.12, 0.4, 0.33, 0.34, false), "shell", [0, 0.12, 0]);
  wires.push({
    parent: turret,
    curve: new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.2, -0.4, 0.05),
      new THREE.Vector3(-0.22, 0.1, 0.05),
      new THREE.Vector3(-0.12, 0.45, 0),
      new THREE.Vector3(0, SHOULDER_Y - TURRET_Y, 0),
    ]),
  });

  // Lower arm: two plates around the neck and the upper arm
  const lower = new THREE.Group();
  lower.position.y = SHOULDER_Y - TURRET_Y;
  turret.add(lower);
  for (const side of [1, -1]) {
    const plate = add(lower, linkGeometry(LOWER, 0.42, 0.35, 0.12, true), "shell", [0, 0, side * 0.25]);
    explode(plate, 0, 0, side * 0.3);
  }
  joint(lower, 0, 0.42, 0.31, 0.95);
  joint(lower, LOWER, 0.35, 0.31, 0.95);

  // Controller board between the plates
  const board = add(lower, new THREE.BoxGeometry(0.3, 0.86, 0.03), "board", [0, LOWER / 2, 0], { inner: true });
  const chips: [number, number, number, number][] = [
    [0, 0.02, 0.17, 0.17], [-0.07, 0.29, 0.08, 0.12], [0.07, 0.27, 0.07, 0.07], [0.05, -0.26, 0.12, 0.08], [-0.08, -0.24, 0.05, 0.14],
  ];
  for (const [x, y, w, h] of chips) {
    for (const z of [0.03, -0.03]) add(board, new THREE.BoxGeometry(w, h, 0.035), "dark", [x, y, z], { inner: true });
  }
  for (let i = 0; i < 7; i += 1) {
    for (const y of [-0.405, 0.405]) {
      add(board, new THREE.BoxGeometry(0.022, 0.04, 0.036), "copper", [-0.11 + i * 0.037, y, 0], { edges: false });
    }
  }
  wires.push({
    parent: lower,
    curve: new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.2, 0.42, 0.06),
      new THREE.Vector3(0.2, LOWER - 0.45, 0.06),
      new THREE.Vector3(0, LOWER, 0),
    ]),
  });

  // Upper arm
  const upper = new THREE.Group();
  upper.position.y = LOWER;
  lower.add(upper);
  add(upper, linkGeometry(UPPER, 0.32, 0.19, 0.32, false), "shell");
  joint(upper, UPPER, 0.2, 0.16, 0.5);
  wires.push({
    parent: upper,
    curve: new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.12, 0.4, 0),
      new THREE.Vector3(-0.07, UPPER - 0.4, 0),
      new THREE.Vector3(0, UPPER, 0),
    ]),
  });

  // Wrist and gripper
  const wrist = new THREE.Group();
  wrist.position.y = UPPER;
  upper.add(wrist);
  add(wrist, new THREE.CylinderGeometry(0.11, 0.14, 0.34, 40), "dark", [0, 0.24, 0]);
  add(wrist, new THREE.CylinderGeometry(0.17, 0.17, 0.06, 40), "steel", [0, 0.43, 0]);
  add(wrist, new THREE.BoxGeometry(0.62, 0.13, 0.2), "accent", [0, 0.525, 0]);
  const fingers = [1, -1].map((side) => {
    const finger = new THREE.Group();
    wrist.add(finger);
    add(finger, new THREE.BoxGeometry(0.075, 0.34, 0.13), "steel", [0, 0.755, 0]);
    add(finger, new THREE.BoxGeometry(0.03, 0.15, 0.14), "dark", [-side * 0.045, 0.85, 0]);
    return { object: finger, side };
  });
  const tip = new THREE.Object3D();
  tip.position.y = TOOL;
  wrist.add(tip);

  return {
    root, turret, lower, upper, wrist, fingers, tip,
    joints: [turret, lower, upper, wrist],
    exploders, spinners, wires, materials, outerEdges, innerEdges,
  };
}

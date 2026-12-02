import { OrthographicCamera, Spherical, Vector3 } from "three";
import { BLUE_NOISE_SIZE, blueNoise } from "../../landing/blue-noise";
import { OCTANTS, bandForScore, type PadBands } from "../pad-cube/pad-values";
import { RESULT_AXES } from "./pad-questions";

type Plane = (u: number, v: number) => Vector3;
type Point = [number, number];

export const PLOT_WIDTH = 460;
export const PLOT_HEIGHT = 377;
const INK = "#222";
const GRID = "#777";
const PAPER = "#ebebeb";
const planeSteps = [-1, -0.5, 0, 0.5, 1];
const DOT_SPACING = 2.35;
export const MARKER_RADIUS = 0.165;

const floor: Plane = (valence, arousal) => new Vector3(valence, -1, arousal);

export type ResultOrbit = { yaw: number; tilt: number };

export function resultCamera({ yaw, tilt }: ResultOrbit) {
  const camera = new OrthographicCamera(-PLOT_WIDTH / 210, PLOT_WIDTH / 210, PLOT_HEIGHT / 210, -PLOT_HEIGHT / 210, 0.1, 20);
  const direction = new Spherical().setFromVector3(new Vector3(-5, 3.35, -5));
  direction.theta += yaw;
  direction.phi += tilt;
  camera.position.setFromSpherical(direction);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  return camera;
}

export function roomSides(camera: OrthographicCamera) {
  return { backX: camera.position.x < 0 ? 1 : -1, backZ: camera.position.z < 0 ? 1 : -1 };
}

export function drawResult(canvas: HTMLCanvasElement, scores: PadBands, orbit: ResultOrbit, lit: boolean) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  ctx.setTransform(canvas.width / PLOT_WIDTH, 0, 0, canvas.height / PLOT_HEIGHT, 0, 0);
  ctx.clearRect(0, 0, PLOT_WIDTH, PLOT_HEIGHT);
  ctx.lineJoin = "round";

  const camera = resultCamera(orbit);
  const { backX, backZ } = roomSides(camera);
  const frontX = -backX;
  const frontZ = -backZ;
  const valenceWall: Plane = (arousal, dominance) => new Vector3(backX, dominance, arousal);
  const arousalWall: Plane = (valence, dominance) => new Vector3(valence, dominance, backZ);
  const projected = new Vector3();
  const noise = blueNoise();

  function sampleNoise(column: number, row: number) {
    const wrap = BLUE_NOISE_SIZE - 1;
    return noise[(row & wrap) * BLUE_NOISE_SIZE + (column & wrap)];
  }

  function project(point: Vector3): Point {
    projected.copy(point).project(camera);
    return [(projected.x + 1) * PLOT_WIDTH / 2, (1 - projected.y) * PLOT_HEIGHT / 2 - 1];
  }

  function path(points: Vector3[], stroke: string, weight: number) {
    ctx.beginPath();
    points.forEach((point, index) => {
      const [x, y] = project(point);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = stroke;
    ctx.lineWidth = weight;
    ctx.stroke();
  }

  function stipple(polygon: Point[], density: number, radius: number, weight: number, spacing = DOT_SPACING) {
    const shape = new Path2D();
    polygon.forEach(([x, y], index) => {
      if (index === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    shape.closePath();

    // Threshold the shared blue-noise tile by tone, then jitter the centers
    // so the drawing reads as dots on paper without a visible lattice.
    const xs = polygon.map(([x]) => x);
    const ys = polygon.map(([, y]) => y);
    const firstColumn = Math.floor(Math.min(...xs) / spacing);
    const lastColumn = Math.ceil(Math.max(...xs) / spacing);
    const firstRow = Math.floor(Math.min(...ys) / spacing);
    const lastRow = Math.ceil(Math.max(...ys) / spacing);
    ctx.save();
    ctx.fillStyle = PAPER;
    ctx.fill(shape);
    ctx.clip(shape);
    ctx.fillStyle = INK;
    ctx.beginPath();
    for (let i = firstColumn; i <= lastColumn; i++) {
      for (let j = firstRow; j <= lastRow; j++) {
        if (sampleNoise(i, j) >= density) continue;
        const x = spacing * (i + 0.62 * (sampleNoise(i + 17, j + 31) / 255 - 0.5));
        const y = spacing * (j + 0.62 * (sampleNoise(i + 39, j + 13) / 255 - 0.5));
        const dot = radius * (0.88 + sampleNoise(i + 8, j + 23) / 1100);
        ctx.moveTo(x + dot, y);
        ctx.arc(x, y, dot, 0, Math.PI * 2);
      }
    }
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = weight;
    ctx.stroke(shape);
  }

  function rectangle(plane: Plane, u0: number, v0: number, u1: number, v1: number) {
    return [plane(u0, v0), plane(u1, v0), plane(u1, v1), plane(u0, v1)];
  }

  function drawPlane(plane: Plane, u: number, v: number, density: number) {
    const outline = rectangle(plane, -1, -1, 1, 1);
    const u0 = bandForScore(u) / 2 - 1;
    const v0 = bandForScore(v) / 2 - 1;
    const shade = rectangle(plane, u0, v0, u0 + 0.5, v0 + 0.5);
    if (lit) {
      path([...outline, outline[0]], INK, 1);
      path([...shade, shade[0]], GRID, 0.55);
    } else {
      stipple(outline.map(project), density, 0.56, 1);
      stipple(shade.map(project), 135, 0.76, 0.65);
    }
    for (const step of planeSteps.slice(1, -1)) {
      path([plane(step, -1), plane(step, 1)], GRID, 0.55);
      path([plane(-1, step), plane(1, step)], GRID, 0.55);
    }
  }

  const { valence, arousal, dominance } = scores;
  drawPlane(valenceWall, arousal, dominance, 52);
  drawPlane(arousalWall, valence, dominance, 37);
  drawPlane(floor, valence, arousal, 22);

  const backBottom = new Vector3(backX, -1, backZ);
  const frontBottom = floor(frontX, frontZ);
  const frontTop = new Vector3(frontX, 1, frontZ);
  const endOfPleasure = floor(backX, frontZ);
  const endOfArousal = floor(frontX, backZ);
  const sideBottom = project(endOfPleasure)[0] < project(endOfArousal)[0] ? endOfPleasure : endOfArousal;
  const sideTop = new Vector3(sideBottom.x, 1, sideBottom.z);
  ctx.setLineDash([2, 3]);
  path([valenceWall(frontZ, 1), frontTop, arousalWall(frontX, 1)], INK, 0.65);
  ctx.setLineDash([]);

  const [pleasureAxis, arousalAxis, dominanceAxis] = RESULT_AXES;
  path([endOfPleasure, frontBottom], INK, 1.7);
  path([frontBottom, endOfArousal], INK, 1.7);
  path([sideBottom, sideTop], INK, 1.45);
  path([backBottom, new Vector3(backX, 1, backZ)], INK, 0.75);

  const marker = new Vector3(valence, dominance, arousal);
  ctx.setLineDash([1.5, 3.2]);
  path([marker, floor(valence, arousal)], INK, 0.65);
  path([marker, valenceWall(arousal, dominance)], INK, 0.65);
  path([marker, arousalWall(valence, dominance)], INK, 0.65);
  ctx.setLineDash([]);

  const [markerX, markerY] = project(marker);
  const markerRadius = MARKER_RADIUS * PLOT_WIDTH / (camera.right - camera.left);
  if (lit) {
    // The WebGL marker occludes the room. Clear the matching region of the
    // annotation layer so the grid and projection guides end at its edge.
    ctx.save();
    ctx.beginPath();
    ctx.arc(markerX, markerY, markerRadius, 0, Math.PI * 2);
    ctx.globalCompositeOperation = "destination-out";
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();
  } else {
    const ring = Array.from({ length: 48 }, (_, index): Point => {
      const angle = index / 48 * Math.PI * 2;
      return [markerX + Math.cos(angle) * markerRadius, markerY + Math.sin(angle) * markerRadius];
    });
    stipple(ring, 248, 0.57, 1.15, 1.25);
  }

  const font = getComputedStyle(canvas).fontFamily;
  ctx.font = `11px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const origin = project(frontBottom);
  for (const [axis, position, end] of [
    [pleasureAxis, floor(0, frontZ), endOfPleasure],
    [arousalAxis, floor(frontX, 0), endOfArousal],
    [dominanceAxis, new Vector3(sideBottom.x, 0, sideBottom.z), null],
  ] as const) {
    const [x, y] = project(position);
    const endpoint = end ? project(end) : null;
    const dx = endpoint ? endpoint[0] - origin[0] : 0;
    const dy = endpoint ? endpoint[1] - origin[1] : 0;
    const angle = endpoint ? Math.atan2(dy * Math.sign(dx), Math.abs(dx)) : -Math.PI / 2;
    ctx.save();
    ctx.translate(x + (endpoint ? 7 * Math.sign(dx) : -10), y + (endpoint ? 14 : 0));
    ctx.rotate(angle);
    ctx.fillStyle = INK;
    ctx.fillText(axis.name.toUpperCase(), 0, 0);
    ctx.restore();
  }

  ctx.font = `11px ${font}`;
  ctx.fillStyle = "#444";
  for (const [name, a, v, d] of OCTANTS) {
    const [x, y] = project(new Vector3(v, d, a));
    const innerCorner = (v === frontX && a === frontZ && d > 0) || (v === backX && a === backZ && d < 0);
    const horizontal = innerCorner ? -d : Math.abs(x - PLOT_WIDTH / 2) < 12 ? 0 : Math.sign(x - PLOT_WIDTH / 2);
    const vertical = horizontal ? 0 : d > 0 ? -10 : 12;
    ctx.textAlign = horizontal < 0 ? "right" : horizontal > 0 ? "left" : "center";
    const labelX = x + (innerCorner ? 15 : 6) * horizontal;
    const labelY = y + vertical;
    const width = ctx.measureText(name).width;
    const left = labelX - width * (horizontal < 0 ? 1 : horizontal > 0 ? 0 : 0.5);
    if (left < markerX + markerRadius && left + width > markerX - markerRadius && Math.abs(labelY - markerY) < markerRadius + 6) continue;
    ctx.fillText(name, labelX, labelY);
  }
}

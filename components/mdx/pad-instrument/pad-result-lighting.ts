import {
  DataTexture,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NearestFilter,
  OrthographicCamera,
  PCFShadowMap,
  PlaneGeometry,
  RedFormat,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { BLUE_NOISE_SIZE, blueNoise } from "../../landing/blue-noise";
import { bandForScore, type PadBands } from "../pad-cube/pad-values";
import { MARKER_RADIUS, PLOT_HEIGHT, PLOT_WIDTH, resultCamera, roomSides, type ResultOrbit } from "./pad-result-plot";

const CELL_SIZE = 0.5;
const SURFACE_OFFSET = 0.006;

const stippleFragment = `
  uniform sampler2D litScene;
  uniform sampler2D markerMask;
  uniform sampler2D ranks;
  uniform vec2 drawingSize;
  varying vec2 sampleUv;

  float rank(vec2 cell) {
    return texture2D(ranks, (cell + 0.5) / ${BLUE_NOISE_SIZE}.0).r;
  }

  void main() {
    vec4 surface = texture2D(litScene, sampleUv);
    float luma = dot(surface.rgb, vec3(0.2126, 0.7152, 0.0722));
    float darkness = 1.0 - sqrt(clamp(luma, 0.0, 1.0));
    bool onMarker = texture2D(markerMask, sampleUv).r > 0.5;
    float density = onMarker ? mix(0.42, 1.0, darkness) : clamp(0.035 + 1.4 * darkness * darkness, 0.035, 0.92);

    vec2 grid = sampleUv * drawingSize / (onMarker ? 1.25 : 2.35);
    vec2 cell = floor(grid);
    vec2 jitter = vec2(rank(cell + vec2(17.0, 31.0)), rank(cell + vec2(39.0, 13.0)));
    vec2 center = 0.5 + (jitter - 0.5) * (onMarker ? 0.09 : 0.29);
    float radius = onMarker ? mix(0.27, 0.51, darkness) : mix(0.17, 0.4, darkness * darkness);
    float distanceToInk = distance(fract(grid), center);
    float antialias = max(fwidth(distanceToInk) * 0.6, 0.015);
    float dotCoverage = 1.0 - smoothstep(radius - antialias, radius + antialias, distanceToInk);
    float dotPresence = 1.0 - smoothstep(density - 0.018, density + 0.018, rank(cell));

    float tone = mix(0.92, 0.08, dotPresence * dotCoverage);
    gl_FragColor = vec4(vec3(tone), surface.a);
  }
`;

function centerOfBand(score: number) {
  return -1 + (bandForScore(score) + 0.5) * CELL_SIZE;
}

export function mountResultLighting(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true });
  if (!context) return null;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const room = new Scene();
  room.add(new HemisphereLight("#fff", "#777", 0.95));
  const key = new DirectionalLight("#fff", 2.25);
  key.position.set(-3, 6, -4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  key.shadow.camera.left = key.shadow.camera.bottom = -2.6;
  key.shadow.camera.right = key.shadow.camera.top = 2.6;
  key.shadow.camera.far = 15;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 3;
  key.shadow.camera.updateProjectionMatrix();
  room.add(key, key.target);

  const wallGeometry = new PlaneGeometry(2, 2);
  const projectionGeometry = new PlaneGeometry(CELL_SIZE, CELL_SIZE);
  const roomPaper = new MeshStandardMaterial({ color: "#dedede", roughness: 0.9 });
  const projectionPaper = new MeshStandardMaterial({ color: "#858585", roughness: 0.95 });
  const markerGeometry = new SphereGeometry(MARKER_RADIUS, 36, 24);
  const markerPaper = new MeshStandardMaterial({ color: "#303030", roughness: 0.62, depthTest: false });

  const floor = new Mesh(wallGeometry, roomPaper);
  const wallX = new Mesh(wallGeometry, roomPaper);
  const wallZ = new Mesh(wallGeometry, roomPaper);
  const floorProjection = new Mesh(projectionGeometry, projectionPaper);
  const xProjection = new Mesh(projectionGeometry, projectionPaper);
  const zProjection = new Mesh(projectionGeometry, projectionPaper);
  for (const surface of [floor, wallX, wallZ, floorProjection, xProjection, zProjection]) {
    surface.receiveShadow = true;
    room.add(surface);
  }
  floor.rotation.x = floorProjection.rotation.x = -Math.PI / 2;
  floor.position.y = -1;
  const marker = new Mesh(markerGeometry, markerPaper);
  marker.castShadow = true;
  marker.receiveShadow = true;
  marker.renderOrder = 1;
  room.add(marker);

  const target = new WebGLRenderTarget(canvas.width, canvas.height, { samples: 4 });
  const mask = new WebGLRenderTarget(canvas.width, canvas.height, { depthBuffer: false });
  const maskScene = new Scene();
  const maskInk = new MeshBasicMaterial({ color: "#fff" });
  const silhouette = new Mesh(markerGeometry, maskInk);
  maskScene.add(silhouette);
  const ranks = new DataTexture(new Uint8Array(blueNoise()), BLUE_NOISE_SIZE, BLUE_NOISE_SIZE, RedFormat);
  ranks.wrapS = ranks.wrapT = RepeatWrapping;
  ranks.minFilter = ranks.magFilter = NearestFilter;
  ranks.needsUpdate = true;
  const screen = new Scene();
  const screenCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
  screenCamera.position.z = 1;
  const screenGeometry = new PlaneGeometry(2, 2);
  const dots = new ShaderMaterial({
    uniforms: {
      litScene: { value: target.texture },
      markerMask: { value: mask.texture },
      ranks: { value: ranks },
      drawingSize: { value: new Vector2(PLOT_WIDTH, PLOT_HEIGHT) },
    },
    vertexShader: `
      varying vec2 sampleUv;
      void main() {
        sampleUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: stippleFragment,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  screen.add(new Mesh(screenGeometry, dots));

  return {
    render({ valence, arousal, dominance }: PadBands, orbit: ResultOrbit) {
      const camera = resultCamera(orbit);
      const { backX, backZ } = roomSides(camera);
      wallX.position.x = backX;
      wallZ.position.z = backZ;
      wallX.rotation.y = xProjection.rotation.y = -backX * Math.PI / 2;
      wallZ.rotation.y = zProjection.rotation.y = backZ === 1 ? Math.PI : 0;
      const x = centerOfBand(valence);
      const y = centerOfBand(dominance);
      const z = centerOfBand(arousal);
      floorProjection.position.set(x, -1 + SURFACE_OFFSET, z);
      xProjection.position.set(backX * (1 - SURFACE_OFFSET), y, z);
      zProjection.position.set(x, y, backZ * (1 - SURFACE_OFFSET));
      marker.position.set(valence, dominance, arousal);
      silhouette.position.copy(marker.position);

      renderer.setRenderTarget(target);
      renderer.render(room, camera);
      renderer.setRenderTarget(mask);
      renderer.render(maskScene, camera);
      renderer.setRenderTarget(null);
      renderer.render(screen, screenCamera);
    },
    dispose() {
      key.shadow.dispose();
      renderer.dispose();
      for (const resource of [wallGeometry, projectionGeometry, markerGeometry, screenGeometry, roomPaper, projectionPaper, markerPaper, dots, target, mask, maskInk, ranks]) {
        resource.dispose();
      }
    },
  };
}

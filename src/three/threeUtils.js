import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function detectSoftwareWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export function createStudioRenderer(container, isSoftwareGl, backgroundHex = 0x0b1426) {
  const width = Math.max(200, container.clientWidth || 640);
  const height = Math.max(180, container.clientHeight || 400);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: backgroundHex === null,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  if (backgroundHex !== null) {
    scene.background = new THREE.Color(backgroundHex);
    scene.fog = new THREE.FogExp2(backgroundHex, 0.045);
  }

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);

  // Balanced 3-point warm/cool studio rig
  const hemi = new THREE.HemisphereLight(0xbfdbfe, 0x0b1426, 0.85);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.1);
  keyLight.position.set(5.5, 8.5, 6);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x60a5fa, 0.9);
  fillLight.position.set(-6, 3.5, 4);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0x818cf8, 1.15);
  rimLight.position.set(-2, 4.5, -7);
  scene.add(rimLight);

  return { renderer, scene, camera, envTexture };
}

export function createCanvasTexture(drawFn, width = 512, height = 512, maxAniso = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAniso || 4);
  texture.needsUpdate = true;
  return texture;
}

export function createContactShadowPlane(radius = 2.6, y = -1.65, opacity = 0.42) {
  const tex = createCanvasTexture((ctx, w, h) => {
    const grad = ctx.createRadialGradient(w / 2, h / 2, 12, w / 2, h / 2, w / 2);
    grad.addColorStop(0, 'rgba(2, 6, 23, 0.95)');
    grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.45)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }, 256, 256);
  const geo = new THREE.PlaneGeometry(radius * 2, radius * 2);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = y;
  return mesh;
}

export function disposeSceneGraph(scene, renderer, envTexture) {
  scene.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        if (m.roughnessMap) m.roughnessMap.dispose();
        if (m.normalMap) m.normalMap.dispose();
        m.dispose();
      });
    }
  });
  if (envTexture) envTexture.dispose();
  renderer.dispose();
}

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Droplets, Layers, RotateCcw } from 'lucide-react';
import { COPY, Lang, NELLORE_WATER_PRESETS } from '../data/aquabestData';

interface WaterPurifier3DProps {
  lang: Lang;
  selectedPresetId?: string;
  onPresetChange?: (presetId: string) => void;
}

type CameraPreset = 'hero' | 'cutaway' | 'water';

interface CameraTargetState {
  pos: THREE.Vector3;
  look: THREE.Vector3;
  active: boolean;
}

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; look: [number, number, number] }> = {
  hero: { pos: [3.2, 2.2, 4.4], look: [0, 1.15, 0] },
  cutaway: { pos: [4.1, 1.65, 2.2], look: [0.35, 1.25, 0] },
  water: { pos: [0.2, 3.8, 3.1], look: [0, 0.25, 0.2] },
};

// Pre-allocated scratch objects for zero GC inside animation loop
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _vec3 = new THREE.Vector3();
const _scale = new THREE.Vector3();
const _raycaster = new THREE.Raycaster();
const _pointer = new THREE.Vector2();
const _waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.04);
const _hitPoint = new THREE.Vector3();

function createRoundedBoxShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
    grad.addColorStop(0, 'rgba(3, 12, 28, 0.65)');
    grad.addColorStop(0.5, 'rgba(3, 12, 28, 0.28)');
    grad.addColorStop(1, 'rgba(3, 12, 28, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawTdsDisplay(
  canvas: HTMLCanvasElement,
  rawTds: number,
  outTds: number,
  label: string
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#071324';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle inner frame
  ctx.strokeStyle = '#1E40AF';
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

  ctx.fillStyle = '#38BDF8';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DR. AQUABEST  ·  AUTO TDS', 22, 36);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('RAW INPUT', 24, 72);
  ctx.fillText('PURIFIED OUTPUT', 190, 72);

  ctx.fillStyle = '#F59E0B';
  ctx.font = '700 40px "JetBrains Mono", monospace';
  ctx.fillText(`${rawTds}`, 24, 118);

  ctx.fillStyle = '#38BDF8';
  ctx.font = '700 44px "JetBrains Mono", monospace';
  ctx.fillText(`${outTds}`, 190, 120);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText('PPM', 120, 118);
  ctx.fillText('PPM', 268, 120);

  // Bottom bar: 3-in-1 minerals
  ctx.fillStyle = '#0F2744';
  ctx.fillRect(16, 142, canvas.width - 32, 42);
  ctx.fillStyle = '#E0F2FE';
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Zn + Cu + Alkaline pH 8.5  |  ' + label.slice(0, 14), 26, 169);
}

function createCartridgeLabelTexture(title: string, subtitle: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 256, 18);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 26px "Outfit", sans-serif';
    ctx.fillText(title, 18, 62);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(subtitle, 18, 94);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const WaterPurifier3D: React.FC<WaterPurifier3DProps> = ({
  lang,
  selectedPresetId = 'borewell',
  onPresetChange,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [explode, setExplode] = useState<number>(0);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [localPresetId, setLocalPresetId] = useState<string>(selectedPresetId);
  const [controlsOpen, setControlsOpen] = useState<boolean>(true);
  const [contextLost, setContextLost] = useState<boolean>(false);

  const activePresetId = onPresetChange ? selectedPresetId : localPresetId;
  const activePreset =
    NELLORE_WATER_PRESETS.find((p) => p.id === activePresetId) ?? NELLORE_WATER_PRESETS[0];

  const explodeRef = useRef<number>(explode);
  explodeRef.current = explode;

  const presetRef = useRef(activePreset);
  presetRef.current = activePreset;

  const camTargetRef = useRef<CameraTargetState>({
    pos: new THREE.Vector3(...CAMERA_PRESETS.hero.pos),
    look: new THREE.Vector3(...CAMERA_PRESETS.hero.look),
    active: false,
  });

  const tdsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const tdsTextureRef = useRef<THREE.CanvasTexture | null>(null);

  const t = COPY[lang].stage3d;

  useEffect(() => {
    const outTds = Math.round(72 + (activePreset.rawTds - 300) * 0.025);
    if (tdsCanvasRef.current && tdsTextureRef.current) {
      drawTdsDisplay(tdsCanvasRef.current, activePreset.rawTds, outTds, activePreset.labelEn);
      tdsTextureRef.current.needsUpdate = true;
    }
  }, [activePreset]);

  const handleSelectCamera = (preset: CameraPreset) => {
    setCameraPreset(preset);
    const cfg = CAMERA_PRESETS[preset];
    camTargetRef.current.pos.set(...cfg.pos);
    camTargetRef.current.look.set(...cfg.look);
    camTargetRef.current.active = true;
    if (preset === 'cutaway' && explode < 0.35) {
      setExplode(0.75);
    } else if (preset === 'hero' && explode > 0.5) {
      setExplode(0);
    }
  };

  const handlePresetClick = (id: string) => {
    if (onPresetChange) {
      onPresetChange(id);
    } else {
      setLocalPresetId(id);
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL strictly for rendering cost parameters
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x061224);
    scene.fog = new THREE.FogExp2(0x061224, 0.048);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.hero.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Mandatory studio environment map on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Balanced 3-point studio lighting rig + warm/cool contrast
    const hemiLight = new THREE.HemisphereLight(0xbae6fd, 0x0f172a, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.3);
    keyLight.position.set(4.5, 6.5, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    rimLight.position.set(-4.2, 3.2, -3.5);
    scene.add(rimLight);

    const fillPoint = new THREE.PointLight(0x0ea5e9, 1.8, 8);
    fillPoint.position.set(0, 1.2, 2.1);
    scene.add(fillPoint);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.hero.look);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.6;
    controls.maxDistance = 8.2;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.enablePan = false;
    controls.addEventListener('start', () => {
      camTargetRef.current.active = false;
    });

    // --- 3D WATER BASIN & INTERACTIVE RIPPLE SHADER ---
    const poolRadius = 5.6;
    const waterUniforms = {
      uTime: { value: 0 },
      uRippleCenter: { value: new THREE.Vector2(0, 0) },
      uRippleStrength: { value: 0 },
      uRippleTime: { value: 0 },
    };

    const waterGeo = new THREE.CircleGeometry(poolRadius, 96);
    waterGeo.rotateX(-Math.PI / 2);

    const waterMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x0369a1),
      roughness: 0.08,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      ior: 1.333,
      transparent: true,
      opacity: 0.9,
    });

    waterMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = waterUniforms.uTime;
      shader.uniforms.uRippleCenter = waterUniforms.uRippleCenter;
      shader.uniforms.uRippleStrength = waterUniforms.uRippleStrength;
      shader.uniforms.uRippleTime = waterUniforms.uRippleTime;

      shader.vertexShader =
        `
        uniform float uTime;
        uniform vec2 uRippleCenter;
        uniform float uRippleStrength;
        uniform float uRippleTime;
        varying float vWaveHeight;
        varying float vRadialDist;
      ` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float distFromCenter = length(transformed.xz);
        float w1 = sin(distFromCenter * 3.4 - uTime * 2.1) * 0.022;
        float w2 = cos(transformed.x * 2.5 + uTime * 1.4) * sin(transformed.z * 2.2 - uTime * 1.7) * 0.014;
        float pDist = length(transformed.xz - uRippleCenter);
        float pointerWave = sin(pDist * 8.0 - uRippleTime * 7.5) * exp(-pDist * 0.9) * exp(-uRippleTime * 1.1) * uRippleStrength * 0.055;
        float totalWave = (w1 + w2 + pointerWave) * smoothstep(5.5, 0.4, distFromCenter);
        transformed.y += totalWave;
        vWaveHeight = totalWave;
        vRadialDist = distFromCenter;
        `
      );

      shader.fragmentShader =
        `
        varying float vWaveHeight;
        varying float vRadialDist;
      ` + shader.fragmentShader;

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        vec3 deepPool = vec3(0.01, 0.16, 0.34);
        vec3 crestGlow = vec3(0.22, 0.74, 0.97);
        float crest = smoothstep(-0.02, 0.035, vWaveHeight);
        diffuseColor.rgb = mix(deepPool, crestGlow, crest * 0.55);
        float edgeFade = smoothstep(5.5, 2.8, vRadialDist);
        diffuseColor.a *= (0.4 + 0.6 * edgeFade);
        `
      );
    };

    const waterSurface = new THREE.Mesh(waterGeo, waterMat);
    waterSurface.position.y = 0.02;
    waterSurface.receiveShadow = true;
    scene.add(waterSurface);

    // Subtle stone plinth under purifier
    const plinthGeo = new THREE.CylinderGeometry(1.15, 1.28, 0.12, 48);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.45,
      metalness: 0.25,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = 0.06;
    plinth.receiveShadow = true;
    scene.add(plinth);

    // Contact shadow plane on top of plinth
    const shadowTex = createContactShadowTexture();
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.4),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.125;
    scene.add(contactShadow);

    // --- COMPOSITE MULTI-PART DR. AQUABEST PURIFIER GROUP ---
    const purifierGroup = new THREE.Group();
    purifierGroup.position.set(0, 0.13, 0);
    scene.add(purifierGroup);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // 1. Rear Pearl-White Beveled Chassis
    const chassisShape = createRoundedBoxShape(1.18, 2.05, 0.14);
    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 4,
    });
    chassisGeo.center();
    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.45,
    });
    const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
    chassisMesh.position.set(0, 1.08, -0.1);
    chassisMesh.castShadow = true;
    chassisMesh.receiveShadow = true;
    purifierGroup.add(chassisMesh);

    // 2. Deep Cobalt-Blue Top Fascia Hood
    const hoodShape = createRoundedBoxShape(1.22, 0.78, 0.14);
    const hoodGeo = new THREE.ExtrudeGeometry(hoodShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 4,
    });
    hoodGeo.center();
    const hoodMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f3b82,
      roughness: 0.18,
      metalness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    });
    const hoodMesh = new THREE.Mesh(hoodGeo, hoodMat);
    hoodMesh.position.set(0, 1.73, 0.18);
    hoodMesh.castShadow = true;
    purifierGroup.add(hoodMesh);

    // 3. Digital Auto TDS Screen (CanvasTexture)
    const tdsCanvas = document.createElement('canvas');
    tdsCanvas.width = 360;
    tdsCanvas.height = 200;
    const outTdsInit = Math.round(72 + (presetRef.current.rawTds - 300) * 0.025);
    drawTdsDisplay(tdsCanvas, presetRef.current.rawTds, outTdsInit, presetRef.current.labelEn);
    tdsCanvasRef.current = tdsCanvas;

    const tdsTexture = new THREE.CanvasTexture(tdsCanvas);
    tdsTexture.colorSpace = THREE.SRGBColorSpace;
    tdsTexture.anisotropy = maxAniso;
    tdsTextureRef.current = tdsTexture;

    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.42),
      new THREE.MeshBasicMaterial({ map: tdsTexture })
    );
    screenMesh.position.set(0, 1.74, 0.382);
    purifierGroup.add(screenMesh);

    // 4. Translucent Optical Storage Tank + Copper Accent Trim
    const copperTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.2,
      metalness: 0.92,
    });
    const trimFrame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.035, 0.36), copperTrimMat);
    trimFrame.position.set(0, 1.32, 0.18);
    purifierGroup.add(trimFrame);

    const tankGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.05,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 1,
      ior: 1.48,
      thickness: 0.35,
      depthWrite: false,
    });
    const tankMesh = new THREE.Mesh(new THREE.BoxGeometry(1.08, 1.14, 0.34), tankGlassMat);
    tankMesh.position.set(0, 0.72, 0.18);
    tankMesh.renderOrder = 4;
    purifierGroup.add(tankMesh);

    // 5. Internal Glowing Purified Water Volume inside Tank
    const innerWaterUniforms = { uTime: waterUniforms.uTime };
    const innerWaterMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.62,
      clearcoat: 1,
    });
    innerWaterMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = innerWaterUniforms.uTime;
      shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        if (transformed.y > 0.35) {
          transformed.y += sin(transformed.x * 8.0 + uTime * 3.0) * 0.018 + cos(transformed.z * 7.0 - uTime * 2.4) * 0.015;
        }
        `
      );
    };
    const innerWaterGeo = new THREE.BoxGeometry(0.98, 0.86, 0.28, 16, 8, 12);
    const innerWaterMesh = new THREE.Mesh(innerWaterGeo, innerWaterMat);
    innerWaterMesh.position.set(0, 0.59, 0.18);
    innerWaterMesh.renderOrder = 2;
    purifierGroup.add(innerWaterMesh);

    // 6. Chrome Gooseneck Dispensing Faucet + Flowing Water Stream
    const faucetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.24, 0.35),
      new THREE.Vector3(0, 1.28, 0.52),
      new THREE.Vector3(0, 1.18, 0.62),
      new THREE.Vector3(0, 0.98, 0.62),
    ]);
    const faucetGeo = new THREE.TubeGeometry(faucetCurve, 24, 0.028, 16, false);
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.12,
      metalness: 0.96,
    });
    const faucetMesh = new THREE.Mesh(faucetGeo, chromeMat);
    faucetMesh.castShadow = true;
    purifierGroup.add(faucetMesh);

    const streamGeo = new THREE.CylinderGeometry(0.013, 0.019, 0.85, 12);
    const streamMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      roughness: 0.05,
      metalness: 0.05,
      transparent: true,
      opacity: 0.72,
      clearcoat: 1,
    });
    const streamMesh = new THREE.Mesh(streamGeo, streamMat);
    streamMesh.position.set(0, 0.54, 0.62);
    purifierGroup.add(streamMesh);

    // Crystal glass cup under faucet
    const glassCupGeo = new THREE.CylinderGeometry(0.14, 0.11, 0.28, 24, 1, true);
    const glassCupMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.05,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const glassCup = new THREE.Mesh(glassCupGeo, glassCupMat);
    glassCup.position.set(0, 0.16, 0.62);
    glassCup.renderOrder = 5;
    purifierGroup.add(glassCup);

    const cupWater = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.105, 0.18, 20),
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        roughness: 0.1,
        transparent: true,
        opacity: 0.68,
      })
    );
    cupWater.position.set(0, 0.11, 0.62);
    purifierGroup.add(cupWater);

    // 7. Exploded 3-in-1 Mineral Cartridge Assembly (RO + UV + Zinc + Copper + Alkaline)
    const cartridgesGroup = new THREE.Group();
    purifierGroup.add(cartridgesGroup);

    const cartridgeSpecs = [
      {
        title: 'RO + TDS',
        sub: '0.0001 Micron',
        color: 0xe2e8f0,
        accent: '#38BDF8',
        metal: 0.45,
        rough: 0.25,
        baseX: -0.34,
        explodeX: -1.15,
        explodeZ: 0.35,
      },
      {
        title: 'ZINC + Cu',
        sub: 'Immunity Active',
        color: 0xd97706,
        accent: '#F59E0B',
        metal: 0.9,
        rough: 0.18,
        baseX: 0,
        explodeX: 0.95,
        explodeZ: 0.62,
      },
      {
        title: 'ALKALINE',
        sub: 'pH 8.5+ Mineral',
        color: 0x0284c7,
        accent: '#0EA5E9',
        metal: 0.35,
        rough: 0.22,
        baseX: 0.34,
        explodeX: 1.55,
        explodeZ: 0.25,
      },
    ];

    const cartridgeMeshes: { group: THREE.Group; baseX: number; explodeX: number; explodeZ: number }[] = [];

    cartridgeSpecs.forEach((spec) => {
      const cGroup = new THREE.Group();
      cGroup.position.set(spec.baseX, 0.95, -0.04);

      const bodyGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.88, 28);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        metalness: spec.metal,
        roughness: spec.rough,
      });
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      bodyMesh.castShadow = true;
      cGroup.add(bodyMesh);

      // End caps
      const capGeo = new THREE.CylinderGeometry(0.122, 0.122, 0.08, 28);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.35,
        metalness: 0.6,
      });
      const topCap = new THREE.Mesh(capGeo, capMat);
      topCap.position.y = 0.44;
      const botCap = new THREE.Mesh(capGeo, capMat);
      botCap.position.y = -0.44;
      cGroup.add(topCap, botCap);

      // Label plate facing camera
      const labelTex = createCartridgeLabelTexture(spec.title, spec.sub, spec.accent);
      labelTex.anisotropy = maxAniso;
      const labelPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.2, 0.11),
        new THREE.MeshBasicMaterial({ map: labelTex })
      );
      labelPlane.position.set(0, 0.05, 0.115);
      cGroup.add(labelPlane);

      cartridgesGroup.add(cGroup);
      cartridgeMeshes.push({
        group: cGroup,
        baseX: spec.baseX,
        explodeX: spec.explodeX,
        explodeZ: spec.explodeZ,
      });
    });

    // 8. InstancedMesh Rising Mineral Micro-Bubbles (48 instances, zero GC)
    const bubbleCount = 48;
    const bubbleGeo = new THREE.SphereGeometry(0.018, 12, 12);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.05,
      metalness: 0.1,
      transparent: true,
      opacity: 0.78,
    });
    const bubblesInstanced = new THREE.InstancedMesh(bubbleGeo, bubbleMat, bubbleCount);
    bubblesInstanced.frustumCulled = false;

    const bubbleData = Array.from({ length: bubbleCount }, (_, i) => ({
      x: (Math.sin(i * 12.7) * 0.42),
      y: 0.2 + (i / bubbleCount) * 0.85,
      z: 0.18 + (Math.cos(i * 7.3) * 0.1),
      speed: 0.18 + (i % 5) * 0.045,
      scale: 0.65 + (i % 4) * 0.25,
    }));
    purifierGroup.add(bubblesInstanced);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer ripple handler
    let rippleStartTime = -10;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);
      if (_raycaster.ray.intersectPlane(_waterPlane, _hitPoint)) {
        if (_hitPoint.length() < poolRadius) {
          waterUniforms.uRippleCenter.value.set(_hitPoint.x, _hitPoint.z);
          waterUniforms.uRippleStrength.value = 1.0;
          rippleStartTime = clock.getElapsedTime();
        }
      }
    };
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    // ResizeObserver for crisp layout transitions
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop with software-WebGL afterDraw pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let currentExplode = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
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
    }

    function tick() {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        waterUniforms.uTime.value = elapsed;
        waterUniforms.uRippleTime.value = Math.max(0, elapsed - rippleStartTime);
      }

      // Smooth exponential damping on cartridge exploded state
      currentExplode = THREE.MathUtils.damp(currentExplode, explodeRef.current, 6, delta);
      for (let i = 0; i < cartridgeMeshes.length; i++) {
        const cm = cartridgeMeshes[i];
        cm.group.position.x = THREE.MathUtils.lerp(cm.baseX, cm.explodeX, currentExplode);
        cm.group.position.z = THREE.MathUtils.lerp(-0.04, cm.explodeZ, currentExplode);
      }

      // Slightly shift glass tank forward/transparent feel during cutaway
      tankMesh.position.z = THREE.MathUtils.lerp(0.18, 0.22, currentExplode);
      streamMesh.scale.x = 1 + Math.sin(elapsed * 12) * 0.06;
      streamMesh.scale.z = 1 + Math.cos(elapsed * 12) * 0.06;

      // Update InstancedMesh rising bubbles with zero allocations
      for (let i = 0; i < bubbleCount; i++) {
        const b = bubbleData[i];
        if (!prefersReducedMotion) {
          b.y += b.speed * delta;
          if (b.y > 0.98) b.y = 0.2;
        }
        _vec3.set(b.x + Math.sin(elapsed * 2 + i) * 0.025, b.y, b.z);
        _scale.setScalar(b.scale);
        _mat4.compose(_vec3, _quat, _scale);
        bubblesInstanced.setMatrixAt(i, _mat4);
      }
      bubblesInstanced.instanceMatrix.needsUpdate = true;

      // Smooth camera preset transition
      if (camTargetRef.current.active) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetRef.current.pos.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetRef.current.pos.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetRef.current.pos.z, 5.5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, camTargetRef.current.look.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, camTargetRef.current.look.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, camTargetRef.current.look.z, 5.5, delta);

        if (camera.position.distanceTo(camTargetRef.current.pos) < 0.03) {
          camTargetRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      envTexture.dispose();
      shadowTex.dispose();
      tdsTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[540px] md:h-[600px] rounded-2xl overflow-hidden bg-[#061224] border border-slate-800/80 shadow-xl select-none">
      {/* Isolated WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Context Lost / Fallback Overlay */}
      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#061224] text-slate-100 p-6 text-center z-20">
          <Droplets className="w-10 h-10 text-sky-400 mb-3" />
          <p className="text-base font-semibold">3D Water Viewport Paused</p>
          <p className="text-sm text-slate-400 mt-1">
            Dr. Aquabest Optim · Auto TDS + Zinc + Copper + Alkaline 3-in-1
          </p>
        </div>
      )}

      {/* Minimal Top-Left Spec Overlay (Static Typography, No Pulsing Dots) */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none max-w-xs sm:max-w-md">
        <div className="bg-[#08162B]/90 border border-slate-700/70 rounded-xl px-4 py-3 text-white">
          <p className="text-xs font-medium text-sky-300 tracking-tight">
            {activePreset.labelEn} · {activePreset.rawTds} PPM → {Math.round(72 + (activePreset.rawTds - 300) * 0.025)} PPM
          </p>
          <p className="text-sm font-semibold text-white mt-0.5">
            Dr. Aquabest Optim · Zinc + Copper + Alkaline 3-in-1
          </p>
        </div>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion, No backdrop-filter) */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 bottom-4 z-10 w-[min(900px,calc(100%-24px))] transition-transform duration-200 ease-out ${
          controlsOpen ? 'translate-y-0' : 'translate-y-[calc(100%-36px)]'
        }`}
      >
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setControlsOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-t-lg bg-[#0B1C36] border border-b-0 border-slate-700 text-xs font-medium text-sky-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {controlsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            <span>{controlsOpen ? t.hideControls : t.showControls}</span>
          </button>
        </div>

        <div className="bg-[#08162B]/95 border border-slate-700/80 rounded-xl p-3 sm:p-4 text-slate-100 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Water Source Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-xs font-medium text-slate-400 whitespace-nowrap shrink-0">
                {t.sourceLabel}:
              </span>
              <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800">
                {NELLORE_WATER_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset.id)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePresetId === preset.id
                        ? 'bg-sky-600 text-white'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {lang === 'te' ? preset.labelTe.split(' ')[0] : preset.labelEn.split(' ')[0]} ·{' '}
                    <span className="font-mono-nums">{preset.rawTds}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exploded Cartridge Slider */}
            <div className="flex items-center gap-3 min-w-[200px]">
              <Layers className="w-4 h-4 text-sky-400 shrink-0" />
              <label htmlFor="explode-range" className="text-xs font-medium text-slate-300 whitespace-nowrap shrink-0">
                {t.explodeLabel}
              </label>
              <input
                id="explode-range"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={explode}
                onChange={(e) => setExplode(parseFloat(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <span className="text-xs font-mono-nums text-sky-300 w-9 text-right">
                {Math.round(explode * 100)}%
              </span>
            </div>

            {/* Camera Angle Presets */}
            <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800 shrink-0">
              {(['hero', 'cutaway', 'water'] as CameraPreset[]).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleSelectCamera(preset)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    cameraPreset === preset
                      ? 'bg-slate-100 text-slate-950'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {preset === 'hero' && <RotateCcw className="w-3 h-3 inline mr-1 -mt-0.5" />}
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

function samplePalette(h, beach, coast, midSlope, ridgeCyan, peakBright, outColor) {
  if (h < 0.08) {
    outColor.lerpColors(beach, coast, h / 0.08);
  } else if (h < 0.28) {
    outColor.lerpColors(coast, midSlope, (h - 0.08) / 0.2);
  } else if (h < 0.72) {
    outColor.lerpColors(midSlope, ridgeCyan, (h - 0.28) / 0.44);
  } else {
    outColor.lerpColors(ridgeCyan, peakBright, (h - 0.72) / 0.28);
  }
  return outColor;
}

function applyGlbGradientColors(root, terrainMat, options = {}) {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const minY = box.min.y;
  const maxY = box.max.y;
  const spanY = Math.max(maxY - minY, 1e-5);

  const beach = new THREE.Color(options.terrainBeachColor ?? 0x9be7e7);
  const coast = new THREE.Color(0x0c2233);
  const midSlope = new THREE.Color(0x164a5c);
  const ridgeCyan = new THREE.Color(0x29c5c5);
  const peakBright = new THREE.Color(0x7cf7f7);
  const tmp = new THREE.Color();
  const vertex = new THREE.Vector3();

  root.traverse((child) => {
    if (!child.isMesh || !child.geometry) return;

    const geom = child.geometry;
    const pos = geom.attributes.position;
    if (!pos || pos.count === 0) return;

    if (!geom.attributes.normal) {
      geom.computeVertexNormals();
    }

    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      vertex.fromBufferAttribute(pos, i).applyMatrix4(child.matrixWorld);
      const h = THREE.MathUtils.clamp((vertex.y - minY) / spanY, 0, 1);
      samplePalette(h, beach, coast, midSlope, ridgeCyan, peakBright, tmp);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    child.material = terrainMat;
  });

  terrainMat.vertexColors = true;
  terrainMat.needsUpdate = true;
}

function loadGlbModel(url, targetSpanX, targetSpanZ) {
  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader();
    loader.load(
      url,
      (gltf) => {
        const root = gltf.scene || gltf.scenes?.[0];
        if (!root) {
          reject(new Error("GLB sans scène"));
          return;
        }

        root.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const scaleX = size.x > 1e-5 ? targetSpanX / size.x : 1;
        const scaleZ = size.z > 1e-5 ? targetSpanZ / size.z : 1;
        const horizontalScale = Math.min(scaleX, scaleZ);

        root.scale.set(horizontalScale, horizontalScale, horizontalScale);
        root.position.set(
          -center.x * horizontalScale,
          -box.min.y * horizontalScale - 0.1,
          -center.z * horizontalScale
        );

        resolve(root);
      },
      undefined,
      (err) => reject(err)
    );
  });
}

function loadPngTexture(url) {
  return new Promise((resolve, reject) => {
    const texLoader = new THREE.TextureLoader();
    texLoader.load(
      url,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.needsUpdate = true;
        resolve(texture);
      },
      undefined,
      (err) => reject(err)
    );
  });
}

function createContourPlane(texture, width, height, yPos = 0, options = {}) {
  const geom = new THREE.PlaneGeometry(width, height);
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    color: options.contourColor ?? 0x29c5c5,
    transparent: true,
    opacity: options.contourOpacity ?? 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geom, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(
    options.contourOffsetX ?? 0,
    yPos,
    options.contourOffsetZ ?? 0
  );

  const scale = options.contourScale ?? 1;
  mesh.scale.set(scale, scale, scale);

  return { mesh, geom, mat };
}

function createSeaRelief(width, depth, yPos, options = {}) {
  const segX = options.seaSegmentsX ?? 128;
  const segZ = options.seaSegmentsZ ?? 128;
  const geom = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geom.rotateX(-Math.PI / 2);

  const basePos = new Float32Array(geom.attributes.position.array);

  const mat = new THREE.MeshStandardMaterial({
    color: options.seaColor ?? 0x071b29,
    emissive: options.seaEmissive ?? 0x052430,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.55,
    transparent: true,
    opacity: options.seaOpacity ?? 0.92,
  });

  const mesh = new THREE.Mesh(geom, mat);
  mesh.position.y = yPos;

  const waveAmp = options.waveAmplitude ?? 0.012;
  const waveFreq = options.waveFrequency ?? 3.2;

  const updateWaves = (time) => {
    const posAttr = geom.attributes.position;
    const arr = posAttr.array;
    for (let i = 0; i < arr.length; i += 3) {
      const x = basePos[i];
      const z = basePos[i + 2];
      const wave1 = Math.sin(x * waveFreq + time * 1.6) * Math.cos(z * waveFreq * 0.85 + time * 1.2);
      const wave2 = Math.sin((x + z) * waveFreq * 1.7 - time * 2.1) * 0.45;
      arr[i + 1] = (wave1 + wave2) * waveAmp;
    }
    posAttr.needsUpdate = true;
    geom.computeVertexNormals();
  };

  return { mesh, geom, mat, updateWaves };
}

function createBeachBand(texture, width, height, yPos, options = {}) {
  const geom = new THREE.PlaneGeometry(width, height);
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    color: options.beachColor ?? 0xb8ecec,
    transparent: true,
    opacity: options.beachOpacity ?? 0.58,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geom, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(
    options.contourOffsetX ?? 0,
    yPos,
    options.contourOffsetZ ?? 0
  );

  const scale = options.beachScale ?? options.contourScale ?? 1.02;
  mesh.scale.set(scale, scale, scale);

  return { mesh, geom, mat };
}

function hexToCss(hex) {
  return `#${Number(hex).toString(16).padStart(6, "0")}`;
}

function mountLegend(container, options = {}) {
  if (options.showLegend === false) return null;

  const items = options.legendItems ?? [
    { label: "Sommets / Crêtes", color: hexToCss(0x7cf7f7) },
    { label: "Relief & Cirques", color: hexToCss(0x29c5c5) },
    { label: "Plage / Lagon", color: hexToCss(options.beachColor ?? 0xb8ecec) },
    { label: "Contour côtier", color: hexToCss(options.contourColor ?? 0x29c5c5) },
    { label: "Mer", color: hexToCss(options.seaColor ?? 0x071b29) },
  ];

  const legendEl = document.createElement("aside");
  legendEl.className = "reunion-legend";
  legendEl.setAttribute("aria-label", "Légende de la carte");

  Object.assign(legendEl.style, {
    position: "absolute",
    bottom: "12px",
    left: "12px",
    zIndex: "10",
    pointerEvents: "none",
    padding: "10px 12px",
    borderRadius: "10px",
    background: "rgba(6, 18, 28, 0.76)",
    border: "1px solid rgba(124, 247, 247, 0.22)",
    backdropFilter: "blur(6px)",
    color: "#e2f8fa",
    fontFamily: "system-ui, -apple-system, sans-serif",
    fontSize: "12px",
    lineHeight: "1.4",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
  });

  const titleEl = document.createElement("div");
  titleEl.textContent = options.legendTitle ?? "La Réunion — Relief";
  Object.assign(titleEl.style, {
    fontWeight: "600",
    fontSize: "12px",
    letterSpacing: "0.03em",
    marginBottom: "6px",
    color: "#7cf7f7",
  });
  legendEl.appendChild(titleEl);

  const listEl = document.createElement("ul");
  Object.assign(listEl.style, {
    listStyle: "none",
    margin: "0",
    padding: "0",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  });

  items.forEach((item) => {
    const li = document.createElement("li");
    Object.assign(li.style, {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    });

    const swatch = document.createElement("span");
    Object.assign(swatch.style, {
      width: "11px",
      height: "11px",
      borderRadius: "3px",
      backgroundColor: item.color,
      border: "1px solid rgba(255, 255, 255, 0.25)",
      flexShrink: "0",
    });

    const text = document.createElement("span");
    text.textContent = item.label;

    li.appendChild(swatch);
    li.appendChild(text);
    listEl.appendChild(li);
  });

  legendEl.appendChild(listEl);
  container.appendChild(legendEl);

  return legendEl;
}

function disposeObjectGeometries(obj) {
  if (!obj) return;
  obj.traverse((child) => {
    if (child.isMesh) {
      if (child.geometry) child.geometry.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose());
      } else if (child.material) {
        child.material.dispose();
      }
    }
  });
}

export function initReunionScene(container, options = {}) {
  if (!container) return null;

  const glbUrl = options.glbUrl || "/assets/img/reunion.glb";
  const pngUrl = options.pngUrl || "/assets/img/reunion-forme.png";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const width = Math.max(container.clientWidth || 0, 320);
  const height = Math.max(container.clientHeight || 0, 280);

  const prevPosition = window.getComputedStyle(container).position;
  if (prevPosition === "static") {
    container.style.position = "relative";
  }

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  camera.position.set(0, 1.85, 3.25);
  camera.lookAt(0, 0.18, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);

  container.innerHTML = "";
  container.appendChild(renderer.domElement);
  const legendEl = mountLegend(container, options);

  const ambientLight = new THREE.AmbientLight(0xbbe6f5, 0.45);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0x29c5c5, 1.85);
  keyLight.position.set(3.2, 3.6, 2.2);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.85);
  rimLight.position.set(-3.0, 2.4, -2.6);
  scene.add(rimLight);

  const islandGroup = new THREE.Group();
  const spanX = options.spanX ?? 2.7;
  const spanZ = options.spanZ ?? 2.35;

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.18,
  });

  scene.add(islandGroup);

  let disposed = false;
  let glbRoot = null;
  let pngTexture = null;
  let contourItem = null;
  let beachItem = null;
  let seaItem = null;

  Promise.all([
    loadGlbModel(glbUrl, spanX, spanZ),
    pngUrl ? loadPngTexture(pngUrl) : Promise.resolve(null),
  ])
    .then(([loadedRoot, loadedTex]) => {
      if (disposed) {
        disposeObjectGeometries(loadedRoot);
        if (loadedTex) loadedTex.dispose();
        return;
      }

      glbRoot = loadedRoot;
      pngTexture = loadedTex;

      applyGlbGradientColors(loadedRoot, terrainMat, options);
      islandGroup.add(loadedRoot);

      islandGroup.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(loadedRoot);

      const seaY = box.min.y + (options.seaLevelOffset ?? 0.035);
      seaItem = createSeaRelief(
        options.seaWidth ?? 9.5,
        options.seaDepth ?? 9.5,
        seaY,
        options
      );
      islandGroup.add(seaItem.mesh);

      if (pngTexture) {
        beachItem = createBeachBand(pngTexture, spanX, spanZ, seaY + 0.004, options);
        islandGroup.add(beachItem.mesh);

        contourItem = createContourPlane(
          pngTexture,
          spanX,
          spanZ,
          seaY + (options.contourYOffset ?? 0.008),
          options
        );
        islandGroup.add(contourItem.mesh);
      }
    })
    .catch((err) => {
      console.error("Erreur chargement GLB / contour PNG :", err);
    });

  let pointerX = 0;
  let pointerY = 0;

  const onPointerMove = (e) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  container.addEventListener("pointermove", onPointerMove);

  let rafId = null;
  let autoYaw = 0;
  const startTime = performance.now();

  const tick = (now = performance.now()) => {
    if (disposed) return;

    const elapsed = (now - startTime) * 0.001;

    if (!prefersReducedMotion && !document.hidden) {
      autoYaw += 0.0025;
      if (seaItem) {
        seaItem.updateWaves(elapsed);
      }
    }

    const desiredYaw = autoYaw + pointerX * 0.35;
    const desiredPitch = pointerY * 0.14;

    islandGroup.rotation.y += (desiredYaw - islandGroup.rotation.y) * 0.06;
    islandGroup.rotation.x += (desiredPitch - islandGroup.rotation.x) * 0.06;

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(tick);
  };

  tick();

  const onResize = () => {
    if (disposed || !container) return;
    const nextW = Math.max(container.clientWidth || 0, 320);
    const nextH = Math.max(container.clientHeight || 0, 280);
    camera.aspect = nextW / nextH;
    camera.updateProjectionMatrix();
    renderer.setSize(nextW, nextH);
  };

  window.addEventListener("resize", onResize);

  return () => {
    disposed = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener("resize", onResize);
    container.removeEventListener("pointermove", onPointerMove);

    if (legendEl && legendEl.parentNode) {
      legendEl.parentNode.removeChild(legendEl);
    }

    disposeObjectGeometries(glbRoot);
    if (contourItem) {
      contourItem.geom.dispose();
      contourItem.mat.dispose();
    }
    if (beachItem) {
      beachItem.geom.dispose();
      beachItem.mat.dispose();
    }
    if (seaItem) {
      seaItem.geom.dispose();
      seaItem.mat.dispose();
    }
    if (pngTexture) pngTexture.dispose();
    terrainMat.dispose();
    renderer.dispose();
  };
}

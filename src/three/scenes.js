import * as THREE from 'three';
import { createCanvasTexture, createContactShadowPlane } from './threeUtils.js';

function createBookPageTexture(side, maxAniso) {
  return createCanvasTexture(
    (ctx, w, h) => {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);

      // Subtle paper fiber lines
      ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
      for (let i = 0; i < 40; i += 1) {
        ctx.fillRect(0, i * 13, w, 1);
      }

      // Page border rule
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.strokeRect(26, 26, w - 52, h - 52);

      if (side === 'left') {
        ctx.fillStyle = '#1d4ed8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CHAPTER 01', 50, 74);

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('Python Loops', 50, 120);

        ctx.fillStyle = '#475569';
        ctx.font = '18px sans-serif';
        const lines = [
          'for item in sequence:',
          '    process(item)',
          '',
          'range(start, stop, step)',
          'Half-open interval [a, b)',
          'prevents off-by-one bugs.',
        ];
        lines.forEach((line, idx) => {
          ctx.fillStyle = idx < 2 || idx === 3 ? '#1e3a8a' : '#475569';
          ctx.font = idx < 2 || idx === 3 ? 'bold 19px monospace' : '18px sans-serif';
          ctx.fillText(line, 50, 180 + idx * 34);
        });

        // Mini flowchart diagram
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 3;
        ctx.strokeRect(52, 392, 130, 56);
        ctx.fillStyle = '#1d4ed8';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('Condition', 76, 426);

        ctx.beginPath();
        ctx.moveTo(182, 420);
        ctx.lineTo(250, 420);
        ctx.stroke();

        ctx.strokeStyle = '#6366f1';
        ctx.strokeRect(250, 392, 160, 56);
        ctx.fillStyle = '#4338ca';
        ctx.fillText('Loop Body', 284, 426);
      } else {
        ctx.fillStyle = '#6366f1';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CONCEPT VISUAL', 50, 74);

        // Clean circular loop diagram
        const cx = w / 2;
        const cy = 225;
        ctx.strokeStyle = '#1d4ed8';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, 98, -0.4, Math.PI * 1.65);
        ctx.stroke();

        // Highlight node dots
        [0, 1, 2, 3, 4].forEach((i) => {
          const ang = (i / 5) * Math.PI * 2 - Math.PI / 2;
          const x = cx + Math.cos(ang) * 98;
          const y = cy + Math.sin(ang) * 98;
          ctx.fillStyle = i === 0 ? '#38bdf8' : '#0f172a';
          ctx.beginPath();
          ctx.arc(x, y, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 15px monospace';
          ctx.fillText(String(i), x - 5, y + 5);
        });

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('Iteration Cycle', cx - 68, cy + 8);

        ctx.fillStyle = '#334155';
        ctx.font = '17px sans-serif';
        ctx.fillText('break  →  exit loop', 56, 385);
        ctx.fillText('continue → next cycle', 56, 420);
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(56, 444, 340, 8);
      }
    },
    512,
    560,
    maxAniso
  );
}

function createPdfCoverTexture(maxAniso) {
  return createCanvasTexture(
    (ctx, w, h) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // Header band
      const grad = ctx.createLinearGradient(0, 0, w, 120);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#1d4ed8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, 120);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('PDF STUDY MODULE', 38, 52);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('Python Loops.pdf', 38, 96);

      // Document lines
      ctx.fillStyle = '#cbd5e1';
      for (let i = 0; i < 6; i += 1) {
        ctx.fillRect(38, 165 + i * 28, i % 3 === 2 ? w * 0.56 : w - 76, 12);
      }

      // Highlight chart block
      ctx.fillStyle = '#eff6ff';
      ctx.fillRect(38, 355, w - 76, 160);
      ctx.strokeStyle = '#bfdbfe';
      ctx.lineWidth = 3;
      ctx.strokeRect(38, 355, w - 76, 160);

      const bars = [56, 98, 82, 122, 108];
      bars.forEach((bh, idx) => {
        ctx.fillStyle = idx === 3 ? '#2563eb' : '#60a5fa';
        ctx.fillRect(72 + idx * 78, 495 - bh, 46, bh);
      });

      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(38, 548, w * 0.7, 10);
      ctx.fillRect(38, 572, w * 0.52, 10);
    },
    512,
    640,
    maxAniso
  );
}

// 1. LOGIN / SIGNUP: Realistic Floating 3D Open Book + Orbiting Knowledge Elements
export function buildBookScene(scene, camera, renderer) {
  camera.position.set(0.2, 2.35, 6.2);
  camera.lookAt(0, 0.25, 0);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const root = new THREE.Group();
  scene.add(root);

  const navyLeather = new THREE.MeshStandardMaterial({
    color: 0x0f2554,
    roughness: 0.62,
    metalness: 0.12,
  });
  const royalAccent = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.35,
    metalness: 0.35,
  });
  const brassMetal = new THREE.MeshPhysicalMaterial({
    color: 0xd9b36c,
    metalness: 0.9,
    roughness: 0.24,
    clearcoat: 0.5,
  });
  const paperEdge = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.85,
    metalness: 0.02,
  });

  // Articulated open book group
  const book = new THREE.Group();
  book.rotation.set(0.22, -0.32, 0.04);
  book.position.y = 0.25;
  root.add(book);

  // Spine cradle
  const spineGeo = new THREE.CylinderGeometry(0.16, 0.16, 2.65, 24, 1, false, 0, Math.PI);
  const spine = new THREE.Mesh(spineGeo, navyLeather);
  spine.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  spine.position.y = -0.14;
  book.add(spine);

  // Gold spine bands
  [-0.95, -0.3, 0.3, 0.95].forEach((zPos) => {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.018, 12, 24, Math.PI), brassMetal);
    rib.position.set(0, -0.14, zPos);
    rib.rotation.z = Math.PI;
    book.add(rib);
  });

  // Left and Right beveled boards + curved page blocks
  const leftTex = createBookPageTexture('left', maxAniso);
  const rightTex = createBookPageTexture('right', maxAniso);

  [-1, 1].forEach((dir) => {
    const wing = new THREE.Group();
    wing.rotation.z = dir * -0.16;

    const cover = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.08, 2.68), navyLeather);
    cover.position.set(dir * 1.02, -0.12, 0);
    cover.castShadow = true;
    cover.receiveShadow = true;
    wing.add(cover);

    // Metallic corner guards
    const corner = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.095, 0.24), brassMetal);
    corner.position.set(dir * 1.89, -0.12, 1.22);
    wing.add(corner);
    const cornerBack = corner.clone();
    cornerBack.position.z = -1.22;
    wing.add(cornerBack);

    // Page block
    const pages = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.22, 2.48), paperEdge);
    pages.position.set(dir * 0.96, 0.03, 0);
    pages.castShadow = true;
    pages.receiveShadow = true;
    wing.add(pages);

    // Printed curved top sheet
    const sheetGeo = new THREE.PlaneGeometry(1.8, 2.46, 16, 1);
    const pos = sheetGeo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const px = pos.getX(i);
      const norm = dir === -1 ? (px + 0.9) / 1.8 : (0.9 - px) / 1.8;
      pos.setZ(i, Math.sin(norm * Math.PI) * 0.09);
    }
    sheetGeo.computeVertexNormals();
    const sheetMat = new THREE.MeshStandardMaterial({
      map: dir === -1 ? leftTex : rightTex,
      roughness: 0.72,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const sheet = new THREE.Mesh(sheetGeo, sheetMat);
    sheet.rotation.x = -Math.PI / 2;
    sheet.position.set(dir * 0.96, 0.145, 0);
    wing.add(sheet);

    book.add(wing);
  });

  // Silk bookmark ribbon
  const ribbonCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.12, 0.2),
    new THREE.Vector3(0.18, 0.06, 1.38),
    new THREE.Vector3(0.28, -0.35, 1.65),
  ]);
  const ribbon = new THREE.Mesh(new THREE.TubeGeometry(ribbonCurve, 20, 0.032, 8, false), royalAccent);
  book.add(ribbon);

  // Orbiting knowledge rings
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.75, 0.018, 12, 96),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.5,
      metalness: 0.7,
      roughness: 0.2,
    })
  );
  ring1.rotation.set(Math.PI * 0.42, 0.25, 0);
  ring1.position.y = 0.25;
  root.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(3.25, 0.014, 10, 96),
    new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.4,
      metalness: 0.7,
      roughness: 0.25,
    })
  );
  ring2.rotation.set(Math.PI * 0.58, -0.35, 0.2);
  ring2.position.y = 0.2;
  root.add(ring2);

  // Floating geometric knowledge crystals
  const nodes = [];
  const nodeGeo = new THREE.OctahedronGeometry(0.14, 0);
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2;
    const mat = new THREE.MeshPhysicalMaterial({
      color: i % 2 === 0 ? 0x38bdf8 : 0x818cf8,
      metalness: 0.35,
      roughness: 0.12,
      clearcoat: 1,
      emissive: i % 2 === 0 ? 0x0369a1 : 0x3730a3,
      emissiveIntensity: 0.35,
    });
    const mesh = new THREE.Mesh(nodeGeo, mat);
    mesh.userData = { angle, radius: 2.35 + (i % 2) * 0.55, baseY: 0.5 + (i % 3) * 0.45, speed: 0.35 + i * 0.04 };
    root.add(mesh);
    nodes.push(mesh);
  }

  // Subtle educational particle field (InstancedMesh)
  const particleCount = 60;
  const pGeo = new THREE.SphereGeometry(0.032, 8, 8);
  const pMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.65 });
  const particles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < particleCount; i += 1) {
    const r = 2.4 + Math.random() * 3.1;
    const theta = Math.random() * Math.PI * 2;
    dummy.position.set(Math.cos(theta) * r, -1.0 + Math.random() * 3.4, Math.sin(theta) * r * 0.8);
    const s = 0.5 + Math.random() * 1.1;
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    particles.setMatrixAt(i, dummy.matrix);
  }
  particles.instanceMatrix.needsUpdate = true;
  particles.computeBoundingSphere();
  root.add(particles);

  scene.add(createContactShadowPlane(2.8, -1.45, 0.38));

  return (elapsed, pointer) => {
    book.position.y = 0.28 + Math.sin(elapsed * 0.9) * 0.14;
    book.rotation.y = -0.32 + Math.sin(elapsed * 0.35) * 0.14 + pointer.x * 0.24;
    book.rotation.x = 0.22 + pointer.y * 0.12;
    ring1.rotation.z = elapsed * 0.18;
    ring2.rotation.z = -elapsed * 0.13;
    particles.rotation.y = elapsed * 0.035;

    nodes.forEach((n, idx) => {
      const a = n.userData.angle + elapsed * n.userData.speed;
      n.position.set(
        Math.cos(a) * n.userData.radius,
        n.userData.baseY + Math.sin(elapsed * 1.2 + idx) * 0.18,
        Math.sin(a) * (n.userData.radius * 0.65)
      );
      n.rotation.y = elapsed * 0.9;
      n.rotation.x = elapsed * 0.55;
    });
  };
}

// 2. DASHBOARD: Floating 3D Progress Gyroscope & Mastery Core
export function buildDashboardScene(scene, camera, renderer, options = {}) {
  const mastery = (options.mastery ?? 64) / 100;
  camera.position.set(0, 1.5, 5.2);
  camera.lookAt(0, 0.15, 0);

  const root = new THREE.Group();
  root.position.y = 0.1;
  scene.add(root);

  // Pedestal base
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x111f3a, roughness: 0.45, metalness: 0.65 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.85, 0.22, 48), baseMat);
  base.position.y = -1.3;
  base.receiveShadow = true;
  root.add(base);

  const baseTrim = new THREE.Mesh(
    new THREE.TorusGeometry(1.52, 0.028, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65, metalness: 0.8, roughness: 0.2 })
  );
  baseTrim.rotation.x = Math.PI / 2;
  baseTrim.position.y = -1.19;
  root.add(baseTrim);

  // Faceted sapphire core
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.68, 0),
    new THREE.MeshPhysicalMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.35,
      metalness: 0.25,
      roughness: 0.12,
      clearcoat: 1,
    })
  );
  core.position.y = 0.15;
  core.castShadow = true;
  root.add(core);

  // Inner progress arc ring
  const arcRadius = 1.18;
  const progressArc = new THREE.Mesh(
    new THREE.TorusGeometry(arcRadius, 0.075, 18, 80, Math.max(0.3, Math.PI * 2 * mastery)),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.55,
      metalness: 0.5,
      roughness: 0.2,
    })
  );
  progressArc.position.y = 0.15;
  root.add(progressArc);

  const outerTrack = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.04, 16, 80),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 })
  );
  outerTrack.position.y = 0.15;
  outerTrack.rotation.x = 0.6;
  root.add(outerTrack);

  const violetRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.88, 0.024, 12, 80),
    new THREE.MeshStandardMaterial({ color: 0x818cf8, emissive: 0x4f46e5, emissiveIntensity: 0.45, metalness: 0.65, roughness: 0.25 })
  );
  violetRing.position.y = 0.15;
  violetRing.rotation.set(-0.5, 0.4, 0);
  root.add(violetRing);

  // 4 floating milestone orbs
  const orbs = [0x38bdf8, 0x10b981, 0x818cf8, 0xf59e0b].map((col, idx) => {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 18, 18),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.2, metalness: 0.4 })
    );
    orb.userData = { idx };
    root.add(orb);
    return orb;
  });

  scene.add(createContactShadowPlane(2.3, -1.42, 0.45));

  return (elapsed, pointer) => {
    core.rotation.y = elapsed * 0.45;
    core.rotation.x = Math.sin(elapsed * 0.6) * 0.22;
    progressArc.rotation.z = elapsed * 0.28;
    progressArc.rotation.y = 0.3 + pointer.x * 0.3;
    outerTrack.rotation.y = -elapsed * 0.22 + pointer.x * 0.25;
    violetRing.rotation.z = elapsed * 0.18;
    violetRing.rotation.x = -0.5 + pointer.y * 0.2;

    orbs.forEach((orb, i) => {
      const a = elapsed * 0.55 + (i * Math.PI) / 2;
      orb.position.set(Math.cos(a) * 1.55, 0.15 + Math.sin(a * 1.5) * 0.62, Math.sin(a) * 1.1);
    });
  };
}

// 3. PDF UPLOAD: Realistic 3D PDF Document floating above a glowing upload platform
export function buildUploadScene(scene, camera, renderer) {
  camera.position.set(0.3, 1.9, 5.4);
  camera.lookAt(0, 0.15, 0);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const root = new THREE.Group();
  scene.add(root);

  // Tiered luminous upload platform
  const tier1 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.75, 1.95, 0.18, 48),
    new THREE.MeshStandardMaterial({ color: 0x0f1f3d, roughness: 0.38, metalness: 0.72 })
  );
  tier1.position.y = -1.25;
  root.add(tier1);

  const glowRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.04, 16, 72),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.9, roughness: 0.15, metalness: 0.3 })
  );
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.y = -1.14;
  root.add(glowRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.025, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0x818cf8, emissive: 0x6366f1, emissiveIntensity: 0.7, roughness: 0.2 })
  );
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.y = -1.12;
  root.add(innerRing);

  // Floating multi-sheet PDF document
  const docGroup = new THREE.Group();
  docGroup.position.y = 0.25;
  docGroup.rotation.y = -0.28;
  root.add(docGroup);

  const pdfTex = createPdfCoverTexture(maxAniso);
  const frontMat = new THREE.MeshStandardMaterial({ map: pdfTex, roughness: 0.42, metalness: 0.04 });
  const sheetMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65, metalness: 0.05 });

  // Backing stack sheets for realistic thickness
  const backSheet2 = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.08, 0.04), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.6 }));
  backSheet2.position.set(0.14, -0.1, -0.18);
  backSheet2.rotation.z = -0.06;
  docGroup.add(backSheet2);

  const backSheet1 = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.08, 0.04), sheetMat);
  backSheet1.position.set(0.07, -0.05, -0.09);
  backSheet1.rotation.z = -0.03;
  docGroup.add(backSheet1);

  const mainDoc = new THREE.Mesh(new THREE.BoxGeometry(1.66, 2.12, 0.06), [
    sheetMat, sheetMat, sheetMat, sheetMat, frontMat, sheetMat,
  ]);
  mainDoc.castShadow = true;
  docGroup.add(mainDoc);

  // Rising upload arrows/particles
  const guides = [];
  for (let i = 0; i < 8; i += 1) {
    const g = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.065, 0),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x38bdf8 : 0xa5b4fc })
    );
    const ang = (i / 8) * Math.PI * 2;
    g.userData = { ang, phase: i * 0.45, radius: 1.2 + (i % 2) * 0.25 };
    root.add(g);
    guides.push(g);
  }

  scene.add(createContactShadowPlane(2.1, -1.35, 0.35));

  return (elapsed, pointer) => {
    docGroup.position.y = 0.28 + Math.sin(elapsed * 1.1) * 0.16;
    docGroup.rotation.y = -0.28 + Math.sin(elapsed * 0.45) * 0.18 + pointer.x * 0.28;
    docGroup.rotation.x = pointer.y * 0.1;
    innerRing.scale.setScalar(1 + Math.sin(elapsed * 2) * 0.05);

    guides.forEach((g) => {
      const t = ((elapsed * 0.42 + g.userData.phase) % 1);
      g.position.set(
        Math.cos(g.userData.ang + elapsed * 0.2) * g.userData.radius,
        -1.0 + t * 2.5,
        Math.sin(g.userData.ang + elapsed * 0.2) * g.userData.radius
      );
      g.scale.setScalar(Math.sin(t * Math.PI) * 1.1 + 0.1);
      g.rotation.y = elapsed * 2;
    });
  };
}

// 4. PDF ANALYSIS: Exploded 3D Document with Neural Chapter-Topic Links
export function buildAnalysisScene(scene, camera) {
  camera.position.set(0.6, 1.85, 6.1);
  camera.lookAt(0, 0.1, 0);

  const root = new THREE.Group();
  scene.add(root);

  const layerColors = [0x1d4ed8, 0x2563eb, 0x3b82f6, 0x6366f1];
  const layers = layerColors.map((col, idx) => {
    const grp = new THREE.Group();
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.07, 2.2),
      new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.45, metalness: 0.08, clearcoat: 0.4 })
    );
    const header = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.085, 0.34),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, metalness: 0.35 })
    );
    header.position.set(0, 0.005, -0.78);
    grp.add(plate, header);
    grp.position.set(-1.1, -0.8 + idx * 0.56, 0);
    grp.rotation.y = 0.28;
    root.add(grp);
    return grp;
  });

  // Floating topic nodes linked with glowing TubeGeometry curves
  const topicNodes = [
    new THREE.Vector3(1.65, 1.05, 0.25),
    new THREE.Vector3(2.05, 0.25, -0.35),
    new THREE.Vector3(1.7, -0.55, 0.45),
    new THREE.Vector3(1.35, -1.0, -0.25),
  ];

  const prisms = topicNodes.map((pos, idx) => {
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshPhysicalMaterial({
        color: idx === 0 ? 0x38bdf8 : layerColors[idx],
        emissive: idx === 0 ? 0x0284c7 : layerColors[idx],
        emissiveIntensity: 0.38,
        metalness: 0.35,
        roughness: 0.14,
        clearcoat: 1,
      })
    );
    mesh.position.copy(pos);
    root.add(mesh);

    const start = new THREE.Vector3(-0.22, -0.8 + idx * 0.56, 0);
    const mid = new THREE.Vector3(0.75, (-0.8 + idx * 0.56 + pos.y) / 2 + 0.15, pos.z * 0.5);
    const curve = new THREE.CatmullRomCurve3([start, mid, pos]);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 24, 0.022, 8, false),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5, roughness: 0.2 })
    );
    root.add(tube);
    return mesh;
  });

  scene.add(createContactShadowPlane(3.0, -1.5, 0.35));

  return (elapsed, pointer) => {
    root.rotation.y = Math.sin(elapsed * 0.28) * 0.18 + pointer.x * 0.28;
    root.rotation.x = pointer.y * 0.08;
    layers.forEach((l, i) => {
      l.position.y = -0.8 + i * 0.56 + Math.sin(elapsed * 0.9 + i * 0.6) * 0.05;
    });
    prisms.forEach((p, i) => {
      p.rotation.y = elapsed * 0.8 + i;
      p.rotation.x = elapsed * 0.4;
    });
  };
}

// 5. AI EXPLANATION: Interactive 3D Python Loop Visualizer
export function buildConceptScene(scene, camera, renderer, options = {}) {
  const mode = options.mode || 'loops';
  camera.position.set(0, 2.35, 5.4);
  camera.lookAt(0, 0.1, 0);

  const root = new THREE.Group();
  scene.add(root);

  if (mode === 'loops') {
    // Circular iteration track
    const track = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.06, 18, 80),
      new THREE.MeshStandardMaterial({ color: 0x1e40af, metalness: 0.8, roughness: 0.22 })
    );
    track.rotation.x = Math.PI / 2;
    root.add(track);

    const innerGuide = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.02, 10, 64),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 })
    );
    innerGuide.rotation.x = Math.PI / 2;
    root.add(innerGuide);

    // 6 indexed iteration blocks (0..5)
    const blocks = [];
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const isStop = i === 5;
      const blk = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, isStop ? 0.58 : 0.36, 0.42),
        new THREE.MeshPhysicalMaterial({
          color: isStop ? 0x6366f1 : 0x38bdf8,
          emissive: isStop ? 0x4338ca : 0x0369a1,
          emissiveIntensity: 0.25,
          roughness: 0.22,
          metalness: 0.45,
          clearcoat: 0.6,
        })
      );
      blk.position.set(Math.cos(a) * 1.75, 0.22, Math.sin(a) * 1.75);
      blk.rotation.y = -a;
      root.add(blk);
      blocks.push(blk);
    }

    // Orbiting iterator cursor bead
    const cursor = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 24, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.9,
        roughness: 0.1,
        metalness: 0.2,
        clearcoat: 1,
      })
    );
    root.add(cursor);

    // Central accumulator crystal
    const center = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0x2563eb,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.4,
        metalness: 0.4,
        roughness: 0.14,
        clearcoat: 1,
      })
    );
    center.position.y = 0.25;
    root.add(center);

    scene.add(createContactShadowPlane(2.7, -0.65, 0.42));

    return (elapsed, pointer) => {
      root.rotation.y = pointer.x * 0.3;
      const loopAngle = elapsed * 1.15 - Math.PI / 2;
      cursor.position.set(Math.cos(loopAngle) * 1.75, 0.62 + Math.sin(elapsed * 4) * 0.08, Math.sin(loopAngle) * 1.75);
      center.rotation.y = elapsed * 0.7;
      blocks.forEach((b, i) => {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const dist = Math.abs(Math.atan2(Math.sin(loopAngle - a), Math.cos(loopAngle - a)));
        const pulse = Math.max(0, 1 - dist * 2.2);
        b.position.y = 0.22 + pulse * 0.22;
        b.material.emissiveIntensity = 0.2 + pulse * 0.85;
      });
    };
  }

  // Fallback molecular/data-structure concept diagram
  const hub = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.65, 0),
    new THREE.MeshPhysicalMaterial({ color: 0x2563eb, emissive: 0x1d4ed8, emissiveIntensity: 0.35, clearcoat: 1, roughness: 0.15 })
  );
  root.add(hub);

  const satellites = [];
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    const pos = new THREE.Vector3(Math.cos(a) * 1.9, Math.sin(i * 1.3) * 0.45, Math.sin(a) * 1.4);
    const sat = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.45, 0.45),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x38bdf8 : 0x818cf8, metalness: 0.45, roughness: 0.25 })
    );
    sat.position.copy(pos);
    root.add(sat);
    const curve = new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), pos);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.025, 8, false), new THREE.MeshStandardMaterial({ color: 0x60a5fa })));
    satellites.push(sat);
  }
  return (elapsed, pointer) => {
    root.rotation.y = elapsed * 0.2 + pointer.x * 0.35;
    hub.rotation.x = elapsed * 0.4;
    satellites.forEach((s, i) => { s.rotation.y = elapsed * 0.7 + i; });
  };
}

// 6. DIAGNOSIS: Interactive 3D Concept Map (Mastered / Weak / Misunderstood)
export function buildDiagnosisScene(scene, camera, renderer, options = {}) {
  const concepts = options.concepts || [
    { name: 'For', status: 'mastered' },
    { name: 'range()', status: 'misunderstood' },
    { name: 'while', status: 'weak' },
    { name: 'break', status: 'weak' },
    { name: 'nested', status: 'developing' },
  ];

  camera.position.set(0, 1.4, 5.8);
  camera.lookAt(0, 0.1, 0);

  const root = new THREE.Group();
  scene.add(root);

  const statusColors = {
    mastered: 0x10b981,
    developing: 0x38bdf8,
    weak: 0xf59e0b,
    misunderstood: 0xef4444,
  };

  // Central diagnostic hub
  const hub = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.45, 0),
    new THREE.MeshPhysicalMaterial({ color: 0x1d4ed8, emissive: 0x1e40af, emissiveIntensity: 0.4, metalness: 0.5, roughness: 0.15, clearcoat: 1 })
  );
  root.add(hub);

  const nodeMeshes = concepts.map((c, idx) => {
    const angle = (idx / concepts.length) * Math.PI * 2;
    const rad = 1.95;
    const y = Math.sin(idx * 1.4) * 0.55;
    const pos = new THREE.Vector3(Math.cos(angle) * rad, y, Math.sin(angle) * rad * 0.75);
    const col = statusColors[c.status] || 0x38bdf8;
    const geo =
      c.status === 'misunderstood'
        ? new THREE.OctahedronGeometry(0.32, 0)
        : c.status === 'mastered'
          ? new THREE.SphereGeometry(0.28, 24, 24)
          : new THREE.BoxGeometry(0.38, 0.38, 0.38);

    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshPhysicalMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.35,
        roughness: 0.2,
        metalness: 0.35,
        clearcoat: 0.7,
      })
    );
    mesh.position.copy(pos);
    root.add(mesh);

    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), pos]);
    const link = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 12, 0.025, 8, false),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.25 })
    );
    root.add(link);
    return mesh;
  });

  scene.add(createContactShadowPlane(2.7, -1.4, 0.38));

  return (elapsed, pointer) => {
    root.rotation.y = elapsed * 0.2 + pointer.x * 0.35;
    root.rotation.x = pointer.y * 0.1;
    hub.rotation.y = -elapsed * 0.55;
    nodeMeshes.forEach((m, i) => {
      m.rotation.y = elapsed * 0.65 + i;
      m.rotation.x = elapsed * 0.3;
    });
  };
}

// 7. ADAPTIVE RE-TEACHING: Ascending 3D Knowledge Pathway (Confusion → Mastery)
export function buildPathwayScene(scene, camera) {
  camera.position.set(0.3, 1.9, 6.2);
  camera.lookAt(0, 0.2, 0);

  const root = new THREE.Group();
  scene.add(root);

  const stepColors = [0xf59e0b, 0x3b82f6, 0x2563eb, 0x38bdf8, 0x10b981];
  const steps = stepColors.map((col, i) => {
    const x = -2.2 + i * 1.1;
    const y = -0.85 + i * 0.42;
    const z = Math.sin(i * 0.65) * 0.38;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.24, 0.86),
      new THREE.MeshPhysicalMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.22,
        roughness: 0.28,
        metalness: 0.38,
        clearcoat: 0.5,
      })
    );
    mesh.position.set(x, y, z);
    root.add(mesh);

    // Support pillar
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.16, y + 1.55, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.7 })
    );
    pillar.position.set(x, (y - 1.45) / 2, z);
    root.add(pillar);
    return new THREE.Vector3(x, y + 0.32, z);
  });

  const curve = new THREE.CatmullRomCurve3(steps);
  const pathTube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 48, 0.035, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0ea5e9, emissiveIntensity: 0.6 })
  );
  root.add(pathTube);

  const traveler = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 20, 20),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0x38bdf8, emissiveIntensity: 1.0, roughness: 0.1, clearcoat: 1 })
  );
  root.add(traveler);

  // Mastery crown beacon on top step
  const topPos = steps[steps.length - 1];
  const beacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.26, 0),
    new THREE.MeshPhysicalMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.55, roughness: 0.12, metalness: 0.3, clearcoat: 1 })
  );
  beacon.position.set(topPos.x, topPos.y + 0.35, topPos.z);
  root.add(beacon);

  scene.add(createContactShadowPlane(3.2, -1.5, 0.42));

  return (elapsed, pointer) => {
    root.rotation.y = Math.sin(elapsed * 0.25) * 0.14 + pointer.x * 0.25;
    const t = (elapsed * 0.22) % 1;
    curve.getPointAt(t, traveler.position);
    beacon.rotation.y = elapsed * 1.1;
    beacon.position.y = topPos.y + 0.35 + Math.sin(elapsed * 2) * 0.08;
  };
}

// 8. PROGRESS TRACKING: 3D Architectural Mastery Pillars
export function buildProgressScene(scene, camera, renderer, options = {}) {
  const values = options.values || [52, 44, 58, 61, 78, 71];
  camera.position.set(0.3, 2.05, 5.8);
  camera.lookAt(0, 0.25, 0);

  const root = new THREE.Group();
  scene.add(root);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(2.65, 2.8, 0.18, 56),
    new THREE.MeshStandardMaterial({ color: 0x0f1f3d, roughness: 0.36, metalness: 0.72 })
  );
  base.position.y = -1.1;
  root.add(base);

  const barColors = [0x38bdf8, 0x60a5fa, 0x2563eb, 0x6366f1, 0x10b981, 0x34d399];
  const bars = values.slice(0, 6).map((val, idx) => {
    const height = Math.max(0.35, (val / 100) * 2.25);
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, height, 0.42),
      new THREE.MeshPhysicalMaterial({
        color: barColors[idx % barColors.length],
        emissive: barColors[idx % barColors.length],
        emissiveIntensity: 0.2,
        metalness: 0.4,
        roughness: 0.22,
        clearcoat: 0.6,
      })
    );
    const x = -1.65 + idx * 0.66;
    bar.position.set(x, -1.0 + height / 2, Math.sin(idx * 0.5) * 0.28);
    bar.userData = { targetY: -1.0 + height / 2, idx };
    root.add(bar);

    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.06, 0.46),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.18 })
    );
    cap.position.set(x, -1.0 + height + 0.03, bar.position.z);
    root.add(cap);
    return { bar, cap };
  });

  scene.add(createContactShadowPlane(3.0, -1.2, 0.45));

  return (elapsed, pointer) => {
    root.rotation.y = Math.sin(elapsed * 0.25) * 0.2 + pointer.x * 0.3;
    root.rotation.x = pointer.y * 0.08;
    bars.forEach(({ bar, cap }, i) => {
      const float = Math.sin(elapsed * 1.1 + i * 0.55) * 0.04;
      bar.position.y = bar.userData.targetY + float;
      cap.position.y = bar.position.y + bar.geometry.parameters.height / 2 + 0.03;
    });
  };
}

export const SCENE_BUILDERS = {
  book: buildBookScene,
  dashboard: buildDashboardScene,
  upload: buildUploadScene,
  analysis: buildAnalysisScene,
  concept: buildConceptScene,
  diagnosis: buildDiagnosisScene,
  pathway: buildPathwayScene,
  progress: buildProgressScene,
};

// Pro high-contrast, GPU-optimized 3D world builders with shared geometries/materials & safe disposal

function makeCanvasTexture(size, drawFn, repeatX = 1, repeatY = 1, THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

export function createGlowSpriteMaterial(THREE, colorHex) {
  const tex = makeCanvasTexture(128, (ctx, s) => {
    const grad = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.65)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, 1, 1, THREE);
  return new THREE.SpriteMaterial({
    map: tex,
    color: colorHex,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
}

export function disposeSceneResources(scene) {
  if (!scene) return;
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();

  scene.traverse((obj) => {
    if (obj.geometry) geometries.add(obj.geometry);
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        materials.add(m);
        ['map', 'emissiveMap', 'alphaMap', 'roughnessMap'].forEach((k) => {
          if (m[k]) textures.add(m[k]);
        });
      });
    }
  });

  textures.forEach((t) => t.dispose());
  materials.forEach((m) => m.dispose());
  geometries.forEach((g) => g.dispose());
}

function addSkyDome(THREE, scene, topHex, midHex, bottomHex) {
  const tex = makeCanvasTexture(256, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, topHex);
    grad.addColorStop(0.55, midHex);
    grad.addColorStop(1, bottomHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, 1, 1, THREE);
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(145, 24, 16),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })
  );
  scene.add(sky);
}

function createTreeBuilder(THREE, trunkColor = 0x5d4037, leafColor = 0x16a34a) {
  const trunkGeo = new THREE.CylinderGeometry(0.32, 0.48, 3.2, 8);
  const crownMainGeo = new THREE.SphereGeometry(2.05, 10, 8);
  const crownSideGeo = new THREE.SphereGeometry(1.45, 10, 8);
  const trunkMat = new THREE.MeshStandardMaterial({ color: trunkColor, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.55 });

  return (scene, x, z, scale = 1) => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = 1.6;
    const c1 = new THREE.Mesh(crownMainGeo, leafMat);
    c1.position.y = 4.0;
    const c2 = new THREE.Mesh(crownSideGeo, leafMat);
    c2.position.set(1.05, 3.45, 0.45);
    const c3 = new THREE.Mesh(crownSideGeo, leafMat);
    c3.position.set(-1.05, 3.55, -0.35);
    tree.add(trunk, c1, c2, c3);
    tree.scale.setScalar(scale);
    tree.position.set(x, 0, z);
    scene.add(tree);
  };
}

export function createTeacherScreen(THREE, teacherName, subjectTitle, accentColor) {
  const tex = makeCanvasTexture(512, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, '#050b16');
    grad.addColorStop(1, '#0f2952');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 14;
    ctx.strokeRect(12, 12, s - 24, s - 24);

    ctx.fillStyle = accentColor;
    ctx.font = 'bold 30px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('📺 MILO LIVE CALL', s / 2, 85);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 42px Inter, sans-serif';
    ctx.fillText(teacherName, s / 2, 185);

    ctx.fillStyle = '#bae6fd';
    ctx.font = 'bold 26px Inter, sans-serif';
    ctx.fillText(subjectTitle, s / 2, 240);

    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(50, 290, s - 100, 125);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.strokeRect(50, 290, s - 100, 125);
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 26px Inter, sans-serif';
    ctx.fillText('Collect 5 Orbs to', s / 2, 342);
    ctx.fillText('Open the Portal!', s / 2, 382);
  }, 1, 1, THREE);

  const group = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 4.5, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x090f1d, metalness: 0.75, roughness: 0.25 })
  );
  group.add(frame);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(6.3, 4.0),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  screen.position.z = 0.16;
  group.add(screen);

  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 });
  const poleGeo = new THREE.CylinderGeometry(0.16, 0.18, 3.6, 8);
  const p1 = new THREE.Mesh(poleGeo, poleMat);
  p1.position.set(-2.3, -3.6, 0);
  const p2 = new THREE.Mesh(poleGeo, poleMat);
  p2.position.set(2.3, -3.6, 0);
  group.add(p1, p2);

  group.position.set(-7.5, 4.2, -16);
  group.rotation.y = 0.45;
  return group;
}

export function buildSubjectWorld(worldId, THREE, scene, cfg, isMobile) {
  const animatedProps = [];

  scene.background = new THREE.Color(cfg.skyColor);
  scene.fog = new THREE.FogExp2(cfg.fogColor, worldId === 2 || worldId === 5 ? 0.011 : 0.0075);

  // Clean high-contrast 3-point game lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.42));
  scene.add(new THREE.HemisphereLight(0xffffff, worldId === 2 || worldId === 5 ? 0x090d1a : 0x14532d, 0.65));

  const sun = new THREE.DirectionalLight(0xfffbeb, 1.3);
  sun.position.set(40, 70, 28);
  if (!isMobile) {
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.bias = -0.0005;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 160;
    sun.shadow.camera.left = -45;
    sun.shadow.camera.right = 45;
    sun.shadow.camera.top = 45;
    sun.shadow.camera.bottom = -45;
  }
  scene.add(sun);

  const rim = new THREE.DirectionalLight(cfg.portalColor || 0x38bdf8, 0.55);
  rim.position.set(-35, 25, -45);
  scene.add(rim);

  scene.add(createTeacherScreen(THREE, cfg.teacher, cfg.title, cfg.color));

  if (worldId === 1) {
    // LEVEL 1: PHYSICS — High-contrast cobalt sky, deep emerald grass, dark slate cobblestone path with gold trim
    addSkyDome(THREE, scene, '#03254c', '#0b4f8c', '#38bdf8');

    const grassTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 140; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#14532d';
        ctx.fillRect((i * 47) % s, (i * 83) % s, 12, 12);
      }
    }, 28, 28, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.85 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = !isMobile;
    scene.add(ground);

    const stoneTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, s, s);
      for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 4; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#334155' : '#475569';
          ctx.fillRect(x * 64 + 4, y * 64 + 4, 56, 56);
        }
      }
    }, 2, 28, THREE);

    const path = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 90),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.7 })
    );
    path.position.set(0, 0.07, -20);
    scene.add(path);

    // High-contrast 90° blocks
    const blockGeo = new THREE.BoxGeometry(2.8, 2.8, 2.8);
    const blockMat1 = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.35 });
    const blockMat2 = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35 });
    [[-9, -10], [9, -15], [-10, -28], [10, -35], [-8, -46], [8, -50]].forEach(([bx, bz], idx) => {
      const b = new THREE.Mesh(blockGeo, idx % 2 === 0 ? blockMat1 : blockMat2);
      b.position.set(bx, 1.4, bz);
      b.castShadow = !isMobile;
      scene.add(b);
    });

    const addTree = createTreeBuilder(THREE, 0x5d4037, 0x22c55e);
    [[-16, -6], [16, -8], [-18, -24], [18, -26], [-17, -42], [17, -44]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.1));
  } else if (worldId === 2) {
    // LEVEL 2: CHEMISTRY — Deep obsidian Atomic Power Plant, neon purple grid, radiant golden reactor lamp
    addSkyDome(THREE, scene, '#02010a', '#0f0524', '#3b0764');

    const gridTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, s - 4, s - 4);
    }, 30, 30, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ map: gridTex, metalness: 0.55, roughness: 0.3 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const walkway = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 0.14, 90),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.2 })
    );
    walkway.position.set(0, 0.07, -20);
    scene.add(walkway);

    const nucGeo = new THREE.SphereGeometry(0.7, 16, 16);
    const nucMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.9 });
    const ringGeo = new THREE.TorusGeometry(1.85, 0.07, 10, 36);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const elecGeo = new THREE.SphereGeometry(0.24, 12, 12);
    const elecMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    [[-8, 3.6, -14], [8, 4.0, -28], [-8, 3.6, -42]].forEach(([ax, ay, az], idx) => {
      const atomGroup = new THREE.Group();
      atomGroup.add(new THREE.Mesh(nucGeo, nucMat));

      const ring1 = new THREE.Mesh(ringGeo, ringMat);
      ring1.rotation.x = Math.PI / 3;
      const ring2 = new THREE.Mesh(ringGeo, ringMat);
      ring2.rotation.x = -Math.PI / 3;
      ring2.rotation.y = Math.PI / 4;
      atomGroup.add(ring1, ring2);

      const e1 = new THREE.Mesh(elecGeo, elecMat);
      e1.position.set(1.85, 0, 0);
      ring1.add(e1);

      atomGroup.position.set(ax, ay, az);
      scene.add(atomGroup);
      animatedProps.push((t) => {
        atomGroup.rotation.y = t * (0.8 + idx * 0.2);
        ring1.rotation.z = t * 1.6;
        ring2.rotation.z = -t * 1.4;
      });
    });

    // Radiant Golden Power Lamp (self-lit + glow sprite instead of extra PointLight shader)
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.6, 1.1, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.2 })
    );
    lampBase.position.set(8, 0.55, -48);
    const lampBulb = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 18, 18),
      new THREE.MeshBasicMaterial({ color: 0xfde047 })
    );
    lampBulb.position.set(8, 2.3, -48);
    const lampGlow = new THREE.Sprite(createGlowSpriteMaterial(THREE, 0xfacc15));
    lampGlow.scale.set(7.5, 7.5, 1);
    lampGlow.position.set(8, 2.3, -48);
    scene.add(lampBase, lampBulb, lampGlow);
  } else if (worldId === 3) {
    // LEVEL 3: CALCULUS — Deep azure sky, rich forest hills, dark asphalt curved track with amber cart
    addSkyDome(THREE, scene, '#0c4a6e', '#0284c7', '#7dd3fc');

    const hillTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#14532d';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, s / 2, s / 2);
      ctx.fillRect(s / 2, s / 2, s / 2, s / 2);
    }, 22, 22, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ map: hillTex, roughness: 0.85 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const hillGeo = new THREE.SphereGeometry(1, 16, 12);
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.8 });
    [[-18, -12, 8], [19, -22, 10], [-20, -38, 11], [18, -48, 9]].forEach(([hx, hz, hr]) => {
      const hill = new THREE.Mesh(hillGeo, hillMat);
      hill.scale.set(hr * 1.4, hr * 0.55, hr * 1.4);
      hill.position.set(hx, 0, hz);
      scene.add(hill);
    });

    const segGeo = new THREE.BoxGeometry(4.8, 0.16, 3.8);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
    for (let i = 0; i < 24; i++) {
      const seg = new THREE.Mesh(segGeo, roadMat);
      const z = 4 - i * 2.8;
      const x = Math.sin(i * 0.25) * 2.2;
      seg.position.set(x, 0.08, z);
      seg.rotation.y = Math.cos(i * 0.25) * 0.2;
      scene.add(seg);
    }

    const cart = new THREE.Group();
    const cartBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.95, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
    );
    cartBody.position.y = 0.75;
    cart.add(cartBody);
    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.22, 12);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x090f1d });
    [[-0.85, 0.35, -0.75], [0.85, 0.35, -0.75], [-0.85, 0.35, 0.75], [0.85, 0.35, 0.75]].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, wy, wz);
      cart.add(w);
    });
    cart.position.set(5.5, 0, -24);
    scene.add(cart);
    animatedProps.push((t) => {
      cart.position.z = -24 + Math.sin(t * 1.2) * 3.5;
    });

    const addTree = createTreeBuilder(THREE, 0x5d4037, 0x15803d);
    [[-12, -16], [13, -32], [-12, -46]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.0));
  } else if (worldId === 4) {
    // LEVEL 4: ECONOMICS — High-contrast twilight sky + crisp dark asphalt street + vibrant jewel-toned shops
    addSkyDome(THREE, scene, '#0f172a', '#4c1d95', '#f97316');

    const streetTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(s / 2 - 8, 20, 16, s / 2);
    }, 1, 24, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const road = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.14, 90),
      new THREE.MeshStandardMaterial({ map: streetTex, roughness: 0.75 })
    );
    road.position.set(0, 0.07, -20);
    scene.add(road);

    const awningTex = makeCanvasTexture(128, (ctx, s) => {
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#e11d48' : '#ffffff';
        ctx.fillRect(i * (s / 6), 0, s / 6, s);
      }
    }, 1, 1, THREE);

    const bldgGeo = new THREE.BoxGeometry(6.2, 5.8, 6.2);
    const awningGeo = new THREE.BoxGeometry(6.6, 0.45, 2.4);
    const awningMat = new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.5 });
    const shopColors = [0xf43f5e, 0x38bdf8, 0x10b981, 0xf59e0b, 0xa855f7];
    [[-10, -10], [10, -14], [-10, -28], [10, -34], [-10, -46], [10, -50]].forEach(([sx, sz], idx) => {
      const bldg = new THREE.Mesh(
        bldgGeo,
        new THREE.MeshStandardMaterial({ color: shopColors[idx % shopColors.length], roughness: 0.45 })
      );
      bldg.position.set(sx, 2.9, sz);
      bldg.castShadow = !isMobile;
      scene.add(bldg);

      const awning = new THREE.Mesh(awningGeo, awningMat);
      awning.position.set(sx > 0 ? sx - 3.3 : sx + 3.3, 3.3, sz);
      scene.add(awning);
    });
  } else if (worldId === 5) {
    // LEVEL 5: ICT — Deep obsidian cyber hall, electric cyan circuits, neon fiber cables & Wi-Fi wave rings
    addSkyDome(THREE, scene, '#020617', '#041229', '#083344');

    const cyberTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, s - 4, s - 4);
    }, 30, 30, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ map: cyberTex, metalness: 0.65, roughness: 0.25 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const path = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 90),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.25 })
    );
    path.position.set(0, 0.07, -20);
    scene.add(path);

    const pcGeo = new THREE.BoxGeometry(2.4, 1.7, 0.35);
    const pcMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x0284c7, emissiveIntensity: 0.65 });
    const cableGeo = new THREE.CylinderGeometry(0.12, 0.12, 14, 8);
    const cableColors = [0x22d3ee, 0xfacc15, 0x4ade80];
    [-12, -26, -42].forEach((cz, idx) => {
      const pc = new THREE.Mesh(pcGeo, pcMat);
      pc.position.set(-8, 2.0, cz);
      scene.add(pc);

      const cable = new THREE.Mesh(cableGeo, new THREE.MeshBasicMaterial({ color: cableColors[idx % cableColors.length] }));
      cable.rotation.x = Math.PI / 2;
      cable.position.set(-8, 0.25, cz - 7);
      scene.add(cable);
    });

    const routerGeo = new THREE.BoxGeometry(1.5, 0.45, 1.1);
    const routerMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x06b6d4, emissiveIntensity: 0.85 });
    const waveGeo = new THREE.TorusGeometry(1.9, 0.07, 8, 32);
    [-14, -30, -46].forEach((wz) => {
      const router = new THREE.Mesh(routerGeo, routerMat);
      router.position.set(8, 1.8, wz);
      scene.add(router);

      const wave = new THREE.Mesh(waveGeo, new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.85 }));
      wave.position.set(8, 2.5, wz);
      scene.add(wave);
      animatedProps.push((t) => {
        const s = 0.8 + ((t * 0.9) % 1) * 0.95;
        wave.scale.setScalar(s);
        wave.material.opacity = Math.max(0.1, 1 - ((t * 0.9) % 1));
      });
    });
  } else if (worldId === 6) {
    // LEVEL 6: MECHANICS — Deep azure sky, crisp 3 friction zones (Ice-White Tiles, Vivid Emerald Grass, Crimson-Rose Carpet)
    addSkyDome(THREE, scene, '#0c4a6e', '#0369a1', '#7dd3fc');

    const grassTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#14532d';
      for (let i = 0; i < 90; i++) ctx.fillRect((i * 47) % s, (i * 83) % s, 12, 12);
    }, 24, 24, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.85 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const tileZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.3, roughness: 0.12 })
    );
    tileZone.position.set(0, 0.07, 5);
    scene.add(tileZone);

    const grassZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 })
    );
    grassZone.position.set(0, 0.07, -23);
    scene.add(grassZone);

    const carpetTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#9d174d';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#f43f5e';
      for (let y = 0; y < s; y += 16) {
        for (let x = 0; x < s; x += 16) {
          if ((x + y) % 32 === 0) ctx.fillRect(x, y, 8, 8);
        }
      }
    }, 6, 18, THREE);

    const carpetZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 0.16, 28),
      new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 1.0 })
    );
    carpetZone.position.set(0, 0.08, -50);
    scene.add(carpetZone);

    const woodBox = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 2.3, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6 })
    );
    woodBox.position.set(5.5, 1.15, -46);
    woodBox.castShadow = !isMobile;
    scene.add(woodBox);
    animatedProps.push((t) => {
      const cycle = (t * 0.4) % 1;
      const eased = 1 - Math.pow(1 - cycle, 3);
      woodBox.position.z = -35 - eased * 18;
    });

    const addTree = createTreeBuilder(THREE, 0x5d4037, 0x16a34a);
    [[-14, -8], [14, -12], [-16, -28], [16, -30], [-14, -48], [14, -52]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.2));
  }

  return animatedProps;
}

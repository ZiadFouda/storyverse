// Procedural textures and distinct 3D world builders for each of the 6 subjects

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
  return tex;
}

export function createTeacherScreen(THREE, teacherName, subjectTitle, accentColor) {
  const tex = makeCanvasTexture(512, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, s - 24, s - 24);

    ctx.fillStyle = accentColor;
    ctx.font = 'bold 34px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MILO LIVE CALL', s / 2, 85);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 44px Inter, sans-serif';
    ctx.fillText(teacherName, s / 2, 190);

    ctx.fillStyle = '#93c5fd';
    ctx.font = '28px Inter, sans-serif';
    ctx.fillText(subjectTitle, s / 2, 250);

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(60, 310, s - 120, 120);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 26px Inter, sans-serif';
    ctx.fillText('Collect 5 Orbs to', s / 2, 360);
    ctx.fillText('Open the Portal!', s / 2, 400);
  }, 1, 1, THREE);

  const group = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 4.2, 0.25),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3 })
  );
  group.add(frame);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(6.0, 3.8),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  screen.position.z = 0.14;
  group.add(screen);

  // Stand poles
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 });
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.5), poleMat);
  p1.position.set(-2.2, -3.5, 0);
  const p2 = p1.clone();
  p2.position.set(2.2, -3.5, 0);
  group.add(p1, p2);

  group.position.set(-7.5, 4.2, -16);
  group.rotation.y = 0.45;
  return group;
}

export function buildSubjectWorld(worldId, THREE, scene, cfg) {
  const animatedProps = [];

  // Shared sky & lighting setup
  scene.background = new THREE.Color(cfg.skyColor);
  scene.fog = new THREE.FogExp2(cfg.fogColor, worldId === 2 || worldId === 5 ? 0.015 : 0.011);

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const hemi = new THREE.HemisphereLight(cfg.skyColor, worldId === 2 || worldId === 5 ? 0x111827 : 0x2d5a27, 0.55);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff5e0, 1.25);
  sun.position.set(45, 75, 30);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 1024;
  sun.shadow.mapSize.height = 1024;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 180;
  sun.shadow.camera.left = -55;
  sun.shadow.camera.right = 55;
  sun.shadow.camera.top = 55;
  sun.shadow.camera.bottom = -55;
  scene.add(sun);

  // Teacher Hologram Screen
  const teacherScreen = createTeacherScreen(THREE, cfg.teacher, cfg.title, cfg.color);
  scene.add(teacherScreen);

  // ── WORLD-SPECIFIC REALISTIC ENVIRONMENTS ──────────────────────────────
  if (worldId === 1) {
    // LEVEL 1: PHYSICS — Bright pixelated sky, 90-degree green blocks, stone path
    const grassTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#3f8f37';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#4aa341' : '#357a2e';
        ctx.fillRect((i * 29) % s, (i * 47) % s, 16, 16);
      }
    }, 24, 24, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const stoneTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#7b8089';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#5c616a';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, s / 2 - 4, s / 2 - 4);
      ctx.strokeRect(s / 2 + 2, s / 2 + 2, s / 2 - 4, s / 2 - 4);
    }, 2, 30, THREE);

    const path = new THREE.Mesh(
      new THREE.BoxGeometry(5, 0.1, 88),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.85 })
    );
    path.position.set(0, 0.05, -20);
    path.receiveShadow = true;
    scene.add(path);

    // 90-degree blocky cubes & pillars
    const blockMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.65 });
    const darkBlockMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.7 });
    [[-9, -10], [9, -15], [-10, -28], [10, -35], [-8, -46], [8, -50]].forEach(([bx, bz], idx) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.6), idx % 2 === 0 ? blockMat : darkBlockMat);
      b.position.set(bx, 1.3, bz);
      b.castShadow = true;
      b.receiveShadow = true;
      scene.add(b);
    });
  } else if (worldId === 2) {
    // LEVEL 2: CHEMISTRY — Atomic Power Plant Lab with orbiting Bohr atoms & glowing lamp
    const gridTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#312e81';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, s, s);
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(8, 8, s - 16, s - 16);
    }, 30, 30, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ map: gridTex, metalness: 0.4, roughness: 0.45 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const walkway = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 0.1, 88),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3 })
    );
    walkway.position.set(0, 0.05, -20);
    scene.add(walkway);

    // Floating 3D Bohr Atom Models
    [[-8, 3.5, -14], [8, 4.0, -28], [-8, 3.5, -42]].forEach(([ax, ay, az], idx) => {
      const atomGroup = new THREE.Group();
      const nuc = new THREE.Mesh(
        new THREE.SphereGeometry(0.65, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x9f1239, emissiveIntensity: 0.6 })
      );
      atomGroup.add(nuc);

      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.7, 0.05, 8, 36),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      ring1.rotation.x = Math.PI / 3;
      const ring2 = ring1.clone();
      ring2.rotation.x = -Math.PI / 3;
      ring2.rotation.y = Math.PI / 4;
      atomGroup.add(ring1, ring2);

      const e1 = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xfde047 })
      );
      e1.position.set(1.7, 0, 0);
      ring1.add(e1);

      atomGroup.position.set(ax, ay, az);
      scene.add(atomGroup);
      animatedProps.push((t) => {
        atomGroup.rotation.y = t * (0.8 + idx * 0.2);
        ring1.rotation.z = t * 1.5;
        ring2.rotation.z = -t * 1.3;
      });
    });

    // Central Power Lamp
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.5, 1, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.2 })
    );
    lampBase.position.set(8, 0.5, -48);
    const lampBulb = new THREE.Mesh(
      new THREE.SphereGeometry(1.0, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xfacc15, emissiveIntensity: 0.9 })
    );
    lampBulb.position.set(8, 2.2, -48);
    scene.add(lampBase, lampBulb);
    scene.add(new THREE.PointLight(0xfacc15, 2, 18)).position.set(8, 3, -48);
  } else if (worldId === 3) {
    // LEVEL 3: CALCULUS — Rolling green hills, curved road, cart & rails
    const hillTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(0, 0, s / 2, s / 2);
    }, 20, 20, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ map: hillTex, roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Rolling green hills on the sides
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 });
    [[-18, -12, 8], [19, -22, 10], [-20, -38, 11], [18, -48, 9]].forEach(([hx, hz, hr]) => {
      const hill = new THREE.Mesh(new THREE.SphereGeometry(hr, 16, 12), hillMat);
      hill.scale.set(1.4, 0.55, 1.4);
      hill.position.set(hx, 0, hz);
      scene.add(hill);
    });

    // Curved road segments + tangent rail
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 });
    for (let i = 0; i < 24; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.14, 3.8), roadMat);
      const z = 4 - i * 2.8;
      const x = Math.sin(i * 0.25) * 2.2;
      seg.position.set(x, 0.07, z);
      seg.rotation.y = Math.cos(i * 0.25) * 0.2;
      scene.add(seg);
    }

    // 3D Cart near the road
    const cart = new THREE.Group();
    const cartBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.9, 2.2),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 })
    );
    cartBody.position.y = 0.7;
    cart.add(cartBody);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });
    [[-0.8, 0.35, -0.7], [0.8, 0.35, -0.7], [-0.8, 0.35, 0.7], [0.8, 0.35, 0.7]].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.2, 12), wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, wy, wz);
      cart.add(w);
    });
    cart.position.set(5.5, 0, -24);
    scene.add(cart);
    animatedProps.push((t) => {
      cart.position.z = -24 + Math.sin(t * 1.2) * 3.5;
    });
  } else if (worldId === 4) {
    // LEVEL 4: ECONOMICS — Bustling street, colorful shops & Strawberry Smoothie stand
    const streetTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(s / 2 - 4, 10, 8, s / 2);
    }, 1, 25, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const road = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 0.1, 88),
      new THREE.MeshStandardMaterial({ map: streetTex, roughness: 0.85 })
    );
    road.position.set(0, 0.05, -20);
    scene.add(road);

    // Colorful Shop Buildings & Smoothie Stand
    const shopColors = [0xf43f5e, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6];
    [[-10, -10], [10, -14], [-10, -28], [10, -34], [-10, -46], [10, -50]].forEach(([sx, sz], idx) => {
      const bldg = new THREE.Mesh(
        new THREE.BoxGeometry(6, 5.5, 6),
        new THREE.MeshStandardMaterial({ color: shopColors[idx % shopColors.length], roughness: 0.6 })
      );
      bldg.position.set(sx, 2.75, sz);
      bldg.castShadow = true;
      scene.add(bldg);

      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(6.4, 0.4, 2.2),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 })
      );
      awning.position.set(sx > 0 ? sx - 3.2 : sx + 3.2, 3.2, sz);
      scene.add(awning);
    });
  } else if (worldId === 5) {
    // LEVEL 5: ICT — Cyber Hall with Wired Cables (left) & Wireless Wi-Fi / Floating Laptops (right)
    const cyberTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#041421';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, s, s);
    }, 28, 28, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ map: cyberTex, metalness: 0.5, roughness: 0.4 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const path = new THREE.Mesh(
      new THREE.BoxGeometry(5, 0.1, 88),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6, roughness: 0.3 })
    );
    path.position.set(0, 0.05, -20);
    scene.add(path);

    // Left Side: Wired Desktop Computers & Glowing Ethernet Cables
    const cableColors = [0x22d3ee, 0xfacc15, 0x4ade80];
    [-12, -26, -42].forEach((cz, idx) => {
      const pc = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 1.6, 0.3),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0x0ea5e9, emissiveIntensity: 0.35 })
      );
      pc.position.set(-8, 2, cz);
      scene.add(pc);

      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 14, 8),
        new THREE.MeshBasicMaterial({ color: cableColors[idx % cableColors.length] })
      );
      cable.rotation.x = Math.PI / 2;
      cable.position.set(-8, 0.25, cz - 7);
      scene.add(cable);
    });

    // Right Side: Floating Laptops & Wi-Fi Radio Wave Rings
    [-14, -30, -46].forEach((wz) => {
      const router = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.4, 1.0),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x06b6d4, emissiveIntensity: 0.6 })
      );
      router.position.set(8, 1.8, wz);
      scene.add(router);

      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(1.8, 0.06, 8, 32),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.7 })
      );
      wave.position.set(8, 2.5, wz);
      scene.add(wave);
      animatedProps.push((t) => {
        const s = 0.8 + ((t * 0.9) % 1) * 0.9;
        wave.scale.setScalar(s);
        wave.material.opacity = Math.max(0.1, 1 - ((t * 0.9) % 1));
      });
    });
  } else if (worldId === 6) {
    // LEVEL 6: MECHANICS — Tall trees, 3 path surfaces (Smooth Tiles, Grass, Rough Carpet) & Sliding Box
    const grassTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#3f8f37';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#2e7d32';
      ctx.fillRect(10, 10, 20, 20);
    }, 24, 24, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    // Zone 1: Smooth Tiles
    const tileZone = new THREE.Mesh(
      new THREE.BoxGeometry(5, 0.1, 28),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.3, roughness: 0.15 })
    );
    tileZone.position.set(0, 0.05, 5);
    scene.add(tileZone);

    // Zone 2: Grass Path
    const grassZone = new THREE.Mesh(
      new THREE.BoxGeometry(5, 0.1, 28),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 })
    );
    grassZone.position.set(0, 0.05, -23);
    scene.add(grassZone);

    // Zone 3: Rough Carpet (High Friction!)
    const carpetTex = makeCanvasTexture(64, (ctx, s) => {
      ctx.fillStyle = '#be185d';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#f43f5e';
      for (let y = 0; y < s; y += 8) {
        for (let x = 0; x < s; x += 8) {
          if ((x + y) % 16 === 0) ctx.fillRect(x, y, 4, 4);
        }
      }
    }, 6, 18, THREE);

    const carpetZone = new THREE.Mesh(
      new THREE.BoxGeometry(5, 0.12, 28),
      new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 1.0 })
    );
    carpetZone.position.set(0, 0.06, -50);
    scene.add(carpetZone);

    // 3D Sliding Wooden Box
    const woodBox = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 2.2, 2.2),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.8 })
    );
    woodBox.position.set(5.5, 1.1, -46);
    woodBox.castShadow = true;
    scene.add(woodBox);
    animatedProps.push((t) => {
      // Slides and slows down smoothly
      const cycle = (t * 0.4) % 1;
      const eased = 1 - Math.pow(1 - cycle, 3);
      woodBox.position.z = -35 - eased * 18;
    });
  }

  return animatedProps;
}

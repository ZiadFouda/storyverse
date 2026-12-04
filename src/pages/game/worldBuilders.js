// Ultra-crisp cartoon-realistic procedural textures & 3D world builders for all 6 subjects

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
  tex.anisotropy = 8;
  return tex;
}

function addSkyDome(THREE, scene, topHex, bottomHex) {
  const tex = makeCanvasTexture(512, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, topHex);
    grad.addColorStop(0.65, bottomHex);
    grad.addColorStop(1, '#ffffff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, 1, 1, THREE);
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(150, 32, 24),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })
  );
  scene.add(sky);
}

function addCartoonTree(THREE, scene, x, z, scale = 1, trunkColor = 0x6d4c41, leafColor = 0x22c55e) {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32 * scale, 0.48 * scale, 3.2 * scale, 12),
    new THREE.MeshStandardMaterial({ color: trunkColor, roughness: 0.85 })
  );
  trunk.position.y = 1.6 * scale;
  trunk.castShadow = true;
  tree.add(trunk);

  const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.55 });
  const c1 = new THREE.Mesh(new THREE.SphereGeometry(2.1 * scale, 16, 14), leafMat);
  c1.position.y = 4.0 * scale;
  c1.castShadow = true;
  const c2 = new THREE.Mesh(new THREE.SphereGeometry(1.55 * scale, 14, 12), leafMat);
  c2.position.set(1.1 * scale, 3.5 * scale, 0.5 * scale);
  c2.castShadow = true;
  const c3 = new THREE.Mesh(new THREE.SphereGeometry(1.5 * scale, 14, 12), leafMat);
  c3.position.set(-1.1 * scale, 3.6 * scale, -0.4 * scale);
  c3.castShadow = true;
  tree.add(c1, c2, c3);
  tree.position.set(x, 0, z);
  scene.add(tree);
}

export function createTeacherScreen(THREE, teacherName, subjectTitle, accentColor) {
  const tex = makeCanvasTexture(1024, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, '#091124');
    grad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 22;
    ctx.strokeRect(24, 24, s - 48, s - 48);

    ctx.fillStyle = accentColor;
    ctx.font = 'bold 58px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('📺 MILO LIVE CALL', s / 2, 165);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 84px Inter, sans-serif';
    ctx.fillText(teacherName, s / 2, 365);

    ctx.fillStyle = '#bae6fd';
    ctx.font = 'bold 48px Inter, sans-serif';
    ctx.fillText(subjectTitle, s / 2, 470);

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(110, 580, s - 220, 240);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 48px Inter, sans-serif';
    ctx.fillText('Collect 5 Orbs to', s / 2, 680);
    ctx.fillText('Open the Portal!', s / 2, 760);
  }, 1, 1, THREE);

  const group = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 4.5, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.75, roughness: 0.2 })
  );
  frame.castShadow = true;
  group.add(frame);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(6.3, 4.0),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  screen.position.z = 0.16;
  group.add(screen);

  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.25 });
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 3.6, 12), poleMat);
  p1.position.set(-2.3, -3.6, 0);
  const p2 = p1.clone();
  p2.position.set(2.3, -3.6, 0);
  group.add(p1, p2);

  group.position.set(-7.5, 4.2, -16);
  group.rotation.y = 0.45;
  return group;
}

export function buildSubjectWorld(worldId, THREE, scene, cfg) {
  const animatedProps = [];

  scene.background = new THREE.Color(cfg.skyColor);
  scene.fog = new THREE.FogExp2(cfg.fogColor, worldId === 2 || worldId === 5 ? 0.013 : 0.0085);

  // Cartoon-realistic 3-point + hemisphere lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.48));
  const hemi = new THREE.HemisphereLight(0xffffff, worldId === 2 || worldId === 5 ? 0x111827 : 0x2d5a27, 0.65);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff7e6, 1.35);
  sun.position.set(45, 75, 30);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.bias = -0.0005;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 180;
  sun.shadow.camera.left = -55;
  sun.shadow.camera.right = 55;
  sun.shadow.camera.top = 55;
  sun.shadow.camera.bottom = -55;
  scene.add(sun);

  const rim = new THREE.DirectionalLight(cfg.portalColor || 0x38bdf8, 0.45);
  rim.position.set(-35, 25, -45);
  scene.add(rim);

  const teacherScreen = createTeacherScreen(THREE, cfg.teacher, cfg.title, cfg.color);
  scene.add(teacherScreen);

  if (worldId === 1) {
    // LEVEL 1: PHYSICS — Stylized 3D grass, cobblestone path, vibrant green 90° blocks & trees
    addSkyDome(THREE, scene, '#0284c7', '#7dd3fc');

    const grassTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = '#3b9c36';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 350; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#4ec947' : i % 3 === 1 ? '#2f822b' : '#65d65c';
        ctx.fillRect((i * 53) % s, (i * 97) % s, 14, 14);
      }
    }, 28, 28, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.85 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const stoneTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, 0, s, s);
      for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 4; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#94a3b8' : '#7c8ba1';
          ctx.fillRect(x * 128 + 6, y * 128 + 6, 116, 116);
        }
      }
    }, 2, 28, THREE);

    const path = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 90),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.75 })
    );
    path.position.set(0, 0.07, -20);
    path.receiveShadow = true;
    scene.add(path);

    const blockMat1 = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.4, metalness: 0.05 });
    const blockMat2 = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.45, metalness: 0.05 });
    [[-9, -10], [9, -15], [-10, -28], [10, -35], [-8, -46], [8, -50]].forEach(([bx, bz], idx) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.8, 2.8), idx % 2 === 0 ? blockMat1 : blockMat2);
      b.position.set(bx, 1.4, bz);
      b.castShadow = true;
      b.receiveShadow = true;
      scene.add(b);
    });
    [[-16, -6], [16, -8], [-18, -24], [18, -26], [-17, -42], [17, -44]].forEach(([tx, tz]) => {
      addCartoonTree(THREE, scene, tx, tz, 1.1);
    });
  } else if (worldId === 2) {
    // LEVEL 2: CHEMISTRY — Glossy sci-fi Atomic Power Plant + glowing Bohr atoms + central energy lamp
    addSkyDome(THREE, scene, '#090218', '#2e1065');

    const gridTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, s - 8, s - 8);
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(24, 24, s - 48, s - 48);
    }, 32, 32, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      new THREE.MeshStandardMaterial({ map: gridTex, metalness: 0.65, roughness: 0.25 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const walkway = new THREE.Mesh(
      new THREE.BoxGeometry(5, 0.14, 90),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.2 })
    );
    walkway.position.set(0, 0.07, -20);
    scene.add(walkway);

    [[-8, 3.6, -14], [8, 4.0, -28], [-8, 3.6, -42]].forEach(([ax, ay, az], idx) => {
      const atomGroup = new THREE.Group();
      const nuc = new THREE.Mesh(
        new THREE.SphereGeometry(0.7, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.75, roughness: 0.2 })
      );
      atomGroup.add(nuc);

      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.85, 0.06, 12, 48),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      ring1.rotation.x = Math.PI / 3;
      const ring2 = ring1.clone();
      ring2.rotation.x = -Math.PI / 3;
      ring2.rotation.y = Math.PI / 4;
      atomGroup.add(ring1, ring2);

      const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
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

    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.6, 1.1, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.15 })
    );
    lampBase.position.set(8, 0.55, -48);
    const lampBulb = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xfacc15, emissiveIntensity: 1.0, roughness: 0.1 })
    );
    lampBulb.position.set(8, 2.3, -48);
    scene.add(lampBase, lampBulb);
    const lLight = new THREE.PointLight(0xfacc15, 2.5, 22);
    lLight.position.set(8, 3, -48);
    scene.add(lLight);
  } else if (worldId === 3) {
    // LEVEL 3: CALCULUS — Rolling green hills, curved road, cart & trees
    addSkyDome(THREE, scene, '#0ea5e9', '#bae6fd');

    const hillTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, 0, s / 2, s / 2);
      ctx.fillRect(s / 2, s / 2, s / 2, s / 2);
    }, 22, 22, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      new THREE.MeshStandardMaterial({ map: hillTex, roughness: 0.85 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const hillMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.8 });
    [[-18, -12, 8], [19, -22, 10], [-20, -38, 11], [18, -48, 9]].forEach(([hx, hz, hr]) => {
      const hill = new THREE.Mesh(new THREE.SphereGeometry(hr, 24, 16), hillMat);
      hill.scale.set(1.4, 0.55, 1.4);
      hill.position.set(hx, 0, hz);
      hill.receiveShadow = true;
      scene.add(hill);
    });

    const roadMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
    for (let i = 0; i < 24; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.16, 3.8), roadMat);
      const z = 4 - i * 2.8;
      const x = Math.sin(i * 0.25) * 2.2;
      seg.position.set(x, 0.08, z);
      seg.rotation.y = Math.cos(i * 0.25) * 0.2;
      seg.receiveShadow = true;
      scene.add(seg);
    }

    const cart = new THREE.Group();
    const cartBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.95, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.15 })
    );
    cartBody.position.y = 0.75;
    cartBody.castShadow = true;
    cart.add(cartBody);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
    [[-0.85, 0.35, -0.75], [0.85, 0.35, -0.75], [-0.85, 0.35, 0.75], [0.85, 0.35, 0.75]].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 16), wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, wy, wz);
      cart.add(w);
    });
    cart.position.set(5.5, 0, -24);
    scene.add(cart);
    animatedProps.push((t) => {
      cart.position.z = -24 + Math.sin(t * 1.2) * 3.5;
    });
    [[-12, -16], [13, -32], [-12, -46]].forEach(([tx, tz]) => addCartoonTree(THREE, scene, tx, tz, 1.0));
  } else if (worldId === 4) {
    // LEVEL 4: ECONOMICS — Sunny market street, striped awnings & colorful shops
    addSkyDome(THREE, scene, '#f59e0b', '#fef3c7');

    const streetTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(s / 2 - 12, 30, 24, s / 2);
    }, 1, 24, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.85 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const road = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.14, 90),
      new THREE.MeshStandardMaterial({ map: streetTex, roughness: 0.75 })
    );
    road.position.set(0, 0.07, -20);
    road.receiveShadow = true;
    scene.add(road);

    const awningTex = makeCanvasTexture(256, (ctx, s) => {
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#ffffff';
        ctx.fillRect(i * (s / 8), 0, s / 8, s);
      }
    }, 1, 1, THREE);

    const shopColors = [0xf43f5e, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6];
    [[-10, -10], [10, -14], [-10, -28], [10, -34], [-10, -46], [10, -50]].forEach(([sx, sz], idx) => {
      const bldg = new THREE.Mesh(
        new THREE.BoxGeometry(6.2, 5.8, 6.2),
        new THREE.MeshStandardMaterial({ color: shopColors[idx % shopColors.length], roughness: 0.45 })
      );
      bldg.position.set(sx, 2.9, sz);
      bldg.castShadow = true;
      bldg.receiveShadow = true;
      scene.add(bldg);

      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(6.6, 0.45, 2.4),
        new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.5 })
      );
      awning.position.set(sx > 0 ? sx - 3.3 : sx + 3.3, 3.3, sz);
      awning.castShadow = true;
      scene.add(awning);
    });
  } else if (worldId === 5) {
    // LEVEL 5: ICT — Cyber tech hall, glowing Ethernet cables & Wi-Fi radio wave rings
    addSkyDome(THREE, scene, '#020617', '#0c4a6e');

    const cyberTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = '#041421';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, s - 8, s - 8);
    }, 30, 30, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      new THREE.MeshStandardMaterial({ map: cyberTex, metalness: 0.7, roughness: 0.25 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const path = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 90),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.25 })
    );
    path.position.set(0, 0.07, -20);
    scene.add(path);

    const cableColors = [0x22d3ee, 0xfacc15, 0x4ade80];
    [-12, -26, -42].forEach((cz, idx) => {
      const pc = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 1.7, 0.35),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0x0ea5e9, emissiveIntensity: 0.45, metalness: 0.5 })
      );
      pc.position.set(-8, 2.0, cz);
      pc.castShadow = true;
      scene.add(pc);

      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 14, 12),
        new THREE.MeshBasicMaterial({ color: cableColors[idx % cableColors.length] })
      );
      cable.rotation.x = Math.PI / 2;
      cable.position.set(-8, 0.25, cz - 7);
      scene.add(cable);
    });

    [-14, -30, -46].forEach((wz) => {
      const router = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.45, 1.1),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x06b6d4, emissiveIntensity: 0.7, metalness: 0.6 })
      );
      router.position.set(8, 1.8, wz);
      scene.add(router);

      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(1.9, 0.07, 12, 40),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.75 })
      );
      wave.position.set(8, 2.5, wz);
      scene.add(wave);
      animatedProps.push((t) => {
        const s = 0.8 + ((t * 0.9) % 1) * 0.95;
        wave.scale.setScalar(s);
        wave.material.opacity = Math.max(0.1, 1 - ((t * 0.9) % 1));
      });
    });
  } else if (worldId === 6) {
    // LEVEL 6: MECHANICS — Tall cartoon trees, 3 friction zones (Tiles, Grass, Rough Carpet) & sliding box
    addSkyDome(THREE, scene, '#0284c7', '#bae6fd');

    const grassTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = '#3b9c36';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#2e7d32';
      for (let i = 0; i < 120; i++) ctx.fillRect((i * 47) % s, (i * 83) % s, 16, 16);
    }, 24, 24, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.85 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const tileZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.35, roughness: 0.1 })
    );
    tileZone.position.set(0, 0.07, 5);
    tileZone.receiveShadow = true;
    scene.add(tileZone);

    const grassZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 })
    );
    grassZone.position.set(0, 0.07, -23);
    grassZone.receiveShadow = true;
    scene.add(grassZone);

    const carpetTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#be185d';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#fb7185';
      for (let y = 0; y < s; y += 16) {
        for (let x = 0; x < s; x += 16) {
          if ((x + y) % 32 === 0) ctx.fillRect(x, y, 8, 8);
        }
      }
    }, 6, 18, THREE);

    const carpetZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.16, 28),
      new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 1.0 })
    );
    carpetZone.position.set(0, 0.08, -50);
    carpetZone.receiveShadow = true;
    scene.add(carpetZone);

    const woodBox = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 2.3, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.7 })
    );
    woodBox.position.set(5.5, 1.15, -46);
    woodBox.castShadow = true;
    woodBox.receiveShadow = true;
    scene.add(woodBox);
    animatedProps.push((t) => {
      const cycle = (t * 0.4) % 1;
      const eased = 1 - Math.pow(1 - cycle, 3);
      woodBox.position.z = -35 - eased * 18;
    });
    [[-14, -8], [14, -12], [-16, -28], [16, -30], [-14, -48], [14, -52]].forEach(([tx, tz]) => {
      addCartoonTree(THREE, scene, tx, tz, 1.25);
    });
  }

  return animatedProps;
}

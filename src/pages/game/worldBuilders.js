// 6 Distinct Subject-Themed 3D Worlds in a cohesive, eye-comfortable storybook style!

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
    grad.addColorStop(0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.4)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, 1, 1, THREE);
  return new THREE.SpriteMaterial({
    map: tex,
    color: colorHex,
    transparent: true,
    opacity: 0.55,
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

function addSkyDome(THREE, scene, topHex, midHex, botHex) {
  const skyTex = makeCanvasTexture(256, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, topHex);
    grad.addColorStop(0.55, midHex);
    grad.addColorStop(1, botHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, 1, 1, THREE);
  scene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(145, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    )
  );
}

function addGrassAndCobble(THREE, scene, isMobile, grassColors = ['#259b3e', '#2eb84a', '#1e8032']) {
  const grassTex = makeCanvasTexture(256, (ctx, s) => {
    ctx.fillStyle = grassColors[0];
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 150; i++) {
      ctx.fillStyle = i % 2 === 0 ? grassColors[1] : grassColors[2];
      ctx.fillRect((i * 47) % s, (i * 83) % s, 12, 12);
    }
  }, 26, 26, THREE);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(210, 210),
    new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.9 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = !isMobile;
  scene.add(ground);

  const cobbleTex = makeCanvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#8b6c4a';
    ctx.fillRect(0, 0, s, s);
    const colors = ['#d9b68c', '#c7a074', '#e2c59f', '#b88e60'];
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        ctx.fillStyle = colors[(x * 3 + y) % colors.length];
        const offset = (y % 2) * 16;
        ctx.fillRect((x * 64 + offset + 4) % s, y * 64 + 4, 54, 54);
      }
    }
  }, 2, 26, THREE);

  const path = new THREE.Mesh(
    new THREE.BoxGeometry(5.4, 0.14, 90),
    new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.85 })
  );
  path.position.set(0, 0.07, -20);
  path.receiveShadow = !isMobile;
  scene.add(path);
}

function createTreeBuilder(THREE, leafColor = 0x22c55e) {
  const trunkGeo = new THREE.CylinderGeometry(0.32, 0.48, 3.2, 8);
  const crownMainGeo = new THREE.SphereGeometry(2.05, 10, 8);
  const crownSideGeo = new THREE.SphereGeometry(1.45, 10, 8);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.6 });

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

export function createTeacherScreen(THREE, teacherName, subjectTitle) {
  const tex = makeCanvasTexture(512, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, '#035388');
    grad.addColorStop(1, '#0c85d0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 18;
    ctx.strokeRect(10, 10, s - 20, s - 20);

    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 32px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('📺 MILO HOLOGRAM', s / 2, 85);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 42px Inter, sans-serif';
    ctx.fillText(teacherName, s / 2, 185);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 26px Inter, sans-serif';
    ctx.fillText(subjectTitle, s / 2, 240);

    ctx.fillStyle = 'rgba(7, 29, 58, 0.55)';
    ctx.fillRect(50, 290, s - 100, 125);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4;
    ctx.strokeRect(50, 290, s - 100, 125);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 26px Inter, sans-serif';
    ctx.fillText('Collect 5 Crystals to', s / 2, 342);
    ctx.fillText('Open the Portal!', s / 2, 382);
  }, 1, 1, THREE);

  const group = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(6.9, 4.6, 0.25),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
  );
  group.add(frame);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 4.1),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  screen.position.z = 0.14;
  group.add(screen);

  group.position.set(-7.5, 4.2, -16);
  group.rotation.y = 0.45;
  return group;
}

export function buildSubjectWorld(worldId, THREE, scene, cfg, isMobile) {
  const animatedProps = [];

  scene.background = new THREE.Color(cfg.skyColor);
  scene.fog = new THREE.FogExp2(cfg.fogColor, 0.007);

  // Eye-comfortable storybook lighting
  scene.add(new THREE.AmbientLight(0xfffbeb, 0.32));
  scene.add(new THREE.HemisphereLight(0xbfe3ff, 0x1e3a5f, 0.42));

  const sun = new THREE.DirectionalLight(0xfff5d6, 0.78);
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

  const rim = new THREE.DirectionalLight(cfg.portalColor || 0xa855f7, 0.25);
  rim.position.set(-35, 25, -45);
  scene.add(rim);

  scene.add(createTeacherScreen(THREE, cfg.teacher, cfg.title));

  // ═══════════════════════════════════════════════════════════════════════════
  // WORLD 1 — PHYSICS: Force & Block Arena (90° blocks, Balance Scale, Force Arrows)
  // ═══════════════════════════════════════════════════════════════════════════
  if (worldId === 1) {
    addSkyDome(THREE, scene, '#1864ab', '#3b9ae1', '#8ecdf7');
    addGrassAndCobble(THREE, scene, isMobile);

    // 90° Blocky Cubes & Newton Action-Reaction Pillars
    const blockGeo = new THREE.BoxGeometry(2.8, 2.8, 2.8);
    const matGreen = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.45 });
    const matPurple = new THREE.MeshStandardMaterial({ color: 0x9333ea, roughness: 0.45 });
    [[-9, -10], [9, -15], [-10, -28], [10, -35], [-8, -46], [8, -50]].forEach(([bx, bz], idx) => {
      const b = new THREE.Mesh(blockGeo, idx % 2 === 0 ? matGreen : matPurple);
      b.position.set(bx, 1.4, bz);
      b.castShadow = !isMobile;
      scene.add(b);
    });

    // Giant 3D Balance Scale Monument (Balanced vs Unbalanced Forces!)
    const scaleGroup = new THREE.Group();
    const postMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 5, 10), postMat);
    post.position.y = 2.5;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.28, 0.4), postMat);
    beam.position.y = 4.8;
    const panGeo = new THREE.CylinderGeometry(1.0, 0.7, 0.4, 12);
    const panL = new THREE.Mesh(panGeo, new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
    panL.position.set(-2.9, 3.6, 0);
    const panR = new THREE.Mesh(panGeo, new THREE.MeshStandardMaterial({ color: 0xf43f5e }));
    panR.position.set(2.9, 3.6, 0);
    scaleGroup.add(post, beam, panL, panR);
    scaleGroup.position.set(8.5, 0, -25);
    scene.add(scaleGroup);
    animatedProps.push((t) => {
      const tilt = Math.sin(t * 1.4) * 0.14;
      beam.rotation.z = tilt;
      panL.position.y = 3.6 - tilt * 2.5;
      panR.position.y = 3.6 + tilt * 2.5;
    });

    // Opposing Force Arrow Pairs along the path
    const arrowCone = new THREE.ConeGeometry(0.45, 1.1, 8);
    [-18, -38].forEach((az) => {
      const aL = new THREE.Mesh(arrowCone, new THREE.MeshStandardMaterial({ color: 0xef4444 }));
      aL.rotation.z = -Math.PI / 2;
      aL.position.set(-4.2, 1.8, az);
      const aR = new THREE.Mesh(arrowCone, new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
      aR.rotation.z = Math.PI / 2;
      aR.position.set(4.2, 1.8, az);
      scene.add(aL, aR);
    });

    const addTree = createTreeBuilder(THREE, 0x22c55e);
    [[-16, -6], [16, -8], [-18, -24], [18, -36], [-17, -44]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.1));

  // ═══════════════════════════════════════════════════════════════════════════
  // WORLD 2 — CHEMISTRY: Atomic Power Plant Lab (Hex Floor, Bohr Atoms, H2O, Lamp)
  // ═══════════════════════════════════════════════════════════════════════════
  } else if (worldId === 2) {
    addSkyDome(THREE, scene, '#1e1b4b', '#4338ca', '#7c3aed');

    // Lab Metallic Tiled Floor + Glowing Purple Reactor Walkway
    const labTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, s - 8, s - 8);
      ctx.fillStyle = '#312e81';
      ctx.fillRect(24, 24, s - 48, s - 48);
    }, 28, 28, THREE);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ map: labTex, metalness: 0.35, roughness: 0.45 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const labPath = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 90),
      new THREE.MeshStandardMaterial({ color: 0x3b0764, roughness: 0.4 })
    );
    labPath.position.set(0, 0.07, -20);
    scene.add(labPath);

    // Floating 3D Bohr Atom Models (Protons/Neutrons nucleus + Orbiting Electrons!)
    const nucGeo = new THREE.SphereGeometry(0.7, 14, 14);
    const nucMat = new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0x9d174d, emissiveIntensity: 0.55 });
    const ringGeo = new THREE.TorusGeometry(1.9, 0.07, 8, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const elecGeo = new THREE.SphereGeometry(0.24, 10, 10);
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
      e1.position.set(1.9, 0, 0);
      ring1.add(e1);
      atomGroup.position.set(ax, ay, az);
      scene.add(atomGroup);
      animatedProps.push((t) => {
        atomGroup.rotation.y = t * (0.8 + idx * 0.2);
        ring1.rotation.z = t * 1.5;
        ring2.rotation.z = -t * 1.3;
      });
    });

    // 3D H2O Molecule Models + Central Glowing Power Lamp
    const oMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 });
    const hMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 });
    [9, -11].forEach((mx, i) => {
      const mol = new THREE.Group();
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 12), oMat);
      const h1 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), hMat);
      h1.position.set(-0.9, 0.65, 0);
      const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), hMat);
      h2.position.set(0.9, 0.65, 0);
      mol.add(o, h1, h2);
      mol.position.set(mx, 2.8, i === 0 ? -16 : -36);
      scene.add(mol);
    });

    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.6, 1.1, 14),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.3 })
    );
    lampBase.position.set(8, 0.55, -48);
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(1.05, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    lampBulb.position.set(8, 2.25, -48);
    scene.add(lampBase, lampBulb);

  // ═══════════════════════════════════════════════════════════════════════════
  // WORLD 3 — CALCULUS: Rolling Curve & Tangent Valley (y=x² Curve, Graph Grid, Cart)
  // ═══════════════════════════════════════════════════════════════════════════
  } else if (worldId === 3) {
    addSkyDome(THREE, scene, '#0f766e', '#14b8a6', '#99f6e4');
    addGrassAndCobble(THREE, scene, isMobile, ['#15803d', '#22c55e', '#166534']);

    // Rolling Emerald Hills
    const hillGeo = new THREE.SphereGeometry(1, 14, 10);
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.85 });
    [[-19, -12, 8], [19, -22, 10], [-20, -38, 11], [19, -48, 9]].forEach(([hx, hz, hr]) => {
      const hill = new THREE.Mesh(hillGeo, hillMat);
      hill.scale.set(hr * 1.4, hr * 0.55, hr * 1.4);
      hill.position.set(hx, 0, hz);
      scene.add(hill);
    });

    // Giant 3D Coordinate Graph & y = x² Parabolic Arch Monument!
    const axisMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    const yAxis = new THREE.Mesh(new THREE.BoxGeometry(0.25, 8, 0.25), axisMat);
    yAxis.position.set(9.5, 4, -30);
    const xAxis = new THREE.Mesh(new THREE.BoxGeometry(8, 0.25, 0.25), axisMat);
    xAxis.position.set(9.5, 0.3, -30);
    scene.add(yAxis, xAxis);

    const curveDotGeo = new THREE.SphereGeometry(0.28, 10, 10);
    const curveDotMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    for (let x = -3; x <= 3; x += 0.5) {
      const dot = new THREE.Mesh(curveDotGeo, curveDotMat);
      dot.position.set(9.5 + x * 1.1, 0.4 + (x * x) * 0.7, -30);
      scene.add(dot);
    }
    // Tangent Line touching at x = 1!
    const tangentRail = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 0.18, 0.22),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    tangentRail.position.set(9.5 + 1.1, 0.4 + 0.7, -29.8);
    tangentRail.rotation.z = Math.atan(1.3);
    scene.add(tangentRail);

    // Animated Cart zooming along the slope
    const cart = new THREE.Group();
    const cartBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.95, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 })
    );
    cartBody.position.y = 0.75;
    cart.add(cartBody);
    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.22, 12);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });
    [[-0.9, 0.35, -0.75], [0.9, 0.35, -0.75], [-0.9, 0.35, 0.75], [0.9, 0.35, 0.75]].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, wy, wz);
      cart.add(w);
    });
    cart.position.set(5.5, 0, -22);
    scene.add(cart);
    animatedProps.push((t) => {
      cart.position.z = -22 + Math.sin(t * 1.2) * 3.5;
    });

    const addTree = createTreeBuilder(THREE, 0x10b981);
    [[-12, -16], [13, -40], [-12, -48]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.0));

  // ═══════════════════════════════════════════════════════════════════════════
  // WORLD 4 — ECONOMICS: Bustling Smoothie Market Street (Shops, Awnings, Smoothies, Coins)
  // ═══════════════════════════════════════════════════════════════════════════
  } else if (worldId === 4) {
    addSkyDome(THREE, scene, '#1e40af', '#3b9ae1', '#93c5fd');
    addGrassAndCobble(THREE, scene, isMobile);

    const awningTex = makeCanvasTexture(128, (ctx, s) => {
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#fef3c7';
        ctx.fillRect(i * (s / 6), 0, s / 6, s);
      }
    }, 1, 1, THREE);

    const bldgGeo = new THREE.BoxGeometry(6.0, 5.4, 6.0);
    const awningGeo = new THREE.BoxGeometry(6.4, 0.45, 2.4);
    const awningMat = new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.6 });
    const cupGeo = new THREE.CylinderGeometry(0.75, 0.55, 1.6, 12);
    const cupMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.4 });
    const shopColors = [0xd97706, 0x9333ea, 0x0284c7, 0xe11d48, 0xb45309];

    [[-10, -10], [10, -14], [-10, -28], [10, -34], [-10, -46], [10, -50]].forEach(([sx, sz], idx) => {
      const bldg = new THREE.Mesh(
        bldgGeo,
        new THREE.MeshStandardMaterial({ color: shopColors[idx % shopColors.length], roughness: 0.65 })
      );
      bldg.position.set(sx, 2.7, sz);
      bldg.castShadow = !isMobile;
      scene.add(bldg);

      const awning = new THREE.Mesh(awningGeo, awningMat);
      awning.position.set(sx > 0 ? sx - 3.2 : sx + 3.2, 3.2, sz);
      scene.add(awning);

      // Giant Strawberry Smoothie Cup on alternate shop roofs!
      if (idx % 2 === 0) {
        const cup = new THREE.Mesh(cupGeo, cupMat);
        cup.position.set(sx, 6.2, sz);
        scene.add(cup);
      }
    });

    // Golden Coin Stacks along the street
    const coinGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.2, 14);
    const coinMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.5, roughness: 0.25 });
    [[-4.5, -20], [4.5, -26], [-4.5, -40]].forEach(([cx, cz]) => {
      for (let h = 0; h < 3; h++) {
        const coin = new THREE.Mesh(coinGeo, coinMat);
        coin.position.set(cx, 0.2 + h * 0.24, cz);
        scene.add(coin);
      }
    });

  // ═══════════════════════════════════════════════════════════════════════════
  // WORLD 5 — ICT: Cyber Network Hub (Circuit Floor, Wired Cables, Wi-Fi Routers)
  // ═══════════════════════════════════════════════════════════════════════════
  } else if (worldId === 5) {
    addSkyDome(THREE, scene, '#082f49', '#0284c7', '#38bdf8');

    // Circuit-Board Floor Texture
    const circuitTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, s - 8, s - 8);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(s / 2 - 6, 0, 12, s);
      ctx.fillRect(0, s / 2 - 6, s, 12);
    }, 26, 26, THREE);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ map: circuitTex, roughness: 0.45 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const techPath = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 90),
      new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.35 })
    );
    techPath.position.set(0, 0.07, -20);
    scene.add(techPath);

    // Left Side: Server Racks & Desktop Monitors + Glowing Ethernet/Fiber Cables
    const rackGeo = new THREE.BoxGeometry(2.0, 4.2, 1.5);
    const rackMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
    const pcGeo = new THREE.BoxGeometry(2.2, 1.5, 0.3);
    const pcMat = new THREE.MeshStandardMaterial({ color: 0x0369a1, emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
    const cableGeo = new THREE.CylinderGeometry(0.14, 0.14, 14, 8);
    const cableColors = [0x38bdf8, 0xfacc15, 0xa855f7];

    [-12, -26, -42].forEach((cz, idx) => {
      const rack = new THREE.Mesh(rackGeo, rackMat);
      rack.position.set(-10.5, 2.1, cz);
      const pc = new THREE.Mesh(pcGeo, pcMat);
      pc.position.set(-7.8, 2.0, cz);
      scene.add(rack, pc);

      const cable = new THREE.Mesh(cableGeo, new THREE.MeshBasicMaterial({ color: cableColors[idx % cableColors.length] }));
      cable.rotation.x = Math.PI / 2;
      cable.position.set(-7.8, 0.25, cz - 7);
      scene.add(cable);
    });

    // Right Side: Floating Laptops & 3D Wi-Fi Routers emitting Radio Wave Rings
    const routerGeo = new THREE.BoxGeometry(1.6, 0.45, 1.1);
    const routerMat = new THREE.MeshStandardMaterial({ color: 0x7e22ce, emissive: 0x38bdf8, emissiveIntensity: 0.4 });
    const waveGeo = new THREE.TorusGeometry(1.9, 0.07, 8, 28);
    [-14, -30, -46].forEach((wz) => {
      const router = new THREE.Mesh(routerGeo, routerMat);
      router.position.set(8, 1.8, wz);
      scene.add(router);
      const wave = new THREE.Mesh(waveGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 }));
      wave.position.set(8, 2.5, wz);
      scene.add(wave);
      animatedProps.push((t) => {
        const s = 0.8 + ((t * 0.9) % 1) * 0.9;
        wave.scale.setScalar(s);
        wave.material.opacity = Math.max(0.1, 1 - ((t * 0.9) % 1));
      });
    });

  // ═══════════════════════════════════════════════════════════════════════════
  // WORLD 6 — MECHANICS: Friction & Motion Proving Ground (3 Surfaces, Gears, Sliding Box)
  // ═══════════════════════════════════════════════════════════════════════════
  } else if (worldId === 6) {
    addSkyDome(THREE, scene, '#1d4ed8', '#38bdf8', '#bae6fd');
    addGrassAndCobble(THREE, scene, isMobile);

    // 3 Distinct Friction Surface Zones over the path
    const tileZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 0.16, 28),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.35 })
    );
    tileZone.position.set(0, 0.08, 5);
    scene.add(tileZone);

    const grassZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 0.16, 28),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 })
    );
    grassZone.position.set(0, 0.08, -23);
    scene.add(grassZone);

    const carpetTex = makeCanvasTexture(128, (ctx, s) => {
      ctx.fillStyle = '#9333ea';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#ec4899';
      for (let y = 0; y < s; y += 16) {
        for (let x = 0; x < s; x += 16) {
          if ((x + y) % 32 === 0) ctx.fillRect(x, y, 8, 8);
        }
      }
    }, 6, 18, THREE);

    const carpetZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 0.17, 28),
      new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 1.0 })
    );
    carpetZone.position.set(0, 0.09, -50);
    scene.add(carpetZone);

    // Giant Rotating 3D Gears/Cogs along the sides
    const gearMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.45, roughness: 0.35 });
    const gearRingGeo = new THREE.TorusGeometry(2.0, 0.35, 8, 16);
    [[-9.5, -18], [9.5, -32]].forEach(([gx, gz], idx) => {
      const gear = new THREE.Mesh(gearRingGeo, gearMat);
      gear.position.set(gx, 3.0, gz);
      scene.add(gear);
      animatedProps.push((t) => {
        gear.rotation.z = t * (idx === 0 ? 1.1 : -1.1);
      });
    });

    // Sliding Wooden Box slowing down on the Rough Carpet
    const woodBox = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 2.3, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.75 })
    );
    woodBox.position.set(5.5, 1.15, -46);
    woodBox.castShadow = !isMobile;
    scene.add(woodBox);
    animatedProps.push((t) => {
      const cycle = (t * 0.4) % 1;
      const eased = 1 - Math.pow(1 - cycle, 3);
      woodBox.position.z = -35 - eased * 18;
    });

    const addTree = createTreeBuilder(THREE, 0x22c55e);
    [[-14, -8], [14, -12], [-16, -28], [16, -42], [-14, -50]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.2));

  // ═══════════════════════════════════════════════════════════════════════════
  // WORLD 7 — FRENCH: Tall Elegant Hotel, Sparkling Glass Doors, Reception & Lounge w/ Sword
  // ═══════════════════════════════════════════════════════════════════════════
  } else if (worldId === 7) {
    addSkyDome(THREE, scene, '#1e1b4b', '#312e81', '#6366f1');

    // Courtyard & Polished Cream-and-Gold Hotel Marble Floor + Royal Velvet Carpet Runner
    const marbleTex = makeCanvasTexture(256, (ctx, s) => {
      ctx.fillStyle = '#e7dcc8';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#c2a67a';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, s - 8, s - 8);
      ctx.fillStyle = '#f3ead8';
      ctx.fillRect(16, 16, s - 32, s - 32);
    }, 28, 28, THREE);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(210, 210),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.45, metalness: 0.1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = !isMobile;
    scene.add(ground);

    // Royal Red-Velvet Hotel Carpet Runner down the path (with Gold border rails)
    const carpet = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.12, 90),
      new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.85 })
    );
    carpet.position.set(0, 0.06, -20);
    const goldEdgeMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.5, roughness: 0.3 });
    [-2.45, 2.45].forEach((gx) => {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 90), goldEdgeMat);
      edge.position.set(gx, 0.07, -20);
      scene.add(edge);
    });
    scene.add(carpet);

    // Tall, Elegant Hotel Entrance Arch & Sparkling Glass Wing Panels (at z = -23, wide center walkway!)
    const hotelWallMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.65 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.42, metalness: 0.4, roughness: 0.1 });
    const facadeL = new THREE.Mesh(new THREE.BoxGeometry(10, 11, 1.5), hotelWallMat);
    facadeL.position.set(-8.5, 5.5, -23);
    const facadeR = new THREE.Mesh(new THREE.BoxGeometry(10, 11, 1.5), hotelWallMat);
    facadeR.position.set(8.5, 5.5, -23);
    const facadeTop = new THREE.Mesh(new THREE.BoxGeometry(27, 4.2, 1.5), hotelWallMat);
    facadeTop.position.set(0, 9.0, -23);
    // Open sparkling glass doors flanking the center entrance
    const glassL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 6.4, 0.18), glassMat);
    glassL.position.set(-2.9, 3.2, -22.1);
    glassL.rotation.y = 0.55;
    const glassR = new THREE.Mesh(new THREE.BoxGeometry(2.2, 6.4, 0.18), glassMat);
    glassR.position.set(2.9, 3.2, -22.1);
    glassR.rotation.y = -0.55;
    scene.add(facadeL, facadeR, facadeTop, glassL, glassR);

    // Crisp Hotel Entrance Sign ("LEVEL 7: FRENCH! • BOOK A ROOM TO ENTER")
    const signTex = makeCanvasTexture(512, (ctx, s) => {
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 18;
      ctx.strokeRect(10, 10, s - 20, s - 20);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 58px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('LEVEL 7: FRENCH!', s / 2, 185);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 34px Inter, sans-serif';
      ctx.fillText('BOOK A ROOM TO ENTER', s / 2, 290);
      ctx.fillStyle = '#ffffff';
      ctx.font = '28px Inter, sans-serif';
      ctx.fillText('Chambre Supérieure • 1 200 €', s / 2, 375);
    }, 1, 1, THREE);
    const hotelSign = new THREE.Mesh(
      new THREE.PlaneGeometry(8.2, 2.8),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    hotelSign.position.set(0, 8.8, -22.2);
    scene.add(hotelSign);

    // Reception Desk right before entrance (x = 5.6, z = -15)
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.55 });
    const desk = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.35, 1.4), deskMat);
    desk.position.set(5.6, 0.68, -15);
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.18, 1.6), goldEdgeMat);
    deskTop.position.set(5.6, 1.42, -15);
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), goldEdgeMat);
    bell.position.set(4.8, 1.62, -14.6);
    scene.add(desk, deskTop, bell);

    // Hotel Lounge Columns & Warm Golden Chandeliers inside (z = -30 to -52)
    const colGeo = new THREE.CylinderGeometry(0.45, 0.55, 9, 10);
    [-30, -40, -50].forEach((lz) => {
      [-6.5, 6.5].forEach((lx) => {
        const col = new THREE.Mesh(colGeo, hotelWallMat);
        col.position.set(lx, 4.5, lz);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.4, 1.4), goldEdgeMat);
        cap.position.set(lx, 8.9, lz);
        scene.add(col, cap);
      });
      // Overhead Golden Chandelier
      const chand = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.14, 8, 20), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      chand.rotation.x = Math.PI / 2;
      chand.position.set(0, 7.2, lz);
      scene.add(chand);
    });

    // Glowing Display Case holding the bright blue Épée de la Prononciation (Sword of Pronunciation)!
    const caseGroup = new THREE.Group();
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 1.2, 12), deskMat);
    ped.position.y = 0.6;
    const glassCase = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 3.0, 2.0),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25, roughness: 0.1 })
    );
    glassCase.position.y = 2.7;

    const sword = new THREE.Group();
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 2.1, 0.08),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    blade.position.y = 0.35;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 0.18), goldEdgeMat);
    guard.position.y = -0.65;
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.5, 8), goldEdgeMat);
    hilt.position.y = -0.92;
    sword.add(blade, guard, hilt);
    sword.position.y = 2.7;

    caseGroup.add(ped, glassCase, sword);
    caseGroup.position.set(5.5, 0, -48);
    scene.add(caseGroup);
    animatedProps.push((t) => {
      sword.rotation.y = t * 1.4;
      sword.position.y = 2.7 + Math.sin(t * 2.5) * 0.18;
    });
  }

  return animatedProps;
}

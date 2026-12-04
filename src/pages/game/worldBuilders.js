// Unified Storybook Color Style (inspired by Sophia's Virtual Quest artwork)
// Warm sandstone cobblestone, lush emerald grass, cheerful sky blue, glowing cyan hologram, gold & purple crystals!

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

function addStorybookBase(THREE, scene, isMobile) {
  // 1. Cheerful Storybook Blue Sky Dome
  const skyTex = makeCanvasTexture(256, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, '#1864ab');
    grad.addColorStop(0.55, '#3b9ae1');
    grad.addColorStop(1, '#8ecdf7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, 1, 1, THREE);
  scene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(145, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    )
  );

  // 2. Lush Emerald Grass Terrain
  const grassTex = makeCanvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#259b3e';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 150; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#2eb84a' : '#1e8032';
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

  // 3. Warm Sandstone Cobblestone Path (matching the artwork's cobblestone street)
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

function createTreeBuilder(THREE) {
  const trunkGeo = new THREE.CylinderGeometry(0.32, 0.48, 3.2, 8);
  const crownMainGeo = new THREE.SphereGeometry(2.05, 10, 8);
  const crownSideGeo = new THREE.SphereGeometry(1.45, 10, 8);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.6 });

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
  // Glowing Cyan Hologram Screen (matching the artwork!)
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

  // Unified eye-comfortable warm storybook lighting across all 6 levels
  scene.add(new THREE.AmbientLight(0xfffbeb, 0.32));
  scene.add(new THREE.HemisphereLight(0xbfe3ff, 0x1e6b34, 0.42));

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

  const rim = new THREE.DirectionalLight(0xa855f7, 0.22);
  rim.position.set(-35, 25, -45);
  scene.add(rim);

  // Shared Storybook Base (Blue Sky + Emerald Grass + Cobblestone Path)
  addStorybookBase(THREE, scene, isMobile);
  scene.add(createTeacherScreen(THREE, cfg.teacher, cfg.title));

  const addTree = createTreeBuilder(THREE);

  // Purple Storybook Banners along the path (matching the illustration's purple banners!)
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.8 });
  const bannerMat = new THREE.MeshStandardMaterial({ color: 0x7e22ce, roughness: 0.6 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
  [-12, -32, -50].forEach((bz) => {
    [-3.6, 3.6].forEach((bx) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.2, 6), poleMat);
      pole.position.set(bx, 2.1, bz);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.8, 0.08), bannerMat);
      flag.position.set(bx, 3.1, bz);
      const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), trimMat);
      crest.position.set(bx, 3.1, bz + 0.08);
      scene.add(pole, flag, crest);
    });
  });

  // Subject-Specific 3D Landmarks in the same warm storybook color palette
  if (worldId === 1) {
    // LEVEL 1: PHYSICS — 90-degree green & gold/purple blocks + trees
    const blockGeo = new THREE.BoxGeometry(2.8, 2.8, 2.8);
    const matA = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.5 });
    const matB = new THREE.MeshStandardMaterial({ color: 0x9333ea, roughness: 0.5 });
    [[-9, -10], [9, -15], [-10, -28], [10, -35], [-8, -46], [8, -50]].forEach(([bx, bz], idx) => {
      const b = new THREE.Mesh(blockGeo, idx % 2 === 0 ? matA : matB);
      b.position.set(bx, 1.4, bz);
      b.castShadow = !isMobile;
      scene.add(b);
    });
    [[-16, -6], [16, -8], [-18, -24], [18, -26], [-17, -42], [17, -44]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.1));
  } else if (worldId === 2) {
    // LEVEL 2: CHEMISTRY — Open-air Atomic Lab courtyard with glowing purple/cyan Bohr atoms & golden lamp
    const nucGeo = new THREE.SphereGeometry(0.7, 14, 14);
    const nucMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.5 });
    const ringGeo = new THREE.TorusGeometry(1.85, 0.07, 8, 32);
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
      e1.position.set(1.85, 0, 0);
      ring1.add(e1);
      atomGroup.position.set(ax, ay, az);
      scene.add(atomGroup);
      animatedProps.push((t) => {
        atomGroup.rotation.y = t * (0.8 + idx * 0.2);
        ring1.rotation.z = t * 1.5;
        ring2.rotation.z = -t * 1.3;
      });
    });

    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.5, 1.1, 14),
      new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.7 })
    );
    lampBase.position.set(8, 0.55, -48);
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    lampBulb.position.set(8, 2.2, -48);
    scene.add(lampBase, lampBulb);
    [[-16, -8], [16, -10], [-16, -36], [16, -38]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.05));
  } else if (worldId === 3) {
    // LEVEL 3: CALCULUS — Rolling green hills, curved cobblestone road & wooden cart
    const hillGeo = new THREE.SphereGeometry(1, 14, 10);
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 });
    [[-18, -12, 8], [19, -22, 10], [-20, -38, 11], [18, -48, 9]].forEach(([hx, hz, hr]) => {
      const hill = new THREE.Mesh(hillGeo, hillMat);
      hill.scale.set(hr * 1.4, hr * 0.55, hr * 1.4);
      hill.position.set(hx, 0, hz);
      scene.add(hill);
    });

    const cart = new THREE.Group();
    const cartBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.95, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.75 })
    );
    cartBody.position.y = 0.75;
    cart.add(cartBody);
    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.22, 12);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
    [[-0.9, 0.35, -0.75], [0.9, 0.35, -0.75], [-0.9, 0.35, 0.75], [0.9, 0.35, 0.75]].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, wy, wz);
      cart.add(w);
    });
    cart.position.set(6, 0, -24);
    scene.add(cart);
    animatedProps.push((t) => {
      cart.position.z = -24 + Math.sin(t * 1.2) * 3.5;
    });
    [[-12, -16], [13, -32], [-12, -46]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.0));
  } else if (worldId === 4) {
    // LEVEL 4: ECONOMICS — Storybook Market Street with red-and-white awnings, warm wood shops & crystal cart!
    const awningTex = makeCanvasTexture(128, (ctx, s) => {
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#fef3c7';
        ctx.fillRect(i * (s / 6), 0, s / 6, s);
      }
    }, 1, 1, THREE);

    const bldgGeo = new THREE.BoxGeometry(6.0, 5.4, 6.0);
    const awningGeo = new THREE.BoxGeometry(6.4, 0.45, 2.4);
    const awningMat = new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.6 });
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
    });
    [[-17, -18], [17, -24], [-17, -38]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.1));
  } else if (worldId === 5) {
    // LEVEL 5: ICT — Storybook Tech Courtyard with wired computer stands & glowing cyan Wi-Fi rings
    const pcGeo = new THREE.BoxGeometry(2.4, 1.7, 0.35);
    const pcMat = new THREE.MeshStandardMaterial({ color: 0x0369a1, emissive: 0x0ea5e9, emissiveIntensity: 0.45 });
    const cableGeo = new THREE.CylinderGeometry(0.12, 0.12, 14, 8);
    const cableColors = [0x38bdf8, 0xfacc15, 0xa855f7];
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
    [[-16, -8], [16, -8], [-16, -38], [16, -38]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.05));
  } else if (worldId === 6) {
    // LEVEL 6: MECHANICS — Smooth Tiles, Lush Grass, Purple-Rose Rough Carpet + Sliding Wooden Box + Trees
    const tileZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 0.16, 28),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.4 })
    );
    tileZone.position.set(0, 0.08, 5);
    scene.add(tileZone);

    const grassZone = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 0.16, 28),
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
      new THREE.BoxGeometry(5.4, 0.17, 28),
      new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 1.0 })
    );
    carpetZone.position.set(0, 0.09, -50);
    scene.add(carpetZone);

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
    [[-14, -8], [14, -12], [-16, -28], [16, -30], [-14, -48], [14, -52]].forEach(([tx, tz]) => addTree(scene, tx, tz, 1.2));
  }

  return animatedProps;
}

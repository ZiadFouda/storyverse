import { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameContext } from '../../contexts/GameContext';
import { worldDiscoveries, worldVocabulary } from '../../data/gameData';
import { playClickSound, playSuccessSound, playErrorSound, playFanfareSound } from '../../utils/soundEffects';
import { QUEST_CONFIGS } from './questData';
import { buildSubjectWorld, createGlowSpriteMaterial, disposeSceneResources } from './worldBuilders';

// ───────────────────────────────────────────────────────────────────────────
// QUIZ OVERLAY (High-Contrast Grade 6 Storybook Questions, Timer-Safe)
// ───────────────────────────────────────────────────────────────────────────
function QuizOverlay({ question, teacherName, teacherEmoji, accentColor, onAnswer, questionNum, total }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const pick = (i) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    const isCorrect = i === question.correct;
    if (isCorrect) playSuccessSound();
    else playErrorSound();
    timerRef.current = setTimeout(() => onAnswer(isCorrect, i), 1350);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      style={{ background: 'rgba(4,8,18,0.88)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{ WebkitOverflowScrolling: 'touch' }}
        initial={{ scale: 0.85, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20 }}
      >
        <div className="flex items-center gap-3 mb-3 px-2 py-2 rounded-xl" style={{ background: 'rgba(10,18,36,0.9)', border: '1px solid rgba(255,255,255,0.15)' }}>
          <div className="text-3xl">{teacherEmoji}</div>
          <div className="min-w-0">
            <div className="text-white font-black text-sm">{teacherName}'s Screen</div>
            <div className="text-sky-300 text-xs font-medium">{question.teacherNote}</div>
          </div>
          <div className="ml-auto text-yellow-300 text-xs font-black shrink-0 px-2 py-1 rounded-lg bg-white/10">
            {questionNum}/{total}
          </div>
        </div>

        <div
          className="flex items-center gap-2 px-4 py-2 rounded-xl mb-3"
          style={{ background: '#1e1b4b', border: '2px solid #F5C94A' }}
        >
          <span className="text-2xl">{question.item}</span>
          <span className="text-yellow-300 font-black text-sm">{question.itemName} collected!</span>
        </div>

        <div
          className="rounded-2xl p-5 mb-4"
          style={{
            background: '#070d1a',
            border: `2px solid ${accentColor}`,
            boxShadow: `0 12px 40px rgba(0,0,0,0.7), 0 0 30px ${accentColor}33`,
          }}
        >
          <p className="text-white font-black text-lg sm:text-xl mb-5 text-center leading-snug">{question.question}</p>
          <div className="grid grid-cols-1 gap-2.5">
            {question.options.map((opt, i) => {
              let bg = '#0f172a';
              let border = '#334155';
              if (answered) {
                if (i === question.correct) {
                  bg = '#064e3b';
                  border = '#34d399';
                } else if (i === selected) {
                  bg = '#7f1d1d';
                  border = '#f87171';
                }
              }
              return (
                <motion.button
                  key={i}
                  onClick={() => pick(i)}
                  disabled={answered}
                  className="w-full text-left px-4 py-3.5 rounded-xl text-white font-bold text-sm transition-all cursor-pointer"
                  style={{ background: bg, border: `2px solid ${border}` }}
                  whileHover={!answered ? { scale: 1.015, borderColor: '#F5C94A', backgroundColor: '#1e293b' } : {}}
                  whileTap={!answered ? { scale: 0.98 } : {}}
                >
                  <span className="text-yellow-400 font-black mr-2">{String.fromCharCode(65 + i)}.</span>
                  {opt}
                  {answered && i === question.correct && <span className="ml-2 text-emerald-400 font-black">✓</span>}
                  {answered && i === selected && i !== question.correct && <span className="ml-2 text-red-400 font-black">✗</span>}
                </motion.button>
              );
            })}
          </div>
          {answered && (
            <motion.div
              className="mt-4 p-3 rounded-xl text-center"
              style={{
                background: selected === question.correct ? '#064e3b' : '#7f1d1d',
                border: `2px solid ${selected === question.correct ? '#34d399' : '#f87171'}`,
              }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-white font-bold text-sm">{question.explanation}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// MILO GUIDE
// ───────────────────────────────────────────────────────────────────────────
function MiloGuide({ message, visible }) {
  return (
    <AnimatePresence>
      {visible && message && (
        <motion.div
          className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 z-40 pointer-events-none"
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.92 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <div
            className="flex items-start gap-3 p-4 rounded-2xl"
            style={{
              background: 'rgba(7,11,20,0.95)',
              border: '2px solid #54C6A3',
              boxShadow: '0 8px 32px rgba(0,0,0,0.75)',
            }}
          >
            <div className="text-3xl flex-shrink-0">🐱</div>
            <div>
              <div className="text-[#54C6A3] font-black text-xs uppercase tracking-wider mb-1">Milo Guide</div>
              <p className="text-white text-sm font-medium leading-snug">{message}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// MOBILE JOYSTICK
// ───────────────────────────────────────────────────────────────────────────
function MobileJoystick({ onMove }) {
  const baseRef = useRef(null);
  const stickRef = useRef(null);
  const touchIdRef = useRef(null);

  const updateStick = useCallback(
    (touch) => {
      const base = baseRef.current;
      if (!base || !touch) return;
      const rect = base.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = touch.clientX - cx;
      const dy = touch.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 38;
      const clampDist = Math.min(dist, maxDist);
      const nx = dist > 0 ? (dx / dist) * clampDist : 0;
      const ny = dist > 0 ? (dy / dist) * clampDist : 0;
      if (stickRef.current) {
        stickRef.current.style.transform = `translate(calc(-50% + ${nx}px), calc(-50% + ${ny}px))`;
      }
      const norm = Math.min(dist / maxDist, 1);
      onMove(dist > 0 ? (dx / dist) * norm : 0, dist > 0 ? (dy / dist) * norm : 0);
    },
    [onMove]
  );

  const handleTouchStart = useCallback(
    (e) => {
      e.stopPropagation();
      const touch = e.changedTouches[0];
      touchIdRef.current = touch.identifier;
      updateStick(touch);
    },
    [updateStick]
  );

  const handleTouchMove = useCallback(
    (e) => {
      e.stopPropagation();
      for (let i = 0; i < e.touches.length; i++) {
        if (e.touches[i].identifier === touchIdRef.current) {
          updateStick(e.touches[i]);
          break;
        }
      }
    },
    [updateStick]
  );

  const handleTouchEnd = useCallback(
    (e) => {
      e.stopPropagation();
      touchIdRef.current = null;
      onMove(0, 0);
      if (stickRef.current) {
        stickRef.current.style.transform = 'translate(-50%, -50%)';
      }
    },
    [onMove]
  );

  return (
    <div
      ref={baseRef}
      className="relative select-none touch-none"
      style={{
        width: 118,
        height: 118,
        borderRadius: '50%',
        background: 'rgba(7,11,20,0.78)',
        border: '2.5px solid #54C6A3',
        boxShadow: '0 0 22px rgba(84,198,163,0.35)',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      <div
        ref={stickRef}
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 50,
          height: 50,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle at 35% 35%, #a7f3d0, #10b981)',
          border: '2.5px solid #ffffff',
          boxShadow: '0 2px 12px rgba(16,185,129,0.65)',
        }}
      />
    </div>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// MAIN 3D QUEST COMPONENT (Zero-Lag, High-Contrast, Safe Resource Cleanup)
// ───────────────────────────────────────────────────────────────────────────
export default function SubjectQuest3D({ worldId = 1 }) {
  const cfg = QUEST_CONFIGS[worldId] || QUEST_CONFIGS[1];
  const navigate = useNavigate();
  const { addBadge, completeWorld, addDiscovery, addVocabulary } = useGameContext();

  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const keysRef = useRef({});
  const joystickRef = useRef({ x: 0, y: 0 });
  const lookRef = useRef({ x: 0, y: 0 });
  const dragLookRef = useRef({ active: false, x: 0, y: 0 });
  const animRef = useRef(null);
  const miloTimerRef = useRef(null);
  const lastNearRef = useRef(null);
  const starsRef = useRef(3);

  const [phase, setPhase] = useState('intro');
  const [currentQ, setCurrentQ] = useState(null);
  const [collected, setCollected] = useState(0);
  const [hp, setHp] = useState(100);
  const [miloMsg, setMiloMsg] = useState('');
  const [miloVisible, setMiloVisible] = useState(false);
  const [nearItem, setNearItem] = useState(null);
  const [gameInited, setGameInited] = useState(false);
  const [stars, setStars] = useState(3);
  const [loadError, setLoadError] = useState(false);

  const showMilo = useCallback((msg, duration = 4500) => {
    if (miloTimerRef.current) clearTimeout(miloTimerRef.current);
    setMiloMsg(msg);
    setMiloVisible(true);
    miloTimerRef.current = setTimeout(() => setMiloVisible(false), duration);
  }, []);

  const disposeGame = useCallback(() => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
    if (gameRef.current) {
      disposeSceneResources(gameRef.current.scene);
      if (gameRef.current.renderer) gameRef.current.renderer.dispose();
      gameRef.current = null;
    }
  }, []);

  const startLoop = useCallback(() => {
    if (!gameRef.current) return;
    const SPEED = 7.4;
    const TURN_SPEED = 2.3;

    const animate = () => {
      const state = gameRef.current;
      if (!state) return;

      animRef.current = requestAnimationFrame(animate);
      const {
        THREE,
        renderer,
        scene,
        camera,
        collectibles,
        portalMat,
        particlesMat,
        cloudData,
        colBoxes,
        clock,
        miloGroup,
        animatedProps,
      } = state;

      // Clamp delta tightly to 50ms so tab switches or frame hiccups never teleport player
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      for (let i = 0; i < cloudData.length; i++) {
        const cd = cloudData[i];
        cd.mesh.position.x += cd.speed * dt * 60;
        if (cd.mesh.position.x > 60) cd.mesh.position.x = -60;
      }

      for (let i = 0; i < animatedProps.length; i++) {
        animatedProps[i](t);
      }

      for (let i = 0; i < collectibles.length; i++) {
        const item = collectibles[i];
        if (!item.collected) {
          item.mesh.position.y = 1.2 + Math.sin(t * 2.4 + i) * 0.22;
          item.mesh.rotation.y += dt * 1.6;
          item.ring.rotation.z += dt * 1.4;
        }
      }

      if (miloGroup) {
        const nextItem = collectibles.find((c) => !c.collected);
        const targetX = nextItem ? nextItem.mesh.position.x : 0;
        const targetZ = nextItem ? nextItem.mesh.position.z + 2.5 : -57;
        miloGroup.position.x += (targetX - miloGroup.position.x) * Math.min(1, dt * 1.6);
        miloGroup.position.z += (targetZ - miloGroup.position.z) * Math.min(1, dt * 1.6);
        miloGroup.position.y = 2.3 + Math.sin(t * 3) * 0.25;
        miloGroup.lookAt(camera.position.x, miloGroup.position.y, camera.position.z);
      }

      if (state.portalOpen) {
        portalMat.opacity = 0.65 + Math.sin(t * 4) * 0.22;
        particlesMat.opacity = 0.75 + Math.sin(t * 4.5) * 0.25;
      }

      if (state.quizActive) {
        renderer.render(scene, camera);
        return;
      }

      const keys = keysRef.current;
      if (keys['ArrowLeft'] || keys['KeyQ']) state.yaw += TURN_SPEED * dt;
      if (keys['ArrowRight'] || keys['KeyE']) state.yaw -= TURN_SPEED * dt;

      state.yaw += lookRef.current.x;
      state.pitch = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, state.pitch + lookRef.current.y));
      lookRef.current.x = 0;
      lookRef.current.y = 0;

      camera.rotation.order = 'YXZ';
      camera.rotation.y = state.yaw;
      camera.rotation.x = state.pitch;

      const forward = state.tmpFwd.set(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
      const right = state.tmpRight.set(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
      const moveDir = state.tmpMove.set(0, 0, 0);

      if (keys['KeyW'] || keys['ArrowUp']) moveDir.addScaledVector(forward, 1);
      if (keys['KeyS'] || keys['ArrowDown']) moveDir.addScaledVector(forward, -1);
      if (keys['KeyA']) moveDir.addScaledVector(right, -1);
      if (keys['KeyD']) moveDir.addScaledVector(right, 1);

      const joy = joystickRef.current;
      if (Math.abs(joy.x) > 0.05 || Math.abs(joy.y) > 0.05) {
        moveDir.addScaledVector(forward, -joy.y);
        moveDir.addScaledVector(right, joy.x);
      }

      if (moveDir.lengthSq() > 0) {
        moveDir.normalize();
        const nx = camera.position.x + moveDir.x * SPEED * dt;
        const nz = camera.position.z + moveDir.z * SPEED * dt;
        let blocked = false;
        for (let i = 0; i < colBoxes.length; i++) {
          const b = colBoxes[i];
          if (nx > b.minX && nx < b.maxX && nz > b.minZ && nz < b.maxZ) {
            blocked = true;
            break;
          }
        }
        if (!blocked) {
          camera.position.x = Math.max(-28, Math.min(28, nx));
          camera.position.z = Math.max(-63, Math.min(23, nz));
        }
      }
      camera.position.y = 1.7;

      const cx = camera.position.x;
      const cz = camera.position.z;
      let foundNearName = null;

      for (let i = 0; i < collectibles.length; i++) {
        const item = collectibles[i];
        if (item.collected) continue;
        const dx = cx - item.mesh.position.x;
        const dz = cz - item.mesh.position.z;
        const distSq = dx * dx + dz * dz;

        if (distSq < 3.61) { // 1.9^2
          item.collected = true;
          item.mesh.visible = false;
          state.collectedCount += 1;
          state.quizActive = true;
          keysRef.current = {};
          joystickRef.current = { x: 0, y: 0 };
          dragLookRef.current.active = false;
          playClickSound();
          lastNearRef.current = null;
          setNearItem(null);
          setPhase('quiz');
          setCurrentQ(i);
          break;
        } else if (distSq < 14.44) { // 3.8^2
          foundNearName = cfg.questions[i].itemName;
        }
      }

      if (foundNearName !== lastNearRef.current) {
        lastNearRef.current = foundNearName;
        setNearItem(foundNearName);
      }

      if (state.portalOpen) {
        const pdx = cx;
        const pdz = cz - -59.9;
        if (pdx * pdx + pdz * pdz < 7.29) { // 2.7^2
          state.quizActive = true;
          playFanfareSound();
          setPhase('victory');
          cancelAnimationFrame(animRef.current);
          animRef.current = null;
          return;
        }
      }

      renderer.render(scene, camera);
    };

    animate();
  }, [cfg.questions]);

  const initGame = useCallback(() => {
    if (!canvasRef.current || !window.THREE || gameRef.current) return;
    const THREE = window.THREE;
    const canvas = canvasRef.current;
    const W = canvas.clientWidth || window.innerWidth;
    const H = canvas.clientHeight || window.innerHeight;
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: 'high-performance' });
    } catch {
      setLoadError(true);
      return;
    }

    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.78;
    if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setClearColor(cfg.skyColor);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(72, W / H, 0.1, 190);
    camera.position.set(0, 1.7, 2);

    const animatedProps = buildSubjectWorld(cfg.id, THREE, scene, cfg, isMobile);

    // Boundary walls (storybook stone walls)
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.85,
    });
    const makeWall = (x, z, w, h, d) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      wall.position.set(x, h / 2, z);
      scene.add(wall);
    };
    makeWall(0, -65, 60, 8, 1);
    makeWall(-30, -20, 1, 8, 90);
    makeWall(30, -20, 1, 8, 90);
    makeWall(0, 25, 60, 8, 1);

    // Golden-Stone Portal Archway with Purple Crystals (matching the artwork!)
    const doorFrameMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.35, roughness: 0.4 });
    const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 5, 0.75), doorFrameMat);
    doorL.position.set(-2.1, 2.5, -60);
    const doorR = new THREE.Mesh(new THREE.BoxGeometry(0.75, 5, 0.75), doorFrameMat);
    doorR.position.set(2.1, 2.5, -60);
    const doorTop = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.75, 0.75), doorFrameMat);
    doorTop.position.set(0, 5.3, -60);
    const spireMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.45 });
    const spireGeo = new THREE.OctahedronGeometry(0.55, 0);
    [-1.6, 0, 1.6].forEach((sx, idx) => {
      const spire = new THREE.Mesh(spireGeo, spireMat);
      spire.position.set(sx, idx === 1 ? 6.2 : 5.9, -60);
      scene.add(spire);
    });
    scene.add(doorL, doorR, doorTop);

    const portalColor = cfg.portalColor || 0x38bdf8;
    const portalMat = new THREE.MeshBasicMaterial({
      color: portalColor,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const portal = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 4.8), portalMat);
    portal.position.set(0, 2.5, -59.9);
    scene.add(portal);

    const portalLight = new THREE.PointLight(portalColor, 0, 18);
    portalLight.position.set(0, 2.8, -58);
    scene.add(portalLight);

    const particlesGeo = new THREE.BufferGeometry();
    const pCount = 48;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const angle = (i / pCount) * Math.PI * 2;
      pPos[i * 3] = Math.cos(angle) * 2.2;
      pPos[i * 3 + 1] = 2.5 + Math.sin(angle) * 2.5;
      pPos[i * 3 + 2] = -59.8;
    }
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particlesMat = new THREE.PointsMaterial({ color: portalColor, size: 0.24, transparent: true, opacity: 0 });
    scene.add(new THREE.Points(particlesGeo, particlesMat));

    // Fluffy storybook clouds in all 6 levels
    const cloudData = [];
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    const cloudGeo = new THREE.SphereGeometry(1, 8, 6);
    for (let i = 0; i < 8; i++) {
      const cloudGroup = new THREE.Group();
      for (let j = 0; j < 3; j++) {
        const c = new THREE.Mesh(cloudGeo, cloudMat);
        c.position.set(j * 1.5 - 1.5, (j % 2) * 0.4, 0);
        c.scale.setScalar(1.6 + (j === 1 ? 0.6 : 0));
        cloudGroup.add(c);
      }
      cloudGroup.position.set(-45 + i * 13, 26 + (i % 3) * 4, -8 - i * 9);
      scene.add(cloudGroup);
      cloudData.push({ mesh: cloudGroup, speed: 0.006 + (i % 3) * 0.002 });
    }

    // 5 High-Contrast Self-Lit Crystal Orbs (shared geometries + additive glow halo, zero extra PointLight overhead)
    const itemPositions = [
      { x: -4.5, z: -8 },
      { x: 5.5, z: -18 },
      { x: -4, z: -30 },
      { x: 5.5, z: -42 },
      { x: -2.5, z: -52 },
    ];
    const collectibles = [];
    const orbGeo = new THREE.OctahedronGeometry(0.7, 0);
    const orbMat = new THREE.MeshStandardMaterial({ color: cfg.orbColor, emissive: 0x9333ea, emissiveIntensity: 0.4, roughness: 0.25 });
    const ringGeo = new THREE.TorusGeometry(1.05, 0.08, 8, 28);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.75 });
    const pedGeo = new THREE.CylinderGeometry(0.42, 0.54, 0.3, 12);
    const pedMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.75 });
    const orbGlowMat = createGlowSpriteMaterial(THREE, cfg.orbColor);

    itemPositions.forEach((pos, i) => {
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(pos.x, 1.2, pos.z);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      orb.add(ring);

      const halo = new THREE.Sprite(orbGlowMat);
      halo.scale.set(2.5, 2.5, 1);
      orb.add(halo);
      scene.add(orb);

      const ped = new THREE.Mesh(pedGeo, pedMat);
      ped.position.set(pos.x, 0.14, pos.z);
      scene.add(ped);

      collectibles.push({ mesh: orb, ring, questionIndex: i, collected: false });
    });

    // 3D Milo the flying cat guide
    const miloGroup = new THREE.Group();
    const catBody = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.6 })
    );
    miloGroup.add(catBody);
    const earGeo = new THREE.ConeGeometry(0.14, 0.3, 4);
    const earMat = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.6 });
    const earL = new THREE.Mesh(earGeo, earMat);
    earL.position.set(-0.22, 0.42, 0);
    const earR = new THREE.Mesh(earGeo, earMat);
    earR.position.set(0.22, 0.42, 0);
    miloGroup.add(earL, earR);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x54c6a3 });
    const eyeGeo = new THREE.SphereGeometry(0.075, 8, 8);
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(-0.14, 0.1, 0.37);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(0.14, 0.1, 0.37);
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.18, 0.16, 6),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    crown.position.set(0, 0.5, 0);
    miloGroup.add(eyeL, eyeR, crown);
    miloGroup.position.set(0, 2.3, -4);
    scene.add(miloGroup);

    const colBoxes = [
      { minX: -31, maxX: -29, minZ: -65, maxZ: 25 },
      { minX: 29, maxX: 31, minZ: -65, maxZ: 25 },
      { minX: -30, maxX: 30, minZ: -66, maxZ: -64 },
      { minX: -30, maxX: 30, minZ: 24, maxZ: 26 },
    ];

    gameRef.current = {
      THREE,
      renderer,
      scene,
      camera,
      collectibles,
      portal,
      portalMat,
      portalLight,
      particlesMat,
      cloudData,
      colBoxes,
      miloGroup,
      animatedProps,
      collectedCount: 0,
      portalOpen: false,
      quizActive: false,
      yaw: 0,
      pitch: 0,
      clock: new THREE.Clock(),
      tmpFwd: new THREE.Vector3(),
      tmpRight: new THREE.Vector3(),
      tmpMove: new THREE.Vector3(),
    };
    setGameInited(true);
    showMilo(cfg.miloMessages[0], 6000);
    startLoop();
  }, [cfg, showMilo, startLoop]);

  useEffect(() => {
    if (phase !== 'playing' || gameRef.current) return;

    if (window.THREE) {
      initGame();
      return;
    }

    const existing = document.getElementById('threejs-cdn');
    if (existing) {
      existing.addEventListener('load', initGame);
      return () => existing.removeEventListener('load', initGame);
    }

    const script = document.createElement('script');
    script.id = 'threejs-cdn';
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => initGame();
    script.onerror = () => setLoadError(true);
    document.head.appendChild(script);
  }, [phase, initGame]);

  const handleQuizAnswer = useCallback(
    (correct) => {
      if (!correct) {
        setHp((h) => Math.max(0, h - 20));
        starsRef.current = Math.max(1, starsRef.current - 1);
        setStars(starsRef.current);
      }

      const count = gameRef.current?.collectedCount || 0;
      setCollected(count);
      setCurrentQ(null);
      setPhase('playing');

      if (gameRef.current) {
        gameRef.current.quizActive = false;
        if (count >= 5) {
          gameRef.current.portalOpen = true;
          gameRef.current.portalMat.opacity = 0.78;
          if (gameRef.current.portalLight) gameRef.current.portalLight.intensity = 2.8;
          gameRef.current.particlesMat.opacity = 0.92;
          addBadge(cfg.badge);
          completeWorld(cfg.id, starsRef.current, 100);
          (worldDiscoveries[cfg.id] || []).forEach((f) => addDiscovery(f));
          (worldVocabulary[cfg.id] || []).forEach((v) => addVocabulary(v));
        }
      }

      showMilo(cfg.miloMessages[Math.min(count, cfg.miloMessages.length - 1)], count >= 5 ? 7000 : 4000);
    },
    [addBadge, addDiscovery, addVocabulary, cfg, completeWorld, showMilo]
  );

  // Input + resize + WebGL context loss + tab visibility listeners
  useEffect(() => {
    if (phase !== 'playing' && phase !== 'quiz') return;
    const canvas = canvasRef.current;

    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };
    const onMouseDown = (e) => {
      if (e.target === canvas) dragLookRef.current = { active: true, x: e.clientX, y: e.clientY };
    };
    const onMouseMove = (e) => {
      if (dragLookRef.current.active) {
        const dx = e.clientX - dragLookRef.current.x;
        const dy = e.clientY - dragLookRef.current.y;
        lookRef.current.x -= dx * 0.004;
        lookRef.current.y -= dy * 0.004;
        dragLookRef.current.x = e.clientX;
        dragLookRef.current.y = e.clientY;
      }
    };
    const onMouseUp = () => {
      dragLookRef.current.active = false;
    };
    const onResize = () => {
      if (!gameRef.current || !canvas) return;
      const { renderer, camera } = gameRef.current;
      const W = canvas.clientWidth || window.innerWidth;
      const H = canvas.clientHeight || window.innerHeight;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    };
    const onVisibility = () => {
      if (!document.hidden && gameRef.current?.clock) {
        gameRef.current.clock.getDelta();
      }
    };
    const onContextLost = (e) => {
      e.preventDefault();
      setLoadError(true);
    };
    const preventScroll = (e) => {
      if (e.target === canvas) e.preventDefault();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    document.addEventListener('touchmove', preventScroll, { passive: false });
    if (canvas) canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('touchmove', preventScroll);
      if (canvas) canvas.removeEventListener('webglcontextlost', onContextLost);
    };
  }, [phase]);

  const touchLookRef = useRef(null);
  const onTouchLookStart = useCallback((e) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      if (touch.clientX > window.innerWidth * 0.35) {
        touchLookRef.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
        break;
      }
    }
  }, []);
  const onTouchLookMove = useCallback((e) => {
    if (!touchLookRef.current) return;
    for (let i = 0; i < e.touches.length; i++) {
      const t = e.touches[i];
      if (t.identifier === touchLookRef.current.id) {
        const dx = t.clientX - touchLookRef.current.x;
        const dy = t.clientY - touchLookRef.current.y;
        lookRef.current.x -= dx * 0.0045;
        lookRef.current.y -= dy * 0.0045;
        touchLookRef.current.x = t.clientX;
        touchLookRef.current.y = t.clientY;
        break;
      }
    }
  }, []);
  const onTouchLookEnd = useCallback((e) => {
    if (!touchLookRef.current) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchLookRef.current.id) {
        touchLookRef.current = null;
        break;
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      if (miloTimerRef.current) clearTimeout(miloTimerRef.current);
      disposeGame();
    };
  }, [disposeGame]);

  useEffect(() => {
    if (hp <= 0 && phase === 'playing') {
      setPhase('fail');
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
    }
  }, [hp, phase]);

  const restart = useCallback(() => {
    disposeGame();
    keysRef.current = {};
    joystickRef.current = { x: 0, y: 0 };
    lastNearRef.current = null;
    starsRef.current = 3;
    setNearItem(null);
    setGameInited(false);
    setCollected(0);
    setHp(100);
    setStars(3);
    setCurrentQ(null);
    setLoadError(false);
    setPhase('playing');
  }, [disposeGame]);

  return (
    <div className="fixed inset-0 bg-[#050811] z-50 overflow-hidden">
      {/* ── INTRO SCREEN ── */}
      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div
            className="absolute inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'radial-gradient(ellipse at center, #0f172a 0%, #050811 100%)' }}
            exit={{ opacity: 0, scale: 1.04 }}
          >
            <motion.div className="text-center max-w-lg w-full" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-6xl sm:text-7xl mb-3">{cfg.teacherEmoji}</div>
              <div
                className="inline-block px-3.5 py-1 rounded-full text-xs font-black mb-3"
                style={{ background: `${cfg.color}26`, border: `2px solid ${cfg.color}`, color: cfg.color }}
              >
                SOPHIA’S VIRTUAL QUEST • 3D WORLD
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white mb-2 leading-tight">{cfg.title}</h1>
              <p className="text-sky-300 text-sm sm:text-base font-bold mb-2">{cfg.subtitle}</p>
              <p className="text-slate-200 text-xs sm:text-sm mb-6 leading-relaxed">{cfg.introDesc}</p>

              <div className="grid grid-cols-2 gap-3 mb-6 text-left">
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700">
                  <div className="text-yellow-400 font-black text-xs mb-1.5">⌨️ Laptop / Desktop</div>
                  <div className="text-slate-200 text-xs space-y-1">
                    <div>WASD / Arrows — Move</div>
                    <div>Click & Drag — Look around</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700">
                  <div className="text-yellow-400 font-black text-xs mb-1.5">📱 Phone / Tablet</div>
                  <div className="text-slate-200 text-xs space-y-1">
                    <div>Left thumb — Joystick</div>
                    <div>Right thumb — Swipe to look</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <motion.button
                  onClick={() => { playClickSound(); setPhase('playing'); }}
                  className="px-8 py-4 rounded-2xl font-black text-lg sm:text-xl text-black cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #FACC15, #EAB308)', boxShadow: '0 0 28px rgba(250,204,21,0.45)' }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  🚀 START 3D QUEST!
                </motion.button>
                <motion.button
                  onClick={() => navigate(-1)}
                  className="px-6 py-4 rounded-2xl font-bold text-white cursor-pointer bg-slate-800 border border-slate-600"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  ← Go Back
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 3D GAME CANVAS (No Crosshair!) ── */}
      {(phase === 'playing' || phase === 'quiz') && (
        <>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
            onTouchStart={onTouchLookStart}
            onTouchMove={onTouchLookMove}
            onTouchEnd={onTouchLookEnd}
            style={{ touchAction: 'none' }}
          />

          {loadError && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/95 z-40 p-4 text-center">
              <div>
                <p className="text-red-400 font-bold mb-3">3D Graphics interrupted or failed to load. Tap below to reload.</p>
                <button onClick={() => window.location.reload()} className="px-5 py-2.5 bg-yellow-400 text-black font-black rounded-xl cursor-pointer">
                  Reload 3D World
                </button>
              </div>
            </div>
          )}

          {/* High-Contrast HUD */}
          <div className="absolute top-0 left-0 right-0 p-3 flex items-start justify-between pointer-events-none z-30">
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl"
              style={{ background: 'rgba(7,11,20,0.88)', border: '2px solid rgba(255,255,255,0.22)' }}
            >
              <span className="text-red-400 font-black text-xs">❤️ HP</span>
              <div className="w-20 sm:w-24 h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: hp > 50 ? '#10B981' : hp > 25 ? '#FACC15' : '#EF4444' }}
                  animate={{ width: `${hp}%` }}
                />
              </div>
              <span className="text-white text-xs font-black">{hp}</span>
            </div>

            <div className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl" style={{ background: 'rgba(7,11,20,0.85)', border: `2px solid ${cfg.color}` }}>
              <div className="flex gap-1.5">
                {cfg.questions.map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                    style={{
                      background: i < collected ? '#FACC15' : '#1e293b',
                      border: `2px solid ${i < collected ? '#FACC15' : '#64748b'}`,
                      color: i < collected ? '#000' : '#fff',
                    }}
                  >
                    {i < collected ? '✓' : i + 1}
                  </div>
                ))}
              </div>
              <span className="text-white text-[11px] font-black">{collected}/5 Orbs</span>
            </div>

            <div className="pointer-events-auto">
              <motion.button
                onClick={() => {
                  disposeGame();
                  navigate(-1);
                }}
                className="px-3.5 py-2 rounded-xl text-white text-xs font-black cursor-pointer"
                style={{ background: 'rgba(7,11,20,0.9)', border: '2px solid rgba(255,255,255,0.28)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ✕ Exit
              </motion.button>
            </div>
          </div>

          <AnimatePresence>
            {collected >= 5 && phase === 'playing' && (
              <motion.div
                className="absolute top-20 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-xs sm:text-sm font-black z-30 pointer-events-none whitespace-nowrap"
                style={{ background: cfg.color, color: '#050811', border: '2px solid #ffffff', boxShadow: `0 0 24px ${cfg.color}` }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0, scale: [1, 1.04, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🌀 PORTAL OPEN AHEAD! Walk inside!
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {nearItem && phase === 'playing' && (
              <motion.div
                className="absolute bottom-36 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm font-black z-30 pointer-events-none"
                style={{ background: '#FACC15', color: '#000', border: '2px solid #ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.6)' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                ⚡ {nearItem} — Walk closer!
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className="absolute bottom-6 left-4 z-30 md:hidden pointer-events-auto"
            style={{ bottom: 'max(24px, env(safe-area-inset-bottom, 24px))' }}
          >
            <div className="flex flex-col items-center gap-1">
              <div className="text-white text-xs font-black drop-shadow mb-1">MOVE</div>
              <MobileJoystick onMove={(x, y) => { joystickRef.current = { x, y }; }} />
            </div>
          </div>

          {phase === 'playing' && gameInited && (
            <div className="absolute top-20 left-1/2 -translate-x-1/2 md:hidden pointer-events-none z-30">
              <div className="px-3 py-1 rounded-full text-white text-xs font-bold" style={{ background: 'rgba(7,11,20,0.85)', border: '1px solid rgba(255,255,255,0.2)' }}>
                👆 Swipe right side to look around
              </div>
            </div>
          )}

          <div className="absolute bottom-6 right-6 z-30 pointer-events-auto">
            <motion.button
              onClick={() => showMilo(`Follow Milo (the flying grey cat) to each orb! ${cfg.teacher} is cheering for you! 🌟`, 5000)}
              className="w-12 h-12 rounded-full text-xl flex items-center justify-center cursor-pointer"
              style={{ background: 'rgba(7,11,20,0.9)', border: '2px solid #54C6A3' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              🐱
            </motion.button>
          </div>
        </>
      )}

      {phase === 'quiz' && currentQ !== null && (
        <QuizOverlay
          question={cfg.questions[currentQ]}
          teacherName={cfg.teacher}
          teacherEmoji={cfg.teacherEmoji}
          accentColor={cfg.color}
          onAnswer={handleQuizAnswer}
          questionNum={collected + 1}
          total={5}
        />
      )}

      {(phase === 'playing' || phase === 'quiz') && <MiloGuide message={miloMsg} visible={miloVisible} />}

      {/* ── VICTORY SCREEN ── */}
      <AnimatePresence>
        {phase === 'victory' && (
          <motion.div
            className="absolute inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'radial-gradient(ellipse at center, #064e3b 0%, #020617 100%)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div className="text-center max-w-md w-full" initial={{ scale: 0.7, y: 30 }} animate={{ scale: 1, y: 0 }}>
              <div className="text-7xl sm:text-8xl mb-4">💎</div>
              <h1 className="text-3xl sm:text-4xl font-black mb-2 text-[#FACC15]">{cfg.victoryTitle}</h1>
              <p className="text-emerald-300 font-bold text-base sm:text-lg mb-2">{cfg.victorySub}</p>
              <p className="text-slate-200 text-sm mb-5 leading-relaxed">{cfg.teacher} and Milo are proud of you!</p>
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3].map((i) => (
                  <span key={i} className={`text-4xl sm:text-5xl ${i <= stars ? 'opacity-100' : 'opacity-25'}`}>
                    ⭐
                  </span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
                <button
                  onClick={() => navigate('/map')}
                  className="px-6 py-3 rounded-xl font-black text-black text-lg cursor-pointer bg-[#FACC15]"
                >
                  🗺️ Back to Map
                </button>
                <button
                  onClick={restart}
                  className="px-6 py-3 rounded-xl font-bold text-white cursor-pointer bg-slate-800 border border-slate-500"
                >
                  🔄 Play Again
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAIL SCREEN ── */}
      <AnimatePresence>
        {phase === 'fail' && (
          <motion.div
            className="absolute inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(2,6,23,0.94)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-center max-w-sm w-full">
              <div className="text-7xl mb-4">😵</div>
              <h2 className="text-4xl font-black text-red-400 mb-3">TRY AGAIN!</h2>
              <p className="text-slate-200 mb-6">Wrong answers drained your HP! Review the storybook and try again, Sophia!</p>
              <div className="flex gap-3 justify-center">
                <button onClick={restart} className="px-6 py-3 rounded-xl font-black text-black cursor-pointer bg-[#FACC15]">
                  🔄 Try Again
                </button>
                <button onClick={() => navigate(-1)} className="px-6 py-3 rounded-xl font-bold text-white cursor-pointer bg-slate-800 border border-slate-600">
                  ← Back
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

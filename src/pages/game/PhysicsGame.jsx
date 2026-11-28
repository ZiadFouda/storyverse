import { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameContext } from '../../contexts/GameContext';
import { playClickSound, playSuccessSound, playErrorSound, playFanfareSound } from '../../utils/soundEffects';

// ═══════════════════════════════════════════════════════════════════════════
// STORYVERSE 3D QUEST — World 1: Physics
// "Sophia's VR Adventure" — Three.js powered, no install needed
// Controls: Arrow Keys / WASD + Mouse Look | Mobile: Joystick + Touch Look
// ═══════════════════════════════════════════════════════════════════════════

const PHYSICS_QUESTIONS = [
  {
    id: 1, item: '⚡', itemName: 'Force Crystal',
    question: "What is a FORCE?",
    options: [
      "A type of energy stored in food",
      "A push or pull on an object",
      "The speed of an object",
      "The weight of an object",
    ],
    correct: 1,
    explanation: "Correct! A force is an invisible push or pull that acts on an object — just like Sophia pushing blocks!",
    teacherNote: "Miss Sheeren says: Force is a push or pull. The object receiving the force is the SYSTEM, and the thing applying it is the AGENT.",
  },
  {
    id: 2, item: '⚖️', itemName: 'Balance Scale',
    question: "What are BALANCED forces?",
    options: [
      "Forces that push the same way",
      "Forces that make an object spin",
      "Equal forces in opposite directions — object doesn't move",
      "One force is bigger than the other",
    ],
    correct: 2,
    explanation: "Yes! Balanced forces are equal and opposite, so the object stays still — like a tug-of-war tie!",
    teacherNote: "Miss Sheeren says: When forces are balanced, the net force = 0. The object stays at rest or keeps moving the same way.",
  },
  {
    id: 3, item: '🏃', itemName: 'Motion Boots',
    question: "What are UNBALANCED forces?",
    options: [
      "When one force is stronger than the opposite — object moves!",
      "When forces cancel each other out",
      "When an object has no forces on it",
      "When gravity is turned off",
    ],
    correct: 0,
    explanation: "Perfect! Unbalanced forces cause movement — like Sophia pushing a block harder on one side!",
    teacherNote: "Miss Sheeren says: Unbalanced forces result in acceleration. The object moves in the direction of the stronger force.",
  },
  {
    id: 4, item: '🧱', itemName: 'Newton Block',
    question: "Newton's 3rd Law says: Every action has...",
    options: [
      "A bigger and stronger reaction",
      "No reaction at all",
      "A delayed reaction",
      "An equal and opposite reaction",
    ],
    correct: 3,
    explanation: "Exactly! When Sophia hits a block hard, her hand hurts equally — Newton's 3rd Law in action!",
    teacherNote: "Miss Sheeren says: For every action force, there is a reaction force that is EQUAL in size but OPPOSITE in direction.",
  },
  {
    id: 5, item: '🚪', itemName: 'Portal Key',
    question: "Sophia pushes a block with 50 Newtons. How much force does the block push back on Sophia?",
    options: [
      "0 Newtons (blocks can't push)",
      "50 Newtons (equal and opposite!)",
      "100 Newtons (double the force)",
      "25 Newtons (half the force)",
    ],
    correct: 1,
    explanation: "BRILLIANT! 50 Newtons back — Newton's 3rd Law! You've mastered Physics. The portal is OPEN! 🌟",
    teacherNote: "Miss Sheeren says: The reaction force is ALWAYS equal to the action force. F_action = F_reaction.",
  },
];

const MILO_MESSAGES = [
  "Welcome Sophia! Walk down the path and collect 5 glowing golden orbs! 🌟",
  "Awesome! 1 down, 4 to go! Follow me down the path! 🐱",
  "Great job! Keep exploring — more orbs are ahead! 🔍",
  "You're over halfway there! Forces are your friend here! ⚡",
  "Almost done! Just 1 more orb and the portal opens! 🚪",
  "ALL 5 collected! 🎉 The glowing green portal is OPEN at the end of the path — walk into it to escape! 🌀",
];

// ───────────────────────────────────────────────────────────────────────────
// QUIZ OVERLAY
// ───────────────────────────────────────────────────────────────────────────
function QuizOverlay({ question, onAnswer, questionNum, total }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const pick = (i) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    const isCorrect = i === question.correct;
    if (isCorrect) playSuccessSound();
    else playErrorSound();
    setTimeout(() => onAnswer(isCorrect, i), 1500);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      style={{ background: 'rgba(0,0,0,0.78)', backdropFilter: 'blur(6px)' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{ WebkitOverflowScrolling: 'touch' }}
        initial={{ scale: 0.75, y: 50 }} animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 18 }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-3 px-1">
          <div className="text-3xl animate-bounce">📺</div>
          <div>
            <div className="text-white font-black text-sm">Miss Sheeren's Physics Screen</div>
            <div className="text-blue-300 text-xs">{question.teacherNote}</div>
          </div>
          <div className="ml-auto text-white/60 text-xs font-bold shrink-0">{questionNum}/{total}</div>
        </div>

        {/* Item collected banner */}
        <motion.div
          className="flex items-center gap-2 px-4 py-2 rounded-xl mb-3"
          style={{ background: 'linear-gradient(90deg, #F5C94A22, #F5C94A44)', border: '1px solid #F5C94A66' }}
          initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }}
        >
          <span className="text-2xl">{question.item}</span>
          <span className="text-yellow-300 font-bold text-sm">{question.itemName} collected!</span>
        </motion.div>

        {/* Question box */}
        <div
          className="rounded-2xl p-5 mb-4"
          style={{ background: 'linear-gradient(135deg, #0a1628ee, #173D72ee)', border: '2px solid #54C6A366', boxShadow: '0 0 40px #54C6A322' }}
        >
          <p className="text-white font-black text-lg sm:text-xl mb-5 text-center leading-tight">
            {question.question}
          </p>
          <div className="grid grid-cols-1 gap-2.5">
            {question.options.map((opt, i) => {
              let bg = 'rgba(255,255,255,0.08)';
              let border = 'rgba(255,255,255,0.15)';
              if (answered) {
                if (i === question.correct) { bg = '#54C6A333'; border = '#54C6A3'; }
                else if (i === selected) { bg = '#FF444433'; border = '#FF4444'; }
              }
              return (
                <motion.button
                  key={i}
                  onClick={() => pick(i)}
                  disabled={answered}
                  className="w-full text-left px-4 py-3 rounded-xl text-white font-semibold text-sm transition-all cursor-pointer"
                  style={{ background: bg, border: `2px solid ${border}` }}
                  whileHover={!answered ? { scale: 1.02, background: 'rgba(84,198,163,0.15)' } : {}}
                  whileTap={!answered ? { scale: 0.98 } : {}}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <span className="text-yellow-400 font-black mr-2">{String.fromCharCode(65 + i)}.</span>
                  {opt}
                  {answered && i === question.correct && <span className="ml-2 text-green-400 font-bold">✓</span>}
                  {answered && i === selected && i !== question.correct && <span className="ml-2 text-red-400 font-bold">✗</span>}
                </motion.button>
              );
            })}
          </div>
          {answered && (
            <motion.div
              className="mt-4 p-3 rounded-xl text-center"
              style={{ background: selected === question.correct ? '#54C6A322' : '#FF444422', border: `1px solid ${selected === question.correct ? '#54C6A3' : '#FF4444'}` }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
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
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <div className="flex items-start gap-3 p-4 rounded-2xl"
            style={{ background: 'rgba(10,22,40,0.92)', border: '2px solid #54C6A366', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
            <motion.div
              className="text-3xl flex-shrink-0"
              animate={{ y: [0, -6, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🐱
            </motion.div>
            <div>
              <div className="text-teal-400 font-black text-xs mb-1">Milo says:</div>
              <p className="text-white text-sm leading-snug">{message}</p>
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

  const updateStick = useCallback((touch) => {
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
  }, [onMove]);

  const handleTouchStart = useCallback((e) => {
    e.stopPropagation();
    const touch = e.changedTouches[0];
    touchIdRef.current = touch.identifier;
    updateStick(touch);
  }, [updateStick]);

  const handleTouchMove = useCallback((e) => {
    e.stopPropagation();
    for (let i = 0; i < e.touches.length; i++) {
      if (e.touches[i].identifier === touchIdRef.current) {
        updateStick(e.touches[i]);
        break;
      }
    }
  }, [updateStick]);

  const handleTouchEnd = useCallback((e) => {
    e.stopPropagation();
    touchIdRef.current = null;
    onMove(0, 0);
    if (stickRef.current) {
      stickRef.current.style.transform = 'translate(-50%, -50%)';
    }
  }, [onMove]);

  return (
    <div
      ref={baseRef}
      className="relative select-none touch-none"
      style={{
        width: 120, height: 120, borderRadius: '50%',
        background: 'rgba(255,255,255,0.12)',
        border: '2.5px solid rgba(255,255,255,0.3)',
        boxShadow: '0 0 20px rgba(84,198,163,0.2)',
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
          width: 52, height: 52,
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle at 35% 35%, #7de8cc, #54C6A3)',
          border: '2.5px solid #fff',
          boxShadow: '0 2px 12px rgba(84,198,163,0.5)',
        }}
      />
    </div>
  );
}

// ───────────────────────────────────────────────────────────────────────────
// MAIN 3D GAME COMPONENT
// ───────────────────────────────────────────────────────────────────────────
export default function PhysicsGame() {
  const navigate = useNavigate();
  const { addBadge, completeWorld } = useGameContext();
  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const keysRef = useRef({});
  const joystickRef = useRef({ x: 0, y: 0 });
  const lookRef = useRef({ x: 0, y: 0 });
  const animRef = useRef(null);
  const miloTimerRef = useRef(null);
  const lastNearRef = useRef(null);

  // UI state
  const [phase, setPhase] = useState('intro'); // intro | playing | quiz | victory | fail
  const [currentQ, setCurrentQ] = useState(null);
  const [collected, setCollected] = useState(0);
  const [hp, setHp] = useState(100);
  const [miloMsg, setMiloMsg] = useState('');
  const [miloVisible, setMiloVisible] = useState(false);
  const [nearItem, setNearItem] = useState(null);
  const [gameInited, setGameInited] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [stars, setStars] = useState(3);
  const [loadError, setLoadError] = useState(false);

  const showMilo = useCallback((msg, duration = 4500) => {
    if (miloTimerRef.current) clearTimeout(miloTimerRef.current);
    setMiloMsg(msg);
    setMiloVisible(true);
    miloTimerRef.current = setTimeout(() => setMiloVisible(false), duration);
  }, []);

  // ── Game loop ─────────────────────────────────────────────────────────────
  const startLoop = useCallback(() => {
    if (!gameRef.current) return;

    const SPEED = 7.0;
    const TURN_SPEED = 2.2;

    const animate = () => {
      const state = gameRef.current;
      if (!state) return;

      animRef.current = requestAnimationFrame(animate);
      const {
        THREE, renderer, scene, camera,
        collectibles, portalMat, particlesMat,
        cloudData, colBoxes, clock, miloGroup,
      } = state;

      const dt = Math.min(clock.getDelta(), 0.1);
      const t = clock.getElapsedTime();

      // Move clouds
      cloudData.forEach(cd => {
        cd.mesh.position.x += cd.speed * dt * 60;
        if (cd.mesh.position.x > 60) cd.mesh.position.x = -60;
      });

      // Collectible animation
      collectibles.forEach((item, i) => {
        if (!item.collected) {
          item.mesh.position.y = 1.1 + Math.sin(t * 2.2 + i) * 0.22;
          item.mesh.rotation.y += dt * 1.5;
          item.ring.rotation.z += dt * 1.2;
        }
      });

      // Animate 3D Milo floating ahead toward next uncollected orb or portal
      if (miloGroup) {
        const nextItem = collectibles.find(c => !c.collected);
        const targetX = nextItem ? nextItem.mesh.position.x : 0;
        const targetZ = nextItem ? nextItem.mesh.position.z + 2.5 : -57;
        miloGroup.position.x += (targetX - miloGroup.position.x) * Math.min(1, dt * 1.5);
        miloGroup.position.z += (targetZ - miloGroup.position.z) * Math.min(1, dt * 1.5);
        miloGroup.position.y = 2.3 + Math.sin(t * 3) * 0.25;
        miloGroup.lookAt(camera.position.x, miloGroup.position.y, camera.position.z);
      }

      // Portal pulse when open
      if (state.portalOpen) {
        portalMat.opacity = 0.55 + Math.sin(t * 3.5) * 0.2;
        particlesMat.opacity = 0.7 + Math.sin(t * 4) * 0.3;
      }

      if (state.quizActive) {
        renderer.render(scene, camera);
        return;
      }

      // ── Camera rotation ──────────────────────────────────────────────
      const keys = keysRef.current;
      if (keys['ArrowLeft']) state.yaw += TURN_SPEED * dt;
      if (keys['ArrowRight']) state.yaw -= TURN_SPEED * dt;

      state.yaw += lookRef.current.x;
      state.pitch = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, state.pitch + lookRef.current.y));
      lookRef.current.x = 0;
      lookRef.current.y = 0;

      camera.rotation.order = 'YXZ';
      camera.rotation.y = state.yaw;
      camera.rotation.x = state.pitch;

      // ── Movement ─────────────────────────────────────────────────────
      const forward = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
      const right = new THREE.Vector3(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
      const moveDir = new THREE.Vector3();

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
        const newPos = camera.position.clone().addScaledVector(moveDir, SPEED * dt);
        const blocked = colBoxes.some(b =>
          newPos.x > b.minX && newPos.x < b.maxX &&
          newPos.z > b.minZ && newPos.z < b.maxZ
        );
        if (!blocked) {
          camera.position.x = Math.max(-28, Math.min(28, newPos.x));
          camera.position.z = Math.max(-63, Math.min(23, newPos.z));
        }
      }
      camera.position.y = 1.7;

      // ── Collectible proximity check ──────────────────────────────────
      const camPos2D = new THREE.Vector2(camera.position.x, camera.position.z);
      let foundNearName = null;

      for (let i = 0; i < collectibles.length; i++) {
        const item = collectibles[i];
        if (item.collected) continue;
        const itemPos2D = new THREE.Vector2(item.mesh.position.x, item.mesh.position.z);
        const dist = camPos2D.distanceTo(itemPos2D);

        if (dist < 1.8) {
          item.collected = true;
          item.mesh.visible = false;
          state.collectedCount += 1;
          state.quizActive = true;
          keysRef.current = {};
          joystickRef.current = { x: 0, y: 0 };
          if (document.pointerLockElement) document.exitPointerLock();
          playClickSound();
          lastNearRef.current = null;
          setNearItem(null);
          setPhase('quiz');
          setCurrentQ(i);
          break;
        } else if (dist < 3.5) {
          foundNearName = PHYSICS_QUESTIONS[i].itemName;
        }
      }

      if (foundNearName !== lastNearRef.current) {
        lastNearRef.current = foundNearName;
        setNearItem(foundNearName);
      }

      // ── Portal entry check ───────────────────────────────────────────
      if (state.portalOpen) {
        const portalDist = camPos2D.distanceTo(new THREE.Vector2(0, -59.9));
        if (portalDist < 2.6) {
          state.quizActive = true;
          if (document.pointerLockElement) document.exitPointerLock();
          playFanfareSound();
          setPhase('victory');
          cancelAnimationFrame(animRef.current);
          return;
        }
      }

      renderer.render(scene, camera);
    };

    animate();
  }, []);

  // ── Initialize Three.js World (runs once per session) ─────────────────────
  const initGame = useCallback(() => {
    if (!canvasRef.current || !window.THREE || gameRef.current) return;
    const THREE = window.THREE;
    const canvas = canvasRef.current;
    const W = canvas.clientWidth || window.innerWidth;
    const H = canvas.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(W, H);
    // Limit pixel ratio on mobile for smooth 60fps
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    renderer.setPixelRatio(isMobile ? Math.min(window.devicePixelRatio, 1.5) : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isMobile; // Disable shadows on mobile for perf
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x87CEEB);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x87CEEB, 30, 120);

    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 200);
    camera.position.set(0, 1.7, 2);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const sun = new THREE.DirectionalLight(0xfff5e0, 1.3);
    sun.position.set(50, 80, 30);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 200;
    sun.shadow.camera.left = -60;
    sun.shadow.camera.right = 60;
    sun.shadow.camera.top = 60;
    sun.shadow.camera.bottom = -60;
    scene.add(sun);
    scene.add(new THREE.HemisphereLight(0x87CEEB, 0x3d7a3d, 0.45));

    // Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshLambertMaterial({ color: 0x4a8c3f })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Stone path
    const path = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 0.06, 85),
      new THREE.MeshLambertMaterial({ color: 0x8a8a8a })
    );
    path.position.set(0, 0.03, -20);
    path.receiveShadow = true;
    scene.add(path);

    // Stone boundary walls
    const wallMat = new THREE.MeshLambertMaterial({ color: 0x777777 });
    const makeWall = (x, z, w, h, d) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      wall.position.set(x, h / 2, z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      scene.add(wall);
    };
    makeWall(0, -65, 60, 8, 1);
    makeWall(-30, -20, 1, 8, 90);
    makeWall(30, -20, 1, 8, 90);
    makeWall(0, 25, 60, 8, 1);

    // Door frame at the end
    const doorFrameMat = new THREE.MeshLambertMaterial({ color: 0x5c3d11 });
    const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5, 0.6), doorFrameMat);
    doorL.position.set(-2, 2.5, -60); doorL.castShadow = true; scene.add(doorL);
    const doorR = doorL.clone(); doorR.position.set(2, 2.5, -60); scene.add(doorR);
    const doorTop = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.6, 0.6), doorFrameMat);
    doorTop.position.set(0, 5.3, -60); doorTop.castShadow = true; scene.add(doorTop);

    // Portal
    const portalMat = new THREE.MeshBasicMaterial({
      color: 0x54C6A3, transparent: true, opacity: 0, side: THREE.DoubleSide,
    });
    const portal = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.8), portalMat);
    portal.position.set(0, 2.5, -59.9);
    scene.add(portal);

    // Portal particles
    const particlesGeo = new THREE.BufferGeometry();
    const pCount = 60;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const angle = (i / pCount) * Math.PI * 2;
      pPos[i * 3] = Math.cos(angle) * 2.2;
      pPos[i * 3 + 1] = 2.5 + Math.sin(angle) * 2.5;
      pPos[i * 3 + 2] = -59.8;
    }
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particlesMat = new THREE.PointsMaterial({ color: 0x54C6A3, size: 0.18, transparent: true, opacity: 0 });
    scene.add(new THREE.Points(particlesGeo, particlesMat));

    // Trees
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x5c3311 });
    const leafMat = new THREE.MeshLambertMaterial({ color: 0x228B22 });
    [[-14, -5], [14, -5], [-19, -20], [19, -20], [-17, -40], [17, -40], [-21, -55], [21, -55]].forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 3), trunkMat);
      trunk.position.set(tx, 1.5, tz); trunk.castShadow = true; scene.add(trunk);
      const leaves = new THREE.Mesh(new THREE.SphereGeometry(2.2, 8, 6), leafMat);
      leaves.position.set(tx, 4.5, tz); leaves.castShadow = true; scene.add(leaves);
    });

    // Clouds
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
    const cloudGeo = new THREE.SphereGeometry(1, 8, 6);
    const cloudData = [];
    for (let i = 0; i < 12; i++) {
      const cloudGroup = new THREE.Group();
      for (let j = 0; j < 4; j++) {
        const c = new THREE.Mesh(cloudGeo, cloudMat);
        c.position.set(j * 1.5 - 2, Math.random() * 0.5, 0);
        c.scale.setScalar(1.5 + Math.random());
        cloudGroup.add(c);
      }
      cloudGroup.position.set((Math.random() - 0.5) * 100, 25 + Math.random() * 14, -Math.random() * 90);
      scene.add(cloudGroup);
      cloudData.push({ mesh: cloudGroup, speed: 0.006 + Math.random() * 0.008 });
    }

    // Collectibles
    const itemPositions = [
      { x: -5, z: -8 },
      { x: 6, z: -18 },
      { x: -4, z: -30 },
      { x: 6, z: -42 },
      { x: -3, z: -52 },
    ];
    const collectibles = [];
    const orbGeo = new THREE.SphereGeometry(0.65, 16, 16);
    const ringGeo = new THREE.TorusGeometry(0.95, 0.08, 8, 24);
    const pedGeo = new THREE.CylinderGeometry(0.35, 0.45, 0.25, 10);

    itemPositions.forEach((pos, i) => {
      const orb = new THREE.Mesh(orbGeo, new THREE.MeshBasicMaterial({ color: 0xF5C94A }));
      orb.position.set(pos.x, 1.1, pos.z);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.65 }));
      ring.rotation.x = Math.PI / 2;
      orb.add(ring);
      scene.add(orb);

      const ped = new THREE.Mesh(pedGeo, new THREE.MeshLambertMaterial({ color: 0x8a6a00 }));
      ped.position.set(pos.x, 0.125, pos.z);
      scene.add(ped);

      const light = new THREE.PointLight(0xF5C94A, 1.4, 8);
      light.position.set(pos.x, 1.8, pos.z);
      scene.add(light);

      collectibles.push({ mesh: orb, ring, questionIndex: i, collected: false });
    });

    // Pillars along path
    const pillarMat = new THREE.MeshLambertMaterial({ color: 0x999999 });
    const pillarGeo = new THREE.BoxGeometry(1, 4, 1);
    [-12, -25, -38, -51].forEach(z => {
      [-5, 5].forEach(x => {
        const p = new THREE.Mesh(pillarGeo, pillarMat);
        p.position.set(x, 2, z); p.castShadow = true; p.receiveShadow = true;
        scene.add(p);
      });
    });

    // 3D Milo the flying cat guide
    const miloGroup = new THREE.Group();
    const catBody = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 12, 12),
      new THREE.MeshLambertMaterial({ color: 0x9ca3af })
    );
    miloGroup.add(catBody);
    const earGeo = new THREE.ConeGeometry(0.14, 0.3, 4);
    const earMat = new THREE.MeshLambertMaterial({ color: 0x6b7280 });
    const earL = new THREE.Mesh(earGeo, earMat); earL.position.set(-0.22, 0.42, 0); miloGroup.add(earL);
    const earR = new THREE.Mesh(earGeo, earMat); earR.position.set(0.22, 0.42, 0); miloGroup.add(earR);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x54C6A3 });
    const eyeGeo = new THREE.SphereGeometry(0.07, 8, 8);
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat); eyeL.position.set(-0.14, 0.1, 0.36); miloGroup.add(eyeL);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat); eyeR.position.set(0.14, 0.1, 0.36); miloGroup.add(eyeR);
    miloGroup.position.set(0, 2.3, -4);
    scene.add(miloGroup);

    const colBoxes = [
      { minX: -31, maxX: -29, minZ: -65, maxZ: 25 },
      { minX: 29, maxX: 31, minZ: -65, maxZ: 25 },
      { minX: -30, maxX: 30, minZ: -66, maxZ: -64 },
      { minX: -30, maxX: 30, minZ: 24, maxZ: 26 },
    ];

    gameRef.current = {
      THREE, renderer, scene, camera,
      collectibles, portal, portalMat, particlesMat,
      cloudData, colBoxes, miloGroup,
      collectedCount: 0,
      portalOpen: false,
      quizActive: false,
      yaw: 0,
      pitch: 0,
      clock: new THREE.Clock(),
    };
    setGameInited(true);
    showMilo(MILO_MESSAGES[0], 6000);
    startLoop();
  }, [showMilo, startLoop]);

  // ── Load Three.js once when entering game ─────────────────────────────────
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

  // ── Quiz answer handler ───────────────────────────────────────────────────
  const handleQuizAnswer = useCallback((correct) => {
    if (!correct) {
      setHp(h => Math.max(0, h - 20));
      setStars(s => Math.max(1, s - 1));
    }

    const count = gameRef.current?.collectedCount || 0;
    setCollected(count);
    setCurrentQ(null);
    setPhase('playing');

    if (gameRef.current) {
      gameRef.current.quizActive = false;
      if (count >= 5) {
        gameRef.current.portalOpen = true;
        gameRef.current.portalMat.opacity = 0.7;
        gameRef.current.particlesMat.opacity = 0.85;
        addBadge({ id: 'physics_quest_complete', name: '🎮 Physics Quest Hero', desc: 'Completed the 3D Physics Quest!', emoji: '🎮' });
        completeWorld(1, correct ? stars : Math.max(1, stars - 1), 100);
      }
    }

    showMilo(MILO_MESSAGES[Math.min(count, MILO_MESSAGES.length - 1)], count >= 5 ? 7000 : 4000);
  }, [addBadge, completeWorld, stars, showMilo]);

  // ── Pointer lock & input listeners ────────────────────────────────────────
  const requestPointerLock = useCallback(() => {
    if (phase === 'playing' && canvasRef.current && document.pointerLockElement !== canvasRef.current) {
      canvasRef.current.requestPointerLock?.();
    }
  }, [phase]);

  useEffect(() => {
    if (phase !== 'playing' && phase !== 'quiz') return;

    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };
    const onMouseMove = (e) => {
      if (document.pointerLockElement === canvasRef.current) {
        lookRef.current.x -= e.movementX * 0.0022;
        lookRef.current.y -= e.movementY * 0.0022;
      }
    };
    const onPointerLockChange = () => {
      setIsLocked(document.pointerLockElement === canvasRef.current);
    };
    const onResize = () => {
      if (!gameRef.current || !canvasRef.current) return;
      const { renderer, camera } = gameRef.current;
      const W = canvasRef.current.clientWidth || window.innerWidth;
      const H = canvasRef.current.clientHeight || window.innerHeight;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    };

    // Prevent default scroll/zoom on canvas touch
    const preventScroll = (e) => { if (e.target === canvasRef.current) e.preventDefault(); };
    document.addEventListener('touchmove', preventScroll, { passive: false });

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('pointerlockchange', onPointerLockChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('touchmove', preventScroll, { passive: false });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('touchmove', preventScroll);
    };
  }, [phase]);

  // ── Touch look (swipe right side of screen) ───────────────────────────────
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
        lookRef.current.x -= dx * 0.004;
        lookRef.current.y -= dy * 0.004;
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

  // ── Cleanup on unmount ────────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (miloTimerRef.current) clearTimeout(miloTimerRef.current);
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (gameRef.current?.renderer) gameRef.current.renderer.dispose();
      gameRef.current = null;
      if (document.pointerLockElement) document.exitPointerLock();
    };
  }, []);

  // ── HP check ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (hp <= 0 && phase === 'playing') {
      setPhase('fail');
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (document.pointerLockElement) document.exitPointerLock();
    }
  }, [hp, phase]);

  const restart = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    if (gameRef.current?.renderer) gameRef.current.renderer.dispose();
    gameRef.current = null;
    keysRef.current = {};
    joystickRef.current = { x: 0, y: 0 };
    lastNearRef.current = null;
    setNearItem(null);
    setGameInited(false);
    setCollected(0);
    setHp(100);
    setStars(3);
    setCurrentQ(null);
    setPhase('playing');
  }, []);

  // ═══════════════ RENDER ════════════════════════════════════════════════════
  return (
    <div className="fixed inset-0 bg-black z-50 overflow-hidden">

      {/* ── INTRO SCREEN ── */}
      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div
            className="absolute inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'radial-gradient(ellipse at center, #0a1628 0%, #000 100%)' }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              className="text-center max-w-lg w-full"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <motion.div
                className="text-7xl mb-4"
                animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >🕹️</motion.div>
              <div className="inline-block px-3 py-1 rounded-full text-xs font-black mb-3"
                style={{ background: '#54C6A333', border: '2px solid #54C6A3', color: '#54C6A3' }}>
                STORYVERSE 3D QUEST
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-white mb-2 leading-tight">
                Sophia's<br />
                <span style={{ color: '#F5C94A' }}>VR Adventure</span>
              </h1>
              <p className="text-blue-300 text-base font-bold mb-1">World 1: Physics</p>
              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                Sophia got trapped in her VR headset! Milo the flying cat is here to help.<br />
                Collect 5 golden orbs, answer Miss Sheeren's questions, and open the portal to escape!
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6 text-left">
                <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="text-yellow-400 font-black text-xs mb-2">⌨️ Keyboard / Laptop</div>
                  <div className="text-white/70 text-xs space-y-1">
                    <div>↑↓←→ Arrows — Move & Turn</div>
                    <div>W A S D — Move</div>
                    <div>Click game — Mouse Look</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="text-yellow-400 font-black text-xs mb-2">📱 Mobile / Touch</div>
                  <div className="text-white/70 text-xs space-y-1">
                    <div>Left thumb — Joystick</div>
                    <div>Right thumb — Swipe to look</div>
                    <div>Walk near orbs to collect!</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <motion.button
                  onClick={() => { playClickSound(); setPhase('playing'); }}
                  className="px-8 py-4 rounded-2xl font-black text-xl text-black cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #F5C94A, #e5a800)', boxShadow: '0 0 30px #F5C94A66' }}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 50px #F5C94A99' }}
                  whileTap={{ scale: 0.95 }}
                >
                  🚀 START QUEST!
                </motion.button>
                <motion.button
                  onClick={() => navigate(-1)}
                  className="px-6 py-4 rounded-2xl font-bold text-white cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ← Go Back
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 3D GAME CANVAS ── */}
      {(phase === 'playing' || phase === 'quiz') && (
        <>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            onClick={requestPointerLock}
            onTouchStart={onTouchLookStart}
            onTouchMove={onTouchLookMove}
            onTouchEnd={onTouchLookEnd}
            style={{ touchAction: 'none' }}
          />

          {loadError && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/90 z-40 p-4 text-center">
              <div>
                <p className="text-red-400 font-bold mb-3">Failed to load 3D engine. Check your internet connection.</p>
                <button onClick={() => window.location.reload()} className="px-5 py-2 bg-yellow-400 text-black font-bold rounded-xl">Reload</button>
              </div>
            </div>
          )}

          {/* HUD */}
          <div className="absolute top-0 left-0 right-0 p-3 flex items-start justify-between pointer-events-none z-30">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
                style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <span className="text-red-400 font-black text-xs">❤️ HP</span>
                <div className="w-24 h-2 bg-black/50 rounded-full overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ background: hp > 50 ? '#54C6A3' : hp > 25 ? '#F5C94A' : '#FF4444' }}
                    animate={{ width: `${hp}%` }} transition={{ duration: 0.3 }} />
                </div>
                <span className="text-white text-xs font-bold">{hp}</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="flex gap-1.5">
                {PHYSICS_QUESTIONS.map((_, i) => (
                  <motion.div key={i}
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                    style={{ background: i < collected ? '#F5C94A' : 'rgba(255,255,255,0.15)', border: `2px solid ${i < collected ? '#F5C94A' : 'rgba(255,255,255,0.3)'}`, color: i < collected ? '#000' : '#fff' }}
                    animate={i < collected ? { scale: [1, 1.25, 1] } : {}}
                  >
                    {i < collected ? '✓' : i + 1}
                  </motion.div>
                ))}
              </div>
              <span className="text-white/80 text-xs font-semibold drop-shadow">{collected}/5 orbs</span>
            </div>

            <div className="pointer-events-auto">
              <motion.button
                onClick={() => {
                  if (animRef.current) cancelAnimationFrame(animRef.current);
                  if (document.pointerLockElement) document.exitPointerLock();
                  navigate(-1);
                }}
                className="px-3 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              >✕ Exit</motion.button>
            </div>
          </div>

          {/* Near item indicator */}
          <AnimatePresence>
            {nearItem && phase === 'playing' && (
              <motion.div
                className="absolute bottom-36 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm font-black z-30 pointer-events-none"
                style={{ background: 'rgba(245,201,74,0.95)', color: '#000', boxShadow: '0 0 20px #F5C94A88' }}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
              >
                ⚡ {nearItem} — Walk closer!
              </motion.div>
            )}
          </AnimatePresence>

          {/* Crosshair */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            <div className="relative w-6 h-6">
              <div className="absolute top-1/2 left-0 w-full h-px bg-white opacity-70" />
              <div className="absolute left-1/2 top-0 h-full w-px bg-white opacity-70" />
              <div className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full border border-white opacity-50 -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Mobile controls overlay */}
          <div className="absolute bottom-6 left-4 z-30 md:hidden pointer-events-auto"
            style={{ bottom: 'max(24px, env(safe-area-inset-bottom, 24px))' }}>
            <div className="flex flex-col items-center gap-1">
              <div className="text-white/50 text-xs font-bold mb-1">MOVE</div>
              <MobileJoystick onMove={(x, y) => { joystickRef.current = { x, y }; }} />
            </div>
          </div>

          {/* Mobile look hint (only shows once) */}
          {phase === 'playing' && gameInited && (
            <div className="absolute top-20 left-1/2 -translate-x-1/2 md:hidden pointer-events-none z-30">
              <div className="px-3 py-1 rounded-full text-white/60 text-xs font-semibold"
                style={{ background: 'rgba(0,0,0,0.5)' }}>
                👆 Swipe right side to look around
              </div>
            </div>
          )}

          {/* Hint button */}
          <div className="absolute bottom-6 right-6 z-30 pointer-events-auto">
            <motion.button
              onClick={() => showMilo("Follow Milo (the floating grey cat) to each golden orb! Arrow keys or joystick to move. 🌟", 5000)}
              className="w-12 h-12 rounded-full text-xl flex items-center justify-center cursor-pointer"
              style={{ background: 'rgba(0,0,0,0.6)', border: '2px solid #54C6A3', backdropFilter: 'blur(8px)' }}
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            >🐱</motion.button>
          </div>

          {/* Click-to-lock message (desktop) */}
          {phase === 'playing' && gameInited && !isLocked && (
            <motion.div
              className="absolute bottom-20 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl text-white text-xs font-bold z-30 hidden sm:block pointer-events-none"
              style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
              animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}
            >
              🖱️ Click game to enable mouse look (ESC to unlock)
            </motion.div>
          )}
        </>
      )}

      {/* ── QUIZ OVERLAY ── */}
      {phase === 'quiz' && currentQ !== null && (
        <QuizOverlay
          question={PHYSICS_QUESTIONS[currentQ]}
          onAnswer={handleQuizAnswer}
          questionNum={collected + 1}
          total={5}
        />
      )}

      {/* ── MILO GUIDE ── */}
      {(phase === 'playing' || phase === 'quiz') && (
        <MiloGuide message={miloMsg} visible={miloVisible} />
      )}

      {/* ── VICTORY SCREEN ── */}
      <AnimatePresence>
        {phase === 'victory' && (
          <motion.div
            className="absolute inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'radial-gradient(ellipse at center, #001a0d 0%, #000 100%)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          >
            <motion.div
              className="text-center max-w-md w-full"
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 15, delay: 0.1 }}
            >
              <motion.div className="text-8xl mb-4"
                animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}>
                🏆
              </motion.div>
              <h1 className="text-5xl font-black mb-2" style={{ color: '#F5C94A', textShadow: '0 0 30px #F5C94A88' }}>
                QUEST COMPLETE!
              </h1>
              <p className="text-green-300 font-bold text-lg mb-2">Sophia escaped the VR world! 🌀</p>
              <p className="text-white/70 text-sm mb-5 leading-relaxed">
                You mastered Newton's Laws and helped Sophia build the portal door.<br />
                Miss Sheeren is proud of you!
              </p>
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3].map(i => (
                  <motion.span key={i} className="text-5xl"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: i <= stars ? 1 : 0.25 }}
                    transition={{ delay: 0.3 + i * 0.2, type: 'spring' }}>
                    ⭐
                  </motion.span>
                ))}
              </div>
              <motion.div
                className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl mb-6"
                style={{ background: '#F5C94A22', border: '2px solid #F5C94A66' }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              >
                <span className="text-3xl">🎮</span>
                <div className="text-left">
                  <div className="text-yellow-400 font-black text-sm">Badge Unlocked!</div>
                  <div className="text-white text-sm">Physics Quest Hero</div>
                </div>
              </motion.div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <motion.button
                  onClick={() => navigate('/map')}
                  className="px-6 py-3 rounded-xl font-black text-black text-lg cursor-pointer"
                  style={{ background: '#F5C94A' }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                >🗺️ Back to Map</motion.button>
                <motion.button
                  onClick={restart}
                  className="px-6 py-3 rounded-xl font-bold text-white cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)' }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                >🔄 Play Again</motion.button>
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
            style={{ background: 'rgba(0,0,0,0.9)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          >
            <motion.div className="text-center max-w-sm w-full"
              initial={{ scale: 0.7 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
              <div className="text-7xl mb-4">💀</div>
              <h2 className="text-4xl font-black text-red-400 mb-3">DEFEATED!</h2>
              <p className="text-white/70 mb-6">Wrong answers drained your HP! Try again, Sophia!</p>
              <div className="flex gap-3 justify-center">
                <motion.button onClick={restart}
                  className="px-6 py-3 rounded-xl font-black text-black cursor-pointer"
                  style={{ background: '#F5C94A' }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  🔄 Try Again
                </motion.button>
                <motion.button onClick={() => navigate(-1)}
                  className="px-6 py-3 rounded-xl font-bold text-white cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  ← Back
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

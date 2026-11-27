import { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameContext } from '../../contexts/GameContext';

// ═══════════════════════════════════════════════════════════════════════════
// STORYVERSE 3D QUEST — World 1: Physics
// "Sophia's VR Adventure" — Three.js powered, no install needed
// Controls: Arrow Keys / WASD + Mouse Look | Mobile: Joystick + gyro look
// ═══════════════════════════════════════════════════════════════════════════

const PHYSICS_QUESTIONS = [
  {
    id: 1, item: '⚡', itemName: 'Force Crystal',
    question: "What is a FORCE?",
    options: ["A push or pull on an object", "A type of energy stored in food", "The speed of an object", "The weight of an object"],
    correct: 0,
    explanation: "Correct! A force is an invisible push or pull that acts on an object — just like Sophia pushing blocks!",
    teacherNote: "Miss Sheeren says: Force is a push or pull. The object receiving the force is called the SYSTEM, and the thing applying it is the AGENT.",
  },
  {
    id: 2, item: '⚖️', itemName: 'Balance Scale',
    question: "What are BALANCED forces?",
    options: ["Equal forces in opposite directions — object doesn't move", "Forces that push the same way", "Forces that make an object spin", "One force is bigger than the other"],
    correct: 0,
    explanation: "Yes! Balanced forces are equal and opposite, so the object stays still — like a tug-of-war tie!",
    teacherNote: "Miss Sheeren says: When forces are balanced, the net force = 0. The object stays at rest or keeps moving the same way.",
  },
  {
    id: 3, item: '🏃', itemName: 'Motion Boots',
    question: "What are UNBALANCED forces?",
    options: ["When one force is stronger than the opposite — object moves!", "When forces cancel each other out", "When an object has no forces on it", "When gravity is turned off"],
    correct: 0,
    explanation: "Perfect! Unbalanced forces cause movement — like Sophia pushing a block harder on one side!",
    teacherNote: "Miss Sheeren says: Unbalanced forces result in acceleration. The object moves in the direction of the stronger force.",
  },
  {
    id: 4, item: '🧱', itemName: 'Newton Block',
    question: "Newton's 3rd Law says: Every action has...",
    options: ["An equal and opposite reaction", "A bigger and stronger reaction", "No reaction at all", "A delayed reaction"],
    correct: 0,
    explanation: "Exactly! When Sophia hits a block hard, her hand hurts equally — Newton's 3rd Law in action!",
    teacherNote: "Miss Sheeren says: For every action force, there is a reaction force that is EQUAL in size but OPPOSITE in direction.",
  },
  {
    id: 5, item: '🚪', itemName: 'Portal Key',
    question: "Sophia pushes a block with 50 Newtons. How much force does the block push back on Sophia?",
    options: ["50 Newtons (equal and opposite!)", "0 Newtons (blocks can't push)", "100 Newtons (double the force)", "25 Newtons (half the force)"],
    correct: 0,
    explanation: "BRILLIANT! 50 Newtons back — Newton's 3rd Law! You've mastered Physics. The portal is OPEN! 🌟",
    teacherNote: "Miss Sheeren says: The reaction force is ALWAYS equal to the action force. F_action = F_reaction",
  },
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
    setTimeout(() => onAnswer(i === question.correct, i), 1400);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
    >
      {/* Teacher screen — like Miss Sheeren's glowing screen in the story */}
      <motion.div
        className="w-full max-w-lg"
        initial={{ scale: 0.7, y: 60 }} animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 18 }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-3 px-1">
          <div className="text-3xl animate-bounce">📺</div>
          <div>
            <div className="text-white font-black text-sm">Miss Sheeren's Physics Screen</div>
            <div className="text-blue-300 text-xs">{question.teacherNote}</div>
          </div>
          <div className="ml-auto text-white/60 text-xs font-bold">{questionNum}/{total}</div>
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
                if (i === question.correct) { bg = '#54C6A322'; border = '#54C6A3'; }
                else if (i === selected) { bg = '#FF444422'; border = '#FF4444'; }
              }
              return (
                <motion.button
                  key={i}
                  onClick={() => pick(i)}
                  disabled={answered}
                  className="w-full text-left px-4 py-3 rounded-xl text-white font-semibold text-sm transition-all"
                  style={{ background: bg, border: `2px solid ${border}` }}
                  whileHover={!answered ? { scale: 1.02, background: 'rgba(84,198,163,0.15)' } : {}}
                  whileTap={!answered ? { scale: 0.98 } : {}}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <span className="text-yellow-400 font-black mr-2">{String.fromCharCode(65 + i)}.</span>
                  {opt}
                  {answered && i === question.correct && <span className="ml-2 text-green-400">✓</span>}
                  {answered && i === selected && i !== question.correct && <span className="ml-2 text-red-400">✗</span>}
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
          className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 z-40"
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
  const touchRef = useRef(null);
  const moveRef = useRef({ x: 0, y: 0 });

  const handleTouchStart = useCallback((e) => {
    const touch = e.touches[0];
    touchRef.current = touch.identifier;
    updateStick(e);
  }, []);

  const handleTouchMove = useCallback((e) => {
    updateStick(e);
  }, []);

  const handleTouchEnd = useCallback(() => {
    touchRef.current = null;
    moveRef.current = { x: 0, y: 0 };
    onMove(0, 0);
    if (stickRef.current) {
      stickRef.current.style.transform = 'translate(-50%, -50%)';
    }
  }, [onMove]);

  const updateStick = useCallback((e) => {
    const base = baseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const touch = e.touches[0];
    if (!touch) return;
    const dx = touch.clientX - cx;
    const dy = touch.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = 40;
    const clampDist = Math.min(dist, maxDist);
    const nx = dist > 0 ? (dx / dist) * clampDist : 0;
    const ny = dist > 0 ? (dy / dist) * clampDist : 0;
    if (stickRef.current) {
      stickRef.current.style.transform = `translate(calc(-50% + ${nx}px), calc(-50% + ${ny}px))`;
    }
    const normalX = dist > 0 ? dx / dist : 0;
    const normalY = dist > 0 ? dy / dist : 0;
    onMove(normalX * Math.min(dist / maxDist, 1), normalY * Math.min(dist / maxDist, 1));
  }, [onMove]);

  return (
    <div
      ref={baseRef}
      className="w-24 h-24 rounded-full relative select-none touch-none"
      style={{ background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.2)' }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        ref={stickRef}
        className="absolute w-10 h-10 rounded-full"
        style={{
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'rgba(84,198,163,0.7)',
          border: '2px solid #54C6A3',
          transition: 'transform 0.05s',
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
  const { addBadge, completeWorld, progress } = useGameContext();
  const canvasRef = useRef(null);
  const gameRef = useRef(null); // stores all Three.js objects
  const keysRef = useRef({});
  const joystickRef = useRef({ x: 0, y: 0 });
  const lookRef = useRef({ x: 0, y: 0 }); // accumulated yaw/pitch
  const isLockedRef = useRef(false);
  const animRef = useRef(null);

  // UI state
  const [phase, setPhase] = useState('intro'); // intro | playing | quiz | victory | fail
  const [currentQ, setCurrentQ] = useState(null);
  const [collected, setCollected] = useState(0);
  const [hp, setHp] = useState(100);
  const [miloMsg, setMiloMsg] = useState('');
  const [miloVisible, setMiloVisible] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [nearItem, setNearItem] = useState(null); // name of nearby collectible
  const [gameInited, setGameInited] = useState(false);
  const [stars, setStars] = useState(3);

  // Milo messages queue
  const miloMsgs = [
    "Welcome Sophia! Explore this world and find 5 glowing physics items! 🌟",
    "You found one! Answer Miss Sheeren's question to keep it! 📚",
    "Great job! Keep exploring — more items are scattered around! 🔍",
    "You're halfway there! Forces are your friend here! ⚡",
    "Almost done! One more item and the portal opens! 🚪",
    "YOU DID IT! The portal is open — step into it to escape! 🌀",
  ];

  const showMilo = useCallback((msg, duration = 4000) => {
    setMiloMsg(msg);
    setMiloVisible(true);
    setTimeout(() => setMiloVisible(false), duration);
  }, []);

  // ── Load Three.js from CDN dynamically ─────────────────────────────────
  useEffect(() => {
    if (phase !== 'playing') return;
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => initGame();
    script.onerror = () => console.error('Failed to load Three.js');
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, [phase]);

  const initGame = useCallback(() => {
    if (!canvasRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const canvas = canvasRef.current;
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;

    // ── Renderer ──────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x87CEEB);

    // ── Scene ─────────────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x87CEEB, 30, 120);

    // ── Camera (first-person) ─────────────────────────────────────────────
    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 200);
    camera.position.set(0, 1.7, 0);

    // ── Lighting ──────────────────────────────────────────────────────────
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xfff5e0, 1.4);
    sun.position.set(50, 80, 30);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 200;
    sun.shadow.camera.left = -60;
    sun.shadow.camera.right = 60;
    sun.shadow.camera.top = 60;
    sun.shadow.camera.bottom = -60;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xa0d0ff, 0.4);
    fill.position.set(-30, 20, -20);
    scene.add(fill);

    // ── Sky gradient via hemisphere ────────────────────────────────────────
    const hemi = new THREE.HemisphereLight(0x87CEEB, 0x3d7a3d, 0.5);
    scene.add(hemi);

    // ── Ground ────────────────────────────────────────────────────────────
    const groundGeo = new THREE.PlaneGeometry(200, 200, 40, 40);
    const groundMat = new THREE.MeshLambertMaterial({ color: 0x4a8c3f });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // ── Stone path ────────────────────────────────────────────────────────
    const pathMat = new THREE.MeshLambertMaterial({ color: 0x8a8a8a });
    const pathGeo = new THREE.BoxGeometry(4, 0.05, 80);
    const path = new THREE.Mesh(pathGeo, pathMat);
    path.position.set(0, 0.025, -20);
    path.receiveShadow = true;
    scene.add(path);

    // ── Stone walls (level boundary) ──────────────────────────────────────
    const wallMat = new THREE.MeshLambertMaterial({ color: 0x888888 });
    const makeWall = (x, z, rx, rz, w, h, d) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      wall.position.set(x, h / 2, z);
      wall.castShadow = true; wall.receiveShadow = true;
      scene.add(wall);
      return wall;
    };
    makeWall(0, -65, 0, 0, 60, 8, 1);   // far wall
    makeWall(-30, -20, 0, 0, 1, 8, 90);  // left wall
    makeWall(30, -20, 0, 0, 1, 8, 90);   // right wall
    makeWall(0, 25, 0, 0, 60, 8, 1);     // near wall (behind start)

    // ── Door frame at the end ─────────────────────────────────────────────
    const doorFrameMat = new THREE.MeshLambertMaterial({ color: 0x5c3d11 });
    // Frame sides
    const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.5, 5, 0.5), doorFrameMat);
    doorL.position.set(-2, 2.5, -60); doorL.castShadow = true; scene.add(doorL);
    const doorR = doorL.clone(); doorR.position.set(2, 2.5, -60); scene.add(doorR);
    const doorTop = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.5, 0.5), doorFrameMat);
    doorTop.position.set(0, 5.25, -60); doorTop.castShadow = true; scene.add(doorTop);

    // Portal (starts invisible, turns on when all collected)
    const portalGeo = new THREE.PlaneGeometry(3.5, 4.8);
    const portalMat = new THREE.MeshBasicMaterial({
      color: 0x54C6A3,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const portal = new THREE.Mesh(portalGeo, portalMat);
    portal.position.set(0, 2.5, -59.9);
    scene.add(portal);

    // Portal particles (ring around door)
    const particlesGeo = new THREE.BufferGeometry();
    const pCount = 60;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const angle = (i / pCount) * Math.PI * 2;
      pPos[i * 3] = Math.cos(angle) * 2.2;
      pPos[i * 3 + 1] = 2.5 + Math.sin(angle) * 2.5;
      pPos[i * 3 + 2] = -59.9;
    }
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particlesMat = new THREE.PointsMaterial({ color: 0x54C6A3, size: 0.15, transparent: true, opacity: 0 });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // ── Trees / decoration ───────────────────────────────────────────────
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x5c3311 });
    const leafMat = new THREE.MeshLambertMaterial({ color: 0x228B22 });
    const treePositions = [[-15, -5], [15, -5], [-20, -20], [20, -20], [-18, -40], [18, -40], [-22, -55], [22, -55]];
    treePositions.forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 3), trunkMat);
      trunk.position.set(tx, 1.5, tz); trunk.castShadow = true; scene.add(trunk);
      const leaves = new THREE.Mesh(new THREE.SphereGeometry(2.2, 8, 6), leafMat);
      leaves.position.set(tx, 4.5, tz); leaves.castShadow = true; scene.add(leaves);
    });

    // ── Clouds (3D billboards) ────────────────────────────────────────────
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
    const cloudGeo = new THREE.SphereGeometry(1, 8, 6);
    const cloudData = [];
    for (let i = 0; i < 12; i++) {
      const cloudGroup = new THREE.Group();
      const cx = (Math.random() - 0.5) * 100;
      const cz = -Math.random() * 100;
      const cy = 25 + Math.random() * 15;
      for (let j = 0; j < 4; j++) {
        const c = new THREE.Mesh(cloudGeo, cloudMat);
        c.position.set(j * 1.5 - 2, Math.random() * 0.5, 0);
        c.scale.setScalar(1.5 + Math.random());
        cloudGroup.add(c);
      }
      cloudGroup.position.set(cx, cy, cz);
      scene.add(cloudGroup);
      cloudData.push({ mesh: cloudGroup, speed: 0.005 + Math.random() * 0.008 });
    }

    // ── Collectible items ─────────────────────────────────────────────────
    const itemPositions = [
      { x: -6, z: -8 },
      { x: 8, z: -18 },
      { x: -4, z: -30 },
      { x: 7, z: -42 },
      { x: -3, z: -53 },
    ];
    const collectibles = [];
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xF5C94A, transparent: true, opacity: 0.85 });
    const orbGeo = new THREE.SphereGeometry(0.6, 16, 16);

    itemPositions.forEach((pos, i) => {
      const orb = new THREE.Mesh(orbGeo, new THREE.MeshBasicMaterial({ color: 0xF5C94A, transparent: true, opacity: 0.9 }));
      orb.position.set(pos.x, 1.0, pos.z);

      // Outer glow ring
      const ringGeo = new THREE.TorusGeometry(0.9, 0.08, 8, 24);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xF5C94A, transparent: true, opacity: 0.5 }));
      ring.rotation.x = Math.PI / 2;
      orb.add(ring);

      // Pedestal
      const pedGeo = new THREE.CylinderGeometry(0.3, 0.4, 0.2, 8);
      const ped = new THREE.Mesh(pedGeo, new THREE.MeshLambertMaterial({ color: 0x8a6a00 }));
      ped.position.set(pos.x, 0.1, pos.z);
      scene.add(ped);

      scene.add(orb);
      collectibles.push({ mesh: orb, ring, questionIndex: i, collected: false });
    });

    // ── Point light near each collectible (glow effect) ───────────────────
    itemPositions.forEach((pos) => {
      const light = new THREE.PointLight(0xF5C94A, 1.5, 6);
      light.position.set(pos.x, 1.5, pos.z);
      scene.add(light);
    });

    // ── Walls/pillars along the path ──────────────────────────────────────
    const pillarMat = new THREE.MeshLambertMaterial({ color: 0x999999 });
    const pillarGeo = new THREE.BoxGeometry(1, 4, 1);
    [-12, -25, -38, -51].forEach(z => {
      [-5, 5].forEach(x => {
        const p = new THREE.Mesh(pillarGeo, pillarMat);
        p.position.set(x, 2, z); p.castShadow = true; p.receiveShadow = true;
        scene.add(p);
      });
    });

    // ── Physics signs along path ──────────────────────────────────────────
    const signMat = new THREE.MeshLambertMaterial({ color: 0x1a3a6e });
    const signTexts = ["F = ma", "FORCES", "NEWTON", "PHYSICS", "⚡"];
    signTexts.forEach((txt, i) => {
      const board = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.2, 0.1), signMat);
      board.position.set(i % 2 === 0 ? -7 : 7, 2.5, -8 - i * 11);
      board.castShadow = true;
      scene.add(board);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.5), trunkMat);
      post.position.set(i % 2 === 0 ? -7 : 7, 1.25, -8 - i * 11);
      scene.add(post);
    });

    // ── Collision boxes (simple AABB) ─────────────────────────────────────
    const colBoxes = [
      { minX: -31, maxX: -29, minZ: -65, maxZ: 25 }, // left wall
      { minX: 29, maxX: 31, minZ: -65, maxZ: 25 },   // right wall
      { minX: -30, maxX: 30, minZ: -66, maxZ: -64 }, // far wall
      { minX: -30, maxX: 30, minZ: 24, maxZ: 26 },   // near wall
    ];

    // ── Store game refs ───────────────────────────────────────────────────
    gameRef.current = {
      THREE, renderer, scene, camera,
      collectibles, portal, portalMat, particles, particlesMat,
      cloudData, colBoxes,
      collectedCount: 0,
      portalOpen: false,
      clock: new (window.THREE.Clock)(),
    };
    setGameInited(true);
    showMilo(miloMsgs[0], 6000);
    startLoop();
  }, [showMilo]);

  // ── Game loop ─────────────────────────────────────────────────────────────
  const startLoop = useCallback(() => {
    if (!gameRef.current) return;
    const {
      THREE, renderer, scene, camera,
      collectibles, portal, portalMat, particles, particlesMat,
      cloudData, colBoxes, clock,
    } = gameRef.current;

    const SPEED = 5.5;
    const TURN_SPEED = 0.0025;
    let yaw = 0, pitch = 0;
    let quizActive = false;

    const animate = () => {
      animRef.current = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const t = clock.getElapsedTime();

      // Move clouds
      cloudData.forEach(cd => {
        cd.mesh.position.x += cd.speed;
        if (cd.mesh.position.x > 60) cd.mesh.position.x = -60;
      });

      // Collectible animation
      collectibles.forEach((item, i) => {
        if (!item.collected) {
          item.mesh.position.y = 1.0 + Math.sin(t * 2 + i) * 0.2;
          item.mesh.rotation.y += dt * 1.5;
          item.ring.rotation.z += dt;
        }
      });

      // Portal pulse when open
      if (gameRef.current.portalOpen) {
        portalMat.opacity = 0.55 + Math.sin(t * 3) * 0.2;
        particlesMat.opacity = 0.7 + Math.sin(t * 4) * 0.3;
      }

      if (quizActive) return; // Don't move during quiz

      // ── Camera rotation from arrow keys ──────────────────────────────
      const keys = keysRef.current;
      if (keys['ArrowLeft']) yaw += TURN_SPEED * 60 * dt;
      if (keys['ArrowRight']) yaw -= TURN_SPEED * 60 * dt;
      if (keys['ArrowUp'] || keys['ArrowDown']) {
        // vertical look with up/down only if not moving (use for look on laptop)
      }

      // Mouse look (pointer lock) or mobile gyro accumulation
      yaw += lookRef.current.x;
      pitch = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, pitch + lookRef.current.y));
      lookRef.current.x = 0; lookRef.current.y = 0;

      camera.rotation.order = 'YXZ';
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;

      // ── Movement ─────────────────────────────────────────────────────
      const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
      const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const moveDir = new THREE.Vector3();

      // Keyboard
      if (keys['w'] || keys['W'] || keys['ArrowUp']) moveDir.addScaledVector(forward, 1);
      if (keys['s'] || keys['S'] || keys['ArrowDown']) moveDir.addScaledVector(forward, -1);
      if (keys['a'] || keys['A']) moveDir.addScaledVector(right, -1);
      if (keys['d'] || keys['D']) moveDir.addScaledVector(right, 1);

      // Mobile joystick
      const joy = joystickRef.current;
      if (Math.abs(joy.x) > 0.05 || Math.abs(joy.y) > 0.05) {
        moveDir.addScaledVector(forward, -joy.y);
        moveDir.addScaledVector(right, joy.x);
      }

      if (moveDir.length() > 0) {
        moveDir.normalize();
        const newPos = camera.position.clone().addScaledVector(moveDir, SPEED * dt);
        // Collision check
        const blocked = colBoxes.some(b =>
          newPos.x > b.minX && newPos.x < b.maxX &&
          newPos.z > b.minZ && newPos.z < b.maxZ
        );
        if (!blocked) {
          camera.position.x = Math.max(-28, Math.min(28, newPos.x));
          camera.position.z = Math.max(-64, Math.min(23, newPos.z));
        }
      }
      camera.position.y = 1.7;

      // ── Collectible proximity check ───────────────────────────────────
      const camPos2D = new THREE.Vector2(camera.position.x, camera.position.z);
      let foundNear = null;
      collectibles.forEach((item, i) => {
        if (item.collected) return;
        const itemPos2D = new THREE.Vector2(item.mesh.position.x, item.mesh.position.z);
        const dist = camPos2D.distanceTo(itemPos2D);
        if (dist < 2.2) {
          foundNear = { index: i, name: PHYSICS_QUESTIONS[i].itemName };
        }
      });
      setNearItem(foundNear ? foundNear.name : null);

      // Auto-collect on proximity
      collectibles.forEach((item, i) => {
        if (item.collected || quizActive) return;
        const itemPos2D = new THREE.Vector2(item.mesh.position.x, item.mesh.position.z);
        const dist = camPos2D.distanceTo(itemPos2D);
        if (dist < 1.5) {
          item.collected = true;
          item.mesh.visible = false;
          gameRef.current.collectedCount++;
          quizActive = true;
          setPhase('quiz');
          setCurrentQ(i);
        }
      });

      // Portal entry check
      if (gameRef.current.portalOpen) {
        const portalDist = new THREE.Vector2(camera.position.x, camera.position.z)
          .distanceTo(new THREE.Vector2(0, -59.9));
        if (portalDist < 2.5) {
          setPhase('victory');
          cancelAnimationFrame(animRef.current);
          return;
        }
      }

      renderer.render(scene, camera);
    };

    // Expose quiz-done callback to unlock movement
    gameRef.current.onQuizDone = () => { quizActive = false; };
    animate();
  }, []);

  // ── Quiz answer handler ────────────────────────────────────────────────
  const handleQuizAnswer = useCallback((correct, selectedIdx) => {
    const newCollected = gameRef.current?.collectedCount || 0;
    if (!correct) {
      setHp(h => Math.max(0, h - 20));
      setStars(s => Math.max(1, s - 1));
    }
    // Resume game after quiz
    setTimeout(() => {
      setPhase('playing');
      setCurrentQ(null);
      if (gameRef.current?.onQuizDone) gameRef.current.onQuizDone();

      const count = gameRef.current?.collectedCount || 0;
      setCollected(count);
      showMilo(miloMsgs[Math.min(count, miloMsgs.length - 1)], 4000);

      // Check if all collected → open portal
      if (count >= 5 && gameRef.current) {
        gameRef.current.portalOpen = true;
        gameRef.current.portalMat.opacity = 0.7;
        gameRef.current.particlesMat.opacity = 0.8;
        showMilo("ALL 5 collected! 🎉 The portal is OPEN! Walk through the glowing door at the end! 🚪", 7000);
        // Award badge
        addBadge({ id: 'physics_quest_complete', name: '🎮 Physics Quest Hero', desc: 'Completed the 3D Physics Quest!', emoji: '🎮' });
        completeWorld(1, stars, 100);
      }
    }, 1500);
  }, [addBadge, completeWorld, stars, showMilo]);

  // ── Pointer lock (mouse look on desktop) ─────────────────────────────────
  const requestPointerLock = useCallback(() => {
    if (canvasRef.current) canvasRef.current.requestPointerLock();
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;

    const onKeyDown = (e) => { keysRef.current[e.key] = true; };
    const onKeyUp = (e) => { keysRef.current[e.key] = false; };

    const onMouseMove = (e) => {
      if (document.pointerLockElement === canvasRef.current) {
        lookRef.current.x -= e.movementX * 0.002;
        lookRef.current.y -= e.movementY * 0.002;
      }
    };

    const onPointerLockChange = () => {
      isLockedRef.current = document.pointerLockElement === canvasRef.current;
    };

    const onResize = () => {
      if (!gameRef.current) return;
      const { renderer, camera } = gameRef.current;
      const W = canvasRef.current?.clientWidth || window.innerWidth;
      const H = canvasRef.current?.clientHeight || window.innerHeight;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('pointerlockchange', onPointerLockChange);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      window.removeEventListener('resize', onResize);
    };
  }, [phase]);

  // ── Touch look (swipe right side of screen) ────────────────────────────
  const touchLookRef = useRef(null);
  const onTouchLookStart = useCallback((e) => {
    const touch = e.touches[0];
    if (touch.clientX > window.innerWidth / 2) {
      touchLookRef.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
    }
  }, []);
  const onTouchLookMove = useCallback((e) => {
    if (!touchLookRef.current) return;
    for (let i = 0; i < e.touches.length; i++) {
      const t = e.touches[i];
      if (t.identifier === touchLookRef.current.id) {
        const dx = t.clientX - touchLookRef.current.x;
        const dy = t.clientY - touchLookRef.current.y;
        lookRef.current.x -= dx * 0.003;
        lookRef.current.y -= dy * 0.003;
        touchLookRef.current.x = t.clientX;
        touchLookRef.current.y = t.clientY;
      }
    }
  }, []);
  const onTouchLookEnd = useCallback(() => { touchLookRef.current = null; }, []);

  // ── Cleanup on unmount ────────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (gameRef.current?.renderer) {
        gameRef.current.renderer.dispose();
      }
      if (document.pointerLockElement) document.exitPointerLock();
    };
  }, []);

  // ── HP check ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (hp <= 0 && phase === 'playing') {
      setPhase('fail');
      cancelAnimationFrame(animRef.current);
    }
  }, [hp, phase]);

  const restart = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    if (gameRef.current?.renderer) gameRef.current.renderer.dispose();
    gameRef.current = null;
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
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="text-center max-w-lg w-full"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {/* Logo */}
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
                Collect 5 physics items, answer Miss Sheeren's questions, and open the portal to escape!
              </p>

              {/* Controls card */}
              <div className="grid grid-cols-2 gap-3 mb-6 text-left">
                <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="text-yellow-400 font-black text-xs mb-2">⌨️ Keyboard / Laptop</div>
                  <div className="text-white/70 text-xs space-y-1">
                    <div>↑↓←→ Arrow Keys — Move & Turn</div>
                    <div>W A S D — Move</div>
                    <div>Click game — Mouse Look</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="text-yellow-400 font-black text-xs mb-2">📱 Mobile / Touch</div>
                  <div className="text-white/70 text-xs space-y-1">
                    <div>Left thumb — Joystick (move)</div>
                    <div>Right thumb — Swipe to look</div>
                    <div>Walk near items to collect!</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <motion.button
                  onClick={() => setPhase('playing')}
                  className="px-8 py-4 rounded-2xl font-black text-xl text-black"
                  style={{ background: 'linear-gradient(135deg, #F5C94A, #e5a800)', boxShadow: '0 0 30px #F5C94A66' }}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 50px #F5C94A99' }}
                  whileTap={{ scale: 0.95 }}
                >
                  🚀 START QUEST!
                </motion.button>
                <motion.button
                  onClick={() => navigate(-1)}
                  className="px-6 py-4 rounded-2xl font-bold text-white"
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

          {/* HUD */}
          <div className="absolute top-0 left-0 right-0 p-3 flex items-start justify-between pointer-events-none z-30">
            {/* Left: HP */}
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

            {/* Center: Progress */}
            <div className="flex flex-col items-center gap-1">
              <div className="flex gap-1.5">
                {PHYSICS_QUESTIONS.map((_, i) => (
                  <motion.div key={i}
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                    style={{ background: i < collected ? '#F5C94A' : 'rgba(255,255,255,0.15)', border: `2px solid ${i < collected ? '#F5C94A' : 'rgba(255,255,255,0.3)'}` }}
                    animate={i < collected ? { scale: [1, 1.3, 1] } : {}}
                  >
                    {i < collected ? '✓' : i + 1}
                  </motion.div>
                ))}
              </div>
              <span className="text-white/60 text-xs">{collected}/5 items</span>
            </div>

            {/* Right: Back button (pointer-events on) */}
            <div className="pointer-events-auto">
              <motion.button
                onClick={() => { cancelAnimationFrame(animRef.current); navigate(-1); }}
                className="px-3 py-2 rounded-xl text-white text-xs font-bold"
                style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              >✕ Exit</motion.button>
            </div>
          </div>

          {/* Near item indicator */}
          <AnimatePresence>
            {nearItem && phase === 'playing' && (
              <motion.div
                className="absolute bottom-36 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-white text-sm font-black z-30"
                style={{ background: 'rgba(245,201,74,0.9)', color: '#000', boxShadow: '0 0 20px #F5C94A88' }}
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
          <div className="absolute bottom-6 left-6 z-30 sm:hidden pointer-events-auto">
            <MobileJoystick onMove={(x, y) => { joystickRef.current = { x, y }; }} />
          </div>

          {/* Hint button */}
          <div className="absolute bottom-6 right-6 z-30 pointer-events-auto">
            <motion.button
              onClick={() => showMilo("Walk toward the golden glowing orbs to collect physics items! Arrow keys or joystick to move. 🌟", 5000)}
              className="w-12 h-12 rounded-full text-xl flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.6)', border: '2px solid #54C6A3', backdropFilter: 'blur(8px)' }}
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            >🐱</motion.button>
          </div>

          {/* Click-to-lock message (desktop) */}
          {phase === 'playing' && gameInited && !isLockedRef.current && (
            <motion.div
              className="absolute bottom-20 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl text-white text-xs font-bold z-30 hidden sm:block"
              style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
              animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}
            >
              🖱️ Click game to enable mouse look
            </motion.div>
          )}
        </>
      )}

      {/* ── QUIZ OVERLAY ── */}
      {phase === 'quiz' && currentQ !== null && (
        <QuizOverlay
          question={PHYSICS_QUESTIONS[currentQ]}
          onAnswer={handleQuizAnswer}
          questionNum={collected}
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
              {/* Victory particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div key={i} className="absolute text-2xl pointer-events-none"
                  style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
                  animate={{ y: [-20, -120], opacity: [1, 0], rotate: [0, 360] }}
                  transition={{ duration: 2 + Math.random(), delay: Math.random() * 1.5, repeat: Infinity, repeatDelay: Math.random() * 2 }}>
                  {['⭐', '🌟', '✨', '🎉', '🏆'][i % 5]}
                </motion.div>
              ))}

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
                You mastered Newton's Laws and helped Sophia build the portal door.<br/>
                Miss Sheeren is proud of you!
              </p>
              {/* Stars */}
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
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl mb-6"
                style={{ background: '#F5C94A22', border: '2px solid #F5C94A66' }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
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
                  className="px-6 py-3 rounded-xl font-black text-black text-lg"
                  style={{ background: '#F5C94A' }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                >🗺️ Back to Map</motion.button>
                <motion.button
                  onClick={restart}
                  className="px-6 py-3 rounded-xl font-bold text-white"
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
                  className="px-6 py-3 rounded-xl font-black text-black"
                  style={{ background: '#F5C94A' }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  🔄 Try Again
                </motion.button>
                <motion.button onClick={() => navigate(-1)}
                  className="px-6 py-3 rounded-xl font-bold text-white"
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

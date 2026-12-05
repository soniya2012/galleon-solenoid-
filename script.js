// 1. Grab canvas, 2D rendering context, and all HUD/overlay DOM elements
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const dom = {
  round: document.getElementById("hud-round"),
  phase: document.getElementById("hud-phase"),
  zoneName: document.getElementById("hud-zone-name"),
  phaseBar: document.getElementById("phase-progress-bar"),
  hpText: document.getElementById("hud-hp-text"),
  hpBar: document.getElementById("hp-bar"),
  broadsideBar: document.getElementById("broadside-bar"),
  score: document.getElementById("hud-score"),
  btnSound: document.getElementById("btn-sound"),
  btnPause: document.getElementById("btn-pause"),
  banner: document.getElementById("phase-banner"),
  bannerRound: document.getElementById("banner-round"),
  bannerTitle: document.getElementById("banner-title"),
  bannerSubtitle: document.getElementById("banner-subtitle"),
  startScreen: document.getElementById("start-screen"),
  pauseScreen: document.getElementById("pause-screen"),
  pauseStatus: document.getElementById("pause-status"),
  upgradeScreen: document.getElementById("upgrade-screen"),
  upgradeEyebrow: document.getElementById("upgrade-eyebrow"),
  upgradeTitle: document.getElementById("upgrade-title"),
  upgradeOptions: document.getElementById("upgrade-options"),
  gameoverScreen: document.getElementById("gameover-screen"),
  gameoverStats: document.getElementById("gameover-stats"),
  victoryScreen: document.getElementById("victory-screen"),
  victorySummary: document.getElementById("victory-summary"),
  btnStart: document.getElementById("btn-start"),
  btnResume: document.getElementById("btn-resume"),
  btnRestartPause: document.getElementById("btn-restart-pause"),
  btnRetryRound: document.getElementById("btn-retry-round"),
  btnRestartOver: document.getElementById("btn-restart-over"),
  btnPlayAgain: document.getElementById("btn-play-again"),
};

// 2. Define world dimensions and electromagnetic sea themes for each of the 5 rounds
const WORLD = { width: canvas.width, height: canvas.height };

const ROUND_THEMES = {
  1: { name: "Ionized Coastal Waters", waterTop: "#0c4570", waterBottom: "#062542", rain: false, reefs: 2 },
  2: { name: "Magnetic Trench", waterTop: "#0b3d61", waterBottom: "#061e36", rain: false, reefs: 4 },
  3: { name: "Tesla Storm Strait", waterTop: "#103252", waterBottom: "#061629", rain: true, reefs: 3 },
  4: { name: "Dynamo Archipelago", waterTop: "#1c3152", waterBottom: "#0b152b", rain: false, reefs: 5 },
  5: { name: "Dread Solenoid Finale", waterTop: "#171f3b", waterBottom: "#070b1a", rain: true, reefs: 3 },
};

// 3. Configure all 20 phases distributed evenly across Rounds 1 through 5
const PHASES = [
  { phase: 1, round: 1, title: "First Charge", subtitle: "Test your solenoid rail-cannon on scout sloops.", enemies: [{ type: "sloop", count: 3 }] },
  { phase: 2, round: 1, title: "Harbor Induction", subtitle: "Scout sloops and a coil brigantine approach.", enemies: [{ type: "sloop", count: 3 }, { type: "brigantine", count: 1 }] },
  { phase: 3, round: 1, title: "Cross-Flux Skirmish", subtitle: "Outmaneuver twin coil brigantines.", enemies: [{ type: "sloop", count: 2 }, { type: "brigantine", count: 2 }] },
  { phase: 4, round: 1, title: "Coastal Arc Blockade", subtitle: "Break the arc frigate's coastal blockade.", enemies: [{ type: "sloop", count: 2 }, { type: "frigate", count: 1 }] },

  { phase: 5, round: 2, title: "Magnetic Wake", subtitle: "High-speed volt corsairs emerge from the trench.", enemies: [{ type: "corsair", count: 3 }, { type: "sloop", count: 2 }] },
  { phase: 6, round: 2, title: "Lodestone Reefs", subtitle: "Navigate magnetized reefs while firing rail-bolts.", enemies: [{ type: "corsair", count: 3 }, { type: "brigantine", count: 2 }] },
  { phase: 7, round: 2, title: "Spark Detonation", subtitle: "Use Solenoid EMP Pulse against shock mineships!", enemies: [{ type: "corsair", count: 2 }, { type: "fireship", count: 2 }, { type: "brigantine", count: 1 }] },
  { phase: 8, round: 2, title: "Trench Commander", subtitle: "Sink the dual arc frigate squadron.", enemies: [{ type: "corsair", count: 2 }, { type: "frigate", count: 2 }] },

  { phase: 9, round: 3, title: "Gathering Surge", subtitle: "Electrical storm clouds roll across the strait.", enemies: [{ type: "brigantine", count: 3 }, { type: "mortar", count: 1 }] },
  { phase: 10, round: 3, title: "Plasma Barrage", subtitle: "Vaporize incoming plasma mortar shells with EMP.", enemies: [{ type: "corsair", count: 3 }, { type: "mortar", count: 2 }] },
  { phase: 11, round: 3, title: "High-Voltage Gale", subtitle: "Arc frigates and shock ships charge through the rain.", enemies: [{ type: "frigate", count: 2 }, { type: "fireship", count: 2 }, { type: "brigantine", count: 2 }] },
  { phase: 12, round: 3, title: "Tempest Dynamo", subtitle: "Destroy the storm fleet's vanguard.", enemies: [{ type: "frigate", count: 2 }, { type: "mortar", count: 2 }, { type: "corsair", count: 2 }] },

  { phase: 13, round: 4, title: "Magneto Vanguard", subtitle: "Armored magneto ironclads enter the archipelago.", enemies: [{ type: "ironclad", count: 2 }, { type: "corsair", count: 3 }] },
  { phase: 14, round: 4, title: "Overload Tide", subtitle: "Evade surging shock ships between the islands.", enemies: [{ type: "fireship", count: 4 }, { type: "frigate", count: 2 }] },
  { phase: 15, round: 4, title: "Coil Siege Line", subtitle: "Break through mortar and ironclad crossfire.", enemies: [{ type: "ironclad", count: 2 }, { type: "mortar", count: 2 }, { type: "brigantine", count: 2 }] },
  { phase: 16, round: 4, title: "Dynamo Gauntlet", subtitle: "Clear the magnetized archipelago armada.", enemies: [{ type: "ironclad", count: 3 }, { type: "frigate", count: 2 }, { type: "fireship", count: 2 }] },

  { phase: 17, round: 5, title: "Outer Coil Ring", subtitle: "The Dread Solenoid Fleet's outer escort attacks.", enemies: [{ type: "frigate", count: 3 }, { type: "corsair", count: 3 }, { type: "mortar", count: 1 }] },
  { phase: 18, round: 5, title: "Ferrite Bastion", subtitle: "Shatter the armored ironclad bastion.", enemies: [{ type: "ironclad", count: 3 }, { type: "mortar", count: 3 }] },
  { phase: 19, round: 5, title: "Arc Reactor Rush", subtitle: "Survive the final escort wave before the flagship!", enemies: [{ type: "ironclad", count: 2 }, { type: "frigate", count: 2 }, { type: "fireship", count: 4 }] },
  { phase: 20, round: 5, title: "Solenoid Dreadnought", subtitle: "Final Boss: Sink the Solenoid Dreadnought Flagship!", enemies: [{ type: "flagship", count: 1 }, { type: "corsair", count: 2 }, { type: "fireship", count: 2 }] },
];

// 4. Define stats and appearance properties for each enemy warship class
const ENEMY_TYPES = {
  sloop:      { label: "Scout Sloop",        hp: 36,  speed: 95,  radius: 17, fireRate: 2.3, dmg: 8,  projSpeed: 265, score: 100, color: "#5e4c3e", trim: "#7dd3fc" },
  brigantine: { label: "Coil Brigantine",    hp: 65,  speed: 84,  radius: 21, fireRate: 1.9, dmg: 12, projSpeed: 285, score: 180, color: "#4b435c", trim: "#f59e0b" },
  corsair:    { label: "Volt Corsair",       hp: 52,  speed: 134, radius: 18, fireRate: 1.5, dmg: 10, projSpeed: 320, score: 160, color: "#2d3e5e", trim: "#38bdf8" },
  frigate:    { label: "Arc Frigate",        hp: 115, speed: 68,  radius: 25, fireRate: 1.4, dmg: 15, projSpeed: 300, score: 300, color: "#4a2736", trim: "#fbbf24" },
  mortar:     { label: "Plasma Mortar",      hp: 80,  speed: 56,  radius: 21, fireRate: 2.4, dmg: 20, projSpeed: 250, score: 250, color: "#2e4b54", trim: "#fb7185" },
  ironclad:   { label: "Magneto Ironclad",   hp: 165, speed: 55,  radius: 27, fireRate: 1.7, dmg: 18, projSpeed: 280, score: 380, color: "#3d4859", trim: "#93c5fd" },
  fireship:   { label: "Shock Mineship",     hp: 40,  speed: 146, radius: 17, fireRate: 99,  dmg: 25, projSpeed: 0,   score: 210, color: "#7c231c", trim: "#fb923c" },
  flagship:   { label: "Solenoid Flagship",  hp: 680, speed: 64,  radius: 40, fireRate: 1.0, dmg: 18, projSpeed: 315, score: 1500, color: "#1d1430", trim: "#38bdf8" },
};

// 5. Define solenoid refit upgrades offered after clearing Rounds 1 through 4
const UPGRADES = [
  { id: "hull", icon: "🛡️", title: "Faraday Titanium Hull", desc: "+35 Max Hull & restore 60 HP immediately." },
  { id: "cannons", icon: "⚡", title: "Overclocked Solenoid Coils", desc: "+25% Rail-Bolt damage & 18% faster fire rate." },
  { id: "sails", icon: "🧲", title: "High-Flux Dynamo Turbines", desc: "+18% speed, faster turning & faster EMP Pulse recharge." },
];

// 6. Central game state object holding player, entities, EMP pulses, and statistics
const state = {
  mode: "start",
  phaseIndex: 0,
  score: 0,
  shotsFired: 0,
  shotsHit: 0,
  shipsSunk: 0,
  soundEnabled: true,
  bannerTimer: 0,
  phaseClearDelay: 0,
  lightningAlpha: 0,
  waveOffset: 0,
  lastTime: 0,
  keys: {},
  mouse: { x: WORLD.width * 0.65, y: WORLD.height * 0.5, down: false },
  player: null,
  enemies: [],
  projectiles: [],
  particles: [],
  pulseWaves: [],
  pickups: [],
  reefs: [],
  raindrops: [],
};

// 7. Web Audio API synthesizer for railgun zaps, EMP pulses, hits, and victory chords
let audioCtx = null;

function playSound(type) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "cannon") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.14);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === "pulse") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.36);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.start(now);
      osc.stop(now + 0.38);
    } else if (type === "hit") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.13);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.14);
    } else if (type === "pickup") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(560, now);
      osc.frequency.exponentialRampToValueAtTime(960, now + 0.18);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === "victory") {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(freq, now + idx * 0.1);
        g.gain.setValueAtTime(0.14, now + idx * 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.4);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now + idx * 0.1);
        o.stop(now + idx * 0.1 + 0.42);
      });
    }
  } catch (err) {
    return;
  }
}

// 8. Create or reset the player's Solenoid Galleon with baseline electromagnetic stats
function createPlayer() {
  return {
    x: WORLD.width * 0.5,
    y: WORLD.height * 0.5,
    angle: 0,
    speed: 0,
    maxSpeed: 190,
    turnSpeed: 2.6,
    radius: 22,
    hp: 120,
    maxHp: 120,
    damage: 25,
    reloadTime: 0.32,
    reloadTimer: 0,
    broadsideCharge: 100,
    broadsideRate: 18,
    invulnTimer: 0,
    wakeTimer: 0,
  };
}

// 9. Generate non-overlapping lodestone reef obstacles away from center spawn
function generateReefs(count) {
  const reefs = [];
  for (let i = 0; i < count; i++) {
    let placed = false;
    for (let attempt = 0; attempt < 30 && !placed; attempt++) {
      const r = 24 + Math.random() * 20;
      const x = 90 + Math.random() * (WORLD.width - 180);
      const y = 90 + Math.random() * (WORLD.height - 180);
      const distCenter = Math.hypot(x - WORLD.width / 2, y - WORLD.height / 2);
      const overlaps = reefs.some((other) => Math.hypot(x - other.x, y - other.y) < r + other.r + 75);
      if (distCenter > 150 && !overlaps) {
        reefs.push({ x, y, r, seed: Math.random() * Math.PI * 2 });
        placed = true;
      }
    }
  }
  return reefs;
}

// 10. Initialize ambient storm rain particles for electrified storm rounds
function initRain() {
  state.raindrops = Array.from({ length: 85 }, () => ({
    x: Math.random() * WORLD.width,
    y: Math.random() * WORLD.height,
    len: 10 + Math.random() * 14,
    speed: 380 + Math.random() * 180,
  }));
}

// 11. Show temporary phase announcement banner at the top of the canvas
function showPhaseBanner(phaseCfg) {
  dom.bannerRound.textContent = `ROUND ${phaseCfg.round} • ${ROUND_THEMES[phaseCfg.round].name.toUpperCase()}`;
  dom.bannerTitle.textContent = `Phase ${phaseCfg.phase} – ${phaseCfg.title}`;
  dom.bannerSubtitle.textContent = phaseCfg.subtitle;
  dom.banner.classList.remove("hidden");
  state.bannerTimer = 2.6;
}

// 12. Spawn all enemy vessels for the active phase around screen edges
function startPhase(phaseIdx) {
  state.phaseIndex = phaseIdx;
  const cfg = PHASES[phaseIdx];
  const prevRound = phaseIdx > 0 ? PHASES[phaseIdx - 1].round : 0;

  state.enemies = [];
  state.projectiles = [];
  state.pulseWaves = [];
  state.phaseClearDelay = 0;

  if (cfg.round !== prevRound) {
    state.reefs = generateReefs(ROUND_THEMES[cfg.round].reefs);
    state.pickups = [];
    state.player.x = WORLD.width * 0.5;
    state.player.y = WORLD.height * 0.5;
    state.player.speed = 0;
  }

  cfg.enemies.forEach((group) => {
    const spec = ENEMY_TYPES[group.type];
    for (let i = 0; i < group.count; i++) {
      const edge = Math.floor(Math.random() * 4);
      let x = 0;
      let y = 0;
      if (edge === 0) { x = Math.random() * WORLD.width; y = -35; }
      else if (edge === 1) { x = WORLD.width + 35; y = Math.random() * WORLD.height; }
      else if (edge === 2) { x = Math.random() * WORLD.width; y = WORLD.height + 35; }
      else { x = -35; y: Math.random() * WORLD.height; }

      state.enemies.push({
        type: group.type,
        label: spec.label,
        x,
        y,
        angle: Math.atan2(state.player.y - y, state.player.x - x),
        speed: spec.speed,
        radius: spec.radius,
        hp: spec.hp,
        maxHp: spec.hp,
        fireRate: spec.fireRate,
        fireTimer: 0.7 + Math.random() * spec.fireRate,
        dmg: spec.dmg,
        projSpeed: spec.projSpeed,
        score: spec.score,
        color: spec.color,
        trim: spec.trim,
        strafeDir: Math.random() < 0.5 ? 1 : -1,
      });
    }
  });

  showPhaseBanner(cfg);
  updateHud();
}

// 13. Start a brand new 20-phase Solenoid voyage from Round 1, Phase 1
function startNewGame() {
  hideAllOverlays();
  state.player = createPlayer();
  state.score = 0;
  state.shotsFired = 0;
  state.shotsHit = 0;
  state.shipsSunk = 0;
  state.particles = [];
  state.pulseWaves = [];
  state.pickups = [];
  state.mode = "playing";
  initRain();
  startPhase(0);
}

// 14. Retry the first phase of the current round after sinking
function retryCurrentRound() {
  hideAllOverlays();
  const currentRound = PHASES[state.phaseIndex].round;
  const roundStartIdx = PHASES.findIndex((p) => p.round === currentRound);
  state.player.hp = state.player.maxHp;
  state.player.broadsideCharge = 100;
  state.player.x = WORLD.width * 0.5;
  state.player.y = WORLD.height * 0.5;
  state.player.speed = 0;
  state.mode = "playing";
  startPhase(roundStartIdx);
}

// 15. Utility to hide all modal overlays cleanly
function hideAllOverlays() {
  dom.startScreen.classList.add("hidden");
  dom.pauseScreen.classList.add("hidden");
  dom.upgradeScreen.classList.add("hidden");
  dom.gameoverScreen.classList.add("hidden");
  dom.victoryScreen.classList.add("hidden");
}

// 16. Toggle between active gameplay and the pause modal
function togglePause() {
  if (state.mode === "playing") {
    state.mode = "paused";
    const cfg = PHASES[state.phaseIndex];
    dom.pauseStatus.textContent = `Round ${cfg.round} • Phase ${cfg.phase} (${cfg.title})`;
    dom.pauseScreen.classList.remove("hidden");
  } else if (state.mode === "paused") {
    state.mode = "playing";
    dom.pauseScreen.classList.add("hidden");
  }
}

// 17. Present the Round Cleared solenoid refit selection modal between rounds
function showRoundUpgrade(clearedRound) {
  state.mode = "upgrade";
  dom.upgradeEyebrow.textContent = `ROUND ${clearedRound} CLEARED`;
  dom.upgradeTitle.textContent = `Next: ${ROUND_THEMES[clearedRound + 1].name}`;
  dom.upgradeOptions.innerHTML = "";

  UPGRADES.forEach((upg) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "upgrade-card";
    card.innerHTML = `<div class="u-icon">${upg.icon}</div><h4>${upg.title}</h4><p>${upg.desc}</p>`;
    card.addEventListener("click", () => applyUpgrade(upg.id));
    dom.upgradeOptions.appendChild(card);
  });

  dom.upgradeScreen.classList.remove("hidden");
}

// 18. Apply chosen solenoid refit and begin the next round's first phase
function applyUpgrade(upgradeId) {
  const p = state.player;
  if (upgradeId === "hull") {
    p.maxHp += 35;
    p.hp = Math.min(p.maxHp, p.hp + 60);
  } else if (upgradeId === "cannons") {
    p.damage = Math.round(p.damage * 1.25);
    p.reloadTime = Math.max(0.16, p.reloadTime * 0.82);
  } else if (upgradeId === "sails") {
    p.maxSpeed = Math.round(p.maxSpeed * 1.18);
    p.turnSpeed *= 1.15;
    p.broadsideRate *= 1.25;
  }
  playSound("pickup");
  dom.upgradeScreen.classList.add("hidden");
  state.mode = "playing";
  startPhase(state.phaseIndex + 1);
}

// 19. Trigger Final Victory screen once Phase 20 is conquered
function triggerVictory() {
  state.mode = "victory";
  playSound("victory");
  const accuracy = state.shotsFired > 0 ? Math.round((state.shotsHit / state.shotsFired) * 100) : 100;
  dom.victorySummary.innerHTML = `
    <div class="summary-item"><span>Final Score</span><strong>${state.score.toLocaleString()}</strong></div>
    <div class="summary-item"><span>Phases Completed</span><strong>20 / 20</strong></div>
    <div class="summary-item"><span>Enemy Ships Sunk</span><strong>${state.shipsSunk}</strong></div>
    <div class="summary-item"><span>Rail-Bolt Accuracy</span><strong>${accuracy}%</strong></div>
  `;
  dom.victoryScreen.classList.remove("hidden");
}

// 20. Fire high-velocity Solenoid Rail-Bolt toward the mouse cursor
function firePlayerCannon() {
  const p = state.player;
  if (p.reloadTimer > 0) return;
  p.reloadTimer = p.reloadTime;

  const aimAngle = Math.atan2(state.mouse.y - p.y, state.mouse.x - p.x);
  const muzzleX = p.x + Math.cos(aimAngle) * 22;
  const muzzleY = p.y + Math.sin(aimAngle) * 22;

  state.projectiles.push({
    owner: "player",
    x: muzzleX,
    y: muzzleY,
    vx: Math.cos(aimAngle) * 530,
    vy: Math.sin(aimAngle) * 530,
    radius: 5,
    dmg: p.damage,
    life: 1.7,
  });
  state.shotsFired++;
  spawnBurst(muzzleX, muzzleY, "#4fd1ff", 6, 85);
  playSound("cannon");
}

// 21. Unleash Solenoid EMP Shockwave and dual electromagnetic broadside arcs
function fireBroadside() {
  const p = state.player;
  if (p.broadsideCharge < 100) return;
  p.broadsideCharge = 0;

  state.pulseWaves.push({ x: p.x, y: p.y, radius: 18, maxRadius: 215, life: 0.45, maxLife: 0.45 });

  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const b = state.projectiles[i];
    if (b.owner === "enemy" && Math.hypot(b.x - p.x, b.y - p.y) < 215) {
      spawnBurst(b.x, b.y, "#4fd1ff", 4, 60);
      state.projectiles.splice(i, 1);
    }
  }

  for (let j = state.enemies.length - 1; j >= 0; j--) {
    const e = state.enemies[j];
    if (Math.hypot(e.x - p.x, e.y - p.y) < 215 + e.radius) {
      e.hp -= Math.round(p.damage * 1.4);
      spawnBurst(e.x, e.y, "#7dd3fc", 8, 95);
      if (e.hp <= 0) handleEnemySunk(j);
    }
  }

  [-1, 1].forEach((side) => {
    const baseAngle = p.angle + (Math.PI / 2) * side;
    [-0.18, 0, 0.18].forEach((spread) => {
      const a = baseAngle + spread;
      state.projectiles.push({
        owner: "player",
        x: p.x + Math.cos(a) * 18,
        y: p.y + Math.sin(a) * 18,
        vx: Math.cos(a) * 460,
        vy: Math.sin(a) * 460,
        radius: 6,
        dmg: Math.round(p.damage * 1.15),
        life: 1.25,
      });
      state.shotsFired++;
    });
  });

  spawnBurst(p.x, p.y, "#38bdf8", 18, 140);
  playSound("pulse");
}

// 22. Spawn visual particle bursts for electric arcs, explosions, and wakes
function spawnBurst(x, y, color, count, maxSpeed) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const spd = 20 + Math.random() * maxSpeed;
    state.particles.push({
      x,
      y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      radius: 2 + Math.random() * 4,
      color,
      life: 0.35 + Math.random() * 0.45,
      maxLife: 0.8,
    });
  }
}

// 23. Update player turbine movement, lodestone reef collision, and weapon cooldowns
function updatePlayer(dt) {
  const p = state.player;
  const forward = state.keys["KeyW"] || state.keys["ArrowUp"];
  const reverse = state.keys["KeyS"] || state.keys["ArrowDown"];
  const left = state.keys["KeyA"] || state.keys["ArrowLeft"];
  const right = state.keys["KeyD"] || state.keys["ArrowRight"];

  if (forward) p.speed = Math.min(p.maxSpeed, p.speed + 240 * dt);
  else if (reverse) p.speed = Math.max(-p.maxSpeed * 0.5, p.speed - 195 * dt);
  else p.speed *= Math.pow(0.25, dt);

  const steerFactor = Math.abs(p.speed) > 15 ? 1 : 0.72;
  if (left) p.angle -= p.turnSpeed * steerFactor * dt;
  if (right) p.angle += p.turnSpeed * steerFactor * dt;

  p.x += Math.cos(p.angle) * p.speed * dt;
  p.y += Math.sin(p.angle) * p.speed * dt;

  p.x = Math.max(p.radius + 6, Math.min(WORLD.width - p.radius - 6, p.x));
  p.y = Math.max(p.radius + 6, Math.min(WORLD.height - p.radius - 6, p.y));

  state.reefs.forEach((reef) => {
    const dx = p.x - reef.x;
    const dy = p.y - reef.y;
    const dist = Math.hypot(dx, dy);
    const minDist = p.radius + reef.r;
    if (dist < minDist && dist > 0.01) {
      const nx = dx / dist;
      const ny = dy / dist;
      p.x = reef.x + nx * minDist;
      p.y = reef.y + ny * minDist;
      p.speed *= 0.6;
    }
  });

  if (p.reloadTimer > 0) p.reloadTimer -= dt;
  if (p.invulnTimer > 0) p.invulnTimer -= dt;
  p.broadsideCharge = Math.min(100, p.broadsideCharge + p.broadsideRate * dt);

  p.wakeTimer -= dt;
  if (Math.abs(p.speed) > 30 && p.wakeTimer <= 0) {
    p.wakeTimer = 0.08;
    state.particles.push({
      x: p.x - Math.cos(p.angle) * 20,
      y: p.y - Math.sin(p.angle) * 20,
      vx: 0,
      vy: 0,
      radius: 5,
      color: "rgba(125, 211, 252, 0.55)",
      life: 0.45,
      maxLife: 0.45,
    });
  }

  if (state.mouse.down || state.keys["Space"]) {
    firePlayerCannon();
  }
}

// 24. Update enemy AI navigation, steering, firing patterns, and shock collisions
function updateEnemies(dt) {
  const p = state.player;
  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const e = state.enemies[i];
    const dx = p.x - e.x;
    const dy = p.y - e.y;
    const dist = Math.hypot(dx, dy);
    const targetAngle = Math.atan2(dy, dx);

    let desiredAngle = targetAngle;
    if (e.type !== "fireship" && dist < 190) {
      desiredAngle = targetAngle + (Math.PI / 2) * e.strafeDir;
    } else if (e.type === "mortar" && dist < 290) {
      desiredAngle = targetAngle + Math.PI * 0.65 * e.strafeDir;
    }

    const diff = Math.atan2(Math.sin(desiredAngle - e.angle), Math.cos(desiredAngle - e.angle));
    e.angle += Math.sign(diff) * Math.min(Math.abs(diff), 2.2 * dt);

    e.x += Math.cos(e.angle) * e.speed * dt;
    e.y += Math.sin(e.angle) * e.speed * dt;

    e.x = Math.max(-45, Math.min(WORLD.width + 45, e.x));
    e.y = Math.max(-45, Math.min(WORLD.height + 45, e.y));

    if (e.type === "fireship" && dist < e.radius + p.radius + 6) {
      damagePlayer(e.dmg);
      spawnBurst(e.x, e.y, "#fb923c", 20, 160);
      playSound("hit");
      state.enemies.splice(i, 1);
      continue;
    }

    e.fireTimer -= dt;
    if (e.fireTimer <= 0 && dist < 560 && e.type !== "fireship") {
      e.fireTimer = e.fireRate;
      const spreadList = e.type === "flagship" ? [-0.22, 0, 0.22] : [0];
      spreadList.forEach((spread) => {
        const a = targetAngle + spread;
        state.projectiles.push({
          owner: "enemy",
          x: e.x + Math.cos(a) * e.radius,
          y: e.y + Math.sin(a) * e.radius,
          vx: Math.cos(a) * e.projSpeed,
          vy: Math.sin(a) * e.projSpeed,
          radius: e.type === "mortar" || e.type === "flagship" ? 7 : 5,
          dmg: e.dmg,
          life: 2.3,
        });
      });
    }
  }
}

// 25. Apply damage to the player's Solenoid Galleon and handle defeat
function damagePlayer(amount) {
  const p = state.player;
  if (p.invulnTimer > 0 || state.mode !== "playing") return;
  p.hp = Math.max(0, p.hp - amount);
  p.invulnTimer = 0.25;
  spawnBurst(p.x, p.y, "#ff6b6b", 8, 90);
  playSound("hit");

  if (p.hp <= 0) {
    state.mode = "gameover";
    const cfg = PHASES[state.phaseIndex];
    dom.gameoverStats.textContent = `Reached Round ${cfg.round}, Phase ${cfg.phase} • Score: ${state.score.toLocaleString()}`;
    dom.gameoverScreen.classList.remove("hidden");
  }
}

function handleEnemySunk(index) {
  const e = state.enemies[index];
  state.score += e.score;
  state.shipsSunk++;
  spawnBurst(e.x, e.y, "#38bdf8", 18, 145);
  if (Math.random() < 0.3) {
    state.pickups.push({ x: e.x, y: e.y, kind: Math.random() < 0.68 ? "repair" : "charge", life: 14 });
  }
  state.enemies.splice(index, 1);
}

// 26. Update rail-bolts, hit detection, reef blocks, and enemy sinking
function updateProjectiles(dt) {
  const p = state.player;
  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const b = state.projectiles[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.life -= dt;

    if (b.life <= 0 || b.x < -30 || b.x > WORLD.width + 30 || b.y < -30 || b.y > WORLD.height + 30) {
      state.projectiles.splice(i, 1);
      continue;
    }

    const hitReef = state.reefs.some((r) => Math.hypot(b.x - r.x, b.y - r.y) < r.r);
    if (hitReef) {
      spawnBurst(b.x, b.y, "#93c5fd", 5, 65);
      state.projectiles.splice(i, 1);
      continue;
    }

    if (b.owner === "player") {
      let consumed = false;
      for (let j = state.enemies.length - 1; j >= 0; j--) {
        const e = state.enemies[j];
        if (Math.hypot(b.x - e.x, b.y - e.y) < b.radius + e.radius) {
          e.hp -= b.dmg;
          state.shotsHit++;
          consumed = true;
          spawnBurst(b.x, b.y, "#4fd1ff", 6, 85);
          playSound("hit");
          if (e.hp <= 0) handleEnemySunk(j);
          break;
        }
      }
      if (consumed) state.projectiles.splice(i, 1);
    } else if (Math.hypot(b.x - p.x, b.y - p.y) < b.radius + p.radius) {
      damagePlayer(b.dmg);
      state.projectiles.splice(i, 1);
    }
  }
}

// 27. Magnetically attract nearby pickups, update EMP waves, and advance phases
function updateWorldAndProgression(dt) {
  const p = state.player;

  for (let i = state.pickups.length - 1; i >= 0; i--) {
    const item = state.pickups[i];
    item.life -= dt;
    if (item.life <= 0) {
      state.pickups.splice(i, 1);
      continue;
    }
    const dx = p.x - item.x;
    const dy = p.y - item.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 145 && dist > 1) {
      item.x += (dx / dist) * 165 * dt;
      item.y += (dy / dist) * 165 * dt;
    }
    if (dist < p.radius + 16) {
      if (item.kind === "repair") {
        p.hp = Math.min(p.maxHp, p.hp + 25);
      } else {
        p.broadsideCharge = 100;
      }
      playSound("pickup");
      spawnBurst(item.x, item.y, "#4ade80", 10, 75);
      state.pickups.splice(i, 1);
    }
  }

  for (let i = state.pulseWaves.length - 1; i >= 0; i--) {
    const w = state.pulseWaves[i];
    w.life -= dt;
    const progress = 1 - Math.max(0, w.life / w.maxLife);
    w.radius = 18 + (w.maxRadius - 18) * progress;
    if (w.life <= 0) state.pulseWaves.splice(i, 1);
  }

  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.life -= dt;
    if (pt.life <= 0) state.particles.splice(i, 1);
  }

  if (state.bannerTimer > 0) {
    state.bannerTimer -= dt;
    if (state.bannerTimer <= 0) dom.banner.classList.add("hidden");
  }

  const currentTheme = ROUND_THEMES[PHASES[state.phaseIndex].round];
  if (currentTheme.rain) {
    state.raindrops.forEach((r) => {
      r.x -= r.speed * 0.25 * dt;
      r.y += r.speed * dt;
      if (r.y > WORLD.height) {
        r.y = -20;
        r.x = Math.random() * (WORLD.width + 120);
      }
    });
    if (Math.random() < 0.004) state.lightningAlpha = 0.35;
  }
  state.lightningAlpha = Math.max(0, state.lightningAlpha - dt * 1.4);

  if (state.enemies.length === 0) {
    state.phaseClearDelay += dt;
    if (state.phaseClearDelay >= 1.1) {
      const cfg = PHASES[state.phaseIndex];
      if (state.phaseIndex === PHASES.length - 1) {
        triggerVictory();
      } else if (cfg.phase % 4 === 0) {
        showRoundUpgrade(cfg.round);
      } else {
        startPhase(state.phaseIndex + 1);
      }
    }
  }
}

// 28. Render ionized ocean waves, reefs, EMP shockwaves, ships, and storm effects
function render() {
  const cfg = PHASES[state.phaseIndex];
  const theme = ROUND_THEMES[cfg.round];

  const grad = ctx.createLinearGradient(0, 0, 0, WORLD.height);
  grad.addColorStop(0, theme.waterTop);
  grad.addColorStop(1, theme.waterBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WORLD.width, WORLD.height);

  ctx.strokeStyle = "rgba(79, 209, 255, 0.08)";
  ctx.lineWidth = 2;
  for (let y = 24; y < WORLD.height; y += 44) {
    ctx.beginPath();
    for (let x = 0; x <= WORLD.width; x += 40) {
      const waveY = y + Math.sin(x * 0.02 + state.waveOffset + y * 0.05) * 4;
      if (x === 0) ctx.moveTo(x, waveY);
      else ctx.lineTo(x, waveY);
    }
    ctx.stroke();
  }

  state.reefs.forEach((reef) => {
    ctx.save();
    ctx.translate(reef.x, reef.y);
    ctx.fillStyle = "rgba(79, 209, 255, 0.16)";
    ctx.beginPath();
    ctx.arc(0, 0, reef.r + 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#3f4c5e";
    ctx.strokeStyle = "#7dd3fc";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      const rad = reef.r * (0.85 + 0.22 * Math.sin(a * 3 + reef.seed));
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  state.pulseWaves.forEach((w) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, w.life / w.maxLife);
    ctx.strokeStyle = "#4fd1ff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });

  state.pickups.forEach((item) => {
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.fillStyle = item.kind === "repair" ? "#22c55e" : "#0ea5e9";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.fillRect(-10, -10, 20, 20);
    ctx.strokeRect(-10, -10, 20, 20);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.kind === "repair" ? "+" : "⚡", 0, 1);
    ctx.restore();
  });

  state.particles.forEach((pt) => {
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  state.enemies.forEach((e) => drawShip(e, false));
  if (state.player) drawShip(state.player, true);

  state.projectiles.forEach((b) => {
    ctx.save();
    ctx.fillStyle = b.owner === "player" ? "#4fd1ff" : "#fb7185";
    ctx.shadowColor = b.owner === "player" ? "#4fd1ff" : "#fb7185";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  if (theme.rain) {
    ctx.strokeStyle = "rgba(165, 225, 255, 0.36)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    state.raindrops.forEach((r) => {
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - r.len * 0.25, r.y + r.len);
    });
    ctx.stroke();
  }

  if (state.lightningAlpha > 0) {
    ctx.fillStyle = `rgba(190, 238, 255, ${state.lightningAlpha})`;
    ctx.fillRect(0, 0, WORLD.width, WORLD.height);
  }
}

function drawShip(ship, isPlayer) {
  ctx.save();
  ctx.translate(ship.x, ship.y);
  ctx.rotate(ship.angle);

  const r = ship.radius;
  ctx.fillStyle = isPlayer ? "#263b54" : ship.color;
  ctx.strokeStyle = isPlayer ? "#4fd1ff" : ship.trim;
  ctx.lineWidth = 2.2;

  ctx.beginPath();
  ctx.moveTo(r * 1.28, 0);
  ctx.quadraticCurveTo(r * 0.5, r * 0.72, -r * 0.95, r * 0.58);
  ctx.lineTo(-r * 1.05, -r * 0.58);
  ctx.quadraticCurveTo(r * 0.5, -r * 0.72, r * 1.28, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (isPlayer) {
    ctx.strokeStyle = "#f09c42";
    ctx.lineWidth = 2.5;
    [-0.45, -0.15, 0.15].forEach((offset) => {
      ctx.beginPath();
      ctx.moveTo(r * offset, -r * 0.42);
      ctx.lineTo(r * offset, r * 0.42);
      ctx.stroke();
    });

    ctx.fillStyle = ship.broadsideCharge >= 100 ? "#4fd1ff" : "#1e6b8f";
    ctx.beginPath();
    ctx.arc(-r * 0.15, 0, r * 0.28, 0, Math.PI * 2);
    ctx.fill();

    const aim = Math.atan2(state.mouse.y - ship.y, state.mouse.x - ship.x) - ship.angle;
    ctx.rotate(aim);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, -3.5, r * 1.05, 7);
    ctx.fillStyle = "#4fd1ff";
    ctx.fillRect(r * 0.4, -1.5, r * 0.65, 3);
  } else {
    ctx.fillStyle = "#d1d5db";
    ctx.beginPath();
    ctx.ellipse(r * 0.1, 0, r * 0.34, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  if (!isPlayer && ship.hp < ship.maxHp) {
    const barW = ship.radius * 1.8;
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(ship.x - barW / 2, ship.y - ship.radius - 12, barW, 5);
    ctx.fillStyle = ship.type === "flagship" ? "#4fd1ff" : "#ef4444";
    ctx.fillRect(ship.x - barW / 2, ship.y - ship.radius - 12, barW * (ship.hp / ship.maxHp), 5);
  }
}

// 29. Synchronize HUD counters and solenoid energy meters with live game state
function updateHud() {
  if (!state.player) return;
  const cfg = PHASES[state.phaseIndex];
  const p = state.player;
  const hpPct = Math.max(0, Math.round((p.hp / p.maxHp) * 100));

  dom.round.textContent = `${cfg.round} / 5`;
  dom.phase.textContent = `${cfg.phase} / 20`;
  dom.zoneName.textContent = ROUND_THEMES[cfg.round].name;
  dom.phaseBar.style.width = `${(cfg.phase / PHASES.length) * 100}%`;
  dom.hpText.textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
  dom.hpBar.style.width = `${hpPct}%`;
  dom.hpBar.style.background = hpPct > 50 ? "#38d380" : hpPct > 25 ? "#f0a83a" : "#e45151";
  dom.broadsideBar.style.width = `${Math.round(p.broadsideCharge)}%`;
  dom.score.textContent = state.score.toLocaleString();
}

// 30. Main requestAnimationFrame loop and user input event listeners
function gameLoop(timestamp) {
  const dt = Math.min(0.05, (timestamp - state.lastTime) / 1000 || 0.016);
  state.lastTime = timestamp;
  state.waveOffset += dt * 1.8;

  if (state.mode === "playing") {
    updatePlayer(dt);
    updateEnemies(dt);
    updateProjectiles(dt);
    updateWorldAndProgression(dt);
    updateHud();
  }
  render();
  requestAnimationFrame(gameLoop);
}

window.addEventListener("keydown", (e) => {
  state.keys[e.code] = true;
  if ((e.code === "KeyP" || e.code === "Escape") && (state.mode === "playing" || state.mode === "paused")) {
    togglePause();
  }
  if (e.code === "KeyE" && state.mode === "playing") {
    fireBroadside();
  }
});

window.addEventListener("keyup", (e) => {
  state.keys[e.code] = false;
});

canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  state.mouse.x = ((e.clientX - rect.left) / rect.width) * WORLD.width;
  state.mouse.y = ((e.clientY - rect.top) / rect.height) * WORLD.height;
});

canvas.addEventListener("mousedown", (e) => {
  if (e.button === 0) state.mouse.down = true;
  if (e.button === 2 && state.mode === "playing") fireBroadside();
});

window.addEventListener("mouseup", (e) => {
  if (e.button === 0) state.mouse.down = false;
});

canvas.addEventListener("contextmenu", (e) => e.preventDefault());

dom.btnStart.addEventListener("click", startNewGame);
dom.btnResume.addEventListener("click", togglePause);
dom.btnPause.addEventListener("click", togglePause);
dom.btnRestartPause.addEventListener("click", startNewGame);
dom.btnRetryRound.addEventListener("click", retryCurrentRound);
dom.btnRestartOver.addEventListener("click", startNewGame);
dom.btnPlayAgain.addEventListener("click", startNewGame);
dom.btnSound.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  dom.btnSound.textContent = state.soundEnabled ? "🔊" : "🔇";
});

state.player = createPlayer();
state.reefs = generateReefs(ROUND_THEMES[1].reefs);
initRain();
updateHud();
requestAnimationFrame(gameLoop);

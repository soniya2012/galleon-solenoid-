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

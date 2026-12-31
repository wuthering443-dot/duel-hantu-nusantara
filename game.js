"use strict";

/* ============================================================================
   1. KONFIGURASI KESEIMBANGAN TERPUSAT (GAME_CONFIG)
   Ubah seluruh nilai darah, kecepatan, waktu, jangkauan, dan kerusakan di sini.
   ============================================================================ */
const GAME_CONFIG = {
  canvas: {
    width: 1280,
    height: 720,
    groundY: 610,
    leftBound: 76,
    rightBound: 1204,
  },

  physics: {
    gravity: 2300,
    maxFallSpeed: 1250,
    airControlFactor: 0.78,
    groundFriction: 0.8,
    pushSeparationSpeed: 540,
  },

  match: {
    roundDuration: 99,         // Batas waktu ronde (detik)
    introDuration: 1.75,       // Jeda gong & pengumuman ronde
    koDuration: 2.0,           // Jeda dramatis saat KO / waktu habis
    koTimeScale: 0.32,         // Perlambatan dramatis momen KO
    comboWindow: 1.25,         // Jendela waktu lanjutan kombo (detik)
    inputBufferTime: 0.14,     // Buffer tombol agar kombo terasa responsif
    blockDamageMultiplier: 0.18,
    blockKnockbackMultiplier: 0.42,
    blockEnergyGain: 14,       // Tenaga yang didapat Jawara saat menangkis
    hitTakenEnergyGain: 11,    // Tenaga yang didapat Jawara saat terkena pukul
    superFlashDuration: 0.24,  // Jeda kilat dramatis Tebasan Keris
  },

  player: {
    id: "jawara",
    name: "JAWARA",
    subtitle: "Pendekar Silat",
    maxHp: 120,
    maxEnergy: 100,
    moveSpeed: 385,
    jumpVelocity: -900,
    knockbackResistance: 1.0,
    hurtbox: { width: 62, height: 156 },
    spawnX: 320,
    attacks: {
      punch: {
        name: "Pukulan Cepat",
        damage: 9,
        startup: 0.075,
        active: 0.10,
        recovery: 0.14,
        knockbackX: 195,
        knockbackY: -85,
        hitstun: 0.25,
        blockstun: 0.14,
        hitstop: 0.055,
        energyGain: 15,
        shake: 4,
        hitbox: { offsetX: 28, offsetY: -128, width: 88, height: 42 },
      },
      kick: {
        name: "Tendangan Kuat",
        damage: 17,
        startup: 0.14,
        active: 0.13,
        recovery: 0.24,
        knockbackX: 370,
        knockbackY: -225,
        hitstun: 0.38,
        blockstun: 0.22,
        hitstop: 0.095,
        energyGain: 24,
        shake: 8,
        hitbox: { offsetX: 24, offsetY: -102, width: 114, height: 56 },
      },
      special: {
        name: "Tebasan Keris",
        damage: 36,
        startup: 0.17,
        active: 0.18,
        recovery: 0.34,
        knockbackX: 540,
        knockbackY: -340,
        hitstun: 0.56,
        blockstun: 0.30,
        hitstop: 0.145,
        energyCost: 100,
        shake: 14,
        hitbox: { offsetX: 18, offsetY: -166, width: 196, height: 150 },
        wave: {
          speed: 780,
          width: 78,
          height: 126,
          life: 0.62,
          offsetY: -96,
        },
      },
    },
  },

  stages: [
    {
      id: "pocong",
      stageNumber: 1,
      name: "POCONG",
      subtitle: "Roh Kain Kafan",
      arenaNote: "TAHAP 1 — PEKARANGAN JOGLO",
      victoryText: "Pocong kembali tenang di bawah cahaya purnama. Bersiaplah menghadapi hantu berikutnya!",
      defeatText: "Lompatan dan gelombang kain kafan Pocong terlalu lincah. Tangkis dengan [S] lalu balas!",
      maxHp: 110,
      moveSpeed: 235,
      jumpVelocity: -520,
      hopInterval: 0.58,
      hopSpeedX: 260,
      hoverHeight: 0,
      hoverAmp: 0,
      hoverFreq: 0,
      knockbackResistance: 1.0,
      hurtbox: { width: 54, height: 154 },
      spawnX: 960,
      ai: {
        thinkInterval: 0.34,
        attackCooldown: 0.98,
        preferredRange: 175,
        waveMinRange: 205,
        aggression: 0.72,
        blockChance: 0.14,
      },
      attacks: {
        headbutt: {
          name: "Tubrukan Kepala",
          damage: 14,
          startup: 0.24,
          active: 0.19,
          recovery: 0.34,
          lungeSpeed: 490,
          knockbackX: 345,
          knockbackY: -185,
          hitstun: 0.34,
          blockstun: 0.18,
          hitstop: 0.085,
          shake: 8,
          hitbox: { offsetX: 18, offsetY: -140, width: 96, height: 76 },
        },
        shroudWave: {
          name: "Gelombang Kain Kafan",
          damage: 13,
          startup: 0.33,
          active: 0.14,
          recovery: 0.42,
          knockbackX: 270,
          knockbackY: -140,
          hitstun: 0.30,
          blockstun: 0.17,
          hitstop: 0.075,
          shake: 6,
          projectile: {
            speed: 470,
            width: 82,
            height: 54,
            life: 1.55,
            offsetY: -36,
          },
        },
      },
    },
    {
      id: "kuntilanak",
      stageNumber: 2,
      name: "KUNTILANAK",
      subtitle: "Arwah Pohon Kamboja",
      arenaNote: "TAHAP 2 — KABUT KAMBOJA",
      victoryText: "Lengkingan Kuntilanak mereda di balik kabut malam. Sosok raksasa menanti di tahap terakhir!",
      defeatText: "Kuntilanak menjaga jarak dan melepaskan gelombang suara. Lompat [W] atau tangkis [S] untuk mendekat!",
      maxHp: 125,
      moveSpeed: 315,
      jumpVelocity: 0,
      hoverHeight: 56,
      hoverAmp: 14,
      hoverFreq: 3.1,
      retreatSpeed: 500,
      retreatDuration: 0.32,
      knockbackResistance: 0.95,
      hurtbox: { width: 58, height: 150 },
      spawnX: 960,
      ai: {
        thinkInterval: 0.28,
        attackCooldown: 0.94,
        preferredRange: 345,
        retreatRange: 195,
        retreatCooldown: 1.75,
        aggression: 0.74,
        blockChance: 0.12,
      },
      attacks: {
        clawSwipe: {
          name: "Cakar Bayangan",
          damage: 13,
          startup: 0.20,
          active: 0.14,
          recovery: 0.32,
          knockbackX: 330,
          knockbackY: -170,
          hitstun: 0.30,
          blockstun: 0.16,
          hitstop: 0.075,
          shake: 7,
          hitbox: { offsetX: 22, offsetY: -124, width: 98, height: 74 },
        },
        sonicScream: {
          name: "Gelombang Suara",
          damage: 16,
          startup: 0.40,
          active: 0.16,
          recovery: 0.48,
          knockbackX: 350,
          knockbackY: -195,
          hitstun: 0.36,
          blockstun: 0.20,
          hitstop: 0.09,
          shake: 9,
          projectile: {
            speed: 555,
            width: 72,
            height: 68,
            life: 1.85,
            offsetY: -70,
          },
        },
      },
    },
    {
      id: "genderuwo",
      stageNumber: 3,
      name: "GENDERUWO",
      subtitle: "Raksasa Penunggu Joglo",
      arenaNote: "TAHAP 3 — PUNCAK MALAM PURNAMA",
      victoryText: "Luar biasa! Ketiga hantu Nusantara telah ditaklukkan. Pekarangan Joglo kembali damai!",
      defeatText: "Hantam tanah Genderuwo sangat mematikan di jarak dekat. Baca gerakannya, tangkis [S], lalu balas saat ia pulih!",
      maxHp: 175,
      moveSpeed: 172,
      jumpVelocity: 0,
      stepInterval: 0.56,
      hoverHeight: 0,
      hoverAmp: 0,
      hoverFreq: 0,
      knockbackResistance: 0.55,
      hurtbox: { width: 92, height: 194 },
      spawnX: 960,
      ai: {
        thinkInterval: 0.38,
        attackCooldown: 1.18,
        preferredRange: 150,
        slamRange: 205,
        aggression: 0.78,
        blockChance: 0.18,
      },
      attacks: {
        heavySwipe: {
          name: "Hantaman Lengan",
          damage: 18,
          startup: 0.33,
          active: 0.16,
          recovery: 0.44,
          knockbackX: 410,
          knockbackY: -210,
          hitstun: 0.40,
          blockstun: 0.22,
          hitstop: 0.11,
          shake: 11,
          hitbox: { offsetX: 34, offsetY: -162, width: 126, height: 96 },
        },
        groundSlam: {
          name: "Hantam Tanah",
          damage: 28,
          startup: 0.50,
          active: 0.22,
          recovery: 0.58,
          knockbackX: 500,
          knockbackY: -360,
          hitstun: 0.52,
          blockstun: 0.28,
          hitstop: 0.145,
          shake: 17,
          hitbox: { offsetX: -12, offsetY: -102, width: 214, height: 106 },
        },
      },
    },
  ],
};

/* ============================================================================
   2. SISTEM AUDIO PROSEDURAL (WEB AUDIO API)
   ============================================================================ */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.noiseBuffer = null;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  createNoiseBuffer(ctx) {
    const length = ctx.sampleRate * 1.2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playUiClick() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.055);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  // Gong gamelan pembuka ronde dengan efek ombak (shimmer)
  playGong(deep = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const baseFreq = deep ? 74 : 96;
    const duration = deep ? 2.6 : 2.1;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.32, now + 0.03);
    master.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    // LFO ombak khas gong Nusantara
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(deep ? 2.8 : 3.6, now);
    lfoGain.gain.setValueAtTime(0.08, now);
    lfo.connect(lfoGain).connect(master.gain);
    lfo.start(now);
    lfo.stop(now + duration);

    const partials = [
      { ratio: 1.0, type: "sine", amp: 0.65 },
      { ratio: 1.52, type: "triangle", amp: 0.30 },
      { ratio: 2.38, type: "sine", amp: 0.16 },
      { ratio: 3.17, type: "sine", amp: 0.09 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(baseFreq * p.ratio * 1.03, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * p.ratio * 0.96, now + duration);
      g.gain.setValueAtTime(p.amp, now);
      osc.connect(g).connect(master);
      osc.start(now);
      osc.stop(now + duration);
    });

    // Pukulan pemukul gong lembut
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.24, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    noise.connect(filter).connect(nGain).connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.16);

    master.connect(ctx.destination);
  }

  playJump() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(280, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + 0.12);
    filter.Q.value = 1.6;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.14);
  }

  playWhoosh(pitch = 520, duration = 0.12) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(pitch * 1.4, now);
    filter.frequency.exponentialRampToValueAtTime(pitch * 0.45, now + duration);
    filter.Q.value = 2.0;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  playHit(heavy = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = heavy ? 0.19 : 0.11;

    // Dentuman tubuh
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = heavy ? "triangle" : "sine";
    osc.frequency.setValueAtTime(heavy ? 185 : 230, now);
    osc.frequency.exponentialRampToValueAtTime(heavy ? 42 : 68, now + dur);
    oGain.gain.setValueAtTime(heavy ? 0.36 : 0.25, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(oGain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);

    // Letupan pukul
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(heavy ? 1200 : 1650, now);
    filter.Q.value = 1.2;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(heavy ? 0.28 : 0.18, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.11 : 0.07));
    noise.connect(filter).connect(nGain).connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.13);
  }

  playBlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [540, 815].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? "triangle" : "square";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.11);
      gain.gain.setValueAtTime(idx === 0 ? 0.17 : 0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    });
  }

  // Bunyi jurus khusus Tebasan Keris (desingan bilah + gema mistis)
  playKerisSpecial() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Desingan tajam keris terhunus
    const ring = ctx.createOscillator();
    const rGain = ctx.createGain();
    ring.type = "sine";
    ring.frequency.setValueAtTime(980, now);
    ring.frequency.exponentialRampToValueAtTime(2480, now + 0.18);
    ring.frequency.exponentialRampToValueAtTime(1420, now + 0.52);
    rGain.gain.setValueAtTime(0.001, now);
    rGain.gain.linearRampToValueAtTime(0.22, now + 0.05);
    rGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    ring.connect(rGain).connect(ctx.destination);
    ring.start(now);
    ring.stop(now + 0.6);

    // 2. Gema mistis pentatonik
    [440, 587.3, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + 0.04 * i);
      g.gain.setValueAtTime(0.10, now + 0.04 * i);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + 0.04 * i);
      osc.stop(now + 0.68);
    });

    // 3. Tebasan angin + dentuman tenaga
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2200, now + 0.08);
    filter.frequency.exponentialRampToValueAtTime(340, now + 0.45);
    filter.Q.value = 1.4;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.32, now + 0.08);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
    noise.connect(filter).connect(nGain).connect(ctx.destination);
    noise.start(now + 0.08);
    noise.stop(now + 0.48);

    const sub = ctx.createOscillator();
    const sGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(140, now + 0.08);
    sub.frequency.exponentialRampToValueAtTime(42, now + 0.48);
    sGain.gain.setValueAtTime(0.34, now + 0.08);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    sub.connect(sGain).connect(ctx.destination);
    sub.start(now + 0.08);
    sub.stop(now + 0.52);
  }

  playGhostEffect(kind) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === "kuntilanakScream") {
      const osc = ctx.createOscillator();
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.16);
      osc.frequency.exponentialRampToValueAtTime(490, now + 0.55);

      vib.frequency.setValueAtTime(18, now);
      vibGain.gain.setValueAtTime(28, now);
      vib.connect(vibGain).connect(osc.frequency);

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1100, now);
      filter.Q.value = 3.2;

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(now);
      vib.start(now);
      osc.stop(now + 0.6);
      vib.stop(now + 0.6);
    } else if (kind === "groundSlam") {
      const sub = ctx.createOscillator();
      const sGain = ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(105, now);
      sub.frequency.exponentialRampToValueAtTime(26, now + 0.48);
      sGain.gain.setValueAtTime(0.45, now);
      sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
      sub.connect(sGain).connect(ctx.destination);
      sub.start(now);
      sub.stop(now + 0.54);

      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(95, now + 0.42);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.36, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
      noise.connect(filter).connect(nGain).connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.46);
    } else if (kind === "shroudWave") {
      this.playWhoosh(360, 0.28);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(135, now + 0.28);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.32);
    } else if (kind === "heavyStep") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(72, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.11);
      g.gain.setValueAtTime(0.15, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    }
  }

  playVictory() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Nada pentatonik slendro bernuansa Nusantara
    const notes = [293.66, 329.63, 392.0, 440.0, 587.33];
    notes.forEach((freq, i) => {
      const t = now + i * 0.11;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.68);
    });
  }

  playDefeat() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [261.6, 220.0, 174.6, 130.8];
    notes.forEach((freq, i) => {
      const t = now + i * 0.16;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  }
}

/* ============================================================================
   3. UTILITAS GEOMETRI & PARTIKEL
   ============================================================================ */
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

class ParticleSystem {
  constructor() {
    this.particles = [];
    this.texts = [];
  }

  clear() {
    this.particles = [];
    this.texts = [];
  }

  spawnHitSparks(x, y, color, count = 14, speed = 340) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = speed * (0.45 + Math.random() * 0.75);
      this.particles.push({
        kind: "spark",
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 40,
        size: 3 + Math.random() * 4.5,
        life: 0.22 + Math.random() * 0.22,
        maxLife: 0.44,
        color,
        gravity: 420,
      });
    }
    this.particles.push({
      kind: "ring",
      x,
      y,
      vx: 0,
      vy: 0,
      size: 14,
      maxSize: 66,
      life: 0.22,
      maxLife: 0.22,
      color,
      gravity: 0,
    });
  }

  spawnBlockSparks(x, y) {
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI * 0.75 + Math.random() * Math.PI * 1.5;
      const spd = 160 + Math.random() * 220;
      this.particles.push({
        kind: "spark",
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        size: 2.5 + Math.random() * 3,
        life: 0.24,
        maxLife: 0.24,
        color: "#9ef4ff",
        gravity: 220,
      });
    }
    this.particles.push({
      kind: "ring",
      x,
      y,
      vx: 0,
      vy: 0,
      size: 16,
      maxSize: 54,
      life: 0.2,
      maxLife: 0.2,
      color: "#ffe49c",
      gravity: 0,
    });
  }

  spawnDust(x, y, count = 6, color = "rgba(182, 196, 214, 0.55)") {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        kind: "dust",
        x: x + (Math.random() - 0.5) * 34,
        y: y - Math.random() * 8,
        vx: (Math.random() - 0.5) * 140,
        vy: -30 - Math.random() * 85,
        size: 5 + Math.random() * 9,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        color,
        gravity: -20,
      });
    }
  }

  spawnSlamDebris(x, y) {
    for (let i = 0; i < 24; i++) {
      const dir = (Math.random() - 0.5) * 2;
      this.particles.push({
        kind: "debris",
        x: x + dir * 40,
        y: y - 4,
        vx: dir * (160 + Math.random() * 260),
        vy: -240 - Math.random() * 340,
        size: 4 + Math.random() * 7,
        life: 0.5 + Math.random() * 0.32,
        maxLife: 0.82,
        color: i % 3 === 0 ? "#ff7738" : "#564a46",
        gravity: 1100,
      });
    }
    this.particles.push({
      kind: "ring",
      x,
      y: y - 8,
      vx: 0,
      vy: 0,
      size: 24,
      maxSize: 185,
      life: 0.36,
      maxLife: 0.36,
      color: "#ff6b2b",
      gravity: 0,
    });
  }

  spawnKerisBurst(x, y, facing) {
    for (let i = 0; i < 26; i++) {
      const spread = (Math.random() - 0.5) * 1.1;
      const spd = 220 + Math.random() * 440;
      this.particles.push({
        kind: "spark",
        x: x + facing * (20 + Math.random() * 50),
        y: y - 85 + (Math.random() - 0.5) * 90,
        vx: Math.cos(spread) * facing * spd,
        vy: Math.sin(spread) * spd - 40,
        size: 3 + Math.random() * 5,
        life: 0.32 + Math.random() * 0.28,
        maxLife: 0.6,
        color: i % 2 === 0 ? "#ffe28a" : "#ff6b4a",
        gravity: 160,
      });
    }
  }

  spawnFloatingText(x, y, text, color = "#ffe59e") {
    // Hindari tumpang tindih teks mengambang di posisi berdekatan
    let adjustedY = y;
    for (const existing of this.texts) {
      if (Math.abs(existing.x - x) < 130 && Math.abs(existing.y - adjustedY) < 28) {
        adjustedY = existing.y - 28;
      }
    }
    this.texts.push({
      x,
      y: adjustedY,
      text,
      color,
      life: 0.78,
      maxLife: 0.78,
    });
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === "ring") {
        const t = 1 - p.life / p.maxLife;
        p.size = 16 + (p.maxSize - 16) * t;
      }
    }

    for (let i = this.texts.length - 1; i >= 0; i--) {
      const ft = this.texts[i];
      ft.life -= dt;
      ft.y -= 48 * dt;
      if (ft.life <= 0) this.texts.splice(i, 1);
    }
  }

  draw(ctx) {
    for (const p of this.particles) {
      const alpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.kind === "ring") {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3.5 * alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === "spark") {
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "dust") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1.2 - 0.4 * alpha), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "debris") {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }
      ctx.restore();
    }

    for (const ft of this.texts) {
      const alpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = "800 18px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
      ctx.fillText(ft.text, ft.x + 2, ft.y + 2);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }
}

/* ============================================================================
   4. LATAR MALAM NUSANTARA (RUMAH JOGLO, POHON KAMBOJA, KABUT, BULAN PURNAMA)
   ============================================================================ */
class NightScene {
  constructor() {
    this.stars = Array.from({ length: 68 }, () => ({
      x: Math.random() * 1280,
      y: 18 + Math.random() * 290,
      r: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      speed: 1.2 + Math.random() * 2.2,
    }));

    this.fireflies = Array.from({ length: 20 }, () => ({
      x: Math.random() * 1280,
      y: 350 + Math.random() * 240,
      vx: (Math.random() - 0.5) * 18,
      phase: Math.random() * Math.PI * 2,
    }));

    this.petals = Array.from({ length: 14 }, () => ({
      x: Math.random() * 1280,
      y: Math.random() * 610,
      vx: -14 - Math.random() * 18,
      vy: 16 + Math.random() * 22,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 2.4,
      size: 3.5 + Math.random() * 3,
    }));

    this.mistBack = Array.from({ length: 7 }, (_, i) => ({
      x: i * 240,
      y: 492 + (i % 2) * 22,
      rx: 220 + (i % 3) * 45,
      ry: 46 + (i % 2) * 14,
      speed: 14 + (i % 3) * 5,
    }));

    this.mistFront = Array.from({ length: 6 }, (_, i) => ({
      x: i * 270,
      y: 618 + (i % 2) * 16,
      rx: 250 + (i % 2) * 65,
      ry: 44 + (i % 3) * 10,
      speed: 26 + (i % 3) * 7,
    }));
  }

  update(dt) {
    for (const f of this.fireflies) {
      f.phase += dt * 2.4;
      f.x += (f.vx + Math.sin(f.phase * 0.7) * 12) * dt;
      f.y += Math.cos(f.phase) * 8 * dt;
      if (f.x < -20) f.x = 1300;
      if (f.x > 1300) f.x = -20;
    }

    for (const p of this.petals) {
      p.x += (p.vx + Math.sin(p.rot) * 10) * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;
      if (p.y > GAME_CONFIG.canvas.groundY + 12 || p.x < -30) {
        p.x = 120 + Math.random() * 1220;
        p.y = -15 - Math.random() * 80;
      }
    }

    for (const m of this.mistBack) {
      m.x += m.speed * dt;
      if (m.x - m.rx > 1340) m.x = -m.rx - 40;
    }

    for (const m of this.mistFront) {
      m.x -= m.speed * dt;
      if (m.x + m.rx < -60) m.x = 1340 + m.rx;
    }
  }

  drawBack(ctx, time, stageIndex) {
    const W = GAME_CONFIG.canvas.width;
    const H = GAME_CONFIG.canvas.height;
    const groundY = GAME_CONFIG.canvas.groundY;

    // 1. Langit malam bertingkat (sedikit berubah nuansa per tahap)
    const skyGradients = [
      ["#040712", "#0c142a", "#17243f", "#1e2e46"],
      ["#050612", "#11102a", "#20193d", "#272344"],
      ["#07050e", "#190d1b", "#291422", "#2d1c28"],
    ];
    const palette = skyGradients[stageIndex] || skyGradients[0];
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, palette[0]);
    sky.addColorStop(0.45, palette[1]);
    sky.addColorStop(0.82, palette[2]);
    sky.addColorStop(1, palette[3]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // 2. Bintang kelap-kelip
    for (const s of this.stars) {
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
      ctx.fillStyle = `rgba(235, 242, 255, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Bulan Purnama + halo pendar malam
    const moonX = 955;
    const moonY = 152;
    const moonR = 64;

    const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.4, moonX, moonY, moonR * 4.4);
    halo.addColorStop(0, stageIndex === 2 ? "rgba(255, 204, 148, 0.34)" : "rgba(236, 232, 198, 0.30)");
    halo.addColorStop(0.42, stageIndex === 2 ? "rgba(184, 96, 76, 0.12)" : "rgba(130, 168, 214, 0.11)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 4.4, 0, Math.PI * 2);
    ctx.fill();

    const moonGrad = ctx.createRadialGradient(moonX - 18, moonY - 16, 10, moonX, moonY, moonR);
    moonGrad.addColorStop(0, "#fffdf0");
    moonGrad.addColorStop(0.75, stageIndex === 2 ? "#f4d4a6" : "#ece6cc");
    moonGrad.addColorStop(1, stageIndex === 2 ? "#d9a678" : "#c9c4a8");
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();

    // Kawah bulan samar
    ctx.fillStyle = "rgba(148, 142, 118, 0.18)";
    ctx.beginPath();
    ctx.arc(moonX - 16, moonY - 8, 14, 0, Math.PI * 2);
    ctx.arc(moonX + 20, moonY + 14, 11, 0, Math.PI * 2);
    ctx.arc(moonX + 8, moonY - 24, 7, 0, Math.PI * 2);
    ctx.fill();

    // Awan tipis melintasi bulan
    const cloudOffset = ((time * 9) % 1560) - 200;
    ctx.fillStyle = "rgba(12, 18, 34, 0.34)";
    this.drawCloudRibbon(ctx, cloudOffset, 150, 260, 22);
    this.drawCloudRibbon(ctx, ((cloudOffset + 640) % 1560) - 200, 198, 220, 18);

    // 4. Perbukitan & siluet rumpun bambu kejauhan
    ctx.fillStyle = "#0b1222";
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.quadraticCurveTo(220, 445, 480, 485);
    ctx.quadraticCurveTo(790, 520, 1040, 452);
    ctx.quadraticCurveTo(1180, 430, 1280, 470);
    ctx.lineTo(1280, groundY);
    ctx.closePath();
    ctx.fill();

    // Siluet pagar pekarangan bata tradisional
    ctx.fillStyle = "#0d1322";
    ctx.fillRect(0, 535, W, 75);
    ctx.fillStyle = "#151f33";
    ctx.fillRect(0, 532, W, 5);
    for (let x = 40; x < W; x += 210) {
      ctx.fillStyle = "#0f1627";
      ctx.fillRect(x, 514, 24, 96);
      ctx.fillRect(x - 4, 510, 32, 7);
    }

    // 5. Rumah Joglo (siluet pendopo atap bertingkat khas Jawa)
    this.drawJogloHouse(ctx, 560, groundY - 22, time);

    // 6. Siluet Pohon Kamboja kiri & kanan yang bergoyang pelan
    this.drawKambojaTree(ctx, 98, groundY + 8, 1, time);
    this.drawKambojaTree(ctx, 1188, groundY + 8, -1, time + 1.7);

    // 7. Kabut belakang bergerak pelan
    this.drawMistLayer(ctx, this.mistBack, "rgba(155, 188, 214, 0.12)");

    // 8. Pekarangan / Tanah & Batu pijakan
    const groundGrad = ctx.createLinearGradient(0, groundY, 0, H);
    groundGrad.addColorStop(0, "#192230");
    groundGrad.addColorStop(0.22, "#111722");
    groundGrad.addColorStop(1, "#070a10");
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, groundY, W, H - groundY);

    // Garis pantulan cahaya bulan di tepi tanah
    const rimGrad = ctx.createLinearGradient(0, groundY, W, groundY);
    rimGrad.addColorStop(0, "rgba(150, 175, 210, 0.08)");
    rimGrad.addColorStop(0.5, "rgba(232, 210, 165, 0.25)");
    rimGrad.addColorStop(1, "rgba(150, 175, 210, 0.08)");
    ctx.fillStyle = rimGrad;
    ctx.fillRect(0, groundY - 2, W, 3);

    // Tekstur batu pijakan pekarangan
    ctx.fillStyle = "rgba(255, 240, 210, 0.045)";
    for (let i = 0; i < 11; i++) {
      const sx = 80 + i * 112;
      ctx.beginPath();
      ctx.ellipse(sx, groundY + 26 + (i % 2) * 16, 44, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawFront(ctx, time) {
    // Kelopak kamboja jatuh
    for (const p of this.petals) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = "rgba(244, 240, 224, 0.65)";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Kunang-kunang malam
    for (const f of this.fireflies) {
      const glow = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(f.phase * 1.8));
      ctx.save();
      ctx.globalAlpha = glow * 0.78;
      ctx.fillStyle = "#e8ff9c";
      ctx.shadowColor = "#d8ff72";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Kabut depan menyapu tipis dekat tanah
    this.drawMistLayer(ctx, this.mistFront, "rgba(176, 206, 228, 0.11)");

    // Vignette lembut agar fokus ke duel
    const vig = ctx.createRadialGradient(640, 360, 360, 640, 360, 780);
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(1, "rgba(2, 4, 10, 0.45)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 1280, 720);
  }

  drawCloudRibbon(ctx, x, y, w, h) {
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.55, h, 0, 0, Math.PI * 2);
    ctx.ellipse(x + w * 0.28, y - h * 0.35, w * 0.36, h * 0.85, 0, 0, Math.PI * 2);
    ctx.ellipse(x - w * 0.26, y + h * 0.2, w * 0.34, h * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawJogloHouse(ctx, cx, baseY, time) {
    ctx.save();
    ctx.translate(cx, baseY);

    // Pendaran hangat lampu teplok di serambi pendopo
    const flicker = 0.86 + 0.14 * Math.sin(time * 9.5) * Math.cos(time * 4.3);
    [-115, 115].forEach((lx) => {
      const lamp = ctx.createRadialGradient(lx, -78, 4, lx, -78, 95 * flicker);
      lamp.addColorStop(0, "rgba(255, 198, 92, 0.52)");
      lamp.addColorStop(0.35, "rgba(230, 130, 42, 0.18)");
      lamp.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = lamp;
      ctx.beginPath();
      ctx.arc(lx, -78, 95 * flicker, 0, Math.PI * 2);
      ctx.fill();
    });

    // Batur / pondasi undakan pendopo
    ctx.fillStyle = "#0b101d";
    ctx.fillRect(-238, -22, 476, 28);
    ctx.fillRect(-254, -10, 508, 16);

    // Dinding belakang & pintu kayu gebyok remang
    ctx.fillStyle = "#080c17";
    ctx.fillRect(-162, -130, 324, 108);

    // Celah cahaya jendela dalam rumah Joglo
    ctx.fillStyle = `rgba(244, 174, 76, ${(0.24 * flicker).toFixed(2)})`;
    ctx.fillRect(-18, -102, 36, 52);
    ctx.fillStyle = "#0a0e1a";
    ctx.fillRect(-2, -102, 4, 52);
    ctx.fillRect(-18, -78, 36, 3);

    // Pilar Soko Guru & tiang tepi
    ctx.fillStyle = "#0e1526";
    const pillars = [-212, -118, -46, 46, 118, 212];
    for (const px of pillars) {
      ctx.fillRect(px - 6, -134, 12, 112);
      ctx.fillRect(px - 10, -28, 20, 8);
    }

    // Atap bawah Joglo (Penanggap melengkung lebar)
    ctx.fillStyle = "#0a0f1c";
    ctx.beginPath();
    ctx.moveTo(-285, -124);
    ctx.quadraticCurveTo(-185, -152, -115, -196);
    ctx.lineTo(115, -196);
    ctx.quadraticCurveTo(185, -152, 285, -124);
    ctx.closePath();
    ctx.fill();

    // Atap atas Joglo (Brunjung menjulang curam khas Joglo)
    ctx.beginPath();
    ctx.moveTo(-125, -192);
    ctx.quadraticCurveTo(-58, -248, -22, -314);
    ctx.lineTo(22, -314);
    ctx.quadraticCurveTo(58, -248, 125, -192);
    ctx.closePath();
    ctx.fill();

    // Kemuncak / wuwungan mahkota atap Joglo
    ctx.fillStyle = "#162238";
    ctx.beginPath();
    ctx.moveTo(-28, -314);
    ctx.lineTo(0, -334);
    ctx.lineTo(28, -314);
    ctx.closePath();
    ctx.fill();

    // Garis kilau sinar bulan di tepi atap Joglo
    ctx.strokeStyle = "rgba(218, 224, 240, 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, -314);
    ctx.quadraticCurveTo(58, -248, 125, -192);
    ctx.quadraticCurveTo(192, -152, 285, -124);
    ctx.stroke();

    // Lampu gantung serambi
    [-115, 115].forEach((lx) => {
      ctx.strokeStyle = "#1b2438";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx, -132);
      ctx.lineTo(lx, -90);
      ctx.stroke();
      ctx.fillStyle = "#ffd982";
      ctx.beginPath();
      ctx.arc(lx, -84, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  drawKambojaTree(ctx, x, baseY, dir, time) {
    const sway = Math.sin(time * 1.15 + x) * 6;
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(dir, 1);

    ctx.strokeStyle = "#060911";
    ctx.fillStyle = "#060911";
    ctx.lineCap = "round";

    // Batang berliku khas pohon kamboja
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(18, -110, 42 + sway * 0.25, -225);
    ctx.stroke();

    // Cabang bercabang dua khas kamboja
    const branches = [
      { sx: 36, sy: -210, cx: 88, cy: -290, ex: 158 + sway, ey: -342, w: 12 },
      { sx: 32, sy: -195, cx: -25, cy: -278, ex: -62 + sway * 0.8, ey: -355, w: 11 },
      { sx: 105, sy: -295, cx: 148, cy: -345, ex: 205 + sway * 1.1, ey: -378, w: 7 },
      { sx: 84, sy: -278, cx: 138, cy: -264, ex: 196 + sway * 0.9, ey: -268, w: 7 },
      { sx: -16, sy: -278, cx: 28, cy: -350, ex: 74 + sway, ey: -404, w: 7 },
    ];

    for (const b of branches) {
      ctx.lineWidth = b.w;
      ctx.beginPath();
      ctx.moveTo(b.sx, b.sy);
      ctx.quadraticCurveTo(b.cx, b.cy, b.ex, b.ey);
      ctx.stroke();

      // Rumpun daun runcing kamboja di ujung cabang
      this.drawKambojaCluster(ctx, b.ex, b.ey, sway);
    }

    ctx.restore();
  }

  drawKambojaCluster(ctx, x, y, sway) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#080d18";
    for (let i = 0; i < 7; i++) {
      const ang = -Math.PI + (i / 6) * Math.PI * 1.45 + sway * 0.01;
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(26, 0, 28, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Kuntum bunga kamboja putih samar
    ctx.fillStyle = "rgba(242, 238, 214, 0.72)";
    ctx.beginPath();
    ctx.arc(6, -6, 4.2, 0, Math.PI * 2);
    ctx.arc(-8, -10, 3.6, 0, Math.PI * 2);
    ctx.arc(14, 2, 3.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawMistLayer(ctx, clouds, color) {
    for (const m of clouds) {
      const g = ctx.createRadialGradient(m.x, m.y, 10, m.x, m.y, m.rx);
      g.addColorStop(0, color);
      g.addColorStop(1, "rgba(155, 188, 214, 0)");
      ctx.save();
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(m.x, m.y, m.rx, m.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

/* ============================================================================
   5. PROYEKTIL (KAIN KAFAN, GELOMBANG SUARA, TEBASAN KERIS)
   ============================================================================ */
class Projectile {
  constructor(opts) {
    this.owner = opts.owner;
    this.kind = opts.kind; // "kerisWave" | "shroudWave" | "sonicScream"
    this.x = opts.x;
    this.y = opts.y;
    this.vx = opts.vx;
    this.vy = opts.vy || 0;
    this.width = opts.width;
    this.height = opts.height;
    this.facing = opts.facing;
    this.life = opts.life;
    this.maxLife = opts.life;
    this.damage = opts.damage;
    this.knockbackX = opts.knockbackX;
    this.knockbackY = opts.knockbackY;
    this.hitstun = opts.hitstun;
    this.blockstun = opts.blockstun;
    this.hitstop = opts.hitstop;
    this.shake = opts.shake;
    this.attackId = opts.attackId;
    this.active = true;
    this.age = 0;
  }

  getHitbox() {
    return {
      x: this.x - this.width * 0.5,
      y: this.y - this.height * 0.5,
      width: this.width,
      height: this.height,
    };
  }

  update(dt) {
    this.age += dt;
    this.life -= dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (this.life <= 0 || this.x < -120 || this.x > GAME_CONFIG.canvas.width + 120) {
      this.active = false;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(this.facing, 1);
    const fade = clamp(this.life / Math.min(0.22, this.maxLife), 0, 1);
    ctx.globalAlpha = fade;

    if (this.kind === "kerisWave") {
      // Sabit gelombang energi Tebasan Keris berkilau emas-merah
      ctx.shadowColor = "#ffaa3b";
      ctx.shadowBlur = 22;
      const g = ctx.createLinearGradient(-30, 0, 38, 0);
      g.addColorStop(0, "rgba(255, 84, 48, 0.15)");
      g.addColorStop(0.55, "rgba(255, 194, 74, 0.92)");
      g.addColorStop(1, "#fff8d6");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-24, -62);
      ctx.quadraticCurveTo(44, -22, 36, 0);
      ctx.quadraticCurveTo(44, 22, -24, 62);
      ctx.quadraticCurveTo(14, 18, 6, 0);
      ctx.quadraticCurveTo(14, -18, -24, -62);
      ctx.closePath();
      ctx.fill();
    } else if (this.kind === "shroudWave") {
      // Gelombang kain kafan merayap di tanah
      ctx.shadowColor = "#7cf6ff";
      ctx.shadowBlur = 16;
      const wave = Math.sin(this.age * 22) * 6;
      const g = ctx.createLinearGradient(-40, 0, 42, 0);
      g.addColorStop(0, "rgba(124, 246, 255, 0.08)");
      g.addColorStop(0.65, "rgba(214, 238, 242, 0.85)");
      g.addColorStop(1, "#ffffff");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-42, 24);
      ctx.quadraticCurveTo(-10, -24 + wave, 18, -22 - wave);
      ctx.quadraticCurveTo(42, -6, 38, 24);
      ctx.closePath();
      ctx.fill();

      // Pita kain bergetar
      ctx.strokeStyle = "#9ffbff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-36, 10);
      ctx.quadraticCurveTo(0, -14 + wave, 34, 4);
      ctx.stroke();
    } else if (this.kind === "sonicScream") {
      // Cincin gelombang suara Kuntilanak
      ctx.shadowColor = "#d94cff";
      ctx.shadowBlur = 18;
      for (let i = 0; i < 3; i++) {
        const offset = (i - 1) * 16;
        const radius = 26 + i * 9 + Math.sin(this.age * 24 + i) * 4;
        ctx.strokeStyle = i === 2 ? "#ffd4f8" : i === 1 ? "#ea5eff" : "#ff4575";
        ctx.lineWidth = 4.5 - i * 0.8;
        ctx.beginPath();
        ctx.arc(offset, 0, radius, -Math.PI * 0.42, Math.PI * 0.42);
        ctx.stroke();
      }
    }

    ctx.restore();
  }
}

/* ============================================================================
   6. ENTITAS PETARUNG (PEMISAHAN HURTBOX, HITBOX, ANIMASI, & AI)
   ============================================================================ */
class Fighter {
  constructor(config, isPlayer) {
    this.cfg = config;
    this.isPlayer = isPlayer;
    this.id = config.id;
    this.reset();
  }

  reset() {
    this.x = this.cfg.spawnX;
    this.baseHover = this.cfg.hoverHeight || 0;
    this.y = GAME_CONFIG.canvas.groundY - this.baseHover;
    this.vx = 0;
    this.vy = 0;
    this.facing = this.isPlayer ? 1 : -1;

    this.maxHp = this.cfg.maxHp;
    this.hp = this.maxHp;
    this.maxEnergy = this.cfg.maxEnergy || 100;
    this.energy = 0;

    this.state = "idle"; // idle | walk | jump | block | attack | hit | ko | victory | retreat
    this.stateTime = 0;
    this.animTime = 0;

    this.currentAttack = null;
    this.currentAttackKey = null;
    this.attackId = 0;
    this.attackHasHit = false;
    this.projectileSpawned = false;
    this.slamTriggered = false;

    this.stunTimer = 0;
    this.flashTimer = 0;
    this.hitShakeOffset = 0;

    // Timer khusus gerakan tiap karakter
    this.hopCooldown = 0.25;
    this.stepTimer = 0;
    this.retreatTimer = 0;
    this.retreatCooldown = 0;

    // Buffer input (pemain) & AI (hantu)
    this.bufferedAction = null;
    this.bufferTimer = 0;

    this.aiThinkTimer = 0.25;
    this.aiAttackCooldown = 0.65;
    this.aiMoveDir = 0;
    this.aiBlocking = false;
  }

  isGrounded() {
    return this.y >= GAME_CONFIG.canvas.groundY - this.baseHover - 1;
  }

  // Area tubuh (Hurtbox) terpisah dari area serangan
  getHurtbox() {
    const w = this.cfg.hurtbox.width;
    const h = this.cfg.hurtbox.height;
    return {
      x: this.x - w * 0.5,
      y: this.y - h,
      width: w,
      height: h,
    };
  }

  // Area serangan aktif (Hitbox) — hanya aktif selama fase 'active' serangan jarak dekat
  getActiveHitbox() {
    if (this.state !== "attack" || !this.currentAttack || !this.currentAttack.hitbox) {
      return null;
    }
    const atk = this.currentAttack;
    if (this.stateTime < atk.startup || this.stateTime > atk.startup + atk.active) {
      return null;
    }
    const hb = atk.hitbox;
    const x =
      this.facing === 1
        ? this.x + hb.offsetX
        : this.x - hb.offsetX - hb.width;
    return {
      x,
      y: this.y + hb.offsetY,
      width: hb.width,
      height: hb.height,
    };
  }

  canCancelInto(actionKey) {
    if (this.state !== "attack" || !this.attackHasHit || !this.currentAttack) return false;
    const atk = this.currentAttack;
    const pastActiveStart = this.stateTime >= atk.startup + 0.03;
    if (!pastActiveStart) return false;
    if (this.currentAttackKey === "punch" && (actionKey === "kick" || actionKey === "special")) {
      return true;
    }
    if (this.currentAttackKey === "kick" && actionKey === "special") {
      return true;
    }
    return false;
  }

  startAttack(attackKey, game) {
    const atk = this.cfg.attacks[attackKey];
    if (!atk) return false;

    if (attackKey === "special") {
      if (this.energy < atk.energyCost) {
        game.triggerMeterNotReady();
        return false;
      }
      this.energy = 0;
      game.triggerSuperFlash(this);
      game.sound.playKerisSpecial();
      game.particles.spawnKerisBurst(this.x, this.y, this.facing);
      game.particles.spawnFloatingText(this.x, this.y - 178, "TEBASAN KERIS!", "#ffe382");
    } else if (this.isPlayer) {
      game.sound.playWhoosh(attackKey === "punch" ? 720 : 420, attackKey === "punch" ? 0.09 : 0.14);
    } else if (attackKey === "headbutt") {
      game.sound.playWhoosh(380, 0.18);
    } else if (attackKey === "clawSwipe" || attackKey === "heavySwipe") {
      game.sound.playWhoosh(attackKey === "heavySwipe" ? 260 : 520, 0.16);
    }

    this.state = "attack";
    this.stateTime = 0;
    this.currentAttack = atk;
    this.currentAttackKey = attackKey;
    this.attackId = ++game.nextAttackId;
    this.attackHasHit = false;
    this.projectileSpawned = false;
    this.slamTriggered = false;

    if (this.isGrounded() && attackKey !== "headbutt") {
      this.vx *= 0.25;
    }
    return true;
  }

  takeHit(hitInfo, attacker, game) {
    if (this.state === "ko") return;

    // Cek apakah petarung sedang menangkis (S)
    const isBlocking = this.state === "block" && this.isGrounded();
    const res = this.cfg.knockbackResistance || 1.0;

    if (isBlocking) {
      const chip = Math.max(1, Math.round(hitInfo.damage * GAME_CONFIG.match.blockDamageMultiplier));
      this.hp = Math.max(1, this.hp - chip);
      this.stunTimer = hitInfo.blockstun || 0.16;
      this.vx = attacker.facing * hitInfo.knockbackX * GAME_CONFIG.match.blockKnockbackMultiplier * res;
      this.flashTimer = 0.08;
      if (this.isPlayer) {
        this.energy = clamp(this.energy + GAME_CONFIG.match.blockEnergyGain, 0, this.maxEnergy);
      }
      game.sound.playBlock();
      game.particles.spawnBlockSparks(this.x - attacker.facing * 26, this.y - 96);
      game.particles.spawnFloatingText(this.x, this.y - 166, "TANGKIS!", "#9bf4ff");
      game.addHitstop(hitInfo.hitstop * 0.55);
      game.addCameraShake(hitInfo.shake * 0.45);
      return;
    }

    // Serangan mendarat penuh
    this.hp = Math.max(0, this.hp - hitInfo.damage);
    this.flashTimer = 0.14;
    this.currentAttack = null;
    this.currentAttackKey = null;

    if (this.isPlayer) {
      this.energy = clamp(this.energy + GAME_CONFIG.match.hitTakenEnergyGain, 0, this.maxEnergy);
      game.resetPlayerCombo();
    } else {
      game.registerPlayerHit(hitInfo.energyGain || 0);
    }

    const heavy = hitInfo.damage >= 16;
    game.sound.playHit(heavy);
    const sparkColor =
      hitInfo.kind === "special"
        ? "#ffd86b"
        : attacker.isPlayer
        ? "#ffbc58"
        : "#ff5c7a";
    game.particles.spawnHitSparks(
      (this.x + attacker.x) * 0.5 + (this.x - attacker.x) * 0.2,
      this.y - this.cfg.hurtbox.height * 0.58,
      sparkColor,
      heavy ? 18 : 12,
      heavy ? 400 : 300
    );
    game.addHitstop(hitInfo.hitstop);
    game.addCameraShake(hitInfo.shake);

    if (this.hp <= 0) {
      this.state = "ko";
      this.stateTime = 0;
      this.vx = attacker.facing * 320;
      this.vy = -300;
      this.baseHover = 0;
      game.handleKO(attacker, this);
    } else {
      this.state = "hit";
      this.stateTime = 0;
      this.stunTimer = hitInfo.hitstun;
      this.vx = attacker.facing * hitInfo.knockbackX * res;
      if (hitInfo.knockbackY && !this.cfg.hoverHeight) {
        this.vy = hitInfo.knockbackY * res;
      }
    }
  }

  updatePlayer(dt, keys, opponent, game) {
    this.animTime += dt;
    this.stateTime += dt;
    if (this.flashTimer > 0) this.flashTimer -= dt;
    if (this.bufferTimer > 0) {
      this.bufferTimer -= dt;
      if (this.bufferTimer <= 0) this.bufferedAction = null;
    }

    // Jika sedang stun atau KO, jalankan fisika saja
    if (this.state === "hit") {
      this.stunTimer -= dt;
      if (this.stunTimer <= 0) {
        this.state = this.isGrounded() ? "idle" : "jump";
        this.stateTime = 0;
      }
      this.applyPhysics(dt, game);
      return;
    }

    if (this.state === "ko" || this.state === "victory") {
      this.applyPhysics(dt, game);
      return;
    }

    // Tangani serangan yang sedang berjalan
    if (this.state === "attack" && this.currentAttack) {
      const atk = this.currentAttack;

      // Luncurkan gelombang Tebasan Keris pada awal fase aktif
      if (
        this.currentAttackKey === "special" &&
        !this.projectileSpawned &&
        this.stateTime >= atk.startup
      ) {
        this.projectileSpawned = true;
        game.projectiles.push(
          new Projectile({
            owner: this,
            kind: "kerisWave",
            x: this.x + this.facing * 84,
            y: this.y + atk.wave.offsetY,
            vx: this.facing * atk.wave.speed,
            width: atk.wave.width,
            height: atk.wave.height,
            facing: this.facing,
            life: atk.wave.life,
            damage: atk.damage,
            knockbackX: atk.knockbackX,
            knockbackY: atk.knockbackY,
            hitstun: atk.hitstun,
            blockstun: atk.blockstun,
            hitstop: atk.hitstop,
            shake: atk.shake,
            attackId: this.attackId,
          })
        );
      }

      // Cancel kombo bila ada tombol di buffer
      if (this.bufferedAction && this.canCancelInto(this.bufferedAction)) {
        const nextAct = this.bufferedAction;
        this.bufferedAction = null;
        this.facing = opponent.x >= this.x ? 1 : -1;
        this.startAttack(nextAct, game);
        this.applyPhysics(dt, game);
        return;
      }

      if (this.stateTime >= atk.startup + atk.active + atk.recovery) {
        this.currentAttack = null;
        this.currentAttackKey = null;
        this.state = this.isGrounded() ? "idle" : "jump";
        this.stateTime = 0;
      }
      this.applyPhysics(dt, game);
      return;
    }

    // Arah hadap otomatis saat tidak menyerang
    if (this.isGrounded()) {
      this.facing = opponent.x >= this.x ? 1 : -1;
    }

    // Jika sedang dalam jeda tangkis (blockstun), tunggu sampai pulih
    if (this.state === "block" && this.stunTimer > 0) {
      this.stunTimer -= dt;
      this.vx *= 0.8;
      this.applyPhysics(dt, game);
      return;
    }

    // Eksekusi buffer serangan segera begitu bisa bergerak
    if (this.bufferedAction) {
      const act = this.bufferedAction;
      this.bufferedAction = null;
      if (this.startAttack(act, game)) {
        this.applyPhysics(dt, game);
        return;
      }
    }

    // Menangkis dengan tombol S saat di tanah
    if (keys.KeyS && this.isGrounded()) {
      if (this.state !== "block") {
        this.state = "block";
        this.stateTime = 0;
      }
      this.vx *= 0.72;
      this.applyPhysics(dt, game);
      return;
    } else if (this.state === "block") {
      this.state = "idle";
      this.stateTime = 0;
    }

    // Gerak kiri/kanan (A / D)
    const moveDir = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
    if (this.isGrounded()) {
      if (moveDir !== 0) {
        this.vx = moveDir * this.cfg.moveSpeed;
        if (this.state !== "walk") {
          this.state = "walk";
          this.stateTime = 0;
        }
      } else {
        this.vx *= GAME_CONFIG.physics.groundFriction;
        if (Math.abs(this.vx) < 8) this.vx = 0;
        if (this.state !== "idle") {
          this.state = "idle";
          this.stateTime = 0;
        }
      }

      // Lompat dengan W
      if (keys.KeyW) {
        this.vy = this.cfg.jumpVelocity;
        this.state = "jump";
        this.stateTime = 0;
        game.sound.playJump();
        game.particles.spawnDust(this.x, GAME_CONFIG.canvas.groundY, 7);
      }
    } else {
      // Kendali udara ringan
      if (moveDir !== 0) {
        this.vx = moveDir * this.cfg.moveSpeed * GAME_CONFIG.physics.airControlFactor;
      }
      this.state = "jump";
    }

    this.applyPhysics(dt, game);
  }

  updateAI(dt, opponent, game) {
    this.animTime += dt;
    this.stateTime += dt;
    if (this.flashTimer > 0) this.flashTimer -= dt;
    if (this.aiAttackCooldown > 0) this.aiAttackCooldown -= dt;
    if (this.retreatCooldown > 0) this.retreatCooldown -= dt;

    if (this.state === "hit") {
      this.stunTimer -= dt;
      if (this.stunTimer <= 0) {
        this.state = this.isGrounded() ? "idle" : "jump";
        this.stateTime = 0;
      }
      this.applyPhysics(dt, game);
      return;
    }

    if (this.state === "ko" || this.state === "victory") {
      this.applyPhysics(dt, game);
      return;
    }

    // Mundur lincah khusus Kuntilanak
    if (this.state === "retreat") {
      this.retreatTimer -= dt;
      if (this.retreatTimer <= 0) {
        this.state = "idle";
        this.stateTime = 0;
      }
      this.applyPhysics(dt, game);
      return;
    }

    // Tangani fase serangan aktif AI
    if (this.state === "attack" && this.currentAttack) {
      const atk = this.currentAttack;

      // Pocong: tubrukan kepala meluncur cepat selama fase aktif
      if (this.id === "pocong" && this.currentAttackKey === "headbutt") {
        if (this.stateTime >= atk.startup && this.stateTime <= atk.startup + atk.active) {
          this.vx = this.facing * atk.lungeSpeed;
        } else {
          this.vx *= 0.84;
        }
      }

      // Pocong: gelombang kain kafan
      if (
        this.id === "pocong" &&
        this.currentAttackKey === "shroudWave" &&
        !this.projectileSpawned &&
        this.stateTime >= atk.startup
      ) {
        this.projectileSpawned = true;
        game.sound.playGhostEffect("shroudWave");
        game.projectiles.push(
          new Projectile({
            owner: this,
            kind: "shroudWave",
            x: this.x + this.facing * 56,
            y: GAME_CONFIG.canvas.groundY + atk.projectile.offsetY,
            vx: this.facing * atk.projectile.speed,
            width: atk.projectile.width,
            height: atk.projectile.height,
            facing: this.facing,
            life: atk.projectile.life,
            damage: atk.damage,
            knockbackX: atk.knockbackX,
            knockbackY: atk.knockbackY,
            hitstun: atk.hitstun,
            blockstun: atk.blockstun,
            hitstop: atk.hitstop,
            shake: atk.shake,
            attackId: this.attackId,
          })
        );
      }

      // Kuntilanak: gelombang suara jarak jauh
      if (
        this.id === "kuntilanak" &&
        this.currentAttackKey === "sonicScream" &&
        !this.projectileSpawned &&
        this.stateTime >= atk.startup
      ) {
        this.projectileSpawned = true;
        game.sound.playGhostEffect("kuntilanakScream");
        game.projectiles.push(
          new Projectile({
            owner: this,
            kind: "sonicScream",
            x: this.x + this.facing * 52,
            y: this.y + atk.projectile.offsetY,
            vx: this.facing * atk.projectile.speed,
            vy: 18, // Sedikit mengarah ke posisi berdiri Jawara namun tetap bisa dilompati
            width: atk.projectile.width,
            height: atk.projectile.height,
            facing: this.facing,
            life: atk.projectile.life,
            damage: atk.damage,
            knockbackX: atk.knockbackX,
            knockbackY: atk.knockbackY,
            hitstun: atk.hitstun,
            blockstun: atk.blockstun,
            hitstop: atk.hitstop,
            shake: atk.shake,
            attackId: this.attackId,
          })
        );
      }

      // Genderuwo: hantam tanah memicu getaran & pecahan tanah tepat saat mendarat
      if (
        this.id === "genderuwo" &&
        this.currentAttackKey === "groundSlam" &&
        !this.slamTriggered &&
        this.stateTime >= atk.startup
      ) {
        this.slamTriggered = true;
        game.sound.playGhostEffect("groundSlam");
        game.addCameraShake(atk.shake);
        game.particles.spawnSlamDebris(this.x + this.facing * 72, GAME_CONFIG.canvas.groundY);
      }

      if (this.stateTime >= atk.startup + atk.active + atk.recovery) {
        this.currentAttack = null;
        this.currentAttackKey = null;
        this.state = "idle";
        this.stateTime = 0;
        this.aiAttackCooldown = this.cfg.ai.attackCooldown * (0.85 + Math.random() * 0.35);
      }
      this.applyPhysics(dt, game);
      return;
    }

    // Arah hadap ke pemain
    const dx = opponent.x - this.x;
    const dist = Math.abs(dx);
    const dirToPlayer = dx >= 0 ? 1 : -1;
    this.facing = dirToPlayer;

    // Keputusan AI berkala
    this.aiThinkTimer -= dt;
    if (this.aiThinkTimer <= 0) {
      this.aiThinkTimer = this.cfg.ai.thinkInterval * (0.8 + Math.random() * 0.4);
      this.aiBlocking = false;

      // Peluang menangkis jika pemain menyerang dekat
      if (
        opponent.state === "attack" &&
        dist < 170 &&
        this.isGrounded() &&
        Math.random() < this.cfg.ai.blockChance
      ) {
        this.aiBlocking = true;
      } else {
        this.decideMoveAndAttack(dist, dirToPlayer, game);
      }
    }

    // Jika keputusan AI baru saja memulai serangan atau mundur lincah, jangan timpa statusnya
    if (this.state === "attack" || this.state === "retreat") {
      this.applyPhysics(dt, game);
      return;
    }

    if (this.aiBlocking && this.isGrounded()) {
      this.state = "block";
      this.vx *= 0.72;
      this.applyPhysics(dt, game);
      return;
    } else if (this.state === "block") {
      if (this.stunTimer > 0) {
        this.stunTimer -= dt;
        this.applyPhysics(dt, game);
        return;
      }
      this.state = "idle";
    }

    // Pola pergerakan unik per jenis hantu
    if (this.id === "pocong") {
      this.updatePocongMovement(dt, game);
    } else if (this.id === "kuntilanak") {
      this.updateKuntilanakMovement(dt, dist, dirToPlayer);
    } else if (this.id === "genderuwo") {
      this.updateGenderuwoMovement(dt, game);
    }

    this.applyPhysics(dt, game);
  }

  decideMoveAndAttack(dist, dirToPlayer, game) {
    const ai = this.cfg.ai;

    if (this.id === "pocong") {
      if (this.aiAttackCooldown <= 0 && this.isGrounded()) {
        if (dist <= 185 && Math.random() < ai.aggression) {
          this.startAttack("headbutt", game);
          return;
        }
        if (dist > 185 && dist < 760 && Math.random() < 0.68) {
          this.startAttack("shroudWave", game);
          return;
        }
      }
      if (dist > ai.preferredRange) {
        this.aiMoveDir = dirToPlayer;
      } else if (dist < 105) {
        this.aiMoveDir = -dirToPlayer;
      } else {
        this.aiMoveDir = Math.random() < 0.5 ? dirToPlayer : 0;
      }
    } else if (this.id === "kuntilanak") {
      // Kuntilanak lincah mundur jika pemain terlalu dekat (atau melesat lolos jika tersudut)
      if (dist < ai.retreatRange && this.retreatCooldown <= 0) {
        const spaceBehind =
          dirToPlayer === 1
            ? this.x - GAME_CONFIG.canvas.leftBound
            : GAME_CONFIG.canvas.rightBound - this.x;
        if (Math.random() < 0.72) {
          this.state = "retreat";
          this.stateTime = 0;
          this.retreatTimer = this.cfg.retreatDuration;
          this.retreatCooldown = ai.retreatCooldown;
          this.vx = spaceBehind > 90 ? -dirToPlayer * this.cfg.retreatSpeed : dirToPlayer * this.cfg.retreatSpeed * 1.1;
          game.sound.playWhoosh(640, 0.14);
          game.particles.spawnDust(this.x, this.y - 30, 8, "rgba(210, 178, 255, 0.42)");
          return;
        }
      }

      if (this.aiAttackCooldown <= 0) {
        if (dist <= 170 && Math.random() < 0.76) {
          this.startAttack("clawSwipe", game);
          return;
        }
        if (dist > 170 && Math.random() < ai.aggression) {
          this.startAttack("sonicScream", game);
          return;
        }
      }

      if (dist > ai.preferredRange + 75) {
        this.aiMoveDir = dirToPlayer;
      } else if (dist < ai.preferredRange - 80) {
        this.aiMoveDir = -dirToPlayer;
      } else {
        this.aiMoveDir = Math.random() < 0.35 ? -dirToPlayer : 0;
      }
    } else if (this.id === "genderuwo") {
      if (this.aiAttackCooldown <= 0) {
        if (dist <= ai.slamRange && Math.random() < 0.58) {
          this.startAttack("groundSlam", game);
          return;
        }
        if (dist <= 185 && Math.random() < ai.aggression) {
          this.startAttack("heavySwipe", game);
          return;
        }
      }
      this.aiMoveDir = dist > ai.preferredRange ? dirToPlayer : 0;
    }
  }

  updatePocongMovement(dt, game) {
    if (this.isGrounded()) {
      this.vx *= 0.76;
      this.hopCooldown -= dt;
      if (this.aiMoveDir !== 0 && this.hopCooldown <= 0) {
        // Lompatan berirama khas Pocong
        this.vy = this.cfg.jumpVelocity;
        this.vx = this.aiMoveDir * this.cfg.hopSpeedX;
        this.hopCooldown = this.cfg.hopInterval;
        this.state = "jump";
        this.stateTime = 0;
        game.particles.spawnDust(this.x, GAME_CONFIG.canvas.groundY, 5);
      } else if (this.state !== "idle") {
        this.state = "idle";
      }
    } else {
      this.state = "jump";
    }
  }

  updateKuntilanakMovement(dt, dist, dirToPlayer) {
    const targetVx = this.aiMoveDir * this.cfg.moveSpeed;
    this.vx += (targetVx - this.vx) * Math.min(1, dt * 8);
    this.state = Math.abs(this.vx) > 25 ? "walk" : "idle";
  }

  updateGenderuwoMovement(dt, game) {
    if (this.aiMoveDir !== 0) {
      this.vx = this.aiMoveDir * this.cfg.moveSpeed;
      this.state = "walk";
      this.stepTimer += dt;
      if (this.stepTimer >= this.cfg.stepInterval) {
        this.stepTimer = 0;
        game.sound.playGhostEffect("heavyStep");
        game.addCameraShake(2.2);
        game.particles.spawnDust(this.x, GAME_CONFIG.canvas.groundY, 5, "rgba(128, 112, 102, 0.52)");
      }
    } else {
      this.vx *= 0.78;
      this.state = "idle";
    }
  }

  applyPhysics(dt, game) {
    const isFloatingGhost = this.id === "kuntilanak" && this.state !== "ko";

    this.x += this.vx * dt;

    if (isFloatingGhost) {
      // Kuntilanak tetap melayang halus saat bergerak, mundur, maupun menyerang
      const hoverWave = Math.sin(this.animTime * this.cfg.hoverFreq) * this.cfg.hoverAmp;
      this.y = GAME_CONFIG.canvas.groundY - this.baseHover + hoverWave;
      this.vy = 0;
      if (this.state === "hit") {
        this.vx *= 0.88;
      }
    } else {
      const wasAirborne = !this.isGrounded();
      this.vy = Math.min(
        this.vy + GAME_CONFIG.physics.gravity * dt,
        GAME_CONFIG.physics.maxFallSpeed
      );
      this.y += this.vy * dt;

      const floorY = GAME_CONFIG.canvas.groundY - this.baseHover;
      if (this.y >= floorY) {
        this.y = floorY;
        if (wasAirborne && this.vy > 220) {
          game.particles.spawnDust(this.x, GAME_CONFIG.canvas.groundY, 6);
        }
        this.vy = 0;
        if (this.state === "jump") {
          this.state = "idle";
          this.stateTime = 0;
        }
        if (this.state === "ko" || this.state === "hit") {
          this.vx *= 0.82;
        }
      }
    }

    // Batas kiri & kanan arena
    this.x = clamp(this.x, GAME_CONFIG.canvas.leftBound, GAME_CONFIG.canvas.rightBound);
  }
}

/* ============================================================================
   7. RENDERER SILUET KARAKTER PROSEDURAL (KONTRAS & ANIMASI JELAS)
   ============================================================================ */
class CharacterRenderer {
  static drawFighter(ctx, f, time) {
    ctx.save();

    // Bayangan kontak di tanah pekarangan
    const heightAboveGround = Math.max(0, GAME_CONFIG.canvas.groundY - f.y);
    const shadowScale = clamp(1 - heightAboveGround / 340, 0.35, 1);
    const shadowW = (f.id === "genderuwo" ? 64 : 44) * shadowScale;
    ctx.fillStyle = `rgba(0, 0, 0, ${(0.52 * shadowScale).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(f.x, GAME_CONFIG.canvas.groundY + 4, shadowW, 11 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Posisi karakter + sedikit getaran saat hitstop
    ctx.translate(f.x + f.hitShakeOffset, f.y);
    ctx.scale(f.facing, 1);

    // Efek kilat tubuh singkat saat terkena serangan (tanpa kotak persegi di latar)
    if (f.flashTimer > 0) {
      ctx.shadowColor = "#ffffff";
      ctx.shadowBlur = 24;
    }

    if (f.id === "jawara") {
      this.drawJawara(ctx, f, time);
    } else if (f.id === "pocong") {
      this.drawPocong(ctx, f, time);
    } else if (f.id === "kuntilanak") {
      this.drawKuntilanak(ctx, f, time);
    } else if (f.id === "genderuwo") {
      this.drawGenderuwo(ctx, f, time);
    }

    ctx.restore();
  }

  static drawJawara(ctx, f, time) {
    const t = f.animTime;
    const isAttack = f.state === "attack";
    const atkKey = f.currentAttackKey;
    const atkProgress =
      isAttack && f.currentAttack
        ? clamp(f.stateTime / (f.currentAttack.startup + f.currentAttack.active + f.currentAttack.recovery), 0, 1)
        : 0;
    const isActive =
      isAttack &&
      f.currentAttack &&
      f.stateTime >= f.currentAttack.startup &&
      f.stateTime <= f.currentAttack.startup + f.currentAttack.active;

    // Aura emas halus saat tenaga keris penuh
    if (f.energy >= f.maxEnergy && f.state !== "ko") {
      const auraR = 76 + Math.sin(time * 8) * 8;
      const aura = ctx.createRadialGradient(0, -82, 12, 0, -82, auraR);
      aura.addColorStop(0, "rgba(255, 212, 92, 0.28)");
      aura.addColorStop(1, "rgba(255, 180, 50, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -82, auraR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pose jatuh saat KO
    if (f.state === "ko") {
      ctx.translate(0, -20);
      ctx.rotate(-Math.PI * 0.45);
    } else if (f.state === "hit") {
      ctx.rotate(-0.18);
    }

    const breathe = f.state === "idle" ? Math.sin(t * 4.2) * 3 : 0;
    const walkSwing = f.state === "walk" ? Math.sin(t * 14) : 0;
    const crouch = f.state === "block" ? 12 : f.state === "jump" ? -6 : 0;
    const hipY = -74 + breathe + crouch;
    const shoulderY = -124 + breathe + crouch;

    // Warna siluet Jawara kontras dengan garis tepi keemasan
    const flashing = f.flashTimer > 0;
    const bodyFill = flashing ? "#3d3348" : "#121829";
    const rimStroke = flashing ? "#ffffff" : "#e9c476";

    // Selendang sabuk merah-emas berkibar di belakang
    const sashWave = Math.sin(t * 9) * 10 - (f.vx * f.facing) * 0.03;
    ctx.strokeStyle = "#c93832";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-8, hipY + 4);
    ctx.quadraticCurveTo(-34, hipY + 18 + sashWave * 0.5, -48, hipY + 44 + sashWave);
    ctx.stroke();

    // Kaki belakang & kaki depan (celana pangsi dengan tepian kontras)
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    const strokeLimb = (pts, width) => {
      ctx.strokeStyle = rimStroke;
      ctx.lineWidth = width + 3.2;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();

      ctx.strokeStyle = bodyFill;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    };

    // Kaki belakang
    strokeLimb(
      [
        [-10, hipY],
        [-22 - walkSwing * 14, -36],
        [-26 - walkSwing * 22, -4],
      ],
      16
    );

    // Kaki depan (berubah tinggi saat Tendangan Kuat K)
    if (isAttack && atkKey === "kick") {
      const ext = isActive ? 1 : atkProgress < 0.35 ? atkProgress / 0.35 : 1 - (atkProgress - 0.5) * 1.4;
      const kExt = clamp(ext, 0, 1);
      strokeLimb(
        [
          [8, hipY],
          [28 + kExt * 24, hipY - 10 * kExt],
          [22 + kExt * 86, hipY - 22 * kExt],
        ],
        16
      );
    } else if (f.state === "jump") {
      strokeLimb(
        [
          [8, hipY],
          [26, hipY + 26],
          [10, hipY + 54],
        ],
        16
      );
    } else {
      strokeLimb(
        [
          [10, hipY],
          [22 + walkSwing * 16, -34],
          [26 + walkSwing * 24, -4],
        ],
        16
      );
    }

    // Sorotan kaki saat tendangan kuat
    if (isAttack && atkKey === "kick" && isActive) {
      ctx.save();
      ctx.strokeStyle = "rgba(255, 198, 88, 0.9)";
      ctx.lineWidth = 6;
      ctx.shadowColor = "#ff9933";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(38, hipY - 8, 72, -0.75, 0.35);
      ctx.stroke();
      ctx.restore();
    }

    // Batang tubuh (baju silat pangsi)
    ctx.fillStyle = bodyFill;
    ctx.strokeStyle = rimStroke;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-20, shoulderY);
    ctx.lineTo(22, shoulderY + 2);
    ctx.lineTo(16, hipY + 8);
    ctx.lineTo(-18, hipY + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sabuk kain batik emas + sarung keris terselip di pinggang saat tidak ditebaskan
    ctx.fillStyle = "#d99732";
    ctx.fillRect(-19, hipY - 2, 36, 10);
    if (!(isAttack && atkKey === "special")) {
      ctx.strokeStyle = "#c98b34";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-14, hipY + 2);
      ctx.lineTo(-28, hipY - 12);
      ctx.stroke();
    }

    // Kepala + Iket kepala Jawara
    const headY = shoulderY - 22;
    ctx.fillStyle = bodyFill;
    ctx.strokeStyle = rimStroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(2, headY, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Iket kepala merah + pita berkibar
    ctx.fillStyle = "#cc352f";
    ctx.fillRect(-14, headY - 12, 32, 9);
    ctx.strokeStyle = "#f2c15a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, headY - 8);
    ctx.lineTo(18, headY - 8);
    ctx.stroke();

    ctx.strokeStyle = "#cc352f";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-14, headY - 7);
    ctx.quadraticCurveTo(-32, headY - 2 + sashWave * 0.35, -42, headY + 12 + sashWave * 0.45);
    ctx.stroke();

    // Sorot mata fokus Jawara
    ctx.fillStyle = "#ffe596";
    ctx.fillRect(8, headY - 2, 6, 3);

    // Lengan & Senjata (berubah sesuai aksi dengan garis tepi kontras)
    if (f.state === "block") {
      // Sikap tangkis silat menyilang di depan dada
      strokeLimb(
        [
          [10, shoulderY + 6],
          [28, shoulderY + 20],
          [22, shoulderY - 4],
        ],
        12
      );

      // Perisai energi tangkis halus
      ctx.strokeStyle = "rgba(155, 244, 255, 0.72)";
      ctx.lineWidth = 4;
      ctx.shadowColor = "#79e8e8";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(24, shoulderY + 24, 42, -Math.PI * 0.38, Math.PI * 0.38);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else if (isAttack && atkKey === "punch") {
      const pExt = isActive ? 1 : atkProgress < 0.35 ? 0.5 : 0.2;
      strokeLimb(
        [
          [8, shoulderY + 6],
          [34 + pExt * 56, shoulderY + 4],
        ],
        12
      );

      // Kilatan tinju cepat
      if (isActive) {
        ctx.fillStyle = "#ffe69c";
        ctx.shadowColor = "#ffaa33";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(92, shoulderY + 4, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    } else if (isAttack && atkKey === "special") {
      // Jurus Khusus: Tebasan Keris Berluk
      const swing = isActive ? 0.2 : atkProgress < 0.3 ? -1.35 : 0.9;
      ctx.save();
      ctx.translate(12, shoulderY + 10);
      ctx.rotate(swing);

      strokeLimb(
        [
          [0, 0],
          [42, -4],
        ],
        12
      );

      // Bilah Keris berkelok (luk) bercahaya emas
      ctx.shadowColor = "#ffae38";
      ctx.shadowBlur = 18;
      ctx.strokeStyle = "#fff1b8";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(40, -4);
      ctx.lineTo(54, -10);
      ctx.lineTo(68, 0);
      ctx.lineTo(84, -10);
      ctx.lineTo(100, -1);
      ctx.lineTo(118, -7);
      ctx.stroke();
      ctx.restore();

      // Busur tebasan keris lebar saat aktif
      if (isActive) {
        ctx.save();
        ctx.strokeStyle = "#ffcf66";
        ctx.lineWidth = 12;
        ctx.shadowColor = "#ff5e2b";
        ctx.shadowBlur = 24;
        ctx.beginPath();
        ctx.arc(38, shoulderY + 24, 128, -Math.PI * 0.48, Math.PI * 0.36);
        ctx.stroke();
        ctx.strokeStyle = "#fff8dc";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(42, shoulderY + 24, 122, -Math.PI * 0.44, Math.PI * 0.32);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      // Sikap pasang pencak silat
      const guardBob = Math.sin(t * 4.2) * 3;
      strokeLimb(
        [
          [-6, shoulderY + 8],
          [-22, shoulderY + 28],
          [-4, shoulderY + 34],
        ],
        11
      );
      strokeLimb(
        [
          [10, shoulderY + 8],
          [30, shoulderY + 24 + guardBob],
          [44, shoulderY + 8 + guardBob],
        ],
        11
      );
    }
  }

  static drawPocong(ctx, f, time) {
    const t = f.animTime;
    const isAttack = f.state === "attack";
    const atkKey = f.currentAttackKey;
    const isActive =
      isAttack &&
      f.currentAttack &&
      f.stateTime >= f.currentAttack.startup &&
      f.stateTime <= f.currentAttack.startup + f.currentAttack.active;

    // Aura dingin pucat
    const aura = ctx.createRadialGradient(0, -82, 10, 0, -82, 76);
    aura.addColorStop(0, "rgba(126, 249, 255, 0.22)");
    aura.addColorStop(1, "rgba(126, 249, 255, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -82, 76, 0, Math.PI * 2);
    ctx.fill();

    // Squash & stretch saat melompat berirama
    let scaleX = 1;
    let scaleY = 1;
    let lean = 0;

    if (f.state === "ko") {
      ctx.translate(0, -18);
      ctx.rotate(-Math.PI * 0.48);
    } else if (f.state === "hit") {
      lean = -0.24;
    } else if (isAttack && atkKey === "headbutt") {
      lean = isActive ? 0.52 : -0.22;
    } else if (isAttack && atkKey === "shroudWave") {
      lean = isActive ? 0.2 : -0.15;
    } else if (!f.isGrounded()) {
      scaleX = 0.9;
      scaleY = 1.1;
      lean = 0.1;
    } else {
      const pulse = Math.sin(t * 5.2) * 0.04;
      scaleX = 1 + pulse;
      scaleY = 1 - pulse;
    }

    ctx.rotate(lean);
    ctx.scale(scaleX, scaleY);

    // Tubuh terbungkus kain kafan putih pucat kontras
    const flashing = f.flashTimer > 0;
    const shroudGrad = ctx.createLinearGradient(-26, -156, 28, 0);
    shroudGrad.addColorStop(0, flashing ? "#ffffff" : "#eef5f7");
    shroudGrad.addColorStop(0.55, flashing ? "#f3fcff" : "#b7c8d1");
    shroudGrad.addColorStop(1, flashing ? "#c2dce8" : "#6b7e8c");

    ctx.fillStyle = shroudGrad;
    ctx.strokeStyle = "#e8fdff";
    ctx.lineWidth = 2;

    // Siluet ikatan kafan dari kaki hingga pocongan atas kepala
    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.quadraticCurveTo(-24, -46, -26, -98);
    ctx.quadraticCurveTo(-25, -138, -10, -150);
    // Jambul ikatan atas kepala (pocong)
    ctx.lineTo(-16, -172);
    ctx.quadraticCurveTo(0, -182, 16, -170);
    ctx.lineTo(10, -150);
    ctx.quadraticCurveTo(26, -138, 25, -98);
    ctx.quadraticCurveTo(22, -46, 12, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tali ikatan kafan (kepala, leher, pinggang, pergelangan kaki)
    ctx.strokeStyle = "#485866";
    ctx.lineWidth = 4;
    [-149, -118, -68, -18].forEach((ty, idx) => {
      const hw = idx === 0 ? 11 : idx === 3 ? 13 : 21;
      ctx.beginPath();
      ctx.moveTo(-hw, ty);
      ctx.lineTo(hw, ty);
      ctx.stroke();
    });

    // Bukaan wajah gelap + sepasang mata berpendar dingin
    ctx.fillStyle = "#0b111c";
    ctx.beginPath();
    ctx.ellipse(7, -132, 11, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#7ef9ff";
    ctx.shadowColor = "#7ef9ff";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(5, -134, 2.7, 0, Math.PI * 2);
    ctx.arc(13, -134, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Garis kecepatan saat Tubrukan Kepala
    if (isAttack && atkKey === "headbutt" && isActive) {
      ctx.strokeStyle = "rgba(126, 249, 255, 0.85)";
      ctx.lineWidth = 3.5;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-25, -148 + i * 24);
        ctx.lineTo(-78, -148 + i * 24);
        ctx.stroke();
      }
    }
  }

  static drawKuntilanak(ctx, f, time) {
    const t = f.animTime;
    const isAttack = f.state === "attack";
    const atkKey = f.currentAttackKey;
    const isActive =
      isAttack &&
      f.currentAttack &&
      f.stateTime >= f.currentAttack.startup &&
      f.stateTime <= f.currentAttack.startup + f.currentAttack.active;

    // Aura ungu-merah hantu
    const aura = ctx.createRadialGradient(0, -84, 14, 0, -84, 92);
    aura.addColorStop(0, "rgba(186, 112, 255, 0.22)");
    aura.addColorStop(1, "rgba(186, 112, 255, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -84, 92, 0, Math.PI * 2);
    ctx.fill();

    if (f.state === "ko") {
      ctx.translate(0, -18);
      ctx.rotate(-Math.PI * 0.45);
    } else if (f.state === "hit") {
      ctx.rotate(-0.22);
    } else if (f.state === "retreat") {
      ctx.rotate(-0.18);
    }

    const drift = Math.sin(t * 4.8) * 10;

    // Rambut hitam panjang berkibar di belakang
    ctx.fillStyle = "#06060d";
    ctx.strokeStyle = "rgba(194, 174, 240, 0.48)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -152);
    ctx.quadraticCurveTo(-48, -124, -46 + drift * 0.6, -48);
    ctx.quadraticCurveTo(-24, -62, -16, -24 + drift * 0.5);
    ctx.lineTo(14, -122);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gaun putih panjang berkibar melayang
    const dressGrad = ctx.createLinearGradient(0, -130, 0, 12);
    dressGrad.addColorStop(0, "#f2eefc");
    dressGrad.addColorStop(0.6, "#c2badc");
    dressGrad.addColorStop(1, "rgba(148, 136, 186, 0.22)");
    ctx.fillStyle = dressGrad;
    ctx.beginPath();
    ctx.moveTo(-16, -126);
    ctx.lineTo(16, -126);
    ctx.quadraticCurveTo(28, -58, 30 - drift * 0.5, 4);
    ctx.lineTo(10, -8 + drift * 0.35);
    ctx.lineTo(-4, 8 - drift * 0.4);
    ctx.lineTo(-22, -6 + drift * 0.45);
    ctx.lineTo(-34 + drift * 0.5, 6);
    ctx.quadraticCurveTo(-24, -60, -16, -126);
    ctx.closePath();
    ctx.fill();

    // Kepala pucat + rambut tergerai
    ctx.fillStyle = "#e6e0f0";
    ctx.beginPath();
    ctx.arc(4, -142, 15, 0, Math.PI * 2);
    ctx.fill();

    // Poni rambut hitam panjang membingkai wajah
    ctx.fillStyle = "#06060d";
    ctx.beginPath();
    ctx.arc(1, -145, 16, Math.PI * 0.82, Math.PI * 2.02);
    ctx.lineTo(12, -126);
    ctx.lineTo(-14, -118);
    ctx.closePath();
    ctx.fill();

    // Mata merah menyala
    ctx.fillStyle = "#ff3b5c";
    ctx.shadowColor = "#ff2b55";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(10, -141, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Lengan cakar / gestur gelombang suara
    ctx.strokeStyle = "#dfd8ee";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";

    if (isAttack && atkKey === "sonicScream") {
      // Kedua lengan terangkat + pusaran suara di depan wajah
      ctx.beginPath();
      ctx.moveTo(4, -120);
      ctx.lineTo(28, -138);
      ctx.lineTo(44, -126);
      ctx.stroke();

      const chargeR = 14 + Math.sin(time * 28) * 5;
      ctx.strokeStyle = isActive ? "#ff52a8" : "#d98cff";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#d94cff";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(24, -136, chargeR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else if (isAttack && atkKey === "clawSwipe") {
      ctx.beginPath();
      ctx.moveTo(8, -118);
      ctx.lineTo(isActive ? 74 : 32, -112);
      ctx.stroke();
      if (isActive) {
        ctx.strokeStyle = "#ff4e82";
        ctx.lineWidth = 3;
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath();
          ctx.moveTo(42, -120 + i * 11);
          ctx.lineTo(96, -104 + i * 13);
          ctx.stroke();
        }
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(6, -116);
      ctx.lineTo(28, -102 + Math.sin(t * 4) * 5);
      ctx.lineTo(40, -108 + Math.sin(t * 4) * 5);
      ctx.stroke();
    }
  }

  static drawGenderuwo(ctx, f, time) {
    const t = f.animTime;
    const isAttack = f.state === "attack";
    const atkKey = f.currentAttackKey;
    const isActive =
      isAttack &&
      f.currentAttack &&
      f.stateTime >= f.currentAttack.startup &&
      f.stateTime <= f.currentAttack.startup + f.currentAttack.active;
    const isWindup = isAttack && f.currentAttack && f.stateTime < f.currentAttack.startup;

    // Aura bara merah raksasa
    const aura = ctx.createRadialGradient(0, -104, 18, 0, -104, 118);
    aura.addColorStop(0, isWindup && atkKey === "groundSlam" ? "rgba(255, 92, 38, 0.42)" : "rgba(255, 94, 42, 0.16)");
    aura.addColorStop(1, "rgba(255, 60, 20, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -104, 118, 0, Math.PI * 2);
    ctx.fill();

    if (f.state === "ko") {
      ctx.translate(0, -24);
      ctx.rotate(-Math.PI * 0.45);
    } else if (f.state === "hit") {
      ctx.rotate(-0.12);
    }

    const stomp = f.state === "walk" ? Math.sin(t * 9) : 0;
    const breathe = Math.sin(t * 3.1) * 4;
    const flashing = f.flashTimer > 0;
    const bodyFill = flashing ? "#4a272c" : "#140e16";
    const rimStroke = flashing ? "#fff0d6" : "#ff7838";

    // Kaki kekar berat dengan garis tepi bara
    ctx.lineCap = "round";
    const drawHeavyLimb = (x1, y1, x2, y2, w) => {
      ctx.strokeStyle = rimStroke;
      ctx.lineWidth = w + 3.6;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.strokeStyle = bodyFill;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    drawHeavyLimb(-22, -74, -30 - stomp * 16, -6, 26);
    drawHeavyLimb(22, -74, 30 + stomp * 16, -6, 26);

    // Tubuh bongkok raksasa berbulu kasar
    ctx.fillStyle = bodyFill;
    ctx.strokeStyle = rimStroke;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-48, -148 + breathe);
    ctx.quadraticCurveTo(-56, -184 + breathe, -14, -190 + breathe);
    ctx.quadraticCurveTo(38, -188 + breathe, 48, -144 + breathe);
    ctx.lineTo(38, -68);
    ctx.lineTo(-38, -68);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bulu runcing di bahu belakang
    ctx.fillStyle = bodyFill;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-42 + i * 14, -172 + breathe);
      ctx.lineTo(-50 + i * 14, -196 + breathe);
      ctx.lineTo(-30 + i * 14, -180 + breathe);
      ctx.closePath();
      ctx.fill();
    }

    // Kepala besar + tanduk melengkung
    const headX = 16;
    const headY = -170 + breathe;
    ctx.fillStyle = bodyFill;
    ctx.strokeStyle = rimStroke;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(headX, headY, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tanduk
    ctx.strokeStyle = "#d99252";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(headX - 8, headY - 18);
    ctx.quadraticCurveTo(headX - 24, headY - 40, headX - 6, headY - 48);
    ctx.moveTo(headX + 8, headY - 18);
    ctx.quadraticCurveTo(headX + 26, headY - 38, headX + 18, headY - 48);
    ctx.stroke();

    // Mata menyala & taring
    ctx.fillStyle = "#ff4e22";
    ctx.shadowColor = "#ff4e22";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(headX + 8, headY - 4, 4, 0, Math.PI * 2);
    ctx.arc(headX + 18, headY - 4, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#f2e6cf";
    ctx.beginPath();
    ctx.moveTo(headX + 8, headY + 10);
    ctx.lineTo(headX + 11, headY + 18);
    ctx.lineTo(headX + 14, headY + 10);
    ctx.fill();

    // Lengan raksasa dengan tepian bara kontras
    if (isAttack && atkKey === "groundSlam") {
      if (isWindup) {
        // Mengangkat kedua kepalan tinggi-tinggi (telegraph jelas!)
        drawHeavyLimb(22, -142, 36, -216, 24);
        ctx.fillStyle = "#ff6d2e";
        ctx.shadowColor = "#ff4c1a";
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(36, -220, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        // Menghantam tanah keras
        drawHeavyLimb(26, -132, 66, -14, 24);
        if (isActive) {
          // Kubah gelombang kejut hantam tanah
          const shock = ctx.createRadialGradient(66, -6, 8, 66, -6, 138);
          shock.addColorStop(0, "rgba(255, 198, 92, 0.72)");
          shock.addColorStop(0.55, "rgba(255, 86, 36, 0.45)");
          shock.addColorStop(1, "rgba(255, 60, 20, 0)");
          ctx.fillStyle = shock;
          ctx.beginPath();
          ctx.arc(66, -6, 138, Math.PI, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (isAttack && atkKey === "heavySwipe") {
      const armX = isActive ? 104 : isWindup ? -28 : 54;
      const armY = isActive ? -118 : -148;
      drawHeavyLimb(22, -142, armX, armY, 24);

      if (isActive) {
        ctx.strokeStyle = "#ff7733";
        ctx.lineWidth = 8;
        ctx.shadowColor = "#ff4a1c";
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(34, -124, 92, -0.8, 0.65);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    } else {
      const armBob = Math.sin(t * 3.1) * 6;
      drawHeavyLimb(24, -142 + breathe, 44, -84 + armBob, 24);
    }
  }
}

/* ============================================================================
   8. ENGINE UTAMA PERTARUNGAN
   ============================================================================ */
class DuelGame {
  constructor() {
    this.canvas = document.getElementById("gameCanvas");
    this.ctx = this.canvas.getContext("2d");

    this.sound = new SoundEngine();
    this.scene = new NightScene();
    this.particles = new ParticleSystem();

    this.mode = "title"; // title | intro | fighting | ko | result
    this.selectedStageIndex = 0;
    this.currentStageIndex = 0;
    this.clearedStages = new Set();

    this.player = new Fighter(GAME_CONFIG.player, true);
    this.enemy = new Fighter(GAME_CONFIG.stages[0], false);
    this.projectiles = [];
    this.nextAttackId = 1;

    this.keys = {};
    this.time = 0;
    this.roundTimer = GAME_CONFIG.match.roundDuration;
    this.phaseTimer = 0;
    this.hitstopTimer = 0;
    this.superFlashTimer = 0;
    this.cameraShake = 0;

    this.playerCombo = 0;
    this.comboTimer = 0;
    this.maxCombo = 0;
    this.lastWinner = null;

    this.showHitboxes = false;
    this.p1DelayHp = 100;
    this.p2DelayHp = 100;

    this.cacheDom();
    this.bindEvents();
    this.updateStageCards();
    this.lastFrameTime = performance.now();
    requestAnimationFrame((ts) => this.loop(ts));
  }

  cacheDom() {
    this.dom = {
      hud: document.getElementById("hud"),
      titleScreen: document.getElementById("title-screen"),
      resultScreen: document.getElementById("result-screen"),
      bannerOverlay: document.getElementById("banner-overlay"),
      bannerSub: document.getElementById("banner-sub"),
      bannerMain: document.getElementById("banner-main"),

      p1Name: document.getElementById("p1-name"),
      p1Sub: document.getElementById("p1-sub"),
      p1HpText: document.getElementById("p1-hp-text"),
      p1HpFill: document.getElementById("p1-hp-fill"),
      p1HpDelay: document.getElementById("p1-hp-delay"),
      p1MeterFrame: document.getElementById("p1-meter-frame"),
      p1MeterFill: document.getElementById("p1-meter-fill"),
      p1MeterLabel: document.getElementById("p1-meter-label"),
      p1Combo: document.getElementById("p1-combo"),

      p2Name: document.getElementById("p2-name"),
      p2Sub: document.getElementById("p2-sub"),
      p2HpText: document.getElementById("p2-hp-text"),
      p2HpFill: document.getElementById("p2-hp-fill"),
      p2HpDelay: document.getElementById("p2-hp-delay"),

      hudStageLabel: document.getElementById("hud-stage-label"),
      roundTimer: document.getElementById("round-timer"),
      stagePips: Array.from(document.querySelectorAll("#stage-pips .pip")),
      stageCards: Array.from(document.querySelectorAll(".stage-card")),

      btnStart: document.getElementById("btn-start"),
      btnSoundTitle: document.getElementById("btn-sound-title"),
      btnMute: document.getElementById("btn-mute"),
      btnHitbox: document.getElementById("btn-hitbox"),
      btnMenuHud: document.getElementById("btn-menu-hud"),

      resultKicker: document.getElementById("result-kicker"),
      resultTitle: document.getElementById("result-title"),
      resultMessage: document.getElementById("result-message"),
      statHp: document.getElementById("stat-hp"),
      statTime: document.getElementById("stat-time"),
      statCombo: document.getElementById("stat-combo"),
      btnNextStage: document.getElementById("btn-next-stage"),
      btnRetry: document.getElementById("btn-retry"),
      btnBackMenu: document.getElementById("btn-back-menu"),
    };
  }

  bindEvents() {
    this.dom.stageCards.forEach((card) => {
      card.addEventListener("click", () => {
        this.sound.playUiClick();
        this.selectedStageIndex = Number(card.dataset.stageIndex);
        this.updateStageCards();
      });
    });

    this.dom.btnStart.addEventListener("click", () => {
      this.sound.playUiClick();
      this.startStage(this.selectedStageIndex);
    });

    const handleMuteToggle = () => {
      const muted = this.sound.toggleMute();
      this.dom.btnMute.textContent = muted ? "SUARA: OFF" : "SUARA: ON";
      this.dom.btnSoundTitle.textContent = muted ? "SUARA: MATI" : "SUARA: AKTIF";
      if (!muted) this.sound.playUiClick();
    };
    this.dom.btnMute.addEventListener("click", handleMuteToggle);
    this.dom.btnSoundTitle.addEventListener("click", handleMuteToggle);

    this.dom.btnHitbox.addEventListener("click", () => {
      this.sound.playUiClick();
      this.toggleHitboxes();
    });

    this.dom.btnMenuHud.addEventListener("click", () => {
      this.sound.playUiClick();
      this.showTitleScreen();
    });

    this.dom.btnNextStage.addEventListener("click", () => {
      this.sound.playUiClick();
      this.startStage(this.currentStageIndex + 1);
    });

    this.dom.btnRetry.addEventListener("click", () => {
      this.sound.playUiClick();
      this.startStage(this.currentStageIndex);
    });

    this.dom.btnBackMenu.addEventListener("click", () => {
      this.sound.playUiClick();
      this.showTitleScreen();
    });

    window.addEventListener("keydown", (e) => {
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
        e.preventDefault();
      }
      const firstPress = !this.keys[e.code];
      this.keys[e.code] = true;

      if (!firstPress) return;

      if (e.code === "KeyM") {
        handleMuteToggle();
        return;
      }
      if (e.code === "KeyH") {
        this.toggleHitboxes();
        return;
      }
      if (e.code === "Escape" && this.mode !== "title") {
        this.showTitleScreen();
        return;
      }

      if (this.mode === "title") {
        if (e.code === "Enter" || e.code === "Space") {
          this.sound.playUiClick();
          this.startStage(this.selectedStageIndex);
        } else if (e.code === "ArrowRight" || e.code === "KeyD") {
          this.sound.playUiClick();
          this.selectedStageIndex = (this.selectedStageIndex + 1) % GAME_CONFIG.stages.length;
          this.updateStageCards();
        } else if (e.code === "ArrowLeft" || e.code === "KeyA") {
          this.sound.playUiClick();
          this.selectedStageIndex = (this.selectedStageIndex + GAME_CONFIG.stages.length - 1) % GAME_CONFIG.stages.length;
          this.updateStageCards();
        } else if (e.code === "Digit1") {
          this.selectedStageIndex = 0;
          this.updateStageCards();
        } else if (e.code === "Digit2") {
          this.selectedStageIndex = 1;
          this.updateStageCards();
        } else if (e.code === "Digit3") {
          this.selectedStageIndex = 2;
          this.updateStageCards();
        }
        return;
      }

      if (this.mode === "result") {
        if (e.code === "KeyR") {
          this.sound.playUiClick();
          this.startStage(this.currentStageIndex);
        } else if (e.code === "Enter") {
          this.sound.playUiClick();
          if (this.lastWinner === "player" && this.currentStageIndex < GAME_CONFIG.stages.length - 1) {
            this.startStage(this.currentStageIndex + 1);
          } else {
            this.startStage(this.currentStageIndex);
          }
        }
        return;
      }

      // Tombol serangan pemain (J, K, L) saat bertarung
      if (this.mode === "fighting") {
        if (e.code === "KeyJ") this.queuePlayerAttack("punch");
        if (e.code === "KeyK") this.queuePlayerAttack("kick");
        if (e.code === "KeyL") this.queuePlayerAttack("special");
      }
    });

    window.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
    });

    window.addEventListener("blur", () => {
      this.keys = {};
    });
  }

  toggleHitboxes() {
    this.showHitboxes = !this.showHitboxes;
    this.dom.btnHitbox.textContent = this.showHitboxes ? "HITBOX: ON" : "HITBOX: OFF";
  }

  updateStageCards() {
    this.dom.stageCards.forEach((card) => {
      const idx = Number(card.dataset.stageIndex);
      const isSelected = idx === this.selectedStageIndex;
      card.classList.toggle("selected", isSelected);
      card.setAttribute("aria-pressed", String(isSelected));
    });
  }

  showTitleScreen() {
    this.mode = "title";
    this.dom.hud.classList.add("hidden");
    this.dom.resultScreen.classList.add("hidden");
    this.dom.bannerOverlay.classList.add("hidden");
    this.dom.titleScreen.classList.remove("hidden");
    this.particles.clear();
    this.projectiles = [];
    this.updateStageCards();
  }

  startStage(stageIndex) {
    this.currentStageIndex = clamp(stageIndex, 0, GAME_CONFIG.stages.length - 1);
    const stageCfg = GAME_CONFIG.stages[this.currentStageIndex];

    this.player = new Fighter(GAME_CONFIG.player, true);
    this.enemy = new Fighter(stageCfg, false);
    this.projectiles = [];
    this.particles.clear();

    this.roundTimer = GAME_CONFIG.match.roundDuration;
    this.hitstopTimer = 0;
    this.superFlashTimer = 0;
    this.cameraShake = 0;
    this.playerCombo = 0;
    this.comboTimer = 0;
    this.maxCombo = 0;
    this.lastWinner = null;
    this.p1DelayHp = 100;
    this.p2DelayHp = 100;

    // Siapkan HUD
    this.dom.titleScreen.classList.add("hidden");
    this.dom.resultScreen.classList.add("hidden");
    this.dom.hud.classList.remove("hidden");
    this.dom.p1Name.textContent = this.player.cfg.name;
    this.dom.p1Sub.textContent = this.player.cfg.subtitle;
    this.dom.p2Name.textContent = stageCfg.name;
    this.dom.p2Sub.textContent = stageCfg.subtitle;
    this.dom.hudStageLabel.textContent = `TAHAP ${stageCfg.stageNumber} / ${GAME_CONFIG.stages.length}`;

    this.dom.stagePips.forEach((pip, idx) => {
      pip.classList.toggle("active", idx === this.currentStageIndex);
      pip.classList.toggle("cleared", this.clearedStages.has(idx));
    });

    this.syncHud();

    // Fase pembukaan ronde + bunyi gong
    this.mode = "intro";
    this.phaseTimer = GAME_CONFIG.match.introDuration;
    this.showBanner(stageCfg.arenaNote, `RONDE ${stageCfg.stageNumber}`);
    this.sound.playGong(false);
  }

  showBanner(sub, main) {
    this.dom.bannerSub.textContent = sub;
    this.dom.bannerMain.textContent = main;
    this.dom.bannerOverlay.classList.remove("hidden");
    // Memicu ulang animasi pop
    this.dom.bannerMain.style.animation = "none";
    void this.dom.bannerMain.offsetWidth;
    this.dom.bannerMain.style.animation = "";
  }

  hideBanner() {
    this.dom.bannerOverlay.classList.add("hidden");
  }

  queuePlayerAttack(actionKey) {
    if (this.player.state === "idle" || this.player.state === "walk" || this.player.state === "jump") {
      this.player.facing = this.enemy.x >= this.player.x ? 1 : -1;
      this.player.startAttack(actionKey, this);
    } else if (this.player.canCancelInto(actionKey)) {
      this.player.facing = this.enemy.x >= this.player.x ? 1 : -1;
      this.player.startAttack(actionKey, this);
    } else {
      this.player.bufferedAction = actionKey;
      this.player.bufferTimer = GAME_CONFIG.match.inputBufferTime;
    }
  }

  triggerMeterNotReady() {
    this.dom.p1MeterFrame.classList.remove("not-ready-shake");
    void this.dom.p1MeterFrame.offsetWidth;
    this.dom.p1MeterFrame.classList.add("not-ready-shake");
    this.particles.spawnFloatingText(this.player.x, this.player.y - 170, "TENAGA BELUM PENUH!", "#ffb08a");
  }

  triggerSuperFlash() {
    this.superFlashTimer = GAME_CONFIG.match.superFlashDuration;
    this.addCameraShake(10);
  }

  addHitstop(sec) {
    this.hitstopTimer = Math.max(this.hitstopTimer, sec);
  }

  addCameraShake(amount) {
    this.cameraShake = Math.max(this.cameraShake, amount);
  }

  registerPlayerHit(energyGain) {
    this.player.energy = clamp(this.player.energy + energyGain, 0, this.player.maxEnergy);
    this.playerCombo += 1;
    this.comboTimer = GAME_CONFIG.match.comboWindow;
    if (this.playerCombo > this.maxCombo) this.maxCombo = this.playerCombo;
  }

  resetPlayerCombo() {
    this.playerCombo = 0;
    this.comboTimer = 0;
  }

  handleKO(winner, loser) {
    if (this.mode === "ko" || this.mode === "result") return;
    this.mode = "ko";
    this.phaseTimer = GAME_CONFIG.match.koDuration;
    this.lastWinner = winner.isPlayer ? "player" : "enemy";
    winner.state = "victory";
    winner.vx = 0;
    this.projectiles = [];
    this.particles.texts = [];
    this.sound.playGong(true);
    this.showBanner(
      winner.isPlayer ? `${loser.cfg.name} DITAKLUKKAN!` : "JAWARA TERJATUH!",
      "K.O.!"
    );
  }

  handleTimeOver() {
    if (this.mode !== "fighting") return;
    this.mode = "ko";
    this.phaseTimer = GAME_CONFIG.match.koDuration;
    const p1Ratio = this.player.hp / this.player.maxHp;
    const p2Ratio = this.enemy.hp / this.enemy.maxHp;
    this.lastWinner = p1Ratio >= p2Ratio ? "player" : "enemy";
    if (this.lastWinner === "player") {
      this.player.state = "victory";
      this.enemy.state = "hit";
    } else {
      this.enemy.state = "victory";
      this.player.state = "hit";
    }
    this.projectiles = [];
    this.particles.texts = [];
    this.sound.playGong(true);
    this.showBanner(
      this.lastWinner === "player" ? "DARAH JAWARA LEBIH UNGGUL!" : "HANTU UNGGUL SAAT WAKTU HABIS!",
      "WAKTU HABIS!"
    );
  }

  showResultScreen() {
    this.mode = "result";
    this.hideBanner();
    this.dom.resultScreen.classList.remove("hidden");

    const stageCfg = GAME_CONFIG.stages[this.currentStageIndex];
    const playerWon = this.lastWinner === "player";
    const isFinalStage = this.currentStageIndex === GAME_CONFIG.stages.length - 1;

    if (playerWon) {
      this.clearedStages.add(this.currentStageIndex);
      this.sound.playVictory();
      this.dom.resultTitle.classList.remove("defeat");

      if (isFinalStage) {
        this.dom.resultKicker.textContent = "SEMUA TAHAP BERHASIL DITAKLUKKAN";
        this.dom.resultTitle.textContent = "SANG JAWARA NUSANTARA!";
        this.dom.btnNextStage.classList.add("hidden");
        this.dom.btnRetry.textContent = "ULANG TAHAP 3 (R)";
      } else {
        const nextBoss = GAME_CONFIG.stages[this.currentStageIndex + 1].name;
        this.dom.resultKicker.textContent = `TAHAP ${stageCfg.stageNumber} SELESAI`;
        this.dom.resultTitle.textContent = "KEMENANGAN JAWARA!";
        this.dom.btnNextStage.classList.remove("hidden");
        this.dom.btnNextStage.textContent = `LANJUT TAHAP ${stageCfg.stageNumber + 1}: ${nextBoss}`;
        this.dom.btnRetry.textContent = "ULANG TAHAP (R)";
      }
      this.dom.resultMessage.textContent = stageCfg.victoryText;
    } else {
      this.sound.playDefeat();
      this.dom.resultKicker.textContent = `GUGUR DI TAHAP ${stageCfg.stageNumber}`;
      this.dom.resultTitle.textContent = "JAWARA KALAH";
      this.dom.resultTitle.classList.add("defeat");
      this.dom.resultMessage.textContent = stageCfg.defeatText;
      this.dom.btnNextStage.classList.add("hidden");
      this.dom.btnRetry.textContent = "ULANG CEPAT (R)";
    }

    const hpPct = Math.round((this.player.hp / this.player.maxHp) * 100);
    this.dom.statHp.textContent = `${hpPct}%`;
    this.dom.statTime.textContent = `${Math.ceil(this.roundTimer)} dtk`;
    this.dom.statCombo.textContent = `${this.maxCombo} Hit`;
  }

  resolveBodyPush(dt) {
    const a = this.player;
    const b = this.enemy;
    if (a.state === "ko" || b.state === "ko") return;

    // Hanya saling dorong jika ketinggian tubuh bersinggungan (memungkinkan melompati lawan)
    const aBox = a.getHurtbox();
    const bBox = b.getHurtbox();
    const vertOverlap = aBox.y < bBox.y + bBox.height - 20 && aBox.y + aBox.height - 20 > bBox.y;
    if (!vertOverlap) return;

    const minDist = (aBox.width + bBox.width) * 0.48;
    const dx = b.x - a.x;
    const dist = Math.abs(dx);

    if (dist < minDist) {
      const pushDir = dx >= 0 ? 1 : -1;
      const push = Math.min((minDist - dist) * 0.52, GAME_CONFIG.physics.pushSeparationSpeed * dt);
      a.x = clamp(a.x - pushDir * push, GAME_CONFIG.canvas.leftBound, GAME_CONFIG.canvas.rightBound);
      b.x = clamp(b.x + pushDir * push, GAME_CONFIG.canvas.leftBound, GAME_CONFIG.canvas.rightBound);
    }
  }

  resolveCombatHits() {
    // 1. Cek serangan jarak dekat kedua karakter (memungkinkan pertukaran pukulan adil)
    const hits = [];

    const checkMelee = (attacker, defender) => {
      if (attacker.attackHasHit) return;
      const hitbox = attacker.getActiveHitbox();
      if (!hitbox) return;
      const hurtbox = defender.getHurtbox();
      if (rectsOverlap(hitbox, hurtbox)) {
        attacker.attackHasHit = true;
        hits.push({
          attacker,
          defender,
          info: {
            ...attacker.currentAttack,
            kind: attacker.currentAttackKey,
          },
        });
      }
    };

    checkMelee(this.player, this.enemy);
    checkMelee(this.enemy, this.player);

    for (const h of hits) {
      h.defender.takeHit(h.info, h.attacker, this);
    }

    // 2. Cek proyektil (Tebasan Keris, Gelombang Kain Kafan, Gelombang Suara)
    for (const proj of this.projectiles) {
      if (!proj.active) continue;
      const target = proj.owner.isPlayer ? this.enemy : this.player;
      if (target.state === "ko") continue;

      // Jika Tebasan Keris jarak dekat sudah mengenai lawan, gelombangnya tidak memberi damage ganda
      if (
        proj.kind === "kerisWave" &&
        proj.owner.attackId === proj.attackId &&
        proj.owner.attackHasHit
      ) {
        continue;
      }

      if (rectsOverlap(proj.getHitbox(), target.getHurtbox())) {
        proj.active = false;
        if (proj.kind === "kerisWave" && proj.owner.attackId === proj.attackId) {
          proj.owner.attackHasHit = true;
        }
        target.takeHit(
          {
            damage: proj.damage,
            knockbackX: proj.knockbackX,
            knockbackY: proj.knockbackY,
            hitstun: proj.hitstun,
            blockstun: proj.blockstun,
            hitstop: proj.hitstop,
            shake: proj.shake,
            energyGain: 0,
            kind: proj.kind === "kerisWave" ? "special" : "projectile",
          },
          proj.owner,
          this
        );
      }
    }
  }

  update(rawDt) {
    const dt = Math.min(rawDt, 0.05);
    this.time += dt;
    this.scene.update(dt);

    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 36);
    }

    if (this.mode === "title") {
      return;
    }

    // Jeda kilat Tebasan Keris
    if (this.superFlashTimer > 0) {
      this.superFlashTimer -= dt;
      this.particles.update(dt * 0.4);
      return;
    }

    // Jeda singkat saat serangan mendarat (Hitstop)
    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= dt;
      const jitter = Math.sin(this.time * 95) * 4;
      this.player.hitShakeOffset = this.player.state === "hit" ? jitter : 0;
      this.enemy.hitShakeOffset = this.enemy.state === "hit" ? jitter : 0;
      this.particles.update(dt * 0.35);
      return;
    }
    this.player.hitShakeOffset = 0;
    this.enemy.hitShakeOffset = 0;

    if (this.mode === "intro") {
      this.phaseTimer -= dt;
      this.player.animTime += dt;
      this.enemy.animTime += dt;
      if (this.enemy.id === "kuntilanak") {
        const hover = Math.sin(this.enemy.animTime * this.enemy.cfg.hoverFreq) * this.enemy.cfg.hoverAmp;
        this.enemy.y = GAME_CONFIG.canvas.groundY - this.enemy.baseHover + hover;
      }
      if (this.phaseTimer <= 0.55 && this.dom.bannerMain.textContent !== "MULAI!") {
        this.showBanner(GAME_CONFIG.stages[this.currentStageIndex].name, "MULAI!");
      }
      if (this.phaseTimer <= 0) {
        this.hideBanner();
        this.mode = "fighting";
      }
      return;
    }

    if (this.mode === "fighting") {
      // Hitung mundur waktu ronde
      this.roundTimer = Math.max(0, this.roundTimer - dt);
      if (this.roundTimer <= 0) {
        this.handleTimeOver();
        this.syncHud();
        return;
      }

      if (this.comboTimer > 0) {
        this.comboTimer -= dt;
        if (this.comboTimer <= 0) this.playerCombo = 0;
      }

      this.player.updatePlayer(dt, this.keys, this.enemy, this);
      this.enemy.updateAI(dt, this.player, this);
      this.resolveBodyPush(dt);

      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        this.projectiles[i].update(dt);
        if (!this.projectiles[i].active) {
          this.projectiles.splice(i, 1);
        }
      }

      this.resolveCombatHits();
      this.particles.update(dt);
      this.syncHud(dt);
      return;
    }

    if (this.mode === "ko") {
      const slowDt = dt * GAME_CONFIG.match.koTimeScale;
      this.phaseTimer -= dt;
      this.player.applyPhysics(slowDt, this);
      this.enemy.applyPhysics(slowDt, this);
      this.particles.update(slowDt);
      this.syncHud(dt);
      if (this.phaseTimer <= 0) {
        this.showResultScreen();
      }
    }
  }

  syncHud(dt = 0.016) {
    const p1Pct = clamp((this.player.hp / this.player.maxHp) * 100, 0, 100);
    const p2Pct = clamp((this.enemy.hp / this.enemy.maxHp) * 100, 0, 100);
    const meterPct = clamp((this.player.energy / this.player.maxEnergy) * 100, 0, 100);

    this.p1DelayHp = Math.max(p1Pct, this.p1DelayHp - 48 * dt);
    this.p2DelayHp = Math.max(p2Pct, this.p2DelayHp - 48 * dt);

    this.dom.p1HpFill.style.width = `${p1Pct}%`;
    this.dom.p1HpDelay.style.width = `${this.p1DelayHp}%`;
    this.dom.p1HpText.textContent = `${Math.ceil(this.player.hp)} / ${this.player.maxHp}`;

    this.dom.p2HpFill.style.width = `${p2Pct}%`;
    this.dom.p2HpDelay.style.width = `${this.p2DelayHp}%`;
    this.dom.p2HpText.textContent = `${Math.ceil(this.enemy.hp)} / ${this.enemy.maxHp}`;

    this.dom.p1MeterFill.style.width = `${meterPct}%`;
    const ready = this.player.energy >= this.player.maxEnergy;
    this.dom.p1MeterFrame.classList.toggle("ready", ready);
    this.dom.p1MeterLabel.classList.toggle("ready", ready);
    this.dom.p1MeterLabel.textContent = ready
      ? "TEBASAN KERIS SIAP! [L]"
      : `TENAGA KERIS ${Math.floor(meterPct)}%`;

    const sec = Math.ceil(this.roundTimer);
    this.dom.roundTimer.textContent = String(sec).padStart(2, "0");
    this.dom.roundTimer.classList.toggle("urgent", sec <= 15);

    if (this.playerCombo >= 2) {
      this.dom.p1Combo.classList.remove("hidden");
      this.dom.p1Combo.textContent = `${this.playerCombo} HIT COMBO!`;
    } else {
      this.dom.p1Combo.classList.add("hidden");
    }
  }

  drawDebugBoxes(ctx) {
    if (!this.showHitboxes) return;
    const drawRect = (rect, stroke, fill) => {
      ctx.save();
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
      ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
      ctx.restore();
    };

    // Area tubuh (Hurtbox) warna hijau
    drawRect(this.player.getHurtbox(), "#4dff88", "rgba(77, 255, 136, 0.14)");
    drawRect(this.enemy.getHurtbox(), "#4dff88", "rgba(77, 255, 136, 0.14)");

    // Area serangan (Hitbox) warna merah
    const p1Hit = this.player.getActiveHitbox();
    const p2Hit = this.enemy.getActiveHitbox();
    if (p1Hit) drawRect(p1Hit, "#ff4757", "rgba(255, 71, 87, 0.28)");
    if (p2Hit) drawRect(p2Hit, "#ff4757", "rgba(255, 71, 87, 0.28)");

    for (const proj of this.projectiles) {
      drawRect(proj.getHitbox(), "#ffa502", "rgba(255, 165, 2, 0.26)");
    }
  }

  render() {
    const ctx = this.ctx;
    ctx.save();

    if (this.cameraShake > 0.2) {
      const sx = (Math.random() - 0.5) * this.cameraShake * 1.4;
      const sy = (Math.random() - 0.5) * this.cameraShake * 1.1;
      ctx.translate(sx, sy);
    }

    // Latar malam Nusantara
    const bgStage = this.mode === "title" ? this.selectedStageIndex : this.currentStageIndex;
    this.scene.drawBack(ctx, this.time, bgStage);

    // Kilat latar dramatis saat Tebasan Keris aktif
    if (this.superFlashTimer > 0) {
      ctx.fillStyle = "rgba(10, 6, 18, 0.62)";
      ctx.fillRect(0, 0, GAME_CONFIG.canvas.width, GAME_CONFIG.canvas.height);
      const beam = ctx.createLinearGradient(0, this.player.y - 140, GAME_CONFIG.canvas.width, this.player.y - 50);
      beam.addColorStop(0, "rgba(255, 180, 60, 0.05)");
      beam.addColorStop(0.5, "rgba(255, 224, 128, 0.32)");
      beam.addColorStop(1, "rgba(255, 84, 48, 0.05)");
      ctx.fillStyle = beam;
      ctx.fillRect(0, this.player.y - 170, GAME_CONFIG.canvas.width, 140);
    }

    // Petarung & proyektil (tampil saat duel berjalan atau preview samar di latar menu)
    if (this.mode !== "title") {
      CharacterRenderer.drawFighter(ctx, this.enemy, this.time);
      CharacterRenderer.drawFighter(ctx, this.player, this.time);
      for (const proj of this.projectiles) {
        proj.draw(ctx);
      }
      this.particles.draw(ctx);
      this.drawDebugBoxes(ctx);
    }

    // Kabut depan, kelopak kamboja, dan kunang-kunang
    this.scene.drawFront(ctx, this.time);
    ctx.restore();
  }

  loop(now) {
    const dt = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;

    this.update(dt);
    this.render();
    requestAnimationFrame((ts) => this.loop(ts));
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.duelHantuGame = new DuelGame();
});

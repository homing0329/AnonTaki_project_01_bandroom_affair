/**
 * Office Affair — Phase 1 Prototype
 * Vanilla JS modular architecture (stubs + minimal runnable flow)
 */

/* =============================================================================
 * GAME CONFIG
 * ============================================================================= */

const GAME_CONFIG = {
  gameDuration: 90,
  goodEndMinScore: 800,
  horrorEndMinScore: 4000,

  bossStates: {
    IDLE: 'IDLE',
    PREPARE: 'PREPARE',
    LOOKING: 'LOOKING',
    CAUGHT: 'CAUGHT',
  },

  coupleStates: {
    ARGUING: 'ARGUING',
    KISSING: 'KISSING',
  },

  bossTiming: {
    idlePoseCountMin: 4,
    idlePoseCountMax: 8,
    idleFrameMin: 800,
    idleFrameMax: 2000,
    preparePhases: [
      { afterElapsedRatio: 0, min: 800, max: 1500 },
      { afterElapsedRatio: 1 / 3, min: 600, max: 1100 },
      { afterElapsedRatio: 2 / 3, min: 500, max: 900 },
    ],
    lookingPoseCountMin: 2,
    lookingPoseCountMax: 6,
    lookingFrameMin: 800,
    lookingFrameMax: 1700,
  },

  coupleTiming: {
    argueFrameMin: 600,
    argueFrameMax: 1800,
    argueAfterAltKissMinMs: 1000,
  },

  kissCycleDuration: 1000,
  breathMultiplierMin: 10,

  // Speed tiers use kisses in the CURRENT hold, not total score.
  // Release the button to reset back to the first tier.
  speedTiers: [
    { minScore: 0, maxScore: 6, multiplier: 4.0, scoreMult: 1 },
    { minScore: 7, maxScore: 12, multiplier: 6, scoreMult: 2 },
    { minScore: 13, maxScore: 18, multiplier: 8, scoreMult: 3 },
    { minScore: 19, maxScore: 24, multiplier: 11, scoreMult: 4 },
    { minScore: 25, maxScore: Infinity, multiplier: 14, scoreMult: 5 },
  ],

  caught: {
    triggerDurationMs: 3000,
    sadFrameDurationMs: 300,
    sadSequenceDurationMs: 5000,
    endingOverlayMs: 7000,
  },

  endingSequence: {
    imageIntroMs: 3000,
    lineIntervalMs: 2500,
    clickGuardMs: 350,
    stepCooldownMs: 220,
  },

  demo: {
    idleTriggerMs: 10000,
    playerName: 'DEMO',
    caughtWindowSec: 20,
    forcePrepareAtSec: 9,
    kissStartDelayMinMs: 280,
    kissStartDelayMaxMs: 520,
    kissStopDelayMinMs: 180,
    kissStopDelayMaxMs: 320,
    endingImageIntroMs: 950,
    endingLineIntervalMs: 850,
    settlementHoldMs: 2000,
    exitArmDelayMs: 200,
    mouseMoveThresholdPx: 8,
  },

  horror: {
    introStage1DurationMs: 2000,
    introStage2DurationMs: 2000,
    blackoutDurationMs: 3000,
    cgDisplayDurationMs: 4600,
    entryClickGuardMs: 320,
    stepClickCooldownMs: 120,
    dialogues: [
      '你覺得這樣很好玩？',
      '不惜使用作弊碼、不惜一切的手段',
      '不惜玩弄我們的感情',
      '看著我們永無止境的親熱',
      '就只是為了你的遊戲分數？',
      '你覺得這樣很好玩？',
      '你覺得這樣很好玩？',
      '你覺得這樣很好玩？',
    ],
  },

  leaderboardKey: 'officeAffairLeaderboard',
  leaderboardMaxEntries: 20,
  leaderboardClearPassword: 'Archspire',

  // Character art — one asset set per group (A solo, BC shared, DE shared)
  characterAssets: {
    A: {
      frames: ['Pics/A01.webp', 'Pics/A02.webp', 'Pics/A03.webp'],
      frameDurationMs: 1200,
      horror: 'Pics/A_horror_01.webp',
    },
    BC: {
      idle: [
        'Pics/BC_normal_01.webp',
        'Pics/BC_normal_02.webp',
        'Pics/BC_normal_03.webp',
        'Pics/BC_normal_04.webp',
        'Pics/BC_normal_05.webp',
        'Pics/BC_normal_06.webp',
        'Pics/BC_normal_07.webp',
        'Pics/BC_normal_08.webp',
      ],
      prepare: [
        'Pics/BC_prepare_01.webp',
        'Pics/BC_prepare_02.webp',
      ],
      lookingIntro: 'Pics/BC_alert_05.webp',
      looking: [
        'Pics/BC_alert_01.webp',
        'Pics/BC_alert_02.webp',
        'Pics/BC_alert_03.webp',
        'Pics/BC_alert_04.webp',
      ],
      trigger: 'Pics/BC_trigger_01.webp',
      sad: ['Pics/BC_sad_01.webp', 'Pics/BC_sad_02.webp'],
      horror: ['Pics/BC_horror_01.webp', 'Pics/BC_horror_02.webp'],
    },
    DE: {
      arguingIntroAfterAltKiss: 'Pics/DE_argue_05.webp',
      arguingFrames: [
        'Pics/DE_argue_01.webp',
        'Pics/DE_argue_02.webp',
        'Pics/DE_argue_03.webp',
        'Pics/DE_argue_04.webp',
      ],
      kissingFrames: [
        'Pics/DE_kiss_01.webp',
        'Pics/DE_kiss_02.webp',
      ],
      kissingFramesAlt: [
        'Pics/DE_kiss_03.webp',
        'Pics/DE_kiss_04.webp',
      ],
      trigger: 'Pics/DE_trigger_01.webp',
      sad: ['Pics/DE_sad_01.webp', 'Pics/DE_sad_02.webp'],
      horror: ['Pics/DE_horror_01.webp', 'Pics/DE_horror_02.webp'],
    },
    F: {
      trigger: 'Pics/F_crying_01.webp',
      sad: ['Pics/F_crying_02.webp', 'Pics/F_crying_03.webp'],
    },
    endings: {
      bad: 'Pics/bad_end.webp',
      good: 'Pics/good_end.webp?v=2',
      normal: 'Pics/normal_end.webp',
      horror: 'Pics/horror_end.webp',
    },
  },
};

function randomInt(min, max) {
  return Math.floor(min + Math.random() * (max - min + 1));
}

function randomMs(min, max) {
  return randomInt(min, max);
}

function randomBimodalMs(min, max) {
  if (min >= max) return min;
  const roll = Math.random();
  const range = max - min;

  if (roll < 0.4) {
    // 40% 機率：偏快 (前 33% 區間)
    return Math.floor(min + Math.random() * (range * 0.33));
  } else if (roll < 0.6) {
    // 20% 機率：中等過渡 (中間 34% 區間，保留自然過渡)
    return Math.floor(min + range * 0.33 + Math.random() * (range * 0.34));
  } else {
    // 40% 機率：偏慢 (後 33% 區間)
    return Math.floor(max - Math.random() * (range * 0.33));
  }
}

function getPrepareDurationMs(elapsedRatio) {
  const phases = GAME_CONFIG.bossTiming.preparePhases;
  let phase = phases[0];
  for (const candidate of phases) {
    if (elapsedRatio >= candidate.afterElapsedRatio) phase = candidate;
  }
  return randomMs(phase.min, phase.max);
}

function pickRandom(list, exclude) {
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  const pool = exclude ? list.filter((item) => item !== exclude) : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

/* =============================================================================
 * SPEED & SCORE TIERS
 * ============================================================================= */

function getKissTier(holdKissCount) {
  const tier = GAME_CONFIG.speedTiers.find(
    (t) => holdKissCount >= t.minScore && holdKissCount <= t.maxScore
  );
  return tier || GAME_CONFIG.speedTiers[0];
}

function getKissSpeedMultiplier(holdKissCount) {
  return getKissTier(holdKissCount).multiplier;
}

function getKissScoreMultiplier(holdKissCount) {
  return getKissTier(holdKissCount).scoreMult || 1;
}

/* =============================================================================
 * ENDING SYSTEM (standalone function — ready for game-over flow)
 * ============================================================================= */

function determineEnding(wasCaught, score) {
  if (wasCaught) return 'BAD END';
  if (score >= GAME_CONFIG.goodEndMinScore) return 'PERFECT END';
  return 'NORMAL END';
}

/* =============================================================================
 * SCORE SYSTEM
 * ============================================================================= */

class ScoreSystem {
  constructor() {
    this.score = 0;
    this.kissCount = 0;
  }

  reset() {
    this.score = 0;
    this.kissCount = 0;
  }

  // 每一輪親吻分數不用一同顯示親吻次數：只增加親吻次數，分數維持不變
  addKiss() {
    this.kissCount += 1;
    return { score: this.score, kissCount: this.kissCount };
  }

  addBonusScore(points) {
    this.score += points;
    return { score: this.score, kissCount: this.kissCount };
  }

  getScore() {
    return this.score;
  }

  getKissCount() {
    return this.kissCount;
  }
}

/* =============================================================================
 * TIMER SYSTEM
 * ============================================================================= */

class TimerSystem {
  constructor(durationSec, onTick, onComplete) {
    this.durationSec = durationSec;
    this.remainingSec = durationSec;
    this.onTick = onTick;
    this.onComplete = onComplete;
    this._timeoutId = null;
    this._running = false;
    this._paused = false;
    this._nextTickAt = 0;
    this._remainingInTickMs = 1000;
  }

  start() {
    this.stop();
    this.remainingSec = this.durationSec;
    this._running = true;
    this._paused = false;
    this._scheduleNextTick(1000);
  }

  _scheduleNextTick(delayMs) {
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
    const safeDelay = Math.max(50, delayMs);
    this._remainingInTickMs = safeDelay;
    this._nextTickAt = Date.now() + safeDelay;
    this._timeoutId = setTimeout(() => {
      this._timeoutId = null;
      if (!this._running || this._paused) return;
      this.remainingSec -= 1;
      this.onTick(this.remainingSec);
      if (this.remainingSec <= 0) {
        this.stop();
        this.onComplete();
        return;
      }
      this._scheduleNextTick(1000);
    }, safeDelay);
  }

  pause() {
    if (!this._running || this._paused) return;
    this._paused = true;
    this._remainingInTickMs = Math.max(50, this._nextTickAt - Date.now());
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
  }

  resume() {
    if (!this._running || !this._paused) return;
    this._paused = false;
    this._scheduleNextTick(this._remainingInTickMs);
  }

  stop() {
    this._running = false;
    this._paused = false;
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
  }

  getRemaining() {
    return this.remainingSec;
  }
}

/* =============================================================================
 * BOSS STATE MACHINE
 * IDLE → PREPARE → LOOKING → IDLE ...
 * LOOKING + KISSING → CAUGHT
 * ============================================================================= */

class BossStateMachine {
  constructor({ characterAnim, onStateChange, isKissing, onCaught }) {
    this.characterAnim = characterAnim;
    this.onStateChange = onStateChange;
    this.isKissing = isKissing;
    this.onCaught = onCaught;
    this.state = GAME_CONFIG.bossStates.IDLE;
    this._running = false;
    this._paused = false;
    this._timeoutId = null;
    this._scheduledAt = 0;
    this._scheduledDelay = 0;
    this._scheduledFn = null;
    this._remainingMs = 0;
    this._posesRemaining = 0;
    this.isInvincible = false;
  }

  setInvincible(enabled) {
    this.isInvincible = Boolean(enabled);
  }

  reset() {
    this._paused = false;
    this._scheduledFn = null;
    this._clearTimer();
    this.setState(GAME_CONFIG.bossStates.IDLE);
  }

  setState(nextState) {
    this.state = nextState;
    if (this.onStateChange) this.onStateChange(nextState);
  }

  getState() {
    return this.state;
  }

  start() {
    this.stop();
    this._running = true;
    this._paused = false;
    this._runIdle();
  }

  pause() {
    if (!this._running || this._paused) return;
    this._paused = true;
    if (this._timeoutId) {
      this._remainingMs = Math.max(50, this._scheduledDelay - (Date.now() - this._scheduledAt));
      this._clearTimer();
    }
  }

  resume() {
    if (!this._running || !this._paused) return;
    this._paused = false;
    if (this._scheduledFn) {
      const fn = this._scheduledFn;
      this._schedule(this._remainingMs || 200, fn);
    }
  }

  stop() {
    this._running = false;
    this._paused = false;
    this._scheduledFn = null;
    this._clearTimer();
  }

  checkCaught() {
    if (this.isInvincible) return false;
    if (!this._running || this._paused) return false;
    if (this.state !== GAME_CONFIG.bossStates.LOOKING) return false;
    if (!this.isKissing()) return false;
    this._triggerCaught();
    return true;
  }

  forcePrepareIfIdle() {
    if (!this._running || this._paused) return false;
    if (this.state !== GAME_CONFIG.bossStates.IDLE) return false;
    this._clearTimer();
    this._runPrepare();
    return true;
  }

  _clearTimer() {
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
  }

  _schedule(ms, fn) {
    this._clearTimer();
    this._scheduledDelay = ms;
    this._scheduledAt = Date.now();
    this._scheduledFn = fn;
    this._timeoutId = setTimeout(() => {
      this._timeoutId = null;
      this._scheduledFn = null;
      if (!this._running || this._paused) return;
      fn();
    }, ms);
  }

  _runIdle() {
    if (!this._running) return;
    this.setState(GAME_CONFIG.bossStates.IDLE);
    this._posesRemaining = randomInt(
      GAME_CONFIG.bossTiming.idlePoseCountMin,
      GAME_CONFIG.bossTiming.idlePoseCountMax
    );
    this._playNextIdlePose();
  }

  _playNextIdlePose() {
    if (!this._running) return;
    const duration = this.characterAnim.showBCIdle();
    this._posesRemaining -= 1;

    if (this._posesRemaining > 0) {
      this._schedule(duration, () => this._playNextIdlePose());
      return;
    }

    this._schedule(duration, () => this._runPrepare());
  }

  _runPrepare() {
    if (!this._running) return;
    this.setState(GAME_CONFIG.bossStates.PREPARE);
    const duration = this.characterAnim.showBCPrepare();
    this._schedule(duration, () => this._runLooking());
  }

  _runLooking() {
    if (!this._running) return;
    this.setState(GAME_CONFIG.bossStates.LOOKING);
    this._posesRemaining = randomInt(
      GAME_CONFIG.bossTiming.lookingPoseCountMin,
      GAME_CONFIG.bossTiming.lookingPoseCountMax
    );

    if (this.isKissing() && !this.isInvincible) {
      this._triggerCaught();
      return;
    }

    this._playNextLookingPose(true);
  }

  _playNextLookingPose(isIntro = false) {
    if (!this._running) return;

    if (this.isKissing() && !this.isInvincible) {
      this._triggerCaught();
      return;
    }

    const duration = this.characterAnim.showBCLooking(isIntro);
    this._posesRemaining -= 1;

    if (this._posesRemaining > 0) {
      this._schedule(duration, () => this._playNextLookingPose(false));
      return;
    }

    this._schedule(duration, () => this._runIdle());
  }

  _triggerCaught() {
    if (!this._running) return;
    this._running = false;
    this._clearTimer();
    this.setState(GAME_CONFIG.bossStates.CAUGHT);
    if (this.onCaught) this.onCaught();
  }
}

/* =============================================================================
 * CHARACTER ANIMATION MANAGER (placeholder visuals)
 * ============================================================================= */

class CharacterAnimationManager {
  constructor({ getElapsedRatio } = {}) {
    this.getElapsedRatio = getElapsedRatio || (() => 0);
    this.elements = {
      A: document.getElementById('character-a'),
      BC: document.getElementById('character-bc'),
      DE: document.getElementById('character-de'),
    };

    // Art asset groups — swap sprites on these containers when art is ready
    this.groups = {
      A: document.getElementById('character-group-a'),
      BC: document.getElementById('character-group-bc'),
      DE: document.getElementById('character-group-de'),
    };

    this.aFrames = GAME_CONFIG.characterAssets.A.frames;

    this.deArguingFrames = GAME_CONFIG.characterAssets.DE.arguingFrames;
    this.deKissingFrames = GAME_CONFIG.characterAssets.DE.kissingFrames;
    this.deKissingFramesAlt = GAME_CONFIG.characterAssets.DE.kissingFramesAlt;

    this._aIndex = 0;
    this._deIndex = 0;
    this._lastBCIdle = null;
    this._lastBCLooking = null;
    this._lastDEArguing = null;
    this._sadIndex = 0;
    this._sadDeadline = 0;

    this._aIntervalId = null;
    this._deTimeoutId = null;
    this._caughtTimeoutId = null;
    this._paused = false;
    this._coupleState = GAME_CONFIG.coupleStates.ARGUING;
    this._triggeredAltKiss = false;
  }

  startInitialKiss() {
    const frames = this.deKissingFrames;

    if (!frames.length) return;

    // 第一次按下 KISS，從 DE_kiss_01.webp 開始
    this._triggeredAltKiss = false;
    this._deIndex = 0;
    this._applyDEFrame(frames);
  }

  advanceKissFrame(useAlt = false) {
    const usingAlt = Boolean(useAlt && this.deKissingFramesAlt && this.deKissingFramesAlt.length);
    const frames = usingAlt ? this.deKissingFramesAlt : this.deKissingFrames;

    if (!frames.length) return false;

    if (usingAlt) {
      this._triggeredAltKiss = true;
    }

    // 01 → 02 → 01 → 02 → ... 或 03 → 04 → 03 → 04 → ...
    this._deIndex =
      (this._deIndex + 1) % frames.length;

    this._applyDEFrame(frames);

    // 只有 01 → 02 或 03 → 04（index === 1）才算完成一次 Kiss
    const completedKiss =
      this._deIndex === 1;

    return completedKiss;
  }

  start() {
    this.stop();

    this._paused = false;
    this._triggeredAltKiss = false;
    this._aIndex = 0;
    this._deIndex = 0;
    this._lastBCIdle = null;
    this._lastBCLooking = null;
    this._lastDEArguing = null;

    this._startAAnimation();
    this.setCoupleState(GAME_CONFIG.coupleStates.ARGUING);
    this.hideDEBreath();
    this.hideF();
  }

  pause() {
    if (this._paused) return;
    this._paused = true;
    if (this._aIntervalId) {
      clearInterval(this._aIntervalId);
      this._aIntervalId = null;
    }
    this._clearDETimer();
  }

  resume() {
    if (!this._paused) return;
    this._paused = false;
    this._startAAnimation();
    if (this._coupleState === GAME_CONFIG.coupleStates.ARGUING) {
      this._playNextDEArgue();
    }
  }

  stop({ includeA = true } = {}) {
    this._paused = false;
    this._triggeredAltKiss = false;
    if (includeA && this._aIntervalId) {
      clearInterval(this._aIntervalId);
      this._aIntervalId = null;
    }

    this._clearDETimer();

    this._clearCaughtTimer();
    this.hideF();
    this.hideDEBreath();
  }

  resetSpritesToDefault() {
    this.elements.DE?.classList.remove('is-kissing');
    this.hideDEBreath();
    this.hideF();
    if (this.aFrames.length) this.setAImage(this.aFrames[0]);
    const bcIdle = GAME_CONFIG.characterAssets.BC.idle;
    if (bcIdle && bcIdle.length) this.setBCImage(bcIdle[0]);
    if (this.deArguingFrames.length) this.setDEImage(this.deArguingFrames[0]);
  }

  waitForSpritesReady(timeoutMs = 80) {
    const sprites = [
      document.getElementById('character-a-sprite'),
      document.getElementById('character-bc-sprite'),
      document.getElementById('character-de-sprite'),
    ].filter(Boolean);

    const decodeAll = Promise.all(
      sprites.map((img) => {
        if (typeof img.decode === 'function') {
          return img.decode().catch(() => {});
        }
        return Promise.resolve();
      })
    );

    const timeout = new Promise((resolve) => setTimeout(resolve, timeoutMs));
    return Promise.race([decodeAll, timeout]);
  }

  _clearDETimer() {
    if (this._deTimeoutId) {
      clearTimeout(this._deTimeoutId);
      this._deTimeoutId = null;
    }
  }

  _clearCaughtTimer() {
    if (this._caughtTimeoutId) {
      clearTimeout(this._caughtTimeoutId);
      this._caughtTimeoutId = null;
    }
  }

  _startAAnimation() {
    if (!this.aFrames.length) return;
    if (this._aIntervalId) return;

    this._applyAFrame();
    const duration = GAME_CONFIG.characterAssets.A.frameDurationMs;
    this._aIntervalId = setInterval(() => {
      this._aIndex = (this._aIndex + 1) % this.aFrames.length;
      this._applyAFrame();
    }, duration);
  }

  showBCIdle() {
    const frames = GAME_CONFIG.characterAssets.BC.idle;
    const frame = pickRandom(frames, this._lastBCIdle);
    this._lastBCIdle = frame;
    this.setBCImage(frame);
    return randomBimodalMs(
      GAME_CONFIG.bossTiming.idleFrameMin,
      GAME_CONFIG.bossTiming.idleFrameMax
    );
  }

  showBCPrepare() {
    const last = this._lastBCIdle ? this._lastBCIdle.split('/').pop() : '';
    // 規則：01、02、05、06 使用 BC_prepare_02；03、04、07、08 使用 BC_prepare_01
    const usePrepare02 = [
      'BC_normal_01.webp',
      'BC_normal_02.webp',
      'BC_normal_05.webp',
      'BC_normal_06.webp',
    ].includes(last);

    const frame = usePrepare02
      ? 'Pics/BC_prepare_02.webp'
      : 'Pics/BC_prepare_01.webp';

    this.setBCImage(frame);
    return getPrepareDurationMs(this.getElapsedRatio());
  }

  showBCLooking(isIntro = false) {
    const introFrame = GAME_CONFIG.characterAssets.BC.lookingIntro;
    if (isIntro && introFrame) {
      this._lastBCLooking = null;
      this.setBCImage(introFrame);
    } else {
      const frames = GAME_CONFIG.characterAssets.BC.looking;
      const frame = pickRandom(frames, this._lastBCLooking);
      this._lastBCLooking = frame;
      this.setBCImage(frame);
    }
    return randomBimodalMs(
      GAME_CONFIG.bossTiming.lookingFrameMin,
      GAME_CONFIG.bossTiming.lookingFrameMax
    );
  }

  setAImage(src) {
    const sprite = document.getElementById('character-a-sprite');
    if (sprite && src) sprite.src = src;
  }

  setBCImage(src) {
    const sprite = document.getElementById('character-bc-sprite');
    if (sprite && src) sprite.src = src;
  }

  setDEImage(src) {
    const sprite = document.getElementById('character-de-sprite');
    if (sprite && src) sprite.src = src;
  }

  showHorrorState(stage = 0) {
    this.stop({ includeA: true });
    this.hideDEBreath();
    this.elements.DE?.classList.remove('is-kissing');
    this.setAImage(GAME_CONFIG.characterAssets.A.horror);
    const bcHorror = GAME_CONFIG.characterAssets.BC.horror;
    const deHorror = GAME_CONFIG.characterAssets.DE.horror;
    this.setBCImage(Array.isArray(bcHorror) ? (bcHorror[stage] || bcHorror[0]) : bcHorror);
    this.setDEImage(Array.isArray(deHorror) ? (deHorror[stage] || deHorror[0]) : deHorror);
  }

  setFImage(src) {
    const sprite = document.getElementById('character-f-sprite');
    if (sprite && src) sprite.src = src;
  }

  showF(src) {
    const el = document.getElementById('character-f');
    this.setFImage(src);
    if (el) el.hidden = false;
  }

  hideF() {
    const el = document.getElementById('character-f');
    if (el) el.hidden = true;
  }

  playCaughtSequence(onComplete) {
    this.stop({ includeA: false });
    this.setBCImage(GAME_CONFIG.characterAssets.BC.trigger);
    this.setDEImage(GAME_CONFIG.characterAssets.DE.trigger);
    this.showF(GAME_CONFIG.characterAssets.F.trigger);

    this._sadSequence = [
      { bc: GAME_CONFIG.characterAssets.BC.sad[0] },
      { de: GAME_CONFIG.characterAssets.DE.sad[0] },
      { f: GAME_CONFIG.characterAssets.F.sad[0] },
      { bc: GAME_CONFIG.characterAssets.BC.sad[1] },
      { de: GAME_CONFIG.characterAssets.DE.sad[1] },
      { f: GAME_CONFIG.characterAssets.F.sad[1] },
    ];

    this._caughtTimeoutId = setTimeout(() => {
      this._sadIndex = 0;
      this._sadDeadline = Date.now() + GAME_CONFIG.caught.sadSequenceDurationMs;
      this.setFImage(GAME_CONFIG.characterAssets.F.sad[0]);
      this._playSadStep(onComplete);
    }, GAME_CONFIG.caught.triggerDurationMs);
  }

  _playSadStep(onComplete) {
    const remaining = this._sadDeadline - Date.now();
    const minSteps = this._sadSequence.length * 2; // 保證每張圖片至少輪播 2 次（6 步驟 × 2 = 12 步）
    if (remaining <= 0 && this._sadIndex >= minSteps) {
      if (onComplete) onComplete();
      return;
    }

    const step = this._sadSequence[this._sadIndex % this._sadSequence.length];
    if (step.bc) this.setBCImage(step.bc);
    if (step.de) this.setDEImage(step.de);
    if (step.f) this.setFImage(step.f);
    this._sadIndex += 1;

    const wait = GAME_CONFIG.caught.sadFrameDurationMs;
    this._caughtTimeoutId = setTimeout(() => {
      this._playSadStep(onComplete);
    }, wait);
  }

  setCoupleState(state) {
    this._coupleState = state;
    const isKissing =
      state === GAME_CONFIG.coupleStates.KISSING;

    const showArgue05 = !isKissing && this._triggeredAltKiss;
    if (!isKissing) {
      this.hideDEBreath();
      this._triggeredAltKiss = false;
    }

    this.elements.DE?.classList.toggle('is-kissing', isKissing);

    // 每次切換狀態時重新開始 DE 圖片循環
    if (!this._paused) {
      this._startDEAnimation(isKissing, { showArgue05 });
    }
  }

  _startDEAnimation(isKissing, { showArgue05 = false } = {}) {
    this._clearDETimer();

    this._deIndex = 0;

    const frames = isKissing
      ? this.deKissingFrames
      : this.deArguingFrames;

    if (!frames.length) return;

    // Kiss 圖片切換速度由 KissSystem 的 cycle 控制。
    // 因此 KISS 狀態下不在這裡使用計時器。
    if (isKissing) {
      this._applyDEFrame(frames);
      return;
    }

    // 若本輪親吻曾觸發 kiss 03/04，結束後先播放 DE_argue_05 至少 1 秒（期間仍可隨時再按 KISS）
    const argue05 = GAME_CONFIG.characterAssets.DE.arguingIntroAfterAltKiss;
    if (showArgue05 && argue05) {
      this.setDEImage(argue05);
      const timing = GAME_CONFIG.coupleTiming || {};
      const minMs = timing.argueAfterAltKissMinMs ?? 1000;
      const maxMs = Math.max(minMs, timing.argueFrameMax ?? 1800);
      const duration = randomMs(minMs, maxMs);
      this._deTimeoutId = setTimeout(() => {
        this._playNextDEArgue();
      }, duration);
      return;
    }

    // ARGUING 狀態使用隨機抽取圖片 + 隨機時間播放
    this._playNextDEArgue();
  }

  _playNextDEArgue() {
    if (!this.deArguingFrames.length) return;

    const frame = pickRandom(this.deArguingFrames, this._lastDEArguing);
    this._lastDEArguing = frame;
    this.setDEImage(frame);

    const timing = GAME_CONFIG.coupleTiming || {};
    const min = timing.argueFrameMin ?? 600;
    const max = timing.argueFrameMax ?? 1800;
    const duration = randomMs(min, max);

    this._deTimeoutId = setTimeout(() => {
      this._playNextDEArgue();
    }, duration);
  }

  _applyDEFrame(frames) {
    if (!frames || !frames.length) return;

    const frame = frames[this._deIndex % frames.length];

    const sprite = document.getElementById('character-de-sprite');

    if (!sprite) return;

    sprite.src = frame;
  }

  _applyAFrame() {
    const sprite = document.getElementById('character-a-sprite');
    if (sprite && this.aFrames[this._aIndex]) {
      sprite.src = this.aFrames[this._aIndex];
    }
  }

  showDEBreath() {
    const el = document.getElementById('character-de-breath');
    if (el) el.hidden = false;
  }

  hideDEBreath() {
    const el = document.getElementById('character-de-breath');
    if (el) el.hidden = true;
  }
}

/* =============================================================================
 * KISS SYSTEM
 * ============================================================================= */

class KissSystem {
  constructor(scoreSystem, characterAnim, onScoreChange, scorePopup) {
    this.scoreSystem = scoreSystem;
    this.characterAnim = characterAnim;
    this.onScoreChange = onScoreChange;
    this.scorePopup = scorePopup;

    this.isKissing = false;
    this.holdKissCount = 0;
    this.pendingBonus = 0;
    this._cycleTimeoutId = null;
    this.customSpeedMultiplier = null;
  }

  setCustomSpeed(multiplier) {
    this.customSpeedMultiplier = (typeof multiplier === 'number' && multiplier > 0) ? multiplier : null;
  }

  /**
   * Start the Kiss Cycle.
   *
   * 玩家按住 KISS 後：
   * ARGUING → KISSING
   *
   * 每完成一個完整 Kiss Cycle：
   * score + 1（先顯示每次親吻次數*1的分數）
   *
   * Cycle 完成後會自動開始下一個 Cycle。
   */
  startKissing() {
    if (this.isKissing) return;

    this.isKissing = true;
    this.holdKissCount = 0;
    this.characterAnim.hideDEBreath();

    this.characterAnim.setCoupleState(
      GAME_CONFIG.coupleStates.KISSING
    );

    // 第一次按下 KISS，先顯示 DE_kiss_01.webp
    this.characterAnim.startInitialKiss();

    // 自訂 BPM 模式：若速度 >= 10 倍，一按下即刻觸發深情喘氣特效
    if (this.customSpeedMultiplier && this.customSpeedMultiplier >= GAME_CONFIG.breathMultiplierMin) {
      this.characterAnim.showDEBreath();
    }

    this._scheduleNextCycle();
  }

  /**
   * Schedule one Kiss Cycle.
   */
  _scheduleNextCycle() {
    if (!this.isKissing) return;

    // 自訂 BPM 速度模式：速度即刻變為 指定倍率，無需累積親吻次數
    const speedMultiplier = this.customSpeedMultiplier !== null
      ? this.customSpeedMultiplier
      : getKissSpeedMultiplier(this.holdKissCount);

    const cycleDuration =
      GAME_CONFIG.kissCycleDuration / speedMultiplier;

    this._cycleTimeoutId = setTimeout(() => {
      this._cycleTimeoutId = null;

      // 切換 Kiss 圖片：
      // < 13 分：DE_kiss_01.webp ↔ DE_kiss_02.webp
      // >= 13 分：DE_kiss_03.webp ↔ DE_kiss_04.webp（02 之後切換到 03，04 才計算分數）
      const useAlt = this.holdKissCount >= 13;
      const completedKiss =
        this.characterAnim.advanceKissFrame(useAlt);

      // 只有 DE_kiss_01.webp → DE_kiss_02.webp 或 DE_kiss_03.webp → DE_kiss_04.webp 才加分
      if (completedKiss) {
        this.holdKissCount += 1;

        if (
          (this.customSpeedMultiplier !== null && this.customSpeedMultiplier >= GAME_CONFIG.breathMultiplierMin) ||
          getKissSpeedMultiplier(this.holdKissCount) >= GAME_CONFIG.breathMultiplierMin
        ) {
          this.characterAnim.showDEBreath();
        }

        // 每一輪親吻分數不用一同顯示親吻次數：只增加親吻次數，分數不變
        const scoreData = this.scoreSystem.addKiss();

        // Show live kiss counter above DE
        if (this.scorePopup) {
          this.scorePopup.showKissCounter(this.holdKissCount);
        }

        // 通知 GameManager / UI 更新 HUD
        if (this.onScoreChange) {
          this.onScoreChange(scoreData);
        }
      }

      // 下一個 Cycle
      this._scheduleNextCycle();

    }, cycleDuration);
  }

  /**
   * Stop Kiss Cycle immediately.
   *
   * 玩家放開 KISS：
   * KISSING → ARGUING
   */
  stopKissing() {
    this.characterAnim.hideDEBreath();
    if (!this.isKissing) return;

    const prevCount = this.holdKissCount;
    const prevMult = getKissScoreMultiplier(prevCount);
    const roundScore = prevCount * prevMult;

    this.isKissing = false;
    this.holdKissCount = 0;

    if (this._cycleTimeoutId) {
      clearTimeout(this._cycleTimeoutId);
      this._cycleTimeoutId = null;
    }

    this.characterAnim.setCoupleState(
      GAME_CONFIG.coupleStates.ARGUING
    );

    // Play combo merge animation above DE, then float to HUD score and stack score upon arrival
    if (this.scorePopup && prevCount > 0) {
      this.pendingBonus += roundScore;
      this.scorePopup.playComboMerge(prevCount, prevMult, roundScore, (scoreToAdd) => {
        if (this.pendingBonus >= scoreToAdd) {
          this.pendingBonus -= scoreToAdd;
          const updated = this.scoreSystem.addBonusScore(scoreToAdd);
          if (this.onScoreChange) {
            this.onScoreChange(updated);
          }
        }
      });
    }
  }

  freeze() {
    const prevCount = this.holdKissCount;
    const prevMult = getKissScoreMultiplier(prevCount);
    const roundScore = prevCount * prevMult;

    this.isKissing = false;
    this.holdKissCount = 0;

    if (this._cycleTimeoutId) {
      clearTimeout(this._cycleTimeoutId);
      this._cycleTimeoutId = null;
    }

    this.characterAnim.hideDEBreath();

    // Play combo merge even on freeze (caught)
    if (this.scorePopup && prevCount > 0) {
      this.pendingBonus += roundScore;
      this.scorePopup.playComboMerge(prevCount, prevMult, roundScore, (scoreToAdd) => {
        if (this.pendingBonus >= scoreToAdd) {
          this.pendingBonus -= scoreToAdd;
          const updated = this.scoreSystem.addBonusScore(scoreToAdd);
          if (this.onScoreChange) {
            this.onScoreChange(updated);
          }
        }
      });
    }
  }

  commitPendingScore() {
    if (this.pendingBonus > 0) {
      const toAdd = this.pendingBonus;
      this.pendingBonus = 0;
      const updated = this.scoreSystem.addBonusScore(toAdd);
      if (this.onScoreChange) {
        this.onScoreChange(updated);
      }
    }
  }

  reset() {
    this.stopKissing();
    if (this.scorePopup) this.scorePopup.clear();
    this.pendingBonus = 0;
  }

  getIsKissing() {
    return this.isKissing;
  }
}

/* =============================================================================
 * SCORE POPUP MANAGER — floating combo / score animation above DE
 * ============================================================================= */

class ScorePopupManager {
  constructor() {
    this.layer = document.getElementById('de-score-popup-layer');
    this.hudScore = document.getElementById('hud-score');
    this._currentCounterEl = null;
    this._animTimeoutId = null;
    this._pendingMerge = null;
    this._flyTimeoutIds = [];
  }

  /** Flush any in-progress combo merge immediately into a flying score */
  _flushPendingMerge() {
    if (this._animTimeoutId) {
      clearTimeout(this._animTimeoutId);
      this._animTimeoutId = null;
    }
    if (this._pendingMerge) {
      const { totalPoints, onArrive } = this._pendingMerge;
      this._pendingMerge = null;
      this._launchFly(totalPoints, onArrive);
    }
  }

  /** Clear all popups and pending animations */
  clear() {
    if (this._animTimeoutId) {
      clearTimeout(this._animTimeoutId);
      this._animTimeoutId = null;
    }
    this._pendingMerge = null;
    if (this._flyTimeoutIds && this._flyTimeoutIds.length) {
      this._flyTimeoutIds.forEach((id) => clearTimeout(id));
      this._flyTimeoutIds = [];
    }
    if (this.hudScore) {
      this.hudScore.classList.remove('hud__value--bump');
    }
    if (this.layer) this.layer.innerHTML = '';
    this._currentCounterEl = null;
    document.querySelectorAll('.de-score-fly').forEach((el) => el.remove());
  }

  /**
   * Show or update the live kiss counter while player is holding.
   * Called on every completed kiss cycle.
   */
  showKissCounter(holdKissCount) {
    if (!this.layer) return;

    // If a previous combo merge is still animating, launch it immediately so it never collides or gets lost
    if (this._pendingMerge || this._animTimeoutId) {
      this._flushPendingMerge();
      this.layer.innerHTML = '';
      this._currentCounterEl = null;
    }

    // Remove previous counter (re-trigger animation)
    if (this._currentCounterEl) {
      this._currentCounterEl.remove();
    }

    const el = document.createElement('span');
    el.className = 'de-kiss-counter';
    el.textContent = holdKissCount;
    this.layer.appendChild(el);
    this._currentCounterEl = el;
  }

  /**
   * On kiss release: play the combo merge sequence.
   *
   * 1. If scoreMult > 1: Show "count × mult" merge animation colliding into result pop
   * 2. If scoreMult <= 1: Direct float
   * 3. Float "+roundScore" up-left towards HUD score
   * 4. When it arrives: bump HUD score and call onArrive callback to stack score
   */
  playComboMerge(holdKissCount, scoreMult, totalPoints, onArrive) {
    // Always flush any previous pending merge so rapid releases never collide or drop points
    this._flushPendingMerge();

    if (!this.layer || holdKissCount <= 0) {
      if (this._currentCounterEl) {
        this._currentCounterEl.remove();
        this._currentCounterEl = null;
      }
      if (this.layer) this.layer.innerHTML = '';
      return;
    }

    // Step 0: remove live counter
    if (this._currentCounterEl) {
      this._currentCounterEl.remove();
      this._currentCounterEl = null;
    }

    // Clear any stale popups in layer
    this.layer.innerHTML = '';

    // If multiplier is 1, skip merge animation, launch fly directly
    if (scoreMult <= 1) {
      this._launchFly(totalPoints, onArrive);
      return;
    }

    this._pendingMerge = { totalPoints, onArrive };

    // Step 1: combo merge "count × mult"
    const mergeEl = document.createElement('span');
    mergeEl.className = 'de-combo-merge';
    mergeEl.innerHTML = `<span class="de-combo-merge__count">${holdKissCount}</span><span class="de-combo-merge__times">×</span><span class="de-combo-merge__mult">${scoreMult}</span>`;
    this.layer.appendChild(mergeEl);

    // Step 2: after 450ms, replace with result pop
    this._animTimeoutId = setTimeout(() => {
      mergeEl.remove();

      const resultEl = document.createElement('span');
      resultEl.className = 'de-combo-result';
      resultEl.textContent = totalPoints;
      this.layer.appendChild(resultEl);

      // Step 3: after 350ms, replace with float-to-HUD
      this._animTimeoutId = setTimeout(() => {
        this._animTimeoutId = null;
        this._pendingMerge = null;
        resultEl.remove();
        this._launchFly(totalPoints, onArrive);
      }, 350);
    }, 450);
  }

  _launchFly(totalPoints, onArrive) {
    const floatEl = document.createElement('div');
    floatEl.className = 'de-score-fly';
    floatEl.textContent = `+${totalPoints}`;

    const layerRect = this.layer ? this.layer.getBoundingClientRect() : null;
    const hudRect = this.hudScore ? this.hudScore.getBoundingClientRect() : null;

    const startX = layerRect ? (layerRect.left + layerRect.width / 2) : (window.innerWidth * 0.75);
    const startY = layerRect ? (layerRect.top + layerRect.height / 2) : (window.innerHeight * 0.55);

    const targetX = hudRect ? (hudRect.left + hudRect.width / 2) : (startX - 350);
    const targetY = hudRect ? (hudRect.top + hudRect.height / 2) : (startY - 280);

    const deltaX = targetX - startX;
    const deltaY = targetY - startY;

    floatEl.style.left = `${startX}px`;
    floatEl.style.top = `${startY}px`;
    floatEl.style.setProperty('--fly-x', `${deltaX}px`);
    floatEl.style.setProperty('--fly-y', `${deltaY}px`);

    const sceneScale = window.gameSceneScaler?.currentScale || 1;
    const flyScale = Math.max(0.55, Math.min(1, sceneScale));
    floatEl.style.setProperty('--fly-scale', flyScale.toFixed(3));
    floatEl.style.setProperty(
      '--fly-rotate',
      document.body.classList.contains('is-mobile-landscape-rot') ? '90deg' : '0deg'
    );

    document.body.appendChild(floatEl);

    // Flight duration matches CSS animation (800ms)
    const flyTimeoutId = setTimeout(() => {
      floatEl.remove();
      this._flyTimeoutIds = this._flyTimeoutIds.filter((id) => id !== flyTimeoutId);
      this._bumpHudScore();
      if (typeof onArrive === 'function') {
        onArrive(totalPoints);
      }
    }, 800);
    if (!this._flyTimeoutIds) this._flyTimeoutIds = [];
    this._flyTimeoutIds.push(flyTimeoutId);
  }

  _bumpHudScore() {
    if (!this.hudScore) return;
    this.hudScore.classList.remove('hud__value--bump');
    // Force reflow to re-trigger animation
    void this.hudScore.offsetWidth;
    this.hudScore.classList.add('hud__value--bump');
  }
}

/* =============================================================================
 * LEADERBOARD SYSTEM
 * ============================================================================= */

class LeaderboardSystem {
  constructor() {
    this.listEl = document.getElementById('leaderboard-list');
    this.modal = document.getElementById('leaderboard-modal');
  }

  load() {
    try {
      const raw = localStorage.getItem(GAME_CONFIG.leaderboardKey);
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data.filter((item) => item && item.ending !== 'BAD END') : [];
    } catch (err) {
      return [];
    }
  }

  _persist(entries) {
    localStorage.setItem(GAME_CONFIG.leaderboardKey, JSON.stringify(entries));
  }

  /**
   * Insert at the first rank this score can occupy.
   * Equal-or-higher scores take that slot and everyone from there shifts down.
   * Only the top 20 are kept. BAD END runs are excluded.
   */
  saveEntry(entry) {
    if (!entry || entry.ending === 'BAD END') return;
    const max = GAME_CONFIG.leaderboardMaxEntries;
    const entries = this.load();
    const insertAt = entries.findIndex((existing) => entry.score >= existing.score);
    const rankIndex = insertAt === -1 ? entries.length : insertAt;

    if (rankIndex >= max) return;

    entries.splice(rankIndex, 0, {
      playerName: entry.playerName,
      score: entry.score,
      ending: entry.ending,
      date: entry.date,
    });

    if (entries.length > max) entries.length = max;
    this._persist(entries);
  }

  render(entries) {
    if (!this.listEl) return;
    if (!entries.length) {
      const emptyText = window.langManager ? window.langManager.get('leaderboardEmpty') : '尚無紀錄';
      this.listEl.innerHTML = `<li class="leaderboard-list__empty">${emptyText}</li>`;
      return;
    }
    this.listEl.innerHTML = entries
      .map((e, i) => {
        const rank = i + 1;
        let rankBadge = `${rank}`;
        if (rank === 1) {
          rankBadge = `<span class="leaderboard-podium-badge leaderboard-podium-badge--gold"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><rect x="2" y="3" width="2" height="2"/><rect x="7" y="2" width="2" height="3"/><rect x="12" y="3" width="2" height="2"/><rect x="2" y="5" width="3" height="2"/><rect x="6" y="5" width="4" height="2"/><rect x="11" y="5" width="3" height="2"/><rect x="2" y="7" width="12" height="4"/><rect x="3" y="12" width="10" height="2"/></svg> 1</span>`;
        } else if (rank === 2) {
          rankBadge = `<span class="leaderboard-podium-badge leaderboard-podium-badge--silver"><svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><rect x="4" y="1" width="3" height="4"/><rect x="9" y="1" width="3" height="4"/><rect x="5" y="5" width="6" height="1"/><rect x="4" y="6" width="8" height="6"/><rect x="5" y="12" width="6" height="1"/></svg> 2</span>`;
        } else if (rank === 3) {
          rankBadge = `<span class="leaderboard-podium-badge leaderboard-podium-badge--bronze"><svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><rect x="4" y="1" width="3" height="4"/><rect x="9" y="1" width="3" height="4"/><rect x="5" y="5" width="6" height="1"/><rect x="4" y="6" width="8" height="6"/><rect x="5" y="12" width="6" height="1"/></svg> 3</span>`;
        }
        return `
        <li class="leaderboard-item leaderboard-item--rank-${rank}">
          <span class="leaderboard-list__rank">${rankBadge}</span>
          <span class="leaderboard-list__name">${escapeHtml(e.playerName)}</span>
          <span class="leaderboard-list__score">${e.score}</span>
          <span class="leaderboard-list__ending">${escapeHtml(e.ending)}</span>
        </li>`;
      })
      .join('');
  }

  open() {
    this.render(this.load());
    this.modal?.showModal();
  }

  close() {
    this.modal?.close();
  }

  clear() {
    const promptText = window.langManager ? window.langManager.get('clearPrompt') : '請輸入密碼以清除排行榜：';
    const passErrorText = window.langManager ? window.langManager.get('passwordIncorrect') : '密碼錯誤';
    const password = prompt(promptText);
    if (password === null) return;
    if (password !== GAME_CONFIG.leaderboardClearPassword) {
      alert(passErrorText);
      return;
    }
    localStorage.removeItem(GAME_CONFIG.leaderboardKey);
    this.render([]);
  }
}

/* =============================================================================
 * I18N & LANGUAGE MANAGER
 * ============================================================================= */

const I18N = {
  tc: {
    title: 'Rehearsal room affair',
    playerNameLabel: '玩家名稱',
    playerNamePlaceholder: '輸入你的名字',
    startBtn: '開始遊戲',
    rulesBtn: '遊戲玩法',
    viewLeaderboardBtn: '排行榜',
    playerHud: '玩家',
    kissCountHud: '親吻次數',
    scoreHud: '分數',
    timeHud: '時間',
    kissBtn: 'KISS',
    kissHint: '（按住）',
    kissShortcutHint: '或 長按畫面',
    gameOverTitle: '遊戲結束',
    endPlayerLabel: '玩家：',
    endKissCountLabel: '親吻次數：',
    endScoreLabel: '累積分數：',
    restartBtn: '再玩一次',
    leaderboardTitle: '排行榜',
    leaderboardEmpty: '尚無紀錄',
    closeBtn: '關閉',
    clearBtn: '清除排行榜',
    clearPrompt: '請輸入密碼以清除排行榜：',
    passwordIncorrect: '密碼錯誤',
    defaultPlayerName: '無名氏',
    exitGameBtn: '離開遊戲（返回開始畫面）',
    rulesTitle: '遊戲玩法說明',
    rulesHowTitle: '💋 如何接吻與得分',
    rulesHowDesc: '按住遊戲畫面任意處，愛音和立希就會開始接吻！按住不放，隨著接吻次數增加將累積更多分數！',
    rulesSpeedTitle: '⚡ 連鎖加速與倍數得分機制 (Speed & Score Multipliers)',
    rulesSpeedDesc1: '在同一次長按中接吻次數越多，接吻速度與得分倍率同步加倍（最高達 5 倍加成！）。',
    rulesSpeedDesc2: '當速度達到 10 倍時，將觸發專屬深情喘氣特效！',
    rulesSpeedNote: '※ 只要放開手指或滑鼠，當輪累積次數歸零，下一次接吻速度重置回起始速度。',
    rulesBossTitle: '👀 觀察其他團員動作',
    rulesBossIdle: '專心練習：團員背對著專心排練，請把握時間接吻累積次數！',
    rulesBossPrep: '準備轉頭：團員即將回頭（有轉身預兆動作），隨時準備放手！',
    rulesBossLook: '回頭盯著：團員已轉身盯著！此時絕對不可接吻，否則立即當場抓包！',
    rulesEndingTitle: '🏆 結局判定條件',
    rulesEndingBad: 'BAD END：在團員回頭盯著時接吻被抓到。',
    rulesEndingNormal: `NORMAL END：時間結束存活，但累積分數未達 ${GAME_CONFIG.goodEndMinScore} 分。`,
    rulesEndingGood: `GOOD END：時間結束存活，且累積分數達到 ${GAME_CONFIG.goodEndMinScore} 分以上！`,
    tooltipHowTitle: '💋 如何接吻',
    tooltipHowDesc: '按住遊戲畫面任意處開始親吻，持續按住可累積接吻次數。',
    tooltipSpeedTitle: '⚡ 連鎖加速',
    tooltipSpeedDesc: '同一次按住越久速度越快（最高 20 倍）。達 10 倍速時觸發深情喘氣特效。放開則重置速度。',
    tooltipBossTitle: '👀 觀察團員動作',
    tooltipBossIdle: '專心練習：安全排練中，把握時間接吻！',
    tooltipBossPrep: '準備轉頭：團員即將轉身，隨時準備放開！',
    tooltipBossLook: '回頭盯著：團員正在盯著！絕對不能接吻，否則當場抓包！',
    tooltipEndingTitle: '🏆 結局判定',
    tooltipEndingBad: 'BAD END：在團員回頭時接吻被抓包',
    tooltipEndingNormal: `NORMAL END：存活但未滿 ${GAME_CONFIG.goodEndMinScore} 分`,
    tooltipEndingGood: `GOOD END：存活且達到 ${GAME_CONFIG.goodEndMinScore} 分以上`,
    bossWarningIdle: 'Rehearsing',
    bossWarningPrepare: '⚠ Turning!',
    bossWarningLooking: '👀 Watching!',
    bossWarningCaught: 'Caught!',
    endingBad: 'BAD END',
    endingNormal: 'NORMAL END',
    endingGood: 'PERFECT END',
    endingStories: {
      normal: [
        '愛音和立希都竭盡所能，嘗試向對方表達愛意。',
        '然而，每當感情有所進展時，卻總是因為害怕被其他人察覺而不得不就此停下腳步。',
        '日復一日，兩人的關係看似逐漸靠近，卻始終無法迎來真正的改變。',
      ],
      bad: [
        '愛音和立希之間的親暱舉動，終究還是被其他人當場撞破了。',
        '面對著其他人失望的目光，兩人只好低下頭，跪地向眾人道歉。',
        '或許有好一陣子，兩人不會再有什麼親密的交集......',
      ],
      perfect: [
        '隨著兩人的感情逐步升溫，愛音和立希終於不再掩飾彼此的心意。',
        '這一次，她們不再在意其他人的目光，而是決定攜手走過往後的人生。',
        '眾人的見證下，兩人終於交換了誓言，成為了彼此一生中最重要的伴侶。',
      ],
    },
    preloadLoading: '資源載入中...',
    preloadComplete: '素材載入完成，隨時可開始！',
    horrorToggleOn: '開啟隱藏結局',
    horrorToggleOff: '關閉隱藏結局',
    cheatBtn: '作弊碼',
    creditsBtn: '製作人員',
    creditsTitle: '製作人員名單',
    creditsSubtitle: 'Staff & Illustrators • 點擊 QR Code 可放大掃描',
    creditsRoleProducer: '製作人',
    creditsRoleLeadArt: '立繪・Normal End 畫師',
    creditsRolePerfect: 'Perfect End 畫師',
    creditsRoleBad: 'Bad End 畫師',
    creditsRoleSprite: '立繪畫師',
    creditsZoomHint: '點擊任意處關閉',
    cheatModalTitle: '輸入作弊碼',
    confirmBtn: '確定',
    cheatCodePlaceholder: '請輸入作弊碼',
    cheatBadgeInvincible: '🛡️ UMITAKI (無敵)',
    dockPreferencesLabel: '系統偏好設定',
    dockMissionLabel: '任務與說明控制',
    toggleRotateBtn: '切換橫屏 / 直向顯示',
    endRestoreHint: '點擊任意處返回結算',
    dragWindowHint: '按住可拖動視窗',
    viewBgBtn: '查看背景圖片',
    backToMenuBtn: '回封面',
    exitConfirmTitle: '確定要離開嗎？',
    exitConfirmMsg: '確定要離開目前這局遊戲嗎？本次進度與分數將不會保留。',
    exitCancelBtn: '繼續遊戲',
    exitConfirmBtn: '確認離開',
    cheatNoLeaderboardNote: '（作弊模式不計入排行榜）',
    cheatResultSuccessTitle: '秘籍生效！',
    cheatResultFailTitle: '秘籍無效',
    cheatResultInvincibleMsg: '🛡️ UMITAKI（無敵模式）已開啟！',
    cheatResultSpeedMsg: '⚡ {bpm}BPM（{mult}x 速度）已開啟！',
    cheatResultFailMsg: '輸入的秘籍不正確，請確認後再試。',
    horrorReturnBtn: '返回開始頁面',
    demoBannerTitle: '遊戲示範影片',
    demoBannerHint: '點擊任意處返回首頁',
    openKeyboardBtn: '開啟虛擬鍵盤',
    vkbdTitle: '螢幕鍵盤',
    vkbdClose: '收起鍵盤',
    vkbdClear: '清除',
    vkbdDone: '完成',
    vkbdSpace: '空白',
    vkbdSym: '符號',
    vkbdModeQuick: '速成',
    vkbdModePinyin: '拼音',
    vkbdModeCangjie: '倉頡',
    vkbdModeEn: 'EN',
    vkbdNoMatch: '無符合候選字',
    vkbdHintQuick: '點選字根（首尾兩碼）選字',
    vkbdHintCangjie: '點選倉頡字根（最多5碼）選字',
    vkbdHintPinyin: '點選拼音字母輸入中文',
    vkbdHintEn: '點選按鍵輸入英文或數字',
    vkbdHintSym: '點選符號直接輸入',
    horrorDialogues: [
      '你覺得這樣很好玩？',
      '不惜使用作弊碼、不惜一切的手段',
      '不惜玩弄我們的感情',
      '看著我們永無止境的親熱',
      '就只是為了你的遊戲分數？',
      '你覺得這樣很好玩？',
      '你覺得這樣很好玩？',
      '你覺得這樣很好玩？',
    ],
  },
  sc: {
    title: 'Rehearsal room affair',
    playerNameLabel: '玩家名称',
    playerNamePlaceholder: '输入你的名字',
    startBtn: '开始游戏',
    rulesBtn: '游戏玩法',
    viewLeaderboardBtn: '排行榜',
    playerHud: '玩家',
    kissCountHud: '亲吻次数',
    scoreHud: '分数',
    timeHud: '时间',
    kissBtn: 'KISS',
    kissHint: '（按住）',
    kissShortcutHint: '或 长按画面',
    gameOverTitle: '游戏结束',
    endPlayerLabel: '玩家：',
    endKissCountLabel: '亲吻次数：',
    endScoreLabel: '累积分数：',
    restartBtn: '再玩一次',
    leaderboardTitle: '排行榜',
    leaderboardEmpty: '暂无记录',
    closeBtn: '关闭',
    clearBtn: '清除排行榜',
    clearPrompt: '请输入密码以清除排行榜：',
    passwordIncorrect: '密码错误',
    defaultPlayerName: '无名氏',
    exitGameBtn: '离开游戏（返回开始画面）',
    rulesTitle: '游戏玩法说明',
    rulesHowTitle: '💋 如何接吻与得分',
    rulesHowDesc: '按住游戏画面任意处，爱音和立希就会开始接吻！按住不放，随着接吻次数增加将累积更多分数！',
    rulesSpeedTitle: '⚡ 连锁加速与倍数得分机制 (Speed & Score Multipliers)',
    rulesSpeedDesc1: '在同一次长按中接吻次数越多，接吻速度与得分倍率同步加倍（最高达 5 倍加成！）。',
    rulesSpeedDesc2: '当速度达到 10 倍时，将触发专属深情喘气特效！',
    rulesSpeedNote: '※ 只要放开手指或鼠标，当轮累积次数归零，下一次接吻速度重置回起始速度。',
    rulesBossTitle: '👀 观察其他团员动作',
    rulesBossIdle: '专心练习：团员背对着专心排练，请把握时间接吻累积次数！',
    rulesBossPrep: '准备回头：团员即将回头（有转身预兆动作），随时准备放手！',
    rulesBossLook: '回头盯着：团员已转身盯着！此时绝对不可接吻，否则立即当场抓包！',
    rulesEndingTitle: '🏆 结局判定条件',
    rulesEndingBad: 'BAD END：在团员回头盯着时接吻被抓到。',
    rulesEndingNormal: `NORMAL END：时间结束存活，但累积分数未达 ${GAME_CONFIG.goodEndMinScore} 分。`,
    rulesEndingGood: `GOOD END：时间结束存活，且累积分数达到 ${GAME_CONFIG.goodEndMinScore} 分以上！`,
    tooltipHowTitle: '💋 如何接吻',
    tooltipHowDesc: '按住游戏画面任意处开始亲吻，持续按住可累积接吻次数。',
    tooltipSpeedTitle: '⚡ 连锁加速',
    tooltipSpeedDesc: '同一次按住越久速度越快（最高 20 倍）。达 10 倍速时触发深情喘气特效。放开则重置速度。',
    tooltipBossTitle: '👀 观察团员动作',
    tooltipBossIdle: '专心练习：安全排练中，把握时间接吻！',
    tooltipBossPrep: '准备回头：团员即将转身，随时准备放开！',
    tooltipBossLook: '回头盯着：团员正在盯着！绝对不能接吻，否则当场抓包！',
    tooltipEndingTitle: '🏆 结局判定',
    tooltipEndingBad: 'BAD END：在团员回头时接吻被抓包',
    tooltipEndingNormal: `NORMAL END：存活但未满 ${GAME_CONFIG.goodEndMinScore} 分`,
    tooltipEndingGood: `GOOD END：存活且达到 ${GAME_CONFIG.goodEndMinScore} 分以上`,
    bossWarningIdle: 'Rehearsing',
    bossWarningPrepare: '⚠ Turning!',
    bossWarningLooking: '👀 Watching!',
    bossWarningCaught: 'Caught!',
    endingBad: 'BAD END',
    endingNormal: 'NORMAL END',
    endingGood: 'PERFECT END',
    endingStories: {
      normal: [
        '爱音和立希都竭尽所能，尝试向对方表达爱意。',
        '然而，每当感情有所进展时，却总是因为害怕被其他人察觉而不得不就此停下脚步。',
        '日复一日，两人的关系看似逐渐靠近，却始终无法迎来真正的改变。',
      ],
      bad: [
        '爱音和立希之间的亲昵举动，终究还是被其他人当场撞破了。',
        '面对着其他人失望的目光，两人只好低下头，跪地向众人道歉。',
        '或许有好一阵子，两人不会再有什么亲密的交集......',
      ],
      perfect: [
        '随着两人的感情逐步升温，爱音和立希终于不再掩饰彼此的心意。',
        '这一次，她们不再在意其他人的目光，而是决定携手走过往后的人生。',
        '众人的见证下，两人终于交换了誓言，成为了彼此一生中最重要的伴侣。',
      ],
    },
    preloadLoading: '资源加载中...',
    preloadComplete: '素材加载完成，随时可开始！',
    horrorToggleOn: '开启隐藏结局',
    horrorToggleOff: '关闭隐藏结局',
    cheatBtn: '秘技',
    creditsBtn: '制作人员',
    creditsTitle: '制作人员名单',
    creditsSubtitle: 'Staff & Illustrators • 点击 QR Code 可放大扫描',
    creditsRoleProducer: '制作人',
    creditsRoleLeadArt: '立绘・Normal End 画师',
    creditsRolePerfect: 'Perfect End 画师',
    creditsRoleBad: 'Bad End 画师',
    creditsRoleSprite: '立绘画师',
    creditsZoomHint: '点击任意处关闭',
    cheatModalTitle: '输入秘技',
    confirmBtn: '确定',
    cheatCodePlaceholder: '请输入秘技',
    cheatBadgeInvincible: '🛡️ UMITAKI (无敌)',
    dockPreferencesLabel: '系统偏好设置',
    dockMissionLabel: '任务与说明控制',
    toggleRotateBtn: '切换横屏 / 竖屏显示',
    endRestoreHint: '点击任意处返回结算',
    dragWindowHint: '按住可拖动窗口',
    viewBgBtn: '查看背景图片',
    backToMenuBtn: '回封面',
    exitConfirmTitle: '确定要离开吗？',
    exitConfirmMsg: '确定要离开当前这局游戏吗？本次进度与分数将不会保留。',
    exitCancelBtn: '继续游戏',
    exitConfirmBtn: '确认离开',
    cheatNoLeaderboardNote: '（秘技模式不计入排行榜）',
    cheatResultSuccessTitle: '秘技生效！',
    cheatResultFailTitle: '秘技无效',
    cheatResultInvincibleMsg: '🛡️ UMITAKI（无敌模式）已开启！',
    cheatResultSpeedMsg: '⚡ {bpm}BPM（{mult}x 速度）已开启！',
    cheatResultFailMsg: '输入的秘技不正确，请确认后再试。',
    horrorReturnBtn: '返回开始页面',
    demoBannerTitle: '游戏示范影片',
    demoBannerHint: '点击任意处返回首页',
    openKeyboardBtn: '打开虚拟键盘',
    vkbdTitle: '屏幕键盘',
    vkbdClose: '收起键盘',
    vkbdClear: '清除',
    vkbdDone: '完成',
    vkbdSpace: '空格',
    vkbdSym: '符号',
    vkbdModeQuick: '速成',
    vkbdModePinyin: '拼音',
    vkbdModeCangjie: '仓颉',
    vkbdModeEn: 'EN',
    vkbdNoMatch: '无匹配候选字',
    vkbdHintQuick: '点击字根（首尾两码）选字',
    vkbdHintCangjie: '点击仓颉字根（最多5码）选字',
    vkbdHintPinyin: '点击拼音字母输入中文',
    vkbdHintEn: '点击按键输入英文或数字',
    vkbdHintSym: '点击符号直接输入',
    horrorDialogues: [
      '你觉得这样很好玩？',
      '不惜使用秘技、不惜一切的手段',
      '不惜玩弄我们的感情',
      '看着我们永无止境的亲热',
      '就只是为了你的游戏分数？',
      '你觉得这样很好玩？',
      '你觉得这样很好玩？',
      '你觉得这样很好玩？',
    ],
  },
  en: {
    title: 'Rehearsal room affair',
    playerNameLabel: 'Player Name',
    playerNamePlaceholder: 'Enter your name',
    startBtn: 'Start Game',
    rulesBtn: 'How to Play',
    viewLeaderboardBtn: 'Leaderboard',
    playerHud: 'Player',
    kissCountHud: 'Kiss Count',
    scoreHud: 'Score',
    timeHud: 'Time',
    kissBtn: 'KISS',
    kissHint: ' (Hold)',
    kissShortcutHint: 'or hold screen',
    gameOverTitle: 'Game Over',
    endPlayerLabel: 'Player: ',
    endKissCountLabel: 'Kiss Count: ',
    endScoreLabel: 'Total Score: ',
    restartBtn: 'Play Again',
    leaderboardTitle: 'Leaderboard',
    leaderboardEmpty: 'No records yet',
    closeBtn: 'Close',
    clearBtn: 'Clear Leaderboard',
    clearPrompt: 'Enter password to clear leaderboard:',
    passwordIncorrect: 'Incorrect password',
    defaultPlayerName: 'Anonymous',
    exitGameBtn: 'Exit Game (Return to Menu)',
    rulesTitle: 'How to Play',
    rulesHowTitle: '💋 How to Kiss & Score',
    rulesHowDesc: 'Hold anywhere on the game screen to make Anon and Takki kiss! Keep holding to rack up more points with every kiss!',
    rulesSpeedTitle: '⚡ Speed & Score Multipliers',
    rulesSpeedDesc1: 'The longer you continuously hold and kiss, the faster you kiss and the higher your score multiplier (up to 5x points!).',
    rulesSpeedDesc2: 'Reaching 10x speed triggers an exclusive steamy breath effect!',
    rulesSpeedNote: '* Releasing your finger or mouse resets your current hold streak and returns kiss speed to start.',
    rulesBossTitle: '👀 Watch Your Bandmates',
    rulesBossIdle: 'Rehearsing: Bandmates are focused on practice. Kiss now to build up combos!',
    rulesBossPrep: 'Turning: Bandmates are about to turn around. Get ready to release!',
    rulesBossLook: 'Watching: Bandmates are looking right at you! Do NOT kiss, or you will get busted!',
    rulesEndingTitle: '🏆 Ending Conditions',
    rulesEndingBad: 'BAD END: Caught kissing while bandmates are watching.',
    rulesEndingNormal: `NORMAL END: Survived until time out, but scored under ${GAME_CONFIG.goodEndMinScore} points.`,
    rulesEndingGood: `GOOD END: Survived until time out and scored ${GAME_CONFIG.goodEndMinScore} points or higher!`,
    tooltipHowTitle: '💋 How to Kiss',
    tooltipHowDesc: 'Hold anywhere on the game screen to start kissing. Continuous hold racks up kisses.',
    tooltipSpeedTitle: '⚡ Combo Speed',
    tooltipSpeedDesc: 'Longer continuous hold = faster kissing (up to 20x). 10x triggers breath effect. Releasing resets speed.',
    tooltipBossTitle: '👀 Watch Bandmates',
    tooltipBossIdle: 'Rehearsing: Safe to kiss! Rack up combos.',
    tooltipBossPrep: 'Turning: Bandmates are turning, get ready to release!',
    tooltipBossLook: 'Watching: Bandmates are watching! Stop kissing immediately!',
    tooltipEndingTitle: '🏆 Endings',
    tooltipEndingBad: 'BAD END: Caught kissing while bandmates are watching',
    tooltipEndingNormal: `NORMAL END: Survived, < ${GAME_CONFIG.goodEndMinScore} pts`,
    tooltipEndingGood: `GOOD END: Survived, ≥ ${GAME_CONFIG.goodEndMinScore} pts`,
    bossWarningIdle: 'Rehearsing',
    bossWarningPrepare: '⚠ Turning!',
    bossWarningLooking: '👀 Watching!',
    bossWarningCaught: 'Caught!',
    endingBad: 'BAD END',
    endingNormal: 'NORMAL END',
    endingGood: 'PERFECT END',
    endingStories: {
      normal: [
        'Anon and Taki both did everything they could to express their feelings for each other.',
        'Yet whenever their bond grew closer, fear of being noticed forced them to stop.',
        'Day after day, they seemed to drift nearer, yet nothing ever truly changed.',
      ],
      bad: [
        'In the end, their affectionate moments were caught red-handed by the others.',
        'Facing the disappointed gazes around them, they could only bow their heads and kneel in apology.',
        'Perhaps for quite a while, the two of them won’t share any intimate moments again......',
      ],
      perfect: [
        'As their feelings grew ever warmer, Anon and Taki finally stopped hiding what was in their hearts.',
        'This time, uncaring of anyone else’s gaze, they chose to walk through life hand in hand.',
        'With everyone as their witness, the two exchanged their vows and became each other’s most cherished partner for life.',
      ],
    },
    preloadLoading: 'Loading assets...',
    preloadComplete: 'Assets loaded, ready to play!',
    horrorToggleOn: 'Hidden Ending: ON',
    horrorToggleOff: 'Hidden Ending: OFF',
    cheatBtn: 'Cheat Codes',
    creditsBtn: 'Credits',
    creditsTitle: 'Credits',
    creditsSubtitle: 'Staff & Illustrators • Click any QR code to zoom',
    creditsRoleProducer: 'Producer',
    creditsRoleLeadArt: 'Sprites & Normal End',
    creditsRolePerfect: 'Perfect End Artist',
    creditsRoleBad: 'Bad End Artist',
    creditsRoleSprite: 'Sprite Artist',
    creditsZoomHint: 'Click anywhere to close',
    cheatModalTitle: 'Enter Cheat Codes',
    confirmBtn: 'Confirm',
    cheatCodePlaceholder: 'Enter cheat code',
    cheatBadgeInvincible: '🛡️ UMITAKI (INVINCIBLE)',
    dockPreferencesLabel: 'System Preferences',
    dockMissionLabel: 'Game Controls & Guide',
    toggleRotateBtn: 'Toggle Landscape / Portrait',
    endRestoreHint: 'Click anywhere to return to results',
    dragWindowHint: 'Drag to move window',
    viewBgBtn: 'View ending artwork',
    backToMenuBtn: 'Main Menu',
    exitConfirmTitle: 'Leave Game?',
    exitConfirmMsg: 'Leave this game? Your current progress and score will be lost.',
    exitCancelBtn: 'Keep Playing',
    exitConfirmBtn: 'Leave',
    cheatNoLeaderboardNote: '(Cheat mode — not recorded on leaderboard)',
    cheatResultSuccessTitle: 'Cheat Activated!',
    cheatResultFailTitle: 'Invalid Cheat Code',
    cheatResultInvincibleMsg: '🛡️ UMITAKI (Invincible Mode) activated!',
    cheatResultSpeedMsg: '⚡ {bpm}BPM ({mult}x speed) activated!',
    cheatResultFailMsg: 'The entered cheat code is invalid. Please try again.',
    horrorReturnBtn: 'Return to Title',
    demoBannerTitle: 'GAMEPLAY DEMO',
    demoBannerHint: 'Click anywhere to return to title',
    openKeyboardBtn: 'Open Virtual Keyboard',
    vkbdTitle: 'Virtual Keyboard',
    vkbdClose: 'Close Keyboard',
    vkbdClear: 'Clear',
    vkbdDone: 'Done',
    vkbdSpace: 'Space',
    vkbdSym: 'Sym',
    vkbdModeQuick: '速成',
    vkbdModePinyin: '拼音',
    vkbdModeCangjie: '倉頡',
    vkbdModeEn: 'EN',
    vkbdNoMatch: 'No candidates',
    vkbdHintQuick: 'Click first & last radicals to pick characters',
    vkbdHintCangjie: 'Click Cangjie radicals (up to 5) to pick characters',
    vkbdHintPinyin: 'Click Pinyin letters to type Chinese',
    vkbdHintEn: 'Click keys to type letters or numbers',
    vkbdHintSym: 'Click any symbol to insert',
    horrorDialogues: [
      'Do you think this is funny?',
      'Using cheat codes, going to any lengths,',
      'toying with our feelings,',
      'watching us kiss endlessly...',
      'All just for your high score?',
      'Do you think this is funny?',
      'Do you think this is funny?',
      'Do you think this is funny?',
    ],
  },
};

class LanguageManager {
  constructor() {
    this.storageKey = 'officeAffairLang';
    this.callbacks = [];
    this.langOrder = ['tc', 'sc', 'en'];
    this.toggleBtn = document.getElementById('lang-toggle-btn');
    this.textEl = document.getElementById('lang-toggle-text');
    this.currentLang = this._getInitialLang();
    this.applyLang(this.currentLang, false);
    this._bindEvents();
  }

  _getInitialLang() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved && (saved === 'en' || saved === 'sc' || saved === 'tc')) {
        return saved;
      }
    } catch (e) {
      /* ignore */
    }
    return 'tc';
  }

  onChange(fn) {
    if (typeof fn === 'function') {
      this.callbacks.push(fn);
    }
  }

  get(key) {
    const dict = I18N[this.currentLang] || I18N.tc;
    return dict[key] !== undefined ? dict[key] : (I18N.tc[key] || key);
  }

  cycleLanguage() {
    const currentIndex = this.langOrder.indexOf(this.currentLang);
    const nextIndex = (currentIndex + 1) % this.langOrder.length;
    this.setLanguage(this.langOrder[nextIndex]);
  }

  setLanguage(lang) {
    if (lang !== 'en' && lang !== 'sc' && lang !== 'tc') return;
    this.currentLang = lang;
    try {
      localStorage.setItem(this.storageKey, lang);
    } catch (e) {
      /* ignore */
    }
    this.applyLang(lang, true);
  }

  applyLang(lang, notify = true) {
    // 1. Update HTML lang tag
    const docLang = lang === 'en' ? 'en' : (lang === 'sc' ? 'zh-Hans' : 'zh-Hant');
    document.documentElement.lang = docLang;

    // 2. Update circular language button text and tooltip
    if (this.textEl) {
      this.textEl.textContent = lang.toUpperCase();
    }
    if (this.toggleBtn) {
      const tooltips = {
        tc: '切換語言 (目前: 繁中)',
        sc: '切换语言 (目前: 简中)',
        en: 'Switch Language (Current: EN)',
      };
      const label = tooltips[lang] || '切換語言 Language';
      this.toggleBtn.setAttribute('title', label);
      this.toggleBtn.setAttribute('data-tooltip', label);
      this.toggleBtn.setAttribute('aria-label', label);
      window.hoverTooltip?.refresh(this.toggleBtn, label);
    }

    // 3. Update text content
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = this.get(key);
      if (val !== undefined) {
        el.textContent = val;
      }
    });

    // 4. Update placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = this.get(key);
      if (val !== undefined) {
        el.placeholder = val;
      }
    });

    // 5. Update title & aria-label
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      const val = this.get(key);
      if (val !== undefined) {
        el.setAttribute('title', val);
        el.setAttribute('data-tooltip', val);
        if (el.hasAttribute('aria-label')) {
          el.setAttribute('aria-label', val);
        }
        window.hoverTooltip?.refresh(el, val);
      }
    });

    // 5b. Update aria-label only elements
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = this.get(key);
      if (val !== undefined) {
        el.setAttribute('aria-label', val);
      }
    });

    // 5c. Update cover start button artwork (TC / SC / EN)
    const coverBtnAssets = {
      tc: { def: 'Pics/start_game_button_2.png', hover: 'Pics/start_game_button_1.png' },
      sc: { def: 'Pics/start_game_button_sc_2.png', hover: 'Pics/start_game_button_sc_1.png' },
      en: { def: 'Pics/start_game_button_en_2.png', hover: 'Pics/start_game_button_en_1.png' },
    };
    const btnSet = coverBtnAssets[lang] || coverBtnAssets.tc;
    const coverBtnDefault = document.querySelector('#cover-start-btn .cover-start-btn__img--default');
    const coverBtnHover = document.querySelector('#cover-start-btn .cover-start-btn__img--hover');
    if (coverBtnDefault) coverBtnDefault.src = btnSet.def;
    if (coverBtnHover) coverBtnHover.src = btnSet.hover;

    // 6. Notify observers
    if (notify) {
      this.callbacks.forEach((fn) => {
        try {
          fn(lang);
        } catch (err) {
          console.error(err);
        }
      });
    }
  }

  _bindEvents() {
    if (!this.toggleBtn) return;
    this.toggleBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.cycleLanguage();
    });
  }
}

/* =============================================================================
 * END PANEL CONTROLLER — Draggable & Collapsible settlement window
 * ============================================================================= */

class EndPanelController {
  constructor() {
    this.panel = document.getElementById('end-panel');
    this.header = document.getElementById('end-panel-header');
    this.content = document.getElementById('end-panel-content');
    this.viewBgBtn = document.getElementById('end-view-bg-btn');
    this.restoreHint = document.getElementById('end-restore-hint');
    this.endScreen = document.getElementById('end-screen');

    this.isViewingBg = false;
    this._restoreHintTimer = null;
    this.currentX = 0;
    this.currentY = 0;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;
    this.initialX = 0;
    this.initialY = 0;
    this.dragDistance = 0;

    this._bind();
  }

  _clearRestoreHintTimer() {
    if (this._restoreHintTimer) {
      clearTimeout(this._restoreHintTimer);
      this._restoreHintTimer = null;
    }
  }

  reset() {
    this.isViewingBg = false;
    this._clearRestoreHintTimer();
    this.currentX = 0;
    this.currentY = 0;
    if (this.panel) {
      this.panel.classList.remove('panel--hidden-for-bg');
      this.panel.classList.remove('is-dragging');
      this.panel.style.transform = '';
    }
    if (this.endScreen) {
      this.endScreen.classList.remove('is-viewing-bg');
    }
    document.body.classList.remove('is-viewing-end-bg');
    if (this.restoreHint) {
      this.restoreHint.classList.remove('is-visible');
    }
  }

  toggleViewBg(force) {
    this.isViewingBg = typeof force === 'boolean' ? force : !this.isViewingBg;
    if (this.endScreen) {
      this.endScreen.classList.toggle('is-viewing-bg', this.isViewingBg);
    }
    document.body.classList.toggle('is-viewing-end-bg', this.isViewingBg);
    if (this.panel) {
      this.panel.classList.toggle('panel--hidden-for-bg', this.isViewingBg);
    }
    this._clearRestoreHintTimer();
    if (this.restoreHint) {
      this.restoreHint.classList.toggle('is-visible', this.isViewingBg);
      if (this.isViewingBg) {
        this._restoreHintTimer = setTimeout(() => {
          this._restoreHintTimer = null;
          this.restoreHint?.classList.remove('is-visible');
        }, 3000);
      }
    }
  }

  _bind() {
    if (!this.panel) return;

    // Eye button: Toggle viewing background image
    this.viewBgBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleViewBg();
    });

    // When viewing background, clicking anywhere on the end screen restores the settlement panel
    this.endScreen?.addEventListener('click', (e) => {
      if (this.isViewingBg) {
        e.stopPropagation();
        this.toggleViewBg(false);
      }
    });

    this.restoreHint?.addEventListener('click', (e) => {
      if (this.isViewingBg) {
        e.stopPropagation();
        this.toggleViewBg(false);
      }
    });

    // Draggable functionality via Pointer Events
    const onPointerDown = (e) => {
      if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      this.isDragging = true;
      this.dragDistance = 0;
      this.startX = e.clientX;
      this.startY = e.clientY;
      this.initialX = this.currentX;
      this.initialY = this.currentY;

      try {
        this.panel.setPointerCapture(e.pointerId);
      } catch (err) { }

      this.panel.classList.add('is-dragging');
    };

    const onPointerMove = (e) => {
      if (!this.isDragging) return;
      const isRotated = document.body.classList.contains('is-mobile-landscape-rot');
      const rawDx = e.clientX - this.startX;
      const rawDy = e.clientY - this.startY;
      const deltaX = isRotated ? rawDy : rawDx;
      const deltaY = isRotated ? -rawDx : rawDy;
      this.dragDistance = Math.hypot(deltaX, deltaY);

      // Clamp within logical viewport
      const rect = this.panel.getBoundingClientRect();
      const panelW = isRotated ? rect.height : rect.width;
      const panelH = isRotated ? rect.width : rect.height;
      const appW = window.gameSceneScaler?.appWidth || window.innerWidth;
      const appH = window.gameSceneScaler?.appHeight || window.innerHeight;
      const maxOffsetX = Math.max(20, (appW - panelW) / 2 + panelW * 0.35);
      const maxOffsetY = Math.max(20, (appH - panelH) / 2 + panelH * 0.35);

      let nextX = this.initialX + deltaX;
      let nextY = this.initialY + deltaY;

      nextX = Math.max(-maxOffsetX, Math.min(maxOffsetX, nextX));
      nextY = Math.max(-maxOffsetY, Math.min(maxOffsetY, nextY));

      this.currentX = nextX;
      this.currentY = nextY;
      this.panel.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
    };

    const onPointerUp = (e) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.panel.classList.remove('is-dragging');
      if (this.panel.hasPointerCapture?.(e.pointerId)) {
        this.panel.releasePointerCapture(e.pointerId);
      }
    };

    this.panel.addEventListener('pointerdown', onPointerDown);
    this.panel.addEventListener('pointermove', onPointerMove);
    this.panel.addEventListener('pointerup', onPointerUp);
    this.panel.addEventListener('pointercancel', onPointerUp);
  }
}

/* =============================================================================
 * UI MANAGER
 * ============================================================================= */

class UIManager {
  constructor() {
    this.screens = {
      cover: document.getElementById('cover-screen'),
      start: document.getElementById('start-screen'),
      game: document.getElementById('game-screen'),
      end: document.getElementById('end-screen'),
    };
    this.hud = {
      playerName: document.getElementById('hud-player-name'),
      kissCount: document.getElementById('hud-kiss-count'),
      score: document.getElementById('hud-score'),
      timer: document.getElementById('hud-timer'),
    };
    this.bossWarning = document.getElementById('boss-warning');
    this.bossWarningText = document.getElementById('boss-warning-text');
    this.kissBtn = document.getElementById('kiss-btn');
    this.playerNameInput = document.getElementById('player-name-input');
    this.cheatModal = document.getElementById('cheat-modal');
    this.cheatCodeInput = document.getElementById('cheat-code-input');
    this.cheatResultModal = document.getElementById('cheat-result-modal');
    this.cheatResultPanel = document.getElementById('cheat-result-panel');
    this.cheatResultIcon = document.getElementById('cheat-result-icon');
    this.cheatResultSvgSuccess = document.getElementById('cheat-result-svg-success');
    this.cheatResultSvgError = document.getElementById('cheat-result-svg-error');
    this.cheatResultTitle = document.getElementById('cheat-result-title');
    this.cheatResultMessage = document.getElementById('cheat-result-message');
    this.cheatResultOkBtn = document.getElementById('cheat-result-ok-btn');
    this.hudCheatBadge = document.getElementById('hud-cheat-badge');
    this.endingOverlay = document.getElementById('ending-overlay');
    this.endingOverlayImage = document.getElementById('ending-overlay-image');
    this.endingStoryLayer = document.getElementById('ending-story-layer');
    this.endingStoryLines = [
      document.getElementById('ending-story-line-1'),
      document.getElementById('ending-story-line-2'),
      document.getElementById('ending-story-line-3'),
    ];
    this.gameplayHelp = document.getElementById('gameplay-help-container');
    this.rulesModal = document.getElementById('rules-modal');
    this.creditsModal = document.getElementById('credits-modal');
    this.creditsQrZoom = document.getElementById('credits-qr-zoom');
    this.creditsQrZoomImg = document.getElementById('credits-qr-zoom-img');
    this.creditsQrZoomLabel = document.getElementById('credits-qr-zoom-label');
    this.exitConfirmModal = document.getElementById('exit-confirm-modal');
    this.lastBossState = 'IDLE';
    this.lastEndData = null;
    this.lastCheats = null;
    this.endPanelController = new EndPanelController();
  }

  showScreen(name) {
    if (this._closeNameModalTimer) {
      clearTimeout(this._closeNameModalTimer);
      this._closeNameModalTimer = null;
    }
    this.screens.start?.classList.remove('is-closing');

    Object.values(this.screens).forEach((el) => el?.classList.remove('screen--active'));
    if (name === 'start') {
      this.screens.cover?.classList.add('screen--active', 'is-modal-open');
    } else {
      this.screens.cover?.classList.remove('is-modal-open');
    }
    this.screens[name]?.classList.add('screen--active');
    document.body.classList.toggle('is-game-active', name === 'game');

    // Symmetrical HUD Dock: Help & Rules in-game / end screen; hidden on cover & start modal
    if (this.gameplayHelp) {
      this.gameplayHelp.hidden = (name === 'cover' || name === 'start');
      this.gameplayHelp.classList.remove('is-active');
      const exitBtn = document.getElementById('gameplay-exit-btn');
      const divider = this.gameplayHelp.querySelector('.dock-divider');
      if (exitBtn) {
        exitBtn.style.display = (name === 'start' || name === 'cover') ? 'none' : 'inline-flex';
      }
      if (divider) {
        divider.style.display = (name === 'start' || name === 'cover') ? 'none' : 'block';
      }
    }

    window.gameSceneScaler?.apply();
    requestAnimationFrame(() => window.gameSceneScaler?.apply());
    window.gameManager?.demoController?.syncIdleWatch();
  }

  closeNameModal() {
    this.playerNameInput?.blur();
    window.virtualKeyboard?.close();
    window.gameSceneScaler?.apply();
    const startScreen = this.screens.start;
    if (!startScreen?.classList.contains('screen--active') || startScreen.classList.contains('is-closing')) {
      return;
    }

    this.screens.cover?.classList.add('screen--active', 'is-modal-open');
    startScreen.classList.add('is-closing');

    if (this._closeNameModalTimer) {
      clearTimeout(this._closeNameModalTimer);
    }
    this._closeNameModalTimer = setTimeout(() => {
      this._closeNameModalTimer = null;
      startScreen.classList.remove('screen--active', 'is-closing');
      this.screens.cover?.classList.remove('is-modal-open');
      if (this.gameplayHelp) {
        this.gameplayHelp.hidden = true;
        this.gameplayHelp.classList.remove('is-active');
      }
      window.gameManager?.demoController?.syncIdleWatch();
    }, 350);
  }

  openRules() {
    this.rulesModal?.showModal();
  }

  closeRules() {
    this.rulesModal?.close();
  }

  openCredits() {
    this.closeCreditsQrZoom();
    this.creditsModal?.showModal();
  }

  closeCredits() {
    this.closeCreditsQrZoom();
    this.creditsModal?.close();
  }

  openCreditsQrZoom(src, label) {
    if (!this.creditsQrZoom || !this.creditsQrZoomImg || !src) return;
    this.creditsQrZoomImg.src = src;
    if (this.creditsQrZoomLabel) this.creditsQrZoomLabel.textContent = label || '';
    this.creditsQrZoom.hidden = false;
  }

  closeCreditsQrZoom() {
    if (!this.creditsQrZoom) return;
    this.creditsQrZoom.hidden = true;
    if (this.creditsQrZoomImg) this.creditsQrZoomImg.src = '';
  }

  openExitConfirm() {
    if (!this.exitConfirmModal || this.exitConfirmModal.open) return;
    this.exitConfirmModal.showModal();
    document.getElementById('exit-cancel-btn')?.focus();
  }

  closeExitConfirm() {
    if (this.exitConfirmModal?.open) {
      this.exitConfirmModal.close();
    }
  }

  updateHUD({ playerName, score, kissCount, timer }) {
    if (playerName !== undefined && this.hud.playerName) this.hud.playerName.textContent = playerName;
    if (kissCount !== undefined && this.hud.kissCount) this.hud.kissCount.textContent = kissCount;
    if (score !== undefined && this.hud.score) this.hud.score.textContent = score;
    if (timer !== undefined && this.hud.timer) {
      this.hud.timer.textContent = timer;
      const timeItem = this.hud.timer.closest('.hud__item');
      if (timeItem) {
        timeItem.classList.toggle('is-urgent', timer <= 10 && timer > 0);
      }
    }
  }

  updateBossWarning(state) {
    if (!this.bossWarning) return;
    this.lastBossState = state;
    const lm = window.langManager;
    const labels = {
      IDLE: lm ? lm.get('bossWarningIdle') : 'Rehearsing',
      PREPARE: lm ? lm.get('bossWarningPrepare') : '⚠ Turning!',
      LOOKING: lm ? lm.get('bossWarningLooking') : '👀 Watching!',
      CAUGHT: lm ? lm.get('bossWarningCaught') : 'Caught!',
    };
    this.bossWarning.className = 'boss-warning boss-warning--' + state.toLowerCase();
    if (this.bossWarningText) {
      this.bossWarningText.textContent = labels[state] || state;
    }
    if (this.screens.game) {
      this.screens.game.setAttribute('data-boss-state', state.toLowerCase());
    }
  }

  onLanguageChange() {
    this.updateBossWarning(this.lastBossState || 'IDLE');
    if (this.lastCheats) {
      this.updateHUDCheatBadge(this.lastCheats);
    }
    if (this.screens.end?.classList.contains('screen--active') && this.lastEndData) {
      document.getElementById('end-message').textContent = getEndingMessage(
        this.lastEndData.ending,
        this.lastEndData.cheatsUsed
      );
    }
  }

  setKissButtonEnabled(enabled) {
    if (this.kissBtn) this.kissBtn.disabled = !enabled;
  }

  setKissButtonActive(active) {
    this.kissBtn?.classList.toggle('is-active', active);
  }

  showEndScreen({ playerName, score, kissCount, ending, cheatsUsed = false }) {
    this.lastEndData = { playerName, score, kissCount, ending, cheatsUsed };
    document.getElementById('end-title').textContent = ending;
    document.getElementById('end-message').textContent = getEndingMessage(ending, cheatsUsed);
    document.getElementById('end-player-name').textContent = playerName;
    document.getElementById('end-score').textContent = score;
    const endKissEl = document.getElementById('end-kiss-count');
    if (endKissEl && kissCount !== undefined) {
      endKissEl.textContent = kissCount;
    }

    const rankBadge = document.getElementById('end-rank-badge');
    if (rankBadge) {
      let grade = 'C';
      let gradeClass = 'rank--c';
      if (ending === 'BAD END') {
        grade = 'BUSTED';
        gradeClass = 'rank--busted';
      } else if (score >= 500) {
        grade = 'S+';
        gradeClass = 'rank--s-plus';
      } else if (score >= 400) {
        grade = 'S';
        gradeClass = 'rank--s';
      } else if (score >= 300) {
        grade = 'A';
        gradeClass = 'rank--a';
      } else if (score >= 150) {
        grade = 'B';
        gradeClass = 'rank--b';
      }
      rankBadge.textContent = grade;
      rankBadge.className = 'end-rank-badge ' + gradeClass;
    }

    const endPanel = document.getElementById('end-panel');
    if (endPanel) {
      const endingSlug = (ending || '').toLowerCase().replace(/\s+/g, '-');
      endPanel.setAttribute('data-ending', endingSlug);
    }

    this.endPanelController?.reset();
    this.showScreen('end');
  }

  getPlayerNameInput() {
    const name = this.playerNameInput?.value.trim();
    return name || 'Anonymous';
  }

  clearPlayerNameInput() {
    if (this.playerNameInput) this.playerNameInput.value = '';
  }

  openCheatModal() {
    window.virtualKeyboard?.close();
    if (this.cheatCodeInput) this.cheatCodeInput.value = '';
    this.cheatModal?.showModal();
    this.cheatCodeInput?.focus();
    window.gameSceneScaler?.applySettled();
  }

  closeCheatModal() {
    window.virtualKeyboard?.close();
    if (this.cheatCodeInput) {
      this.cheatCodeInput.blur();
      this.cheatCodeInput.value = '';
    }
    this.cheatModal?.close();
    window.gameSceneScaler?.applySettled();
  }

  openCheatResultModal(success, message) {
    window.virtualKeyboard?.close();
    if (this.cheatCodeInput && document.activeElement === this.cheatCodeInput) {
      this.cheatCodeInput.blur();
    }
    const lm = window.langManager;
    if (this.cheatResultPanel) {
      this.cheatResultPanel.classList.toggle('is-success', success);
      this.cheatResultPanel.classList.toggle('is-error', !success);
    }
    if (this.cheatResultIcon) {
      this.cheatResultIcon.classList.toggle('modal-header__icon--success', success);
      this.cheatResultIcon.classList.toggle('modal-header__icon--danger', !success);
    }
    if (this.cheatResultSvgSuccess) this.cheatResultSvgSuccess.hidden = !success;
    if (this.cheatResultSvgError) this.cheatResultSvgError.hidden = success;
    if (this.cheatResultTitle) {
      this.cheatResultTitle.textContent = lm
        ? lm.get(success ? 'cheatResultSuccessTitle' : 'cheatResultFailTitle')
        : (success ? '秘籍生效！' : '秘籍無效');
    }
    if (this.cheatResultMessage) {
      this.cheatResultMessage.textContent = message;
    }
    this.cheatResultModal?.showModal();
    this.cheatResultOkBtn?.focus();
  }

  closeCheatResultModal() {
    this.cheatResultModal?.close();
  }

  getCheatCodeInput() {
    return this.cheatCodeInput?.value.trim() || '';
  }

  clearCheatCodeInput() {
    if (this.cheatCodeInput) this.cheatCodeInput.value = '';
  }

  updateHUDCheatBadge(cheats) {
    this.lastCheats = cheats;
    if (!this.hudCheatBadge) return;
    const { speedBpm, customSpeedMultiplier, invincible } = cheats || {};
    const hasSpeed = Boolean(customSpeedMultiplier && customSpeedMultiplier > 0);
    const hasInvincible = Boolean(invincible);
    const lm = window.langManager;

    if (hasSpeed && hasInvincible) {
      this.hudCheatBadge.hidden = false;
      this.hudCheatBadge.textContent = `⚡ ${speedBpm}BPM (${customSpeedMultiplier}x) | 🛡️ UMITAKI`;
    } else if (hasSpeed) {
      this.hudCheatBadge.hidden = false;
      this.hudCheatBadge.textContent = `⚡ ${speedBpm}BPM (${customSpeedMultiplier}x)`;
    } else if (hasInvincible) {
      this.hudCheatBadge.hidden = false;
      const invincibleLabel = lm ? lm.get('cheatBadgeInvincible') : '🛡️ UMITAKI (無敵)';
      this.hudCheatBadge.textContent = invincibleLabel;
    } else {
      this.hudCheatBadge.hidden = true;
      this.hudCheatBadge.textContent = '';
    }
  }

  showEndingOverlay(src, { fadeIn = false, horrorFadeIn = false } = {}) {
    if (this.gameplayHelp) {
      this.gameplayHelp.hidden = true;
      this.gameplayHelp.classList.remove('is-active');
    }
    if (!this.endingOverlay || !this.endingOverlayImage) return;
    this.endingOverlayImage.src = src;
    this.endingOverlay.classList.remove('is-fading-in', 'is-horror-fade-in');
    this.endingOverlay.hidden = false;
    if (fadeIn || horrorFadeIn) {
      void this.endingOverlay.offsetWidth;
      if (fadeIn) this.endingOverlay.classList.add('is-fading-in');
      if (horrorFadeIn) this.endingOverlay.classList.add('is-horror-fade-in');
    }
    window.gameSceneScaler?.apply();
  }

  setEndingStoryLines(lines = [], visibleCount = 0) {
    if (!this.endingStoryLayer) return;
    if (!lines.length) {
      this.clearEndingStory();
      return;
    }
    this.endingStoryLayer.hidden = false;
    this.endingStoryLines.forEach((el, idx) => {
      if (!el) return;
      el.textContent = lines[idx] || '';
      const shouldShow = idx < visibleCount && Boolean(lines[idx]);
      el.classList.toggle('is-visible', shouldShow);
    });
  }

  clearEndingStory() {
    if (this.endingStoryLayer) {
      this.endingStoryLayer.hidden = true;
    }
    this.endingStoryLines.forEach((el) => {
      if (!el) return;
      el.textContent = '';
      el.classList.remove('is-visible');
    });
  }

  hideEndingOverlay() {
    this.clearEndingStory();
    if (!this.endingOverlay) return;
    this.endingOverlay.classList.remove('is-fading-in', 'is-horror-fade-in');
    this.endingOverlay.hidden = true;
    if (this.endingOverlayImage) this.endingOverlayImage.src = '';
  }
}

function getEndingMessage(ending, cheatsUsed = false) {
  const lm = window.langManager;
  if (cheatsUsed && ending !== 'BAD END') {
    return lm ? lm.get('cheatNoLeaderboardNote') : '（作弊模式不計入排行榜）';
  }
  return '';
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* =============================================================================
 * HORROR ENDING TOGGLE MANAGER (Happy 😊 = OFF, Devil 😈 = ON)
 * ============================================================================= */

class HorrorEndingToggleManager {
  constructor() {
    this.storageKey = 'officeAffairHorrorEnding';
    this.toggleBtn = document.getElementById('horror-toggle-btn');
    this.iconEl = document.getElementById('horror-toggle-icon');

    this.enabled = this._getInitialState();
    this.applyState(this.enabled);
    this._bindEvents();
  }

  _getInitialState() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved === 'on') return true;
      if (saved === 'off') return false;
    } catch (e) {
      /* ignore */
    }
    return true;
  }

  isEnabled() {
    return this.enabled;
  }

  applyState(enabled) {
    this.enabled = Boolean(enabled);

    if (this.iconEl) {
      this.iconEl.innerHTML = this.enabled
        ? '<svg class="horror-svg horror-svg--devil" width="18" height="18" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><rect x="2" y="1" width="2" height="2"/><rect x="3" y="3" width="2" height="1"/><rect x="12" y="1" width="2" height="2"/><rect x="11" y="3" width="2" height="1"/><rect x="5" y="3" width="6" height="1"/><rect x="3" y="4" width="2" height="1"/><rect x="11" y="4" width="2" height="1"/><rect x="2" y="5" width="1" height="6"/><rect x="13" y="5" width="1" height="6"/><rect x="3" y="11" width="1" height="2"/><rect x="12" y="11" width="1" height="2"/><rect x="4" y="13" width="2" height="1"/><rect x="10" y="13" width="2" height="1"/><rect x="6" y="14" width="4" height="1"/><rect x="4" y="6" width="1" height="1"/><rect x="5" y="7" width="2" height="2"/><rect x="11" y="6" width="1" height="1"/><rect x="9" y="7" width="2" height="2"/><rect x="5" y="10" width="1" height="1"/><rect x="10" y="10" width="1" height="1"/><rect x="6" y="11" width="4" height="1"/></svg>'
        : '<svg class="horror-svg horror-svg--happy" width="18" height="18" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><rect x="5" y="2" width="6" height="1"/><rect x="3" y="3" width="2" height="1"/><rect x="11" y="3" width="2" height="1"/><rect x="2" y="4" width="1" height="8"/><rect x="13" y="4" width="1" height="8"/><rect x="3" y="12" width="2" height="1"/><rect x="11" y="12" width="2" height="1"/><rect x="5" y="13" width="6" height="1"/><rect x="4" y="7" width="1" height="1"/><rect x="5" y="6" width="1" height="1"/><rect x="6" y="7" width="1" height="1"/><rect x="9" y="7" width="1" height="1"/><rect x="10" y="6" width="1" height="1"/><rect x="11" y="7" width="1" height="1"/><rect x="5" y="10" width="1" height="1"/><rect x="10" y="10" width="1" height="1"/><rect x="6" y="11" width="4" height="1"/></svg>';
    }
    if (this.toggleBtn) {
      this.toggleBtn.classList.toggle('is-devil', this.enabled);
      this.toggleBtn.setAttribute('aria-pressed', String(this.enabled));
    }
    this.updateTitle();

    try {
      localStorage.setItem(this.storageKey, this.enabled ? 'on' : 'off');
    } catch (e) {
      /* ignore */
    }
  }

  updateTitle() {
    if (!this.toggleBtn) return;
    const key = this.enabled ? 'horrorToggleOn' : 'horrorToggleOff';
    const fallback = this.enabled ? '開啟隱藏結局' : '關閉隱藏結局';
    const label = window.langManager ? window.langManager.get(key) : fallback;
    this.toggleBtn.setAttribute('aria-label', label);
    this.toggleBtn.setAttribute('title', label);
    this.toggleBtn.setAttribute('data-tooltip', label);
    window.hoverTooltip?.refresh(this.toggleBtn, label);
  }

  toggle() {
    this.applyState(!this.enabled);
  }

  _bindEvents() {
    if (!this.toggleBtn) return;
    this.toggleBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });
  }
}

/* =============================================================================
 * GLOBAL 1-SECOND HOVER TOOLTIP MANAGER
 * ============================================================================= */

class HoverTooltipManager {
  constructor(delayMs = 1000) {
    this.delayMs = delayMs;
    this._timerId = null;
    this._activeTarget = null;
    this.el = document.createElement('div');
    this.el.id = 'ui-hover-tooltip';
    this.el.className = 'ui-hover-tooltip';
    this.el.setAttribute('role', 'tooltip');
    this.el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(this.el);

    this._bindEvents();
  }

  _getText(target) {
    if (!target) return '';
    const rawTitle = target.getAttribute('title');
    if (rawTitle) {
      target.setAttribute('data-tooltip', rawTitle);
      target.removeAttribute('title');
      return rawTitle.trim();
    }
    return (target.getAttribute('data-tooltip') || '').trim();
  }

  refresh(target, newText) {
    if (!target) return;
    if (newText !== undefined) {
      target.setAttribute('data-tooltip', newText);
      target.removeAttribute('title');
    }
    if (this._activeTarget === target && this.el.classList.contains('is-visible')) {
      const text = this._getText(target);
      if (text) {
        this.el.textContent = text;
        this._position(target);
      } else {
        this.hide();
      }
    }
  }

  _position(target) {
    const rect = target.getBoundingClientRect();
    const pad = 8;
    const gap = 8;
    const tipRect = this.el.getBoundingClientRect();

    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(pad, Math.min(window.innerWidth - tipRect.width - pad, left));

    let top = rect.top - tipRect.height - gap;
    if (top < pad) {
      top = rect.bottom + gap;
    }
    top = Math.max(pad, Math.min(window.innerHeight - tipRect.height - pad, top));

    this.el.style.left = `${Math.round(left)}px`;
    this.el.style.top = `${Math.round(top)}px`;
  }

  _show(target) {
    if (!target || !target.isConnected) return;
    const text = this._getText(target);
    if (!text) return;
    this.el.textContent = text;
    this.el.setAttribute('aria-hidden', 'false');
    this.el.classList.add('is-visible');
    this._position(target);
  }

  hide() {
    if (this._timerId) {
      clearTimeout(this._timerId);
      this._timerId = null;
    }
    this._activeTarget = null;
    this.el.classList.remove('is-visible');
    this.el.setAttribute('aria-hidden', 'true');
  }

  _bindEvents() {
    document.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'touch') return;
      const target = e.target?.closest?.('[title], [data-tooltip]');
      if (!target) return;
      if (target === this._activeTarget) return;

      const text = this._getText(target);
      if (!text) return;

      this.hide();
      this._activeTarget = target;
      this._timerId = setTimeout(() => {
        this._timerId = null;
        if (this._activeTarget === target) {
          this._show(target);
        }
      }, this.delayMs);
    });

    document.addEventListener('pointerout', (e) => {
      if (!this._activeTarget) return;
      const related = e.relatedTarget;
      if (related && this._activeTarget.contains(related)) return;
      this.hide();
    });

    const cancel = () => this.hide();
    document.addEventListener('pointerdown', cancel, true);
    document.addEventListener('click', cancel, true);
    window.addEventListener('scroll', cancel, true);
    window.addEventListener('blur', cancel);
    window.addEventListener('keydown', cancel);
  }
}

/* =============================================================================
 * ASSET PRELOADER
 * ============================================================================= */

class AssetPreloader {
  constructor({ onProgress, onComplete } = {}) {
    this.onProgress = onProgress || (() => { });
    this.onComplete = onComplete || (() => { });
    this.urls = this._gatherAllUrls();
    this.loadedCount = 0;
    this.totalCount = this.urls.length;
    this.cachedImages = new Map();
    this.isDone = false;
  }

  _gatherAllUrls() {
    const set = new Set();
    function traverse(val) {
      if (typeof val === 'string' && /\.(webp|png|jpg|jpeg|gif)$/i.test(val)) {
        set.add(val);
      } else if (Array.isArray(val)) {
        val.forEach(traverse);
      } else if (val && typeof val === 'object') {
        Object.values(val).forEach(traverse);
      }
    }
    traverse(GAME_CONFIG.characterAssets);
    set.add('Pics/bg.webp?v=2');
    set.add('Pics/breath_01.webp');
    set.add('Pics/start_game_button_1.png');
    set.add('Pics/start_game_button_2.png');
    set.add('Pics/start_game_button_sc_1.png');
    set.add('Pics/start_game_button_sc_2.png');
    set.add('Pics/start_game_button_en_1.png');
    set.add('Pics/start_game_button_en_2.png');
    return Array.from(set);
  }

  start() {
    if (!this.totalCount) {
      this.isDone = true;
      this.onProgress(1, 0, 0);
      this.onComplete();
      return;
    }

    this.urls.forEach((url) => {
      const img = new Image();
      img.onload = () => this._handleLoad(url, img, false);
      img.onerror = () => this._handleLoad(url, img, true);
      img.src = url;
      if ('decode' in img) {
        img.decode().catch(() => { });
      }
    });
  }

  _handleLoad(url, img, isError = false) {
    if (this.cachedImages.has(url)) return;
    this.cachedImages.set(url, img);
    this.loadedCount += 1;

    const ratio = Math.min(1, this.loadedCount / this.totalCount);
    this.onProgress(ratio, this.loadedCount, this.totalCount);

    if (this.loadedCount >= this.totalCount && !this.isDone) {
      this.isDone = true;
      this.onComplete();
    }
  }
}

/* =============================================================================
 * HORROR NOISE CONTROLLER — Topmost Full-Screen GPU-Composited Static & Glitch
 * Zero per-frame CPU pixel writes / zero putImageData IPC (CoreAnimation-native)
 * ============================================================================= */

class HorrorNoiseController {
  constructor() {
    this.root = document.getElementById('horror-noise-canvas');
    this.grainEl = this.root ? this.root.querySelector('.horror-noise__grain') : null;
    this.crimsonEl = this.root ? this.root.querySelector('.horror-noise__crimson') : null;
    this.bandsEl = this.root ? this.root.querySelector('.horror-noise__bands') : null;
    this.lightBandEl = this.root ? this.root.querySelector('.horror-noise__band--light') : null;
    this.crimsonBandEl = this.root ? this.root.querySelector('.horror-noise__band--crimson') : null;
    this.vignetteEl = this.root ? this.root.querySelector('.horror-noise__vignette') : null;
    this.step = 0; // 0..7
    this.frameIntervalMs = 50; // ~20 FPS authentic analog static cadence
    this._running = false;
    this._tilesReady = false;
    this._timerId = null;
    this._burstAnimations = [];
    this._rngState = ((Date.now() ^ 0x5f3759df) >>> 0) || 0x9e3779b9;
    this._boundTick = this._tick.bind(this);

    // Pre-bake tiny static PNG tiles lazily on idle so startup is instant
    if (this.root) {
      const scheduleBake = () => this._ensureNoiseTiles();
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(scheduleBake, { timeout: 600 });
      } else {
        setTimeout(scheduleBake, 200);
      }
    }
  }

  _ensureNoiseTiles() {
    if (this._tilesReady || !this.root) return;
    this._tilesReady = true;

    const tileSize = 256;
    const blockSize = 4; // Crisp 4x4 analog static blocks (no image-rendering: pixelated needed)
    const cells = tileSize / blockSize;

    const makeTileUrl = (isCrimson) => {
      const c = document.createElement('canvas');
      c.width = tileSize;
      c.height = tileSize;
      const ctx = c.getContext('2d');
      if (!ctx) return '';

      const img = ctx.createImageData(tileSize, tileSize);
      const data = img.data;
      let seed = isCrimson ? 0x6c8e9cf5 : 0x5f3759df;

      const densityThreshold = isCrimson ? Math.floor(0.20 * 65535) : Math.floor(0.36 * 65535);

      for (let cy = 0; cy < cells; cy++) {
        for (let cx = 0; cx < cells; cx++) {
          seed ^= seed << 13;
          seed ^= seed >>> 17;
          seed ^= seed << 5;

          if ((seed & 0xffff) >= densityThreshold) continue;

          seed ^= seed << 13;
          seed ^= seed >>> 17;
          seed ^= seed << 5;

          let r;
          let g;
          let b;
          let a;

          if (isCrimson) {
            r = 180 + ((((seed >>> 16) & 0xff) * 75) >>> 8);
            g = (seed >>> 24) & 0x0f;
            b = (seed >>> 28) & 0x0f;
            a = 55 + (((seed & 0xff) * 165) >>> 8);
          } else {
            const lum = ((seed >>> 16) & 0xff) < 145
              ? (155 + (((seed >>> 24) * 100) >>> 8))
              : (((seed >>> 24) * 52) >>> 8);
            r = lum;
            g = lum;
            b = lum;
            a = 38 + (((seed & 0xff) * 155) >>> 8);
          }

          const baseY = cy * blockSize;
          const baseX = cx * blockSize;
          for (let dy = 0; dy < blockSize; dy++) {
            let rowIdx = ((baseY + dy) * tileSize + baseX) * 4;
            for (let dx = 0; dx < blockSize; dx++, rowIdx += 4) {
              data[rowIdx] = r;
              data[rowIdx + 1] = g;
              data[rowIdx + 2] = b;
              data[rowIdx + 3] = a;
            }
          }
        }
      }

      ctx.putImageData(img, 0, 0);
      return c.toDataURL('image/png');
    };

    const grainUrl = makeTileUrl(false);
    const crimsonUrl = makeTileUrl(true);

    if (this.grainEl && grainUrl) {
      this.grainEl.style.backgroundImage = `url("${grainUrl}")`;
    }
    if (this.crimsonEl && crimsonUrl) {
      this.crimsonEl.style.backgroundImage = `url("${crimsonUrl}")`;
    }
  }

  _cancelBurstAnimations() {
    for (let i = 0; i < this._burstAnimations.length; i++) {
      try {
        this._burstAnimations[i].cancel();
      } catch (e) {
        /* ignore */
      }
    }
    this._burstAnimations.length = 0;
  }

  _applyStepVisuals(withBurst) {
    const t = this.step / 7; // 0.0 -> 1.0 across 8 lines
    const grainOpacity = 0.28 + t * 0.54;
    const crimsonOpacity = 0.05 + Math.pow(t, 1.35) * 0.85;
    const bandsOpacity = 0.25 + t * 0.75;
    const vignetteOpacity = 0.36 + t * 0.64;

    if (this.grainEl) this.grainEl.style.opacity = grainOpacity.toFixed(3);
    if (this.crimsonEl) this.crimsonEl.style.opacity = crimsonOpacity.toFixed(3);
    if (this.bandsEl) this.bandsEl.style.opacity = bandsOpacity.toFixed(3);
    if (this.vignetteEl) this.vignetteEl.style.opacity = vignetteOpacity.toFixed(3);

    this._cancelBurstAnimations();
    if (withBurst && typeof Element.prototype.animate === 'function') {
      const grainPeak = Math.min(1, grainOpacity + 0.26);
      const crimsonPeak = Math.min(1, crimsonOpacity + 0.32);
      const bandsPeak = Math.min(1, bandsOpacity + 0.35);

      if (this.grainEl) {
        this._burstAnimations.push(
          this.grainEl.animate(
            [{ opacity: grainPeak }, { opacity: grainOpacity }],
            { duration: 210, easing: 'ease-out' }
          )
        );
      }
      if (this.crimsonEl) {
        this._burstAnimations.push(
          this.crimsonEl.animate(
            [{ opacity: crimsonPeak }, { opacity: crimsonOpacity }],
            { duration: 220, easing: 'ease-out' }
          )
        );
      }
      if (this.bandsEl) {
        this._burstAnimations.push(
          this.bandsEl.animate(
            [{ opacity: bandsPeak }, { opacity: bandsOpacity }],
            { duration: 190, easing: 'ease-out' }
          )
        );
      }
    }
  }

  _nextRand() {
    let s = this._rngState;
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    this._rngState = s || 0x9e3779b9;
    return this._rngState >>> 0;
  }

  _tick() {
    if (!this._running) return;
    const r1 = this._nextRand();
    const r2 = this._nextRand();

    // 4px-aligned integer GPU translate3d shifts (zero repaint, zero putImageData, zero WebKit steps() fallback)
    if (this.grainEl) {
      const gx = (r1 & 63) << 2;
      const gy = ((r1 >>> 6) & 63) << 2;
      this.grainEl.style.transform = `translate3d(-${gx}px, -${gy}px, 0)`;
    }
    if (this.crimsonEl) {
      const cx = (r2 & 63) << 2;
      const cy = ((r2 >>> 6) & 63) << 2;
      this.crimsonEl.style.transform = `translate3d(-${cx}px, -${cy}px, 0)`;
    }

    const t = this.step / 7;
    if (this.lightBandEl) {
      if (((r1 >>> 12) & 0xff) < (24 + t * 55)) {
        const yPct = ((r1 >>> 20) & 0x7f) % 94;
        const scaleY = (0.45 + (((r1 >>> 27) & 0x0f) / 15) * (0.9 + t * 1.1)).toFixed(2);
        this.lightBandEl.style.transform = `translate3d(0, ${yPct}vh, 0) scaleY(${scaleY})`;
        this.lightBandEl.style.opacity = '0.8';
      } else {
        this.lightBandEl.style.opacity = '0';
      }
    }
    if (this.crimsonBandEl) {
      if (((r2 >>> 12) & 0xff) < (14 + t * 68)) {
        const yPct = ((r2 >>> 20) & 0x7f) % 94;
        const scaleY = (0.5 + (((r2 >>> 27) & 0x0f) / 15) * (1.1 + t * 1.4)).toFixed(2);
        this.crimsonBandEl.style.transform = `translate3d(0, ${yPct}vh, 0) scaleY(${scaleY})`;
        this.crimsonBandEl.style.opacity = '0.88';
      } else {
        this.crimsonBandEl.style.opacity = '0';
      }
    }
  }

  start(initialStep = 0) {
    if (!this.root) return;
    this._ensureNoiseTiles();
    this.step = Math.max(0, Math.min(7, initialStep));
    this._running = true;
    this.root.hidden = false;
    this._applyStepVisuals(true);
    this._tick();
    if (!this._timerId) {
      this._timerId = setInterval(this._boundTick, this.frameIntervalMs);
    }
  }

  setStep(stepIndex, withBurst = true) {
    this.step = Math.max(0, Math.min(7, stepIndex));
    if (!this._running || !this.root) return;
    this._applyStepVisuals(withBurst);
    if (withBurst) this._tick();
  }

  stop() {
    this._running = false;
    if (this._timerId) {
      clearInterval(this._timerId);
      this._timerId = null;
    }
    this._cancelBurstAnimations();
    if (this.root) {
      this.root.hidden = true;
    }
  }
}

/* =============================================================================
 * GAME MANAGER
 * ============================================================================= */

/* =============================================================================
 * DEMO / ATTRACT MODE CONTROLLER
 * Triggers only when idle on the cover screen for 10 seconds.
 * Plays a full automated gameplay loop: kisses safely until the last 20s,
 * gets caught inside the last 20s, plays the full BAD END sequence quickly
 * into the settlement screen, waits 2s, and loops until mouse move or click.
 * ============================================================================= */

class DemoModeController {
  constructor(gameManager) {
    this.game = gameManager;
    this.bannerEl = document.getElementById('demo-banner');
    this.isActive = false;
    this._idleTimerId = null;
    this._aiTimerId = null;
    this._loopTimerId = null;
    this._pendingAfterPreload = false;
    this._armedAt = 0;
    this._lastPointerPos = null;
    this._pointerOrigin = null;
    this._swallowClicksUntil = 0;

    this._bindGlobalListeners();
  }

  _bindGlobalListeners() {
    const onCoverActivity = (e) => {
      if (e.type === 'pointermove' || e.type === 'mousemove') {
        this._lastPointerPos = { x: e.clientX, y: e.clientY };
      }
      if (this.isActive) return;
      if (this.isOnPureCoverScreen()) {
        this._resetIdleTimer();
      }
    };

    ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel'].forEach((evt) => {
      window.addEventListener(evt, onCoverActivity, { passive: true });
    });

    const onDemoPointerMove = (e) => {
      this._lastPointerPos = { x: e.clientX, y: e.clientY };
      if (!this.isActive) return;
      if (performance.now() < this._armedAt) {
        this._pointerOrigin = { x: e.clientX, y: e.clientY };
        return;
      }
      if (!this._pointerOrigin) {
        this._pointerOrigin = { x: e.clientX, y: e.clientY };
        return;
      }
      const dist = Math.hypot(
        e.clientX - this._pointerOrigin.x,
        e.clientY - this._pointerOrigin.y
      );
      if (dist >= GAME_CONFIG.demo.mouseMoveThresholdPx) {
        this.stopDemo({ swallowClicks: false });
      }
    };

    const onDemoExitInput = (e) => {
      if (this.isActive) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') {
          e.stopImmediatePropagation();
        }
        this.stopDemo({ swallowClicks: true });
        return;
      }
      if (e.type === 'click' && performance.now() < this._swallowClicksUntil) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') {
          e.stopImmediatePropagation();
        }
      }
    };

    window.addEventListener('pointermove', onDemoPointerMove, { capture: true, passive: true });
    window.addEventListener('pointerdown', onDemoExitInput, { capture: true });
    window.addEventListener('touchstart', onDemoExitInput, { capture: true, passive: false });
    window.addEventListener('click', onDemoExitInput, { capture: true });
    window.addEventListener('keydown', onDemoExitInput, { capture: true });
  }

  isOnPureCoverScreen() {
    if (this.isActive || document.hidden) return false;
    if (this.game.gamePhase !== 'menu') return false;
    const screens = this.game.ui?.screens;
    if (!screens) return false;
    const coverActive = Boolean(screens.cover?.classList.contains('screen--active'));
    const coverModalOpen = Boolean(screens.cover?.classList.contains('is-modal-open'));
    const startActive = Boolean(screens.start?.classList.contains('screen--active'));
    const gameActive = Boolean(screens.game?.classList.contains('screen--active'));
    const endActive = Boolean(screens.end?.classList.contains('screen--active'));
    if (!coverActive || coverModalOpen || startActive || gameActive || endActive) {
      return false;
    }
    const anyModalOpen = Boolean(
      this.game.leaderboard?.modal?.open ||
      this.game.ui.cheatModal?.open ||
      this.game.ui.cheatResultModal?.open ||
      this.game.ui.rulesModal?.open ||
      this.game.ui.creditsModal?.open ||
      this.game.ui.exitConfirmModal?.open
    );
    return !anyModalOpen;
  }

  syncIdleWatch() {
    if (this.isActive) return;
    if (this.isOnPureCoverScreen()) {
      this._resetIdleTimer();
    } else {
      this._clearIdleTimer();
      this._pendingAfterPreload = false;
    }
  }

  onPreloadComplete() {
    if (this._pendingAfterPreload && this.isOnPureCoverScreen()) {
      this._pendingAfterPreload = false;
      this.startDemo();
    }
  }

  onVisibilityChange(hidden) {
    if (this.isActive) {
      if (hidden) {
        this._clearAiTimer();
        this._clearLoopTimer();
      } else if (this.game.gamePhase === 'playing') {
        this.onBossStateChange(this.game.bossStateMachine.getState());
      } else if (this.game.gamePhase === 'ended') {
        this.onSettlementShown();
      }
      return;
    }
    this.syncIdleWatch();
  }

  _resetIdleTimer() {
    this._clearIdleTimer();
    this._idleTimerId = setTimeout(() => {
      this._idleTimerId = null;
      if (!this.isOnPureCoverScreen()) return;
      if (!this.game.preloader?.isDone) {
        this._pendingAfterPreload = true;
        return;
      }
      this.startDemo();
    }, GAME_CONFIG.demo.idleTriggerMs);
  }

  _clearIdleTimer() {
    if (this._idleTimerId) {
      clearTimeout(this._idleTimerId);
      this._idleTimerId = null;
    }
  }

  _clearAiTimer() {
    if (this._aiTimerId) {
      clearTimeout(this._aiTimerId);
      this._aiTimerId = null;
    }
  }

  _clearLoopTimer() {
    if (this._loopTimerId) {
      clearTimeout(this._loopTimerId);
      this._loopTimerId = null;
    }
  }

  startDemo() {
    if (this.isActive) return;
    if (!this.game.preloader?.isDone) return;
    this._clearIdleTimer();
    this._pendingAfterPreload = false;

    this.isActive = true;
    this._armedAt = performance.now() + GAME_CONFIG.demo.exitArmDelayMs;
    this._pointerOrigin = this._lastPointerPos ? { ...this._lastPointerPos } : null;

    document.body.classList.add('is-demo-mode');
    if (this.bannerEl) this.bannerEl.hidden = false;

    this._startDemoRun();
  }

  _startDemoRun() {
    if (!this.isActive) return;
    this._clearAiTimer();
    this._clearLoopTimer();
    this.game.startDemoRound();
  }

  onRoundStarted() {
    if (!this.isActive || this.game.gamePhase !== 'playing') return;
    if (
      this.game.bossStateMachine.getState() === GAME_CONFIG.bossStates.IDLE &&
      !this.game.kissSystem.getIsKissing() &&
      !this._aiTimerId
    ) {
      this.onBossStateChange(GAME_CONFIG.bossStates.IDLE);
    }
  }

  onBossStateChange(state) {
    if (!this.isActive || this.game.gamePhase !== 'playing' || this.game.isPaused) return;
    this._clearAiTimer();

    const remaining = this.game.timerSystem
      ? this.game.timerSystem.getRemaining()
      : GAME_CONFIG.gameDuration;
    const inCaughtWindow = remaining <= GAME_CONFIG.demo.caughtWindowSec;

    if (state === GAME_CONFIG.bossStates.IDLE) {
      const delay = randomMs(
        GAME_CONFIG.demo.kissStartDelayMinMs,
        GAME_CONFIG.demo.kissStartDelayMaxMs
      );
      this._aiTimerId = setTimeout(() => {
        this._aiTimerId = null;
        if (!this.isActive || this.game.gamePhase !== 'playing' || this.game.isPaused) return;
        const curState = this.game.bossStateMachine.getState();
        const curRemaining = this.game.timerSystem
          ? this.game.timerSystem.getRemaining()
          : GAME_CONFIG.gameDuration;
        if (curState === GAME_CONFIG.bossStates.IDLE || curRemaining <= GAME_CONFIG.demo.caughtWindowSec) {
          this.game._onKissStart();
        }
      }, delay);
      return;
    }

    if (state === GAME_CONFIG.bossStates.PREPARE) {
      if (inCaughtWindow) {
        // 最後 20 秒內：刻意保持親吻直到被發現
        if (!this.game.kissSystem.getIsKissing()) {
          this.game._onKissStart();
        }
        return;
      }

      // 前 70 秒：在 PREPARE 期間及時放手，展示安全得分與連擊
      const stopDelay = randomMs(
        GAME_CONFIG.demo.kissStopDelayMinMs,
        GAME_CONFIG.demo.kissStopDelayMaxMs
      );
      this._aiTimerId = setTimeout(() => {
        this._aiTimerId = null;
        if (!this.isActive || this.game.gamePhase !== 'playing' || this.game.isPaused) return;
        const curRemaining = this.game.timerSystem
          ? this.game.timerSystem.getRemaining()
          : GAME_CONFIG.gameDuration;
        if (curRemaining > GAME_CONFIG.demo.caughtWindowSec) {
          this.game._onKissStop();
        }
      }, stopDelay);
      return;
    }

    if (state === GAME_CONFIG.bossStates.LOOKING) {
      if (inCaughtWindow) {
        // 最後 20 秒內：確保觸發被發現
        if (!this.game.kissSystem.getIsKissing()) {
          this.game._onKissStart();
        }
      } else {
        // 前 70 秒：確保處於安全停止狀態
        if (this.game.kissSystem.getIsKissing()) {
          this.game._onKissStop();
        }
      }
    }
  }

  onTimerTick(remaining) {
    if (!this.isActive || this.game.gamePhase !== 'playing' || this.game.isPaused) return;

    if (remaining <= GAME_CONFIG.demo.caughtWindowSec) {
      const state = this.game.bossStateMachine.getState();
      if (state === GAME_CONFIG.bossStates.LOOKING && !this.game.kissSystem.getIsKissing()) {
        this.game._onKissStart();
        return;
      }
      if (
        remaining <= GAME_CONFIG.demo.forcePrepareAtSec &&
        state === GAME_CONFIG.bossStates.IDLE
      ) {
        this._clearAiTimer();
        if (!this.game.kissSystem.getIsKissing()) {
          this.game._onKissStart();
        }
        this.game.bossStateMachine.forcePrepareIfIdle();
      }
    }
  }

  onSettlementShown() {
    if (!this.isActive) return;
    this._clearAiTimer();
    this._clearLoopTimer();
    this._loopTimerId = setTimeout(() => {
      this._loopTimerId = null;
      if (!this.isActive) return;
      this._startDemoRun();
    }, GAME_CONFIG.demo.settlementHoldMs);
  }

  stopDemo({ swallowClicks = false } = {}) {
    if (!this.isActive) return;
    this.isActive = false;
    this._clearAiTimer();
    this._clearLoopTimer();
    this._clearIdleTimer();
    this._pointerOrigin = null;

    if (swallowClicks) {
      this._swallowClicksUntil = performance.now() + 260;
    }

    document.body.classList.remove('is-demo-mode');
    if (this.bannerEl) this.bannerEl.hidden = true;

    this.game.exitDemoToCover();
    this.syncIdleWatch();
  }
}

class GameManager {
  constructor() {
    this.langManager = new LanguageManager();
    window.langManager = this.langManager;
    this.horrorToggle = new HorrorEndingToggleManager();
    window.horrorToggle = this.horrorToggle;
    this.ui = new UIManager();
    window.uiManager = this.ui;
    this.scoreSystem = new ScoreSystem();
    this.scorePopup = new ScorePopupManager();
    this.characterAnim = new CharacterAnimationManager({
      getElapsedRatio: () => this._getElapsedRatio(),
    });
    this.kissSystem = new KissSystem(
      this.scoreSystem,
      this.characterAnim,
      (scoreData) => {
        if (typeof scoreData === 'object' && scoreData !== null) {
          this.ui.updateHUD({ score: scoreData.score, kissCount: scoreData.kissCount });
        } else {
          this.ui.updateHUD({ score: scoreData });
        }
      },
      this.scorePopup
    );
    this.leaderboard = new LeaderboardSystem();

    this.bossStateMachine = new BossStateMachine({
      characterAnim: this.characterAnim,
      onStateChange: (state) => {
        this.ui.updateBossWarning(state);
        this.demoController?.onBossStateChange(state);
      },
      isKissing: () => this.kissSystem.getIsKissing(),
      onCaught: () => this._onCaught(),
    });

    this.timerSystem = null;
    this.playerName = '';
    this.gamePhase = 'menu'; // menu | playing | caught | ending | ended | horror_intro | horror_dialogue | horror_blackout | horror_cg | horror_prompt
    this.wasCaught = false;
    this._overlayTimeoutId = null;
    this._endingStep = 0;
    this._endingType = 'normal';
    this._endingUnlockAt = 0;
    this._startSessionId = 0;
    this._activeKissPointerId = null;
    this._pauseReasons = new Set();
    this.isPaused = false;
    this.cheats = {
      speedBpm: null,
      customSpeedMultiplier: null,
      invincible: false,
    };

    this.horrorNoise = new HorrorNoiseController();
    this._horrorStep = 0;
    this._horrorUnlockAt = 0;
    this._horrorTimerId = null;
    this._horrorJoltTimerId = null;

    this.langManager.onChange((lang) => {
      this.horrorToggle.updateTitle();
      this.ui.onLanguageChange();
      if (this.leaderboard.modal?.open) {
        this.leaderboard.render(this.leaderboard.load());
      }
      if (this.gamePhase === 'horror_dialogue') {
        this._renderHorrorDialogueStep(this._horrorStep, false);
      }
      if (this.gamePhase === 'ending') {
        this.ui.setEndingStoryLines(this._getEndingStoryLines(this._endingType), this._endingStep);
      }
      if (this.preloader) {
        const startBtn = document.getElementById('start-btn');
        const statusEl = document.getElementById('preload-status');
        if (this.preloader.isDone) {
          if (statusEl) statusEl.textContent = this.langManager.get('preloadComplete');
          if (startBtn) startBtn.textContent = this.langManager.get('startBtn');
        }
      }
    });

    this.demoController = new DemoModeController(this);

    this._initPreloader();
    this._bindEvents();
    this.ui.showScreen('cover');
    this.ui.updateBossWarning(GAME_CONFIG.bossStates.IDLE);
    this.demoController.syncIdleWatch();
  }

  _initPreloader() {
    const startBtn = document.getElementById('start-btn');
    const fillEl = document.getElementById('preload-fill');
    const statusEl = document.getElementById('preload-status');
    const container = document.getElementById('preload-container');

    const loadingText = this.langManager ? this.langManager.get('preloadLoading') : '資源載入中...';
    if (startBtn) {
      startBtn.disabled = true;
      startBtn.textContent = loadingText;
    }

    this.preloader = new AssetPreloader({
      onProgress: (ratio, loaded, total) => {
        const percent = Math.round(ratio * 100);
        if (fillEl) fillEl.style.width = percent + '%';
        const loadTxt = this.langManager ? this.langManager.get('preloadLoading') : '資源載入中...';
        if (statusEl) statusEl.textContent = `${loadTxt} ${percent}% (${loaded}/${total})`;
        if (startBtn && !this.preloader.isDone) {
          startBtn.disabled = true;
          startBtn.textContent = `${loadTxt} (${percent}%)`;
        }
      },
      onComplete: () => {
        if (fillEl) fillEl.style.width = '100%';
        const completeTxt = this.langManager ? this.langManager.get('preloadComplete') : '素材載入完成，隨時可開始！';
        const startTxt = this.langManager ? this.langManager.get('startBtn') : '開始遊戲';
        if (statusEl) statusEl.textContent = completeTxt;
        if (startBtn) {
          startBtn.disabled = false;
          startBtn.textContent = startTxt;
        }
        setTimeout(() => {
          container?.classList.add('is-hidden');
        }, 700);
        this.demoController?.onPreloadComplete();
      },
    });

    this.preloader.start();
  }

  _getElapsedRatio() {
    const duration = GAME_CONFIG.gameDuration;
    if (!duration || !this.timerSystem) return 0;
    const remaining = this.timerSystem.getRemaining();
    return Math.min(1, Math.max(0, 1 - remaining / duration));
  }

  _bindEvents() {
    // Cover screen → show name entry modal
    document.getElementById('cover-start-btn')?.addEventListener('click', () => {
      window.gameSceneScaler?.tryLockOrientation();
      this.ui.showScreen('start');
      // Avoid auto-popping virtual keyboard on mobile touch devices
      if (!window.gameSceneScaler?.isMobileViewport) {
        this.ui.playerNameInput?.focus();
      }
    });

    // Name modal close → smooth fade out back to cover
    document.getElementById('name-modal-close-btn')?.addEventListener('click', () => {
      this.ui.closeNameModal();
    });

    document.getElementById('start-btn')?.addEventListener('click', () => {
      if (!this.preloader?.isDone) return;
      this.startGame();
    });
    document.getElementById('restart-btn')?.addEventListener('click', () => this.replayGame());
    document.getElementById('end-menu-btn')?.addEventListener('click', () => this.returnToMenu());
    document.getElementById('view-leaderboard-btn')?.addEventListener('click', () => this.leaderboard.open());
    document.getElementById('end-leaderboard-btn')?.addEventListener('click', () => this.leaderboard.open());
    document.getElementById('close-leaderboard-btn')?.addEventListener('click', () => this.leaderboard.close());
    document.getElementById('clear-leaderboard-btn')?.addEventListener('click', () => this.leaderboard.clear());

    document.getElementById('rules-btn')?.addEventListener('click', () => this.ui.openRules());
    document.getElementById('credits-modal-btn')?.addEventListener('click', () => this.ui.openCredits());
    document.getElementById('close-credits-btn')?.addEventListener('click', () => this.ui.closeCredits());
    this.ui.creditsModal?.addEventListener('click', (e) => {
      if (e.target === this.ui.creditsModal) {
        this.ui.closeCredits();
      }
    });
    this.ui.creditsModal?.querySelectorAll('.credits-qr-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.ui.openCreditsQrZoom(btn.dataset.qrSrc, btn.dataset.qrLabel);
      });
    });
    this.ui.creditsQrZoom?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.ui.closeCreditsQrZoom();
    });
    this.ui.creditsModal?.addEventListener('cancel', (e) => {
      if (this.ui.creditsQrZoom && !this.ui.creditsQrZoom.hidden) {
        e.preventDefault();
        this.ui.closeCreditsQrZoom();
      }
    });
    document.getElementById('gameplay-help-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.gamePhase === 'playing') {
        this._pauseGame('rules');
      }
      this.ui.openRules();
    });
    document.getElementById('close-rules-btn')?.addEventListener('click', () => this.ui.closeRules());
    this.ui.rulesModal?.addEventListener('close', () => {
      this._resumeGame('rules');
    });
    document.getElementById('gameplay-exit-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.gamePhase === 'playing') {
        this._pauseGame('exit');
        this.ui.openExitConfirm();
        return;
      }
      this.returnToMenu();
    });
    document.getElementById('exit-cancel-btn')?.addEventListener('click', () => {
      this.ui.closeExitConfirm();
    });
    document.getElementById('exit-confirm-btn')?.addEventListener('click', () => {
      this.returnToMenu();
    });
    this.ui.exitConfirmModal?.addEventListener('click', (e) => {
      if (e.target === this.ui.exitConfirmModal) {
        this.ui.closeExitConfirm();
      }
    });
    this.ui.exitConfirmModal?.addEventListener('close', () => {
      this._resumeGame('exit');
    });
    this.ui.rulesModal?.addEventListener('click', (e) => {
      if (e.target === this.ui.rulesModal) {
        this.ui.closeRules();
      }
    });

    document.getElementById('cheat-modal-btn')?.addEventListener('click', () => {
      this.ui.openCheatModal();
    });
    document.getElementById('cheat-close-btn')?.addEventListener('click', () => {
      this.ui.closeCheatModal();
    });
    document.getElementById('cheat-confirm-btn')?.addEventListener('click', () => {
      this._applyCheatCode();
    });
    this.ui.cheatModal?.addEventListener('click', (e) => {
      if (e.target === this.ui.cheatModal) {
        this.ui.closeCheatModal();
      }
    });
    document.getElementById('cheat-result-ok-btn')?.addEventListener('click', () => {
      this.ui.closeCheatResultModal();
    });
    this.ui.cheatResultModal?.addEventListener('click', (e) => {
      if (e.target === this.ui.cheatResultModal) {
        this.ui.closeCheatResultModal();
      }
    });
    this.ui.cheatResultModal?.addEventListener('close', () => {
      if (this.ui.cheatModal?.open) {
        this.ui.cheatCodeInput?.focus();
      }
    });

    const helpContainer = document.getElementById('gameplay-help-container');
    if (helpContainer) {
      helpContainer.addEventListener('pointerdown', (e) => e.stopPropagation());
      helpContainer.addEventListener('click', (e) => e.stopPropagation());
    }

    document.getElementById('ending-overlay')?.addEventListener('click', (e) => {
      if (
        e.target.closest('#horror-toggle-btn') ||
        e.target.closest('#lang-toggle-btn') ||
        e.target.closest('#gameplay-help-container')
      ) return;
      if (this.gamePhase === 'ending') {
        if (Date.now() < this._endingUnlockAt) return;
        this._advanceEndingSequence();
      } else if (this.gamePhase === 'horror_cg') {
        if (Date.now() < this._horrorUnlockAt) return;
        this._showHorrorReturnPrompt();
      }
    });

    // Horror Hidden Ending: click anywhere with mouse / tap to advance the 8 lines
    window.addEventListener('pointerdown', (e) => {
      if (this.gamePhase !== 'horror_dialogue') return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (Date.now() < this._horrorUnlockAt) return;

      e.preventDefault();
      e.stopPropagation();
      this._advanceHorrorDialogue();
    });

    // Horror Hidden Ending: "返回開始頁面" popup button
    document.getElementById('horror-return-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.returnToMenu();
    });

    const gameScreen = document.getElementById('game-screen');
    if (gameScreen) {
      gameScreen.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (this.gamePhase !== 'playing' || this.isPaused) return;
        if (this._activeKissPointerId !== null) return;

        // 限定只有遊戲畫面（office-scene）或 KISS 按鈕才可以按來觸發 kiss，點擊 HUD/Boss 狀態 bar 不觸發
        if (e.target.closest('.hud')) return;
        const isKissArea = e.target.closest('#office-scene') || e.target.closest('#kiss-btn');
        if (!isKissArea) return;
        if (e.target.closest('#gameplay-help-container')) return;
        if (e.target.closest('.floating-dock')) return;

        e.preventDefault();
        this._activeKissPointerId = e.pointerId;
        try {
          gameScreen.setPointerCapture(e.pointerId);
        } catch (err) {
          /* ignore */
        }
        this._onKissStart();
      });
      const handlePointerEnd = (e) => {
        if (this._activeKissPointerId === null || e.pointerId !== this._activeKissPointerId) return;
        this._activeKissPointerId = null;
        if (gameScreen.hasPointerCapture?.(e.pointerId)) {
          try {
            gameScreen.releasePointerCapture(e.pointerId);
          } catch (err) {
            /* ignore */
          }
        }
        this._onKissStop();
      };
      gameScreen.addEventListener('pointerup', handlePointerEnd);
      gameScreen.addEventListener('pointercancel', handlePointerEnd);
    }

    // Stop kissing on window blur; pause & resume automatically on tab switch
    window.addEventListener('blur', () => {
      if (this.gamePhase === 'playing') {
        this._forceStopKiss();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (this.gamePhase === 'playing') {
        if (document.hidden) {
          this._pauseGame('visibility');
        } else {
          this._resumeGame('visibility');
        }
      }
      this.demoController?.onVisibilityChange(document.hidden);
    });

    // Menu & end-screen keyboard shortcuts (Enter / Space / Esc)
    window.addEventListener('keydown', (e) => {
      if (e.repeat || e.isComposing || e.keyCode === 229) return;
      const anyModalOpen = Boolean(
        this.leaderboard.modal?.open ||
        this.ui.cheatModal?.open ||
        this.ui.cheatResultModal?.open ||
        this.ui.rulesModal?.open ||
        this.ui.creditsModal?.open ||
        this.ui.exitConfirmModal?.open
      );
      if (anyModalOpen) return;

      const isStartActive = Boolean(this.ui.screens.start?.classList.contains('screen--active'));
      const isCoverActive = Boolean(this.ui.screens.cover?.classList.contains('screen--active'));
      const isEndActive = Boolean(this.ui.screens.end?.classList.contains('screen--active'));

      // Esc closes the virtual keyboard first, then the name-entry modal back to cover
      if (e.key === 'Escape' && isStartActive) {
        e.preventDefault();
        if (window.virtualKeyboard?.isOpen) {
          window.virtualKeyboard.close();
        } else {
          this.ui.closeNameModal();
        }
        return;
      }

      // Esc while viewing ending artwork restores the settlement card
      if (e.key === 'Escape' && isEndActive && this.ui.endPanelController?.isViewingBg) {
        e.preventDefault();
        this.ui.endPanelController.toggleViewBg(false);
        return;
      }

      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      // Ending narrative sequence: Space / Enter advances immediately to next line or settlement
      if (this.gamePhase === 'ending' && (e.key === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        if (Date.now() >= this._endingUnlockAt) {
          this._advanceEndingSequence();
        }
        return;
      }

      // Cover screen: Enter / Space opens name-entry modal
      if (isCoverActive && !isStartActive && (e.key === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        this.ui.showScreen('start');
        this.ui.playerNameInput?.focus();
        return;
      }

      // End screen: Enter replays immediately (or restores card if viewing CG)
      if (isEndActive && e.key === 'Enter') {
        e.preventDefault();
        if (this.ui.endPanelController?.isViewingBg) {
          this.ui.endPanelController.toggleViewBg(false);
        } else {
          this.replayGame();
        }
      }
    });

    // Desktop keyboard support: Hold Spacebar to Kiss
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !e.repeat) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (this.gamePhase === 'playing' && this.screens.game?.classList.contains('screen--active')) {
          e.preventDefault();
          this._onKissStart();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space') {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (this.gamePhase === 'playing' && this.screens.game?.classList.contains('screen--active')) {
          e.preventDefault();
          this._onKissStop();
        }
      }
    });

    const bindSafeEnter = (inputEl, onConfirm) => {
      if (!inputEl) return;
      let isComposing = false;
      let lastCompositionEndAt = 0;

      inputEl.addEventListener('compositionstart', () => {
        isComposing = true;
      });
      inputEl.addEventListener('compositionend', () => {
        isComposing = false;
        lastCompositionEndAt = performance.now();
      });
      inputEl.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        // 中文 / 日文輸入法組字中按 Enter 用來送出英文或選字，不觸發「確定」
        if (e.isComposing || e.keyCode === 229 || isComposing || (performance.now() - lastCompositionEndAt < 50)) {
          return;
        }
        onConfirm(e);
      });
    };

    bindSafeEnter(this.ui.playerNameInput, () => {
      if (!this.preloader?.isDone) return;
      this.startGame();
    });

    bindSafeEnter(this.ui.cheatCodeInput, (e) => {
      e.preventDefault();
      this._applyCheatCode();
    });
  }

  _applyCheatCode() {
    const raw = this.ui.getCheatCodeInput();
    const val = raw.trim().toLowerCase();
    const lm = window.langManager;

    let success = false;
    let message = lm
      ? lm.get('cheatResultFailMsg')
      : '輸入的秘籍不正確，請確認後再試。';

    // 嚴格單一密碼判定，必須分開輸入並按確定生效，絕不支援組合字串（如 umitaki300bpm）
    if (val === 'umitaki') {
      this.cheats.invincible = true;
      this.bossStateMachine.setInvincible(true);
      success = true;
      message = lm
        ? lm.get('cheatResultInvincibleMsg')
        : '🛡️ UMITAKI（無敵模式）已開啟！';
    } else {
      const bpmMatch = val.match(/^(\d+)\s*bpm$/);
      if (bpmMatch) {
        const bpmNum = parseInt(bpmMatch[1], 10);
        if (bpmNum > 0) {
          const speedMultiplier = bpmNum / 10;
          this.cheats.speedBpm = bpmNum;
          this.cheats.customSpeedMultiplier = speedMultiplier;
          this.kissSystem.setCustomSpeed(speedMultiplier);
          success = true;
          const template = lm
            ? lm.get('cheatResultSpeedMsg')
            : '⚡ {bpm}BPM（{mult}x 速度）已開啟！';
          message = template
            .replace('{bpm}', String(bpmNum))
            .replace('{mult}', String(speedMultiplier));
        }
      }
    }

    // 清空輸入框並彈出結果提示視窗，保留輸入視窗在底層（關閉提示後可繼續輸入）
    this.ui.clearCheatCodeInput();
    this.ui.openCheatResultModal(success, message);
  }

  hasActiveCheats() {
    return Boolean(this.cheats.invincible || this.cheats.customSpeedMultiplier);
  }

  _forceStopKiss() {
    this._activeKissPointerId = null;
    if (this.kissSystem.getIsKissing()) {
      this.kissSystem.stopKissing();
    }
    this.ui.setKissButtonActive(false);
  }

  _pauseGame(reason) {
    if (this.gamePhase !== 'playing') return;
    this._forceStopKiss();
    this._pauseReasons.add(reason);
    if (this.isPaused) return;
    this.isPaused = true;
    this.timerSystem?.pause();
    this.bossStateMachine.pause();
    this.characterAnim.pause();
  }

  _resumeGame(reason) {
    this._pauseReasons.delete(reason);
    if (this.gamePhase !== 'playing' || !this.isPaused || this._pauseReasons.size > 0) return;
    this.isPaused = false;
    this.timerSystem?.resume();
    this.bossStateMachine.resume();
    this.characterAnim.resume();
  }

  replayGame() {
    if (!this.preloader?.isDone) return;
    if (this.playerName && this.ui.playerNameInput && !this.ui.playerNameInput.value.trim()) {
      this.ui.playerNameInput.value = this.playerName === 'Anonymous' ? '' : this.playerName;
    }
    this.ui.endPanelController?.reset();
    this.startGame();
  }

  isDemoMode() {
    return Boolean(this.demoController?.isActive);
  }

  startDemoRound() {
    if (!this.preloader?.isDone || !this.isDemoMode()) return;
    window.virtualKeyboard?.close();
    const sessionId = ++this._startSessionId;
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    window.scrollTo(0, 0);
    document.body.classList.remove('is-viewing-end-bg');

    this.playerName = GAME_CONFIG.demo.playerName;
    this._activeKissPointerId = null;
    this._pauseReasons.clear();
    this.isPaused = false;

    // Demo 模式一律以標準難度與速度示範（不套用也不覆蓋玩家的作弊設定）
    this.kissSystem.setCustomSpeed(null);
    this.bossStateMachine.setInvincible(false);
    this.ui.updateHUDCheatBadge(null);

    this.gamePhase = 'playing';
    this.wasCaught = false;

    this.scoreSystem.reset();
    this.kissSystem.reset();
    this._cleanupHorrorEnding();
    this._clearOverlayTimer();
    this.ui.endPanelController?.reset();

    this.ui.updateHUD({
      playerName: this.playerName,
      kissCount: 0,
      score: 0,
      timer: GAME_CONFIG.gameDuration,
    });
    if (this.kissSystem?.scorePopup?.hudScore) {
      this.kissSystem.scorePopup.hudScore.classList.remove('hud__value--bump');
    }

    this.characterAnim.resetSpritesToDefault();
    this.characterAnim.start();
    this.bossStateMachine.reset();
    this.bossStateMachine.start();

    this.characterAnim.waitForSpritesReady(80).then(() => {
      if (sessionId !== this._startSessionId || this.gamePhase !== 'playing' || !this.isDemoMode()) return;
      this.ui.hideEndingOverlay();
      this.ui.showScreen('game');
      window.scrollTo(0, 0);
      window.gameSceneScaler?.applySettled();
      this.ui.setKissButtonEnabled(true);

      this.timerSystem = new TimerSystem(
        GAME_CONFIG.gameDuration,
        (remaining) => {
          this.ui.updateHUD({ timer: remaining });
          this.demoController?.onTimerTick(remaining);
        },
        () => this._onTimeUp()
      );
      this.timerSystem.start();
      this.demoController?.onRoundStarted();
    });
  }

  exitDemoToCover() {
    this._startSessionId += 1;
    this.gamePhase = 'menu';
    this.playerName = '';
    this._activeKissPointerId = null;
    this._pauseReasons.clear();
    this.isPaused = false;
    this._clearOverlayTimer();
    this._cleanupHorrorEnding();
    this.ui.hideEndingOverlay();
    this.timerSystem?.stop();
    this.bossStateMachine.stop();
    this.characterAnim.stop();
    this.characterAnim.resetSpritesToDefault();
    this.kissSystem.reset();
    this.ui.endPanelController?.reset();
    this.ui.updateHUD({
      playerName: '',
      kissCount: 0,
      score: 0,
      timer: GAME_CONFIG.gameDuration,
    });
    if (this.kissSystem?.scorePopup?.hudScore) {
      this.kissSystem.scorePopup.hudScore.classList.remove('hud__value--bump');
    }
    this.ui.setKissButtonEnabled(false);
    this.ui.showScreen('cover');
    this.ui.updateBossWarning(GAME_CONFIG.bossStates.IDLE);
  }

  startGame() {
    if (!this.preloader?.isDone) return;
    window.virtualKeyboard?.close();
    const sessionId = ++this._startSessionId;
    // Dismiss any mobile virtual keyboard & reset scroll so 1st play and replay have identical viewports
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    window.scrollTo(0, 0);
    document.body.classList.remove('is-viewing-end-bg');
    window.gameSceneScaler?.tryLockOrientation();

    this.playerName = this.ui.getPlayerNameInput();
    this._activeKissPointerId = null;
    this._pauseReasons.clear();
    this.isPaused = false;

    // 套用已輸入生效的作弊密碼
    if (this.cheats.customSpeedMultiplier) {
      this.kissSystem.setCustomSpeed(this.cheats.customSpeedMultiplier);
    } else {
      this.kissSystem.setCustomSpeed(null);
    }
    this.bossStateMachine.setInvincible(Boolean(this.cheats.invincible));
    this.ui.updateHUDCheatBadge(this.cheats);

    this.gamePhase = 'playing';
    this.wasCaught = false;

    this.scoreSystem.reset();
    this.kissSystem.reset();
    this._cleanupHorrorEnding();
    this._clearOverlayTimer();

    // 在切換畫面之前先重設 HUD 數值並移除跳動效果，確保全新一輪不會閃爍或跳動
    this.ui.updateHUD({
      playerName: this.playerName,
      kissCount: 0,
      score: 0,
      timer: GAME_CONFIG.gameDuration,
    });
    if (this.kissSystem?.scorePopup?.hudScore) {
      this.kissSystem.scorePopup.hudScore.classList.remove('hud__value--bump');
    }

    // 先設定新一輪初始圖片，等瀏覽器解碼完成再切換顯示遊戲畫面，徹底避免閃過上一輪圖片
    this.characterAnim.resetSpritesToDefault();
    this.characterAnim.start();
    this.bossStateMachine.reset();
    this.bossStateMachine.start();

    this.characterAnim.waitForSpritesReady(80).then(() => {
      if (sessionId !== this._startSessionId || this.gamePhase !== 'playing') return;
      this.ui.hideEndingOverlay();
      this.ui.showScreen('game');
      window.scrollTo(0, 0);
      window.gameSceneScaler?.applySettled();
      this.ui.setKissButtonEnabled(true);

      this.timerSystem = new TimerSystem(
        GAME_CONFIG.gameDuration,
        (remaining) => this.ui.updateHUD({ timer: remaining }),
        () => this._onTimeUp()
      );
      this.timerSystem.start();
    });
  }

  _onKissStart() {
    if (this.gamePhase !== 'playing' || this.isPaused) return;
    this.kissSystem.startKissing();
    this.ui.setKissButtonActive(true);
    this.bossStateMachine.checkCaught();
  }

  _onKissStop() {
    if (this.gamePhase !== 'playing') return;
    this.kissSystem.stopKissing();
    this.ui.setKissButtonActive(false);
  }

  _onTimeUp() {
    if (this.gamePhase !== 'playing') return;
    this._freezePlay();
    this.kissSystem.commitPendingScore();
    this.scorePopup.clear();

    const finalScore = this.scoreSystem.getScore();
    if (this.horrorToggle.isEnabled() && this.hasActiveCheats() && finalScore >= GAME_CONFIG.horrorEndMinScore) {
      this._startHorrorEnding();
      return;
    }

    this._showEndingThenSettle(false);
  }

  _startHorrorEnding() {
    this.gamePhase = 'horror_intro';
    this.wasCaught = false;
    this._horrorStep = 0;
    this._horrorUnlockAt = 0;
    this._clearOverlayTimer();
    this._clearHorrorTimers();

    // Release any lingering pointer capture on game-screen from gameplay
    const gameScreen = document.getElementById('game-screen');
    if (gameScreen && this._activeKissPointerId !== null) {
      try {
        if (gameScreen.hasPointerCapture?.(this._activeKissPointerId)) {
          gameScreen.releasePointerCapture(this._activeKissPointerId);
        }
      } catch (err) {
        /* ignore */
      }
    }
    this._activeKissPointerId = null;

    // Close any open in-game modals defensively
    this.ui.closeRules();
    this.ui.closeExitConfirm();

    // Keep dialogue box hidden during the 2s + 2s intro sequence
    const dialogueBox = document.getElementById('horror-dialogue-box');
    if (dialogueBox) dialogueBox.hidden = true;

    // Transform scene: pitch-black outer bg, hide HUD & side docks, gloomy desaturated room
    document.body.classList.add('is-horror-mode');
    window.gameSceneScaler?.apply();
    this.horrorNoise.start(0);

    // Stage 1 (0s - 2s): BC_horror_01 & DE_horror_01
    this.characterAnim.showHorrorState(0);

    this._horrorTimerId = setTimeout(() => {
      this._horrorTimerId = null;
      if (this.gamePhase !== 'horror_intro') return;

      // Stage 2 (2s - 4s): BC_horror_02 & DE_horror_02
      this.characterAnim.showHorrorState(1);

      this._horrorTimerId = setTimeout(() => {
        this._horrorTimerId = null;
        if (this.gamePhase !== 'horror_intro') return;

        // After 4s total: enter dialogue phase and show dialogue box
        this.gamePhase = 'horror_dialogue';
        this._horrorStep = 0;
        this._horrorUnlockAt = Date.now() + GAME_CONFIG.horror.entryClickGuardMs;
        if (dialogueBox) dialogueBox.hidden = false;
        this._renderHorrorDialogueStep(0, false);
      }, GAME_CONFIG.horror.introStage2DurationMs);
    }, GAME_CONFIG.horror.introStage1DurationMs);
  }

  _getHorrorDialogues() {
    const localized = this.langManager?.get('horrorDialogues');
    if (Array.isArray(localized) && localized.length) return localized;
    return GAME_CONFIG.horror.dialogues;
  }

  _advanceHorrorDialogue() {
    if (this.gamePhase !== 'horror_dialogue') return;
    const lines = this._getHorrorDialogues();
    this._horrorStep += 1;
    this._horrorUnlockAt = Date.now() + GAME_CONFIG.horror.stepClickCooldownMs;

    if (this._horrorStep < lines.length) {
      this._renderHorrorDialogueStep(this._horrorStep, true);
      return;
    }

    // All 8 lines finished → 3 seconds of pitch black
    this._runHorrorBlackout();
  }

  _renderHorrorDialogueStep(stepIndex, triggerJolt = false) {
    const lines = this._getHorrorDialogues();
    const total = lines.length;
    const clamped = Math.max(0, Math.min(total - 1, stepIndex));
    const t = total > 1 ? clamped / (total - 1) : 0; // 0.0 -> 1.0

    const dialogueBox = document.getElementById('horror-dialogue-box');
    const textEl = document.getElementById('horror-dialogue-text');
    const sceneEl = document.getElementById('office-scene');

    // Update topmost noise intensity
    this.horrorNoise.setStep(clamped, triggerJolt);

    // Progressive font size across the 8 clicks (1.38rem -> 4.05rem)
    const fontSizesRem = [1.38, 1.56, 1.78, 2.02, 2.28, 2.75, 3.32, 4.05];
    const fontSize = fontSizesRem[clamped] || 1.38;

    // Progressive color from pale cold gray-white -> vivid pure blood red (#ff000a)
    const r = Math.round(226 + (255 - 226) * Math.pow(t, 0.75));
    const g = Math.round(226 * Math.pow(1 - t, 1.45));
    const b = Math.round(232 * Math.pow(1 - t, 1.4));
    const textColor = `rgb(${r}, ${g}, ${b})`;

    const glowAlpha = (t * 0.88).toFixed(3);
    const glowSpread = Math.round(6 + t * 18);
    const textShadow = t < 0.25
      ? '0 2px 8px rgba(0, 0, 0, 0.92)'
      : `0 0 ${glowSpread}px rgba(255, 0, 18, ${glowAlpha}), 0 0 ${Math.round(glowSpread * 1.5)}px rgba(160, 0, 10, ${(t * 0.62).toFixed(3)}), 0 3px 10px rgba(0, 0, 0, 0.96)`;

    if (textEl) {
      textEl.textContent = lines[clamped];
      textEl.style.setProperty('--horror-font-size', `${fontSize}rem`);
      textEl.style.setProperty('--horror-text-color', textColor);
      textEl.style.setProperty('--horror-text-shadow', textShadow);

      textEl.classList.remove('is-tremor-mild', 'is-tremor-medium', 'is-tremor-intense');
      if (clamped === 5) {
        textEl.classList.add('is-tremor-mild');
      } else if (clamped === 6) {
        textEl.classList.add('is-tremor-medium');
      } else if (clamped >= 7) {
        textEl.classList.add('is-tremor-intense');
      }
    }

    if (dialogueBox) {
      const borderRed = Math.round(135 + 95 * t);
      const borderGB = Math.round(135 * (1 - t * 0.88));
      const borderAlpha = (0.34 + t * 0.38).toFixed(3);
      dialogueBox.style.setProperty(
        '--horror-box-border',
        `rgba(${borderRed}, ${borderGB}, ${borderGB}, ${borderAlpha})`
      );
      dialogueBox.style.setProperty(
        '--horror-next-color',
        `rgba(${r}, ${g}, ${b}, ${(0.68 + t * 0.28).toFixed(2)})`
      );
    }

    // Darken room via pure GPU-composited vignette opacity & creep characters closer (zero filter animation)
    if (sceneEl) {
      const vignetteOpacity = (0.48 + t * 0.44).toFixed(3);
      const charScale = (1 + t * 0.048).toFixed(4);

      sceneEl.style.setProperty('--horror-vignette-opacity', vignetteOpacity);
      sceneEl.style.setProperty('--horror-char-scale', charScale);

      if (triggerJolt) {
        // Alternate two identical jolt classes to replay CSS animation without forced reflow (offsetWidth)
        this._horrorJoltToggle = !this._horrorJoltToggle;
        sceneEl.classList.toggle('is-horror-jolt-a', this._horrorJoltToggle);
        sceneEl.classList.toggle('is-horror-jolt-b', !this._horrorJoltToggle);
      }
    }
  }

  _runHorrorBlackout() {
    this.gamePhase = 'horror_blackout';
    this._clearHorrorTimers();
    this.horrorNoise.stop();

    const dialogueBox = document.getElementById('horror-dialogue-box');
    if (dialogueBox) dialogueBox.hidden = true;

    const blackoutEl = document.getElementById('horror-blackout');
    if (blackoutEl) blackoutEl.hidden = false;

    this._horrorTimerId = setTimeout(() => {
      this._horrorTimerId = null;
      this._showHorrorEndCG();
    }, GAME_CONFIG.horror.blackoutDurationMs);
  }

  _showHorrorEndCG() {
    if (this.gamePhase !== 'horror_blackout') return;
    this.gamePhase = 'horror_cg';
    this._horrorUnlockAt = Date.now() + 1600;

    // 逐步從純黑淡入恐怖雙人圖，並疊加低～中強度動態雜訊維持恐怖氛圍
    this.ui.showEndingOverlay(GAME_CONFIG.characterAssets.endings.horror, { horrorFadeIn: true });

    const blackoutEl = document.getElementById('horror-blackout');
    if (blackoutEl) blackoutEl.hidden = true;

    this.horrorNoise.start(3);

    this._horrorTimerId = setTimeout(() => {
      this._horrorTimerId = null;
      this._showHorrorReturnPrompt();
    }, GAME_CONFIG.horror.cgDisplayDurationMs);
  }

  _showHorrorReturnPrompt() {
    if (this.gamePhase !== 'horror_cg' && this.gamePhase !== 'horror_prompt') return;
    this.gamePhase = 'horror_prompt';
    this._clearHorrorTimers();

    const modalEl = document.getElementById('horror-return-modal');
    if (modalEl) {
      modalEl.hidden = false;
      document.getElementById('horror-return-btn')?.focus();
    }
  }

  _clearHorrorTimers() {
    if (this._horrorTimerId) {
      clearTimeout(this._horrorTimerId);
      this._horrorTimerId = null;
    }
    if (this._horrorJoltTimerId) {
      clearTimeout(this._horrorJoltTimerId);
      this._horrorJoltTimerId = null;
    }
  }

  _cleanupHorrorEnding() {
    this._clearHorrorTimers();
    this.horrorNoise?.stop();
    document.body.classList.remove('is-horror-mode');
    window.gameSceneScaler?.apply();

    const dialogueBox = document.getElementById('horror-dialogue-box');
    if (dialogueBox) {
      dialogueBox.hidden = true;
      dialogueBox.style.removeProperty('--horror-box-border');
      dialogueBox.style.removeProperty('--horror-next-color');
    }

    const textEl = document.getElementById('horror-dialogue-text');
    if (textEl) {
      textEl.textContent = '';
      textEl.classList.remove('is-tremor-mild', 'is-tremor-medium', 'is-tremor-intense');
      textEl.style.removeProperty('--horror-font-size');
      textEl.style.removeProperty('--horror-text-color');
      textEl.style.removeProperty('--horror-text-shadow');
    }

    const sceneEl = document.getElementById('office-scene');
    if (sceneEl) {
      sceneEl.classList.remove('is-horror-jolt', 'is-horror-jolt-a', 'is-horror-jolt-b');
      sceneEl.style.removeProperty('--horror-bg-brightness');
      sceneEl.style.removeProperty('--horror-vignette-opacity');
      sceneEl.style.removeProperty('--horror-char-scale');
      sceneEl.style.removeProperty('--horror-sprite-brightness');
    }

    const blackoutEl = document.getElementById('horror-blackout');
    if (blackoutEl) blackoutEl.hidden = true;

    const modalEl = document.getElementById('horror-return-modal');
    if (modalEl) modalEl.hidden = true;
  }

  _onCaught() {
    if (this.gamePhase !== 'playing') return;
    this.gamePhase = 'caught';
    this.wasCaught = true;

    this._freezePlay();

    this.characterAnim.playCaughtSequence(() => {
      if (this.gamePhase !== 'caught') return;
      this._showEndingThenSettle(true);
    });
  }

  _freezePlay() {
    this._activeKissPointerId = null;
    this._pauseReasons.clear();
    this.isPaused = false;
    this.timerSystem?.stop();
    this.bossStateMachine.stop();
    this.kissSystem.freeze();
    this.ui.setKissButtonEnabled(false);
    this.ui.setKissButtonActive(false);
  }

  _endingImageSrc(caught, score) {
    const assets = GAME_CONFIG.characterAssets.endings;
    if (caught) return assets.bad;
    if (score >= GAME_CONFIG.goodEndMinScore) return assets.good;
    return assets.normal;
  }

  _endingTypeKey(caught, score) {
    if (caught) return 'bad';
    if (score >= GAME_CONFIG.goodEndMinScore) return 'perfect';
    return 'normal';
  }

  _getEndingStoryLines(typeKey) {
    const stories = this.langManager?.get('endingStories');
    if (stories && Array.isArray(stories[typeKey])) {
      return stories[typeKey];
    }
    return I18N.tc.endingStories[typeKey] || [];
  }

  _showEndingThenSettle(caught) {
    if (this.gamePhase === 'ended' || this.gamePhase === 'ending') return;
    this.gamePhase = 'ending';
    this.wasCaught = caught;

    this.kissSystem.commitPendingScore();
    this.scorePopup.clear();

    const score = this.scoreSystem.getScore();
    this._endingType = this._endingTypeKey(caught, score);
    this._endingStep = 0;
    this._endingUnlockAt = Date.now() + GAME_CONFIG.endingSequence.clickGuardMs;

    this.ui.clearEndingStory();
    this.ui.showEndingOverlay(this._endingImageSrc(caught, score), { fadeIn: true });
    this._clearOverlayTimer();
    const introMs = this.isDemoMode()
      ? GAME_CONFIG.demo.endingImageIntroMs
      : GAME_CONFIG.endingSequence.imageIntroMs;
    this._overlayTimeoutId = setTimeout(() => {
      this._advanceEndingSequence(true);
    }, introMs);
  }

  _advanceEndingSequence(isAuto = false) {
    if (this.gamePhase !== 'ending') return;
    this._clearOverlayTimer();

    const lines = this._getEndingStoryLines(this._endingType);
    this._endingStep += 1;
    if (!isAuto) {
      this._endingUnlockAt = Date.now() + GAME_CONFIG.endingSequence.stepCooldownMs;
    }

    if (this._endingStep <= lines.length) {
      this.ui.setEndingStoryLines(lines, this._endingStep);
      const lineMs = this.isDemoMode()
        ? GAME_CONFIG.demo.endingLineIntervalMs
        : GAME_CONFIG.endingSequence.lineIntervalMs;
      this._overlayTimeoutId = setTimeout(() => {
        this._advanceEndingSequence(true);
      }, lineMs);
      return;
    }

    this._endGame(this.wasCaught);
  }

  _clearOverlayTimer() {
    if (this._overlayTimeoutId) {
      clearTimeout(this._overlayTimeoutId);
      this._overlayTimeoutId = null;
    }
  }

  _endGame(caught) {
    if (this.gamePhase === 'ended') return;
    this.gamePhase = 'ended';
    this.wasCaught = caught;

    this._clearOverlayTimer();
    this.ui.clearEndingStory();
    this._freezePlay();
    this.kissSystem.commitPendingScore();
    this.scorePopup.clear();
    this.characterAnim.stop();
    this.characterAnim.resetSpritesToDefault();

    const score = this.scoreSystem.getScore();
    const kissCount = this.scoreSystem.getKissCount();
    const ending = determineEnding(caught, score);
    const cheatsUsed = this.isDemoMode() ? false : this.hasActiveCheats();

    if (!this.isDemoMode() && ending !== 'BAD END' && !cheatsUsed) {
      this.leaderboard.saveEntry({
        playerName: this.playerName,
        score,
        ending,
        date: new Date().toISOString(),
      });
    }

    this.ui.showEndScreen({ playerName: this.playerName, score, kissCount, ending, cheatsUsed });

    if (this.isDemoMode()) {
      this.demoController?.onSettlementShown();
    }
  }

  returnToMenu() {
    this._startSessionId += 1;
    this.gamePhase = 'menu';
    this.playerName = '';
    this.ui.clearPlayerNameInput();
    window.virtualKeyboard?.close();
    this._activeKissPointerId = null;
    this._pauseReasons.clear();
    this.isPaused = false;
    this._clearOverlayTimer();
    this._cleanupHorrorEnding();
    this.ui.hideEndingOverlay();
    this.timerSystem?.stop();
    this.bossStateMachine.stop();
    this.bossStateMachine.setInvincible(false);
    this.characterAnim.stop();
    this.characterAnim.resetSpritesToDefault();
    this.kissSystem.reset();
    this.kissSystem.setCustomSpeed(null);
    this.cheats = {
      speedBpm: null,
      customSpeedMultiplier: null,
      invincible: false,
    };
    this.ui.updateHUDCheatBadge(null);
    this.ui.closeCheatModal();
    this.ui.closeCheatResultModal();
    this.ui.closeCredits();
    this.ui.closeExitConfirm();
    this.ui.endPanelController?.reset();
    this.ui.updateHUD({
      playerName: '',
      kissCount: 0,
      score: 0,
      timer: GAME_CONFIG.gameDuration,
    });
    if (this.kissSystem?.scorePopup?.hudScore) {
      this.kissSystem.scorePopup.hudScore.classList.remove('hud__value--bump');
    }
    this.ui.setKissButtonEnabled(false);
    this.ui.showScreen('cover');
    this.ui.updateBossWarning(GAME_CONFIG.bossStates.IDLE);
  }
}

/* =============================================================================
 * GAME SCENE SCALER — full-app mobile landscape lock + keyboard-safe viewport
 * ============================================================================= */

class GameSceneScaler {
  constructor() {
    this.app = document.getElementById('app');
    this.viewport = document.getElementById('office-scene-viewport');
    this.scene = document.getElementById('office-scene');
    this.startScreen = document.getElementById('start-screen');
    this.gameScreen = document.getElementById('game-screen');
    this.hud = this.gameScreen?.querySelector('.hud') || null;
    this.kbdBar = document.getElementById('mobile-kbd-bar');
    this.kbdBarLabel = document.getElementById('mobile-kbd-bar-label');
    this.kbdBarText = document.getElementById('mobile-kbd-bar-text');
    this.kbdBarClear = document.getElementById('mobile-kbd-bar-clear');
    this.kbdBarDone = document.getElementById('mobile-kbd-bar-done');

    this.designWidth = 1200; // px — matches desktop #app max width & sprite layout
    this.designHeight = 620; // px — fixed internal scene stage height
    this.currentScale = 1;
    this.isMobileViewport = false;
    this.appWidth = window.innerWidth;
    this.appHeight = window.innerHeight;
    this._baseVw = window.innerWidth;
    this._baseVh = window.innerHeight;
    this._lastPortrait = null;
    this._activeInput = null;
    this._blurTimer = null;
    this._settleTimers = [];

    this._onResize = this._onResize.bind(this);
    this._scheduleApply = this._scheduleApply.bind(this);

    window.addEventListener('resize', this._scheduleApply);
    window.addEventListener('orientationchange', () => {
      // Real hardware orientation change: allow orientation lock to re-evaluate
      this._lastPortrait = null;
      this._baseVw = 0;
      this._baseVh = 0;
      this.applySettled();
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', this._scheduleApply);
      window.visualViewport.addEventListener('scroll', this._scheduleApply);
    }

    if (typeof ResizeObserver !== 'undefined' && this.hud) {
      this._hudObserver = new ResizeObserver(this._scheduleApply);
      this._hudObserver.observe(this.hud);
    }

    this._bindKeyboardBar();

    // Lock mobile landscape immediately on construction (cover / loading screen onward)
    this._onResize();
  }

  _bindKeyboardBar() {
    document.addEventListener('focusin', (e) => {
      const target = e.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        if (this._blurTimer) {
          clearTimeout(this._blurTimer);
          this._blurTimer = null;
        }
        this._activeInput = target;
        this._syncKeyboardBar();
        this.applySettled();
      }
    });

    document.addEventListener('focusout', (e) => {
      if (e.target === this._activeInput) {
        if (this._blurTimer) clearTimeout(this._blurTimer);
        this._blurTimer = setTimeout(() => {
          this._blurTimer = null;
          const active = document.activeElement;
          if (!active || (active.tagName !== 'INPUT' && active.tagName !== 'TEXTAREA')) {
            this._activeInput = null;
            this._syncKeyboardBar();
            this.applySettled();
          }
        }, 80);
      }
    });

    const onInputUpdate = (e) => {
      if (e.target === this._activeInput) {
        this._syncKeyboardBar();
      }
    };
    document.addEventListener('input', onInputUpdate);
    document.addEventListener('compositionupdate', onInputUpdate);
    document.addEventListener('compositionend', onInputUpdate);

    this.kbdBarClear?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (!this._activeInput) return;
      this._activeInput.value = '';
      this._activeInput.dispatchEvent(new Event('input', { bubbles: true }));
      this._syncKeyboardBar();
    });

    this.kbdBarDone?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (!this._activeInput) return;
      const target = this._activeInput;
      target.blur();
      if (target.id === 'cheat-code-input') {
        document.getElementById('cheat-confirm-btn')?.click();
      }
    });

    // Tapping backdrop outside upright portrait name-entry modal dismisses keyboard & returns to landscape menu
    const nameOverlay = this.startScreen?.querySelector('.name-modal-overlay');
    nameOverlay?.addEventListener('click', (e) => {
      if (e.target === nameOverlay && document.body.classList.contains('is-mobile-name-kbd-portrait')) {
        document.getElementById('player-name-input')?.blur();
        window.virtualKeyboard?.close();
      }
    });

    // Sync when built-in virtual keyboard opens/closes
    if (typeof MutationObserver !== 'undefined') {
      let lastVkbd = document.body.classList.contains('is-vkbd-open');
      this._vkbdObserver = new MutationObserver(() => {
        const nowVkbd = document.body.classList.contains('is-vkbd-open');
        if (nowVkbd !== lastVkbd) {
          lastVkbd = nowVkbd;
          this._scheduleApply();
        }
      });
      this._vkbdObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
  }

  _syncKeyboardBar() {
    if (!this.kbdBar) return;
    const isKbdOpen = document.body.classList.contains('is-mobile-kbd-open');
    const isKbdLandscape = document.body.classList.contains('is-mobile-kbd-landscape');
    const input = this._activeInput;

    // Show floating live preview bar in physical landscape for #player-name-input (cheat modal morphs itself into a single-row bar)
    const shouldShow = Boolean(
      isKbdOpen &&
      isKbdLandscape &&
      input &&
      input.id === 'player-name-input'
    );

    this.kbdBar.hidden = !shouldShow;
    if (!shouldShow) return;

    if (this.kbdBarLabel) {
      const lm = window.langManager;
      this.kbdBarLabel.textContent = lm ? lm.get('playerNameLabel') : '玩家名稱';
    }
    if (this.kbdBarText) {
      const val = input.value || '';
      const placeholder = input.getAttribute('placeholder') || '';
      this.kbdBarText.textContent = val || placeholder;
      this.kbdBarText.classList.toggle('is-placeholder', !val);
    }
  }

  tryLockOrientation() {
    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (err) {
      // Ignore on unsupported browsers (e.g. iOS Safari)
    }
  }

  _scheduleApply() {
    if (this._rafId) cancelAnimationFrame(this._rafId);
    this._rafId = requestAnimationFrame(() => {
      this._rafId = null;
      this._onResize();
    });
  }

  apply() {
    this._onResize();
  }

  applySettled() {
    this._settleTimers.forEach((id) => clearTimeout(id));
    this._settleTimers = [];
    this._onResize();
    requestAnimationFrame(() => this._onResize());
    this._settleTimers.push(setTimeout(() => this._onResize(), 120));
    this._settleTimers.push(setTimeout(() => this._onResize(), 340));
  }

  _onResize() {
    if (!this.scene || !this.gameScreen) return;

    const vv = window.visualViewport;
    const vw = Math.max(1, Math.round(vv ? vv.width : window.innerWidth));
    const vh = Math.max(1, Math.round(vv ? vv.height : window.innerHeight));
    const vTop = Math.round(vv ? vv.offsetTop : 0);
    const vLeft = Math.round(vv ? vv.offsetLeft : 0);

    const activeEl = document.activeElement;
    const isInputFocused = Boolean(
      activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')
    );
    if (isInputFocused) {
      this._activeInput = activeEl;
    }

    // Freeze physical orientation while a text input is focused so soft keyboard height shrink NEVER flips portrait -> landscape
    const widthSwapped = this._baseVw > 0 && Math.abs(vw - this._baseVw) > 80;
    if (!isInputFocused || widthSwapped || this._lastPortrait === null) {
      this._baseVw = vw;
      this._baseVh = vh;
      this._lastPortrait = vh > vw;
    } else if (vh > this._baseVh) {
      // Keyboard closed while input remained focused
      this._baseVh = vh;
    }

    const baseVw = Math.max(1, this._baseVw);
    const baseVh = Math.max(1, this._baseVh);
    const isPortrait = this._lastPortrait;

    const isCoarsePointer =
      window.matchMedia('(pointer: coarse), (any-pointer: coarse)').matches ||
      ((('ontouchstart' in window) || (navigator.maxTouchPoints > 0)) && Math.min(baseVw, baseVh) <= 640);
    const isMobilePortrait = isCoarsePointer && isPortrait && baseVw <= 640;
    const isMobileLandscape = !isPortrait && (baseVh <= 540 || (isCoarsePointer && baseVw <= 1024));
    const isMobileMode = isMobilePortrait || isMobileLandscape;

    this.isMobileViewport = isMobileMode;

    // Detect soft keyboard open (shrunk visualViewport OR active input in mobile landscape)
    const heightShrunk = vh < baseVh * 0.84;
    const isKeyboardOpen = isMobileMode && isInputFocused && (heightShrunk || isMobileLandscape);
    const isKeyboardLandscape = isMobileLandscape && isKeyboardOpen;

    // Keep #app locked to un-shrunk base logical landscape dimensions so background never squishes when keyboard opens
    const appW = isMobilePortrait ? baseVh : baseVw;
    const appH = isMobilePortrait ? baseVw : baseVh;
    this.appWidth = appW;
    this.appHeight = appH;

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--vv-width', `${vw}px`);
    rootStyle.setProperty('--vv-height', `${vh}px`);
    rootStyle.setProperty('--vv-top', `${vTop}px`);
    rootStyle.setProperty('--vv-left', `${vLeft}px`);
    rootStyle.setProperty('--app-w', `${appW}px`);
    rootStyle.setProperty('--app-h', `${appH}px`);

    // Always lock mobile landscape across ALL screens (cover, loading/start, game, endings, replay)
    const isVkbdForName =
      document.body.classList.contains('is-vkbd-open') &&
      window.virtualKeyboard?.targetInput?.id === 'player-name-input';
    const isNameInputPortrait = Boolean(
      isMobilePortrait &&
      this.startScreen?.classList.contains('screen--active') &&
      !this.startScreen.classList.contains('is-closing') &&
      ((isInputFocused && activeEl.id === 'player-name-input') || isVkbdForName)
    );

    document.body.classList.toggle('is-mobile-landscape', isMobileMode);
    document.body.classList.toggle('is-mobile-landscape-rot', isMobilePortrait);
    document.body.classList.toggle('is-mobile-kbd-open', isKeyboardOpen);
    document.body.classList.toggle('is-mobile-kbd-landscape', isKeyboardLandscape);
    document.body.classList.toggle('is-mobile-name-kbd-portrait', isNameInputPortrait);

    this._syncKeyboardBar();

    const isGameActive = this.gameScreen.classList.contains('screen--active');
    const useCompactHud = isMobileMode || appW <= 900 || appH <= 660;
    const useOverlayHud = isMobileMode || appH <= 520;

    document.body.classList.toggle('is-mobile-game-compact', isGameActive && useCompactHud);
    document.body.classList.toggle('is-mobile-game-overlay-hud', isGameActive && useOverlayHud);

    // Deterministic stage sizing (pre-sized even before entering game screen so 1st play & replay match 100%)
    const isHorror = document.body.classList.contains('is-horror-mode');
    let availW;
    let availH;

    if (useOverlayHud) {
      const gsStyle = window.getComputedStyle(this.gameScreen);
      const padX = isGameActive
        ? (parseFloat(gsStyle.paddingLeft) || 0) + (parseFloat(gsStyle.paddingRight) || 0)
        : 12;
      const padY = isGameActive
        ? (parseFloat(gsStyle.paddingTop) || 0) + (parseFloat(gsStyle.paddingBottom) || 0)
        : 8;
      availW = Math.max(120, appW - padX);
      availH = Math.max(120, appH - padY);
    } else {
      const bodyStyle = window.getComputedStyle(document.body);
      const bodyPadX = (parseFloat(bodyStyle.paddingLeft) || 0) + (parseFloat(bodyStyle.paddingRight) || 0);
      const bodyPadY = (parseFloat(bodyStyle.paddingTop) || 0) + (parseFloat(bodyStyle.paddingBottom) || 0);
      availW = Math.max(120, Math.min(this.designWidth, appW - bodyPadX));
      availH = Math.max(120, appH - bodyPadY);

      if (isGameActive && !isHorror && this.hud) {
        const hudStyle = window.getComputedStyle(this.hud);
        const hudMargin = (parseFloat(hudStyle.marginTop) || 0) + (parseFloat(hudStyle.marginBottom) || 0);
        const hudHeight = Math.ceil(this.hud.offsetHeight + hudMargin);
        availH = Math.max(120, availH - hudHeight);
      }
    }

    const scale = Math.max(0.15, Math.min(1, availW / this.designWidth, availH / this.designHeight));
    this.currentScale = scale;
    rootStyle.setProperty('--scene-scale', scale.toFixed(4));

    const scaledW = +(this.designWidth * scale).toFixed(2);
    const scaledH = +(this.designHeight * scale).toFixed(2);
    rootStyle.setProperty('--stage-scaled-w', `${scaledW}px`);

    if (this.viewport) {
      if (scale < 0.999) {
        this.viewport.style.width = `${scaledW}px`;
        this.viewport.style.height = `${scaledH}px`;
      } else {
        this.viewport.style.width = `${this.designWidth}px`;
        this.viewport.style.height = `${this.designHeight}px`;
      }
    }

    if (scale < 0.999) {
      this.scene.style.width = `${this.designWidth}px`;
      this.scene.style.height = `${this.designHeight}px`;
      this.scene.style.transformOrigin = 'top left';
      this.scene.style.transform = `scale(${scale})`;
      this.scene.style.marginBottom = '0px';
    } else {
      this.scene.style.width = `${this.designWidth}px`;
      this.scene.style.height = `${this.designHeight}px`;
      this.scene.style.transformOrigin = '';
      this.scene.style.transform = '';
      this.scene.style.marginBottom = '';
    }
  }
}

/* =============================================================================
 * IMAGE PROTECTION — prevent saving / downloading game images
 * ============================================================================= */

function initImageProtection() {
  // Block right-click context menu on images
  document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG' || e.target.closest('.office-scene') || e.target.closest('.ending-overlay')) {
      e.preventDefault();
    }
  });

  // Block drag on all images
  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });
}

/* =============================================================================
 * MOBILE VIEWPORT LOCK — prevent zoom, text selection & iOS magnifying loupe
 * ============================================================================= */

function initMobileViewportLock() {
  const isEditable = (el) => {
    if (!el || !el.closest) return false;
    return Boolean(el.closest('input, textarea, [contenteditable="true"]'));
  };

  // Prevent gesture zoom on iOS Safari (which ignores user-scalable=no)
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('gesturechange', (e) => e.preventDefault());
  document.addEventListener('gestureend', (e) => e.preventDefault());

  // Prevent accidental text selection everywhere except editable inputs
  document.addEventListener('selectstart', (e) => {
    if (!isEditable(e.target)) {
      e.preventDefault();
    }
  });

  // Clear any stray browser text selection outside inputs (guards iOS rapid-tap selection)
  document.addEventListener('selectionchange', () => {
    const active = document.activeElement;
    if (isEditable(active)) return;
    const sel = window.getSelection?.();
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
      sel.removeAllRanges();
    }
  });

  // Block long-press context menu / callout everywhere except editable inputs
  document.addEventListener('contextmenu', (e) => {
    if (!isEditable(e.target)) {
      e.preventDefault();
    }
  });

  // Prevent multi-touch pinch zoom AND iOS magnifying-glass loupe on rapid tap / press-and-hold in gameplay
  document.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length > 1) {
        e.preventDefault();
        return;
      }
      const target = e.target;
      if (isEditable(target)) return;
      // Inside game screen (excluding interactive UI buttons/docks/dialogs), prevent native touch callout & iOS loupe
      // while keeping pointerdown/pointerup kissing & horror dialogue 100% responsive.
      if (
        target?.closest?.('#game-screen') &&
        !target.closest('button, a, .floating-dock, dialog')
      ) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  // Prevent fast double-tap zoom & rapid-tap text selection across non-editable UI
  let lastTouchEnd = 0;
  document.addEventListener(
    'touchend',
    (e) => {
      const target = e.target;
      if (isEditable(target)) return;
      if (target?.closest?.('button, a, .floating-dock, .panel--rules, .panel--credits, .panel--leaderboard')) {
        return;
      }
      const now = Date.now();
      if (now - lastTouchEnd <= 320) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    },
    { passive: false }
  );
}

/* =============================================================================
 * BOOT
 * ============================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Lock mobile pinch/double-tap zoom
  initMobileViewportLock();

  // Image protection
  initImageProtection();

  // Game scene responsive scaler
  window.gameSceneScaler = new GameSceneScaler();

  // Global 1-second hover tooltip
  window.hoverTooltip = new HoverTooltipManager(1000);

  // Boot game
  window.gameManager = new GameManager();

  // Apply scene scaling after first render
  requestAnimationFrame(() => {
    window.gameSceneScaler.apply();
  });

  console.log('[Office Affair] Phase 1 prototype loaded.');
  console.log('[Office Affair] Kiss speed at hold count 0:', getKissSpeedMultiplier(0));
  console.log('[Office Affair] Kiss speed at hold count 31:', getKissSpeedMultiplier(31));
});

import { buildLevelTimeline, findSegmentAt, computeComboAtTime, getActiveChristmasEvent, computeEyeTrackPosition } from './levels.js?v=23';

/**
 * FLEX / BEAT ARCADE · Energy Halo Ring Canvas FX + Core Rhythm Gameplay State Machine
 * Renders multi-layered glowing breathing concentric rings, fine orbital tick dial,
 * squeeze charge motes, relax mist sparkles, and victory rainbow halo bursts!
 */

export class HaloRingFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.size = 240;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.sparks = [];
    this.angle = 0;
    this.pulse = 0;
    this.resize();
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dim = Math.max(120, Math.round(Math.min(rect.width, rect.height)));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetPx = Math.round(dim * this.dpr);
    this.size = dim;
    if (targetPx === this.canvas.width && targetPx === this.canvas.height) return;
    this.canvas.width = targetPx;
    this.canvas.height = targetPx;
  }

  burst(color, count = 18, radialFromEdge = false) {
    const cx = this.size * 0.5;
    const cy = this.size * 0.5;
    const baseR = this.size * 0.34;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = radialFromEdge ? (40 + Math.random() * 80) : (25 + Math.random() * 75);
      this.sparks.push({
        x: cx + Math.cos(ang) * (radialFromEdge ? baseR : Math.random() * baseR * 0.5),
        y: cy + Math.sin(ang) * (radialFromEdge ? baseR : Math.random() * baseR * 0.5),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (radialFromEdge ? 12 : 28),
        r: 2 + Math.random() * 3.5,
        color,
        age: 0,
        life: 0.45 + Math.random() * 0.42,
        diamond: i % 3 === 0
      });
    }
  }

  render(dt, state) {
    const safeDt = Math.min(dt, 0.05);
    this.angle += safeDt * (state.isFast ? 1.85 : state.isSqueeze ? 0.95 : state.isRelax ? -0.45 : 0.35);
    this.pulse *= Math.pow(0.06, safeDt);

    const ctx = this.ctx;
    const S = this.size;
    const cx = S * 0.5;
    const cy = S * 0.5;
    const { theme, isSqueeze, isHalf, isRelax, isFast, isSlow, isComplete, progress, masterProgress, mood = 'warmup', mode = 'ready', eyeTrack = null } = state;
    const isBridge = mood === 'bridge';
    const isHyper = mood === 'overdrive' || mood === 'finale';
    const isPyramid = mood === 'pyramid';

    // Continuous subtle ambient charge motes during squeeze
    if (isSqueeze && !isComplete && Math.random() < (isFast ? 0.85 : 0.48)) {
      const ang = Math.random() * Math.PI * 2;
      const rStart = S * (0.28 + Math.random() * 0.14);
      const col = isFast ? theme.fastBright : theme.squeezeBright;
      this.sparks.push({
        x: cx + Math.cos(ang) * rStart,
        y: cy + Math.sin(ang) * rStart,
        vx: -Math.cos(ang) * (16 + Math.random() * 24),
        vy: -Math.sin(ang) * (16 + Math.random() * 24) - 10,
        r: 1.6 + Math.random() * 2.4,
        color: Math.random() < 0.35 ? '#ffffff' : col,
        age: 0,
        life: 0.55 + Math.random() * 0.35,
        diamond: false
      });
    } else if (isComplete && Math.random() < 0.45) {
      const cols = [theme.squeezeBright, theme.relaxBright, '#ff7eb6', '#ffe066', '#64ffda'];
      this.burst(cols[Math.floor(Math.random() * cols.length)], 1, true);
    }

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, S, S);

    const ringR = S * 0.41;
    const beatPulse = typeof state.beatPulse === 'number' ? state.beatPulse : 0;
    const downbeatBoost = state.isDownbeat ? 1.55 : 0.85;
    const beatBreath = (beatPulse * 3.8 * downbeatBoost) + Math.sin(performance.now() * 0.0042) * 1.1;
    const activeScale = (isSqueeze ? 1.03 + this.pulse * 0.06 + beatPulse * 0.025 : isRelax ? 0.985 + beatPulse * 0.015 : 1.0);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(activeScale, activeScale);

    const primary = isComplete
      ? '#ffe066'
      : isBridge
        ? '#7be8ff'
        : isHyper
          ? '#ff4f82'
          : isPyramid
            ? '#c478ff'
            : isHalf
              ? '#4de4d8'
              : isFast
                ? theme.fastMain
                : isSlow
                  ? theme.slowMain
                  : isSqueeze
                    ? theme.squeezeMain
                    : theme.relaxMain;
    const bright = isComplete
      ? '#ffffff'
      : isBridge
        ? '#d4fcff'
        : isHyper
          ? '#ffe082'
          : isPyramid
            ? '#f0ccff'
            : isHalf
              ? '#b2fff7'
              : isFast
                ? theme.fastBright
                : isSlow
                  ? theme.slowBright
                  : isSqueeze
                    ? theme.squeezeBright
                    : theme.relaxBright;

    // 1. Soft expansive outer radial bloom aura
    const outerR = ringR * (isSqueeze ? 1.24 : 1.16);
    const aura = ctx.createRadialGradient(0, 0, ringR * 0.52, 0, 0, outerR);
    aura.addColorStop(0, isSqueeze ? (isFast ? theme.fastGlow : theme.squeezeGlow) : theme.relaxGlow);
    aura.addColorStop(0.55, isSqueeze ? 'rgba(255, 175, 64, 0.14)' : 'rgba(56, 217, 245, 0.12)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, 0, Math.PI * 2);
    ctx.fill();

    // 2. Inner glass disc backing behind mascot
    const disc = ctx.createRadialGradient(0, -ringR * 0.18, 6, 0, 0, ringR * 0.94);
    disc.addColorStop(0, isSqueeze ? 'rgba(255, 210, 120, 0.22)' : 'rgba(110, 238, 255, 0.16)');
    disc.addColorStop(0.72, 'rgba(7, 24, 34, 0.62)');
    disc.addColorStop(1, 'rgba(4, 14, 22, 0.84)');
    ctx.fillStyle = disc;
    ctx.beginPath();
    ctx.arc(0, 0, ringR * 0.95, 0, Math.PI * 2);
    ctx.fill();

    // 3. Outer fine precision tick ring (rotates gently; glows bright during squeeze!)
    const ticks = 48;
    ctx.save();
    ctx.rotate(this.angle * 0.45);
    for (let i = 0; i < ticks; i++) {
      const a = (Math.PI * 2 * i) / ticks;
      const major = i % 6 === 0;
      const r0 = ringR * (major ? 0.90 : 0.93);
      const r1 = ringR * 1.0;
      ctx.strokeStyle = major
        ? (isSqueeze ? bright : 'rgba(210, 245, 255, 0.62)')
        : (isSqueeze ? primary : 'rgba(130, 228, 255, 0.28)');
      ctx.globalAlpha = major ? 0.92 : 0.65;
      ctx.lineWidth = major ? 2.1 : 1.1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.stroke();
    }
    ctx.restore();

    // 4. Baseline luminous halo circle
    ctx.save();
    ctx.strokeStyle = isSqueeze ? primary : theme.relaxMain;
    ctx.shadowColor = primary;
    ctx.shadowBlur = isSqueeze ? 20 : 10;
    ctx.lineWidth = isSqueeze ? 5.2 : 3.2;
    ctx.globalAlpha = isSqueeze ? 0.96 : 0.78;
    ctx.beginPath();
    ctx.arc(0, 0, ringR + beatBreath * 0.35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 5. Dynamic active progress arc inside halo!
    const arcProg = isComplete ? 1 : Math.max(0.02, isSqueeze ? progress : 1 - progress);
    const startAng = -Math.PI * 0.5;
    const endAng = startAng + Math.PI * 2 * arcProg;
    if (isComplete) {
      // Radiant rotating rainbow celebration ring!
      const hue = (performance.now() * 0.08) % 360;
      ctx.save();
      ctx.strokeStyle = `hsl(${hue}, 95%, 68%)`;
      ctx.shadowColor = primary;
      ctx.shadowBlur = 22;
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.strokeStyle = bright;
      ctx.shadowColor = primary;
      ctx.shadowBlur = 16;
      ctx.lineCap = 'round';
      ctx.lineWidth = isSqueeze ? 6.4 : 4.2;
      ctx.beginPath();
      ctx.arc(0, 0, ringR, startAng, endAng);
      ctx.stroke();
      ctx.restore();
    }

    // 6. Outer orbiting telemetry ring (upgraded w/ glowing Christmas Golden Bell Dots & 4-Point Stars in Xmas mode!)
    ctx.save();
    ctx.rotate(-this.angle * 0.7);
    ctx.strokeStyle = isFast ? 'rgba(255, 214, 130, 0.58)' : 'rgba(180, 240, 255, 0.28)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([7, 9]);
    ctx.beginPath();
    ctx.arc(0, 0, ringR * 1.09, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (state.christmasMode) {
      // 8 tiny golden jingle-bell nodes & 4-point warm star glints orbiting the Christmas Halo!
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const ox = Math.cos(a) * ringR * 1.09;
        const oy = Math.sin(a) * ringR * 1.09;
        if (k % 2 === 0) {
          ctx.fillStyle = '#ffe27a';
          ctx.shadowColor = '#ffd24c';
          ctx.shadowBlur = 7;
          ctx.beginPath();
          ctx.arc(ox, oy, 2.7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(ox, oy - 4);
          ctx.lineTo(ox + 1.2, oy - 1.2);
          ctx.lineTo(ox + 4, oy);
          ctx.lineTo(ox + 1.2, oy + 1.2);
          ctx.lineTo(ox, oy + 4);
          ctx.lineTo(ox - 1.2, oy + 1.2);
          ctx.lineTo(ox - 4, oy);
          ctx.lineTo(ox - 1.2, oy - 1.2);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
    ctx.restore();

    ctx.restore();

    // 7. Update & draw charge motes / crit sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.age += safeDt;
      if (sp.age >= sp.life) {
        this.sparks.splice(i, 1);
        continue;
      }
      sp.x += sp.vx * safeDt;
      sp.y += sp.vy * safeDt;
      const alpha = Math.max(0, 1 - sp.age / sp.life);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = sp.color;
      ctx.shadowColor = sp.color;
      ctx.shadowBlur = 8;
      if (sp.diamond) {
        ctx.translate(sp.x, sp.y);
        ctx.rotate(Math.PI * 0.25 + sp.age * 4);
        ctx.fillRect(-sp.r * 0.6, -sp.r * 0.6, sp.r * 1.2, sp.r * 1.2);
      } else {
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * (0.5 + 0.5 * alpha), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 8. Bright-Eyes Exclusive: Golden Christmas Guiding Star + Orbital Track + Meteor Tail!
    if (mode === 'playing' && !isComplete && eyeTrack) {
      this._drawEyeStarGuide(ctx, S, ringR, eyeTrack, progress || 0);
    }

    ctx.restore();
  }

  _drawEyeStarGuide(ctx, S, ringR, mode, progress) {
    const cx = S * 0.5;
    const cy = S * 0.5;
    const pNorm = ((Number(progress) || 0) % 1 + 1) % 1;

    ctx.save();
    // 1) Soft translucent dashed guide pathway around outer rim (never occludes central eyes!)
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 232, 146, 0.34)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    if (mode === 'lr') {
      ctx.moveTo(cx - ringR, cy);
      ctx.lineTo(cx + ringR, cy);
    } else if (mode === 'fig8') {
      const steps = 48;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const gx = cx + Math.sin(t * Math.PI * 2) * ringR;
        const gy = cy + 0.52 * Math.sin(t * Math.PI * 4) * ringR;
        if (i === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      }
      ctx.closePath();
    } else {
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Subtle directional arrows so players immediately read CW / CCW motion
    if (mode === 'cw' || mode === 'ccw') {
      const dir = mode === 'cw' ? 1 : -1;
      for (const frac of [0.22, 0.72]) {
        const a = -Math.PI / 2 + dir * frac * Math.PI * 2;
        const ax = cx + Math.cos(a) * ringR;
        const ay = cy + Math.sin(a) * ringR;
        const tangent = a + dir * Math.PI * 0.5;
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(tangent);
        ctx.fillStyle = 'rgba(255, 230, 134, 0.72)';
        ctx.beginPath();
        ctx.moveTo(5.2, 0);
        ctx.lineTo(-3.4, -3.8);
        ctx.lineTo(-1.6, 0);
        ctx.lineTo(-3.4, 3.8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();

    // 2) Deterministic 9-dot golden meteor stardust tail (seekTo-safe!)
    const tailCount = 9;
    for (let k = tailCount; k >= 1; k--) {
      const tp = (pNorm - k * 0.025 + 1) % 1;
      const tPos = computeEyeTrackPosition(mode, tp);
      const tx = cx + tPos.x * ringR;
      const ty = cy + tPos.y * ringR;
      const ratio = 1 - k / (tailCount + 1);
      const r = 1.4 + ratio * 4.4;
      ctx.save();
      ctx.globalAlpha = 0.06 + ratio * 0.54;
      ctx.fillStyle = k <= 2 ? '#fff6be' : '#ffd25a';
      ctx.shadowColor = '#ffd24c';
      ctx.shadowBlur = 6 * ratio;
      ctx.beginPath();
      ctx.arc(tx, ty, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3) High-contrast glowing 8-point Golden Christmas Guiding Star + pure white star core!
    const head = computeEyeTrackPosition(mode, pNorm);
    const sx = cx + head.x * ringR;
    const sy = cy + head.y * ringR;

    ctx.save();
    ctx.translate(sx, sy);

    // Radiant outer warm-gold bloom halo
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 24);
    glow.addColorStop(0, 'rgba(255, 252, 214, 0.96)');
    glow.addColorStop(0.35, 'rgba(255, 218, 92, 0.72)');
    glow.addColorStop(0.75, 'rgba(255, 178, 48, 0.22)');
    glow.addColorStop(1, 'rgba(255, 178, 48, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();

    // Sharp glowing 8-point golden Christmas star
    ctx.shadowColor = '#ffcf48';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#ffe678';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI) / 8;
      const isOuter = i % 2 === 0;
      const isMajor = i % 4 === 0;
      const r = isMajor ? 13.5 : isOuter ? 7.6 : 4.2;
      const px = Math.cos(ang) * r;
      const py = Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp pure-white star core
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }
}

/**
 * Core Arcade Gameplay Controller:
 * - Manages exact timeline playback, auto-follow + manual crit fusion, combo counting,
 *   boss-key instant pause/mute stealth, and pure in-memory session progress (zero browser storage).
 */
export class ArcadeEngine {
  constructor({ audio, haloFX, highway, mascotRig, onHudUpdate, onComplete }) {
    this.audio = audio;
    this.haloFX = haloFX;
    this.highway = highway;
    this.mascotRig = mascotRig;
    this.onHudUpdate = onHudUpdate;
    this.onComplete = onComplete;

    this.mode = 'ready'; // 'ready' | 'playing' | 'complete'
    this.bossHidden = false;
    this.level = null;
    this.timeline = null;
    this.elapsed = 0;
    this.combo = 0;
    this.manualCrits = 0;
    this.lastCritAt = -1;
    this.currentSeg = null;
    this.christmasMode = true;
    this.activeEvent = null;
    this.prevEventId = null;
    this.currentRate = 1.0;
    this.survivedEvents = new Set();

    this._raf = 0;
    this._lastFrameMs = 0;
    this._applyDebugFreeze = false;

    this.loadStorage();
  }

  setChristmasMode(on) {
    this.christmasMode = Boolean(on);
    this.audio.setChristmasMode(this.christmasMode);
    this.mascotRig.setChristmasMode(this.christmasMode);
    this.highway.setChristmasMode(this.christmasMode);
  }

  loadStorage() {
    // Pure in-memory session progress: always starts clean on every page load/refresh (zero browser storage!)
    this.progress = { cleared: {}, totalRounds: 0, secretForceUnlocked: false };
    this._secretWasUnlocked = false;
  }

  setAllLevels(levels = []) {
    this._allLevels = Array.isArray(levels) ? levels : [];
  }

  saveClear(levelId, combo, durationMin = 1, difficulty = 1) {
    if (!this.progress) {
      this.progress = { cleared: {}, totalRounds: 0, secretForceUnlocked: false };
    }
    const prev = this.progress.cleared[levelId] || {};
    const maxMin = Math.max(Number(prev.maxMin) || 0, Number(durationMin) || 1);
    const maxDiff = Math.max(Number(prev.maxDiff) || 0, Number(difficulty) || 1);
    const clearedMins = Array.from(new Set([...(Array.isArray(prev.mins) ? prev.mins : []), Number(durationMin) || 1])).sort();
    const clearedDiffs = Array.from(new Set([...(Array.isArray(prev.diffs) ? prev.diffs : []), Number(difficulty) || 1])).sort();
    this.progress.cleared[levelId] = {
      combo: Math.max(Number(prev.combo) || 0, combo),
      maxMin,
      maxDiff,
      mins: clearedMins,
      diffs: clearedDiffs,
      at: Date.now()
    };
    if (!this.progress.eventsSurvived) this.progress.eventsSurvived = {};
    for (const evId of this.survivedEvents) {
      this.progress.eventsSurvived[evId] = true;
    }
    this.progress.totalRounds = (this.progress.totalRounds || 0) + 1;
  }

  todayClearedCount() {
    return Number(this.progress?.totalRounds) || 0;
  }

  _bumpTodayCount() {
    return (Number(this.progress?.totalRounds) || 0) + 1;
  }

  /**
   * Computes secret 8th-level unlock progress across all non-secret main levels (7 levels x 3 intensities = 21 slots).
   * Pure in-memory: always starts at 0/21 on fresh page load.
   */
  getSecretUnlockStatus(allLevels = this._allLevels || []) {
    const list = Array.isArray(allLevels) ? allLevels : [];
    const mainLevels = list.filter((l) => !l.secret);
    const clearedMap = this.progress?.cleared || {};
    let clearedSlots = 0;
    let masteredLevels = 0;
    let clearedMainLevels = 0;
    for (const lvl of mainLevels) {
      const rec = clearedMap[lvl.id];
      const rawDiffs = Array.isArray(rec?.diffs)
        ? rec.diffs
        : (rec?.maxDiff ? Array.from({ length: Math.min(3, Math.max(1, Number(rec.maxDiff))) }, (_, i) => i + 1) : []);
      const uniqDiffs = Array.from(new Set(rawDiffs.map(Number).filter((d) => d === 1 || d === 2 || d === 3)));
      if (uniqDiffs.length > 0) clearedMainLevels++;
      if (uniqDiffs.length >= 3) masteredLevels++;
      clearedSlots += uniqDiffs.length;
    }
    const totalSlots = mainLevels.length * 3;
    const unlocked = (totalSlots > 0 && clearedSlots >= totalSlots) || Boolean(this.progress?.secretForceUnlocked);
    return {
      clearedSlots,
      totalSlots,
      masteredLevels,
      clearedMainLevels,
      mainCount: mainLevels.length,
      unlocked
    };
  }

  isLevelUnlocked(level, allLevels = this._allLevels || []) {
    if (!level) return false;
    if (!level.secret) return true;
    return this.getSecretUnlockStatus(allLevels).unlocked;
  }

  unlockSecretForDemo() {
    if (!this.progress) {
      this.progress = { cleared: {}, totalRounds: 0, secretForceUnlocked: false };
    }
    this.progress.secretForceUnlocked = true;
    this._secretWasUnlocked = true;
    return true;
  }

  loadLevel(level, { autoStart = false, durationMin = 1, difficulty = 1, seed = null } = {}) {
    this.level = level;
    this.durationMin = Number(durationMin) || 1;
    this.difficulty = Number(difficulty) || 1;
    this.timeline = buildLevelTimeline(level, this.durationMin, { difficulty: this.difficulty, seed });
    this.mascotRig.mount(level.mascotType);
    this.mascotRig.setChristmasMode(this.christmasMode);
    this.highway.setChristmasMode(this.christmasMode);
    this.highway.particles = [];
    this.highway.floatTexts = [];
    this.highway.shockwaves = [];
    this.highway.santaTrail = [];
    this.elapsed = 0;
    this.combo = 0;
    this.manualCrits = 0;
    this.lastCritAt = -1;
    this.currentSeg = null;
    this.activeEvent = null;
    this.prevEventId = null;
    this.currentRate = 1.0;
    this.survivedEvents = new Set();

    const previewEndurance = this.timeline.acts[this.timeline.acts.length - 1];
    const previewRapid = this.timeline.notes.find((n) => n.isRapid);
    this.highway.lookaheadHint = previewEndurance ? 2.25 : 1.75;
    this.highway.hasRapidNotes = Boolean(previewRapid);

    if (autoStart) {
      this.startRun();
    } else {
      this.mode = 'ready';
      this.audio.isPlaying = false;
      this.onHudUpdate?.(this.getSnapshot());
    }
  }

  startRun() {
    if (!this.level) return;
    this.elapsed = 0;
    this.combo = 0;
    this.lastCritAt = -1;
    this.currentSeg = null;
    this.activeEvent = null;
    this.prevEventId = null;
    this.currentRate = 1.0;
    this.survivedEvents = new Set();
    this._lastEyeCloseTickBeat = -1;
    this.mode = 'playing';
    this._applyDebugFreeze = false;
    this._lastBeatInt = -1;
    this.audio.resetSession(this.level.bpm, this.timeline?.song);
    this.onHudUpdate?.(this.getSnapshot());
  }

  setBossHidden(hidden) {
    if (this.bossHidden === Boolean(hidden)) return;
    this.bossHidden = Boolean(hidden);
    if (this.bossHidden) {
      // Instant mute while boss screen is active (zero leakage!)
      this._wasMutedBeforeBoss = this.audio.muted;
      this.audio.setMuted(true);
    } else {
      this.audio.setMuted(Boolean(this._wasMutedBeforeBoss));
      this._lastFrameMs = performance.now();
    }
  }

  /**
   * Zero-pressure delightful snow/star Easter egg when player playfully taps stage or mascot!
   * (NO burdensome counter — pure tactile delight!)
   */
  triggerManualHit(preferredLane = null) {
    if (this.mode === 'ready' || this.mode === 'complete' || this.bossHidden) return;
    const now = this.elapsed;
    if (now - this.lastCritAt < 0.14) return;
    this.lastCritAt = now;

    const seg = this.currentSeg;
    const lane = preferredLane || seg?.lane || 'center';
    const theme = this.level.theme;
    const col = lane === 'L'
      ? (theme.laneL || '#2ef2e2')
      : lane === 'R'
        ? (theme.laneR || '#ff64b4')
        : this.christmasMode
          ? '#ffe27a'
          : theme.squeezeBright;

    if (this.christmasMode) {
      this.highway.spawnSnowSparkleTap(lane, col);
    } else {
      this.highway.spawnManualCrit({ lane, label: '✨ 节拍闪耀!', color: col, accent: '#ffffff', sub: '' });
    }
    this.haloFX.burst(col, 14, true);
    this.haloFX.pulse = 0.85;
    this.mascotRig.triggerSparkleDelight(lane);
    this.audio.playManualHit(seg?.kind || 'squeeze', lane);
  }

  _emitManualCritFeedback(lane, label, sub) {
    const theme = this.level.theme;
    const col = lane === 'L'
      ? (theme.laneL || theme.squeezeBright)
      : lane === 'R'
        ? (theme.laneR || theme.fastBright)
        : (this.currentSeg?.kind === 'relax' ? theme.relaxBright : theme.squeezeBright);
    const acc = this.currentSeg?.kind === 'relax' ? '#ffffff' : theme.accent;

    this.highway.spawnManualCrit({ lane, label, color: col, accent: acc, sub });
    this.haloFX.burst(col, 20, true);
    this.haloFX.pulse = 1.0;
    this.mascotRig.triggerCrit(lane);
    this.audio.playManualHit(this.currentSeg?.kind || 'squeeze', lane);
  }

  /**
   * Jump deterministically to any exact timestamp (used for automated verification & visual QA!).
   */
  seekTo(seconds, { snapPose = true } = {}) {
    if (!this.timeline) return;
    this.mode = 'playing';
    this.elapsed = Math.max(0, Math.min(this.timeline.endTime + 0.5, seconds));
    const seg = findSegmentAt(this.timeline, this.elapsed);
    seg.progress = seg.dur ? Math.max(0, Math.min(1, (this.elapsed - seg.start) / seg.dur)) : 1;
    seg.remaining = Math.max(0.1, seg.end - this.elapsed);
    this.currentSeg = seg;
    this.activeEvent = getActiveChristmasEvent(this.timeline, this.elapsed);
    this.currentRate = this.activeEvent?.rate || 1.0;
    this.combo = seg.comboEnd || 0;
    if (this.level?.id === 'bright-eyes' && (seg.kind === 'squeeze' || seg.kind === 'half') && seg.durBeats >= 6) {
      const remB = Math.ceil(Math.max(0, seg.end - this.elapsed) / this.timeline.beatSec - 1e-3);
      this._lastEyeCloseTickBeat = remB <= 2 ? remB : -1;
    } else {
      this._lastEyeCloseTickBeat = -1;
    }
    if (snapPose && (seg.kind === 'squeeze' || seg.kind === 'half')) {
      this.mascotRig.charge = seg.kind === 'half' ? 0.54 : 1.0;
      this.mascotRig.vel = 0;
      this.mascotRig.chargeL = seg.lane === 'R' ? 0 : (seg.kind === 'half' ? 0.54 : 1);
      this.mascotRig.chargeR = seg.lane === 'L' ? 0 : (seg.kind === 'half' ? 0.54 : 1);
    } else if (snapPose && seg.kind === 'relax') {
      this.mascotRig.charge = 0;
      this.mascotRig.vel = 0;
      this.mascotRig.chargeL = 0;
      this.mascotRig.chargeR = 0;
    }
    // Snap Santa riding Rudolph cleanly to target lane + facing directly from single-source-of-truth seg.lane!
    if (snapPose && this.highway) {
      const ln = seg.lane || 'center';
      this.highway.santaXNorm = ln === 'L' ? -0.45 : ln === 'R' ? 0.45 : 0;
      this.highway.santaVelX = 0;
      this.highway.santaFacing = ln === 'L' ? -1 : 1;
      this.highway.santaTilt = ln === 'L' ? -9 : ln === 'R' ? 9 : 0;
      this.highway.santaLift = seg.kind === 'squeeze' ? 7 : 0;
      this.highway._seedSantaHoofSparks(ln, this.christmasMode && seg.kind === 'squeeze');
    }
    this._renderVisuals(0.016, { snapEyeTrack: true });
    this.onHudUpdate?.(this.getSnapshot());
  }

  /**
   * Synchronous canvas resize + immediate visual redraw (P0-3: guarantees ZERO blank frames on resize/orientation switch!).
   */
  forceRedraw({ snapEyeTrack = false } = {}) {
    this.haloFX.resize();
    this.highway.resize();
    this._renderVisuals(0.016, { snapEyeTrack });
  }

  getSongBeatState() {
    if (!this.timeline || this.elapsed < this.timeline.prepEnd) {
      const bpb = this.timeline?.beatsPerBar || 4;
      const prepBeat = this.timeline ? Math.max(0, Math.floor(this.elapsed / this.timeline.beatSec)) : 0;
      const beatPhase = this.timeline ? Math.max(0, Math.min(0.999, (this.elapsed / this.timeline.beatSec) % 1)) : 0;
      return {
        inPrep: true,
        songBeat: 0,
        beatsPerBar: bpb,
        beatInBar: prepBeat % bpb,
        isDownbeat: prepBeat % bpb === 0,
        beatPhase,
        beatPulse: Math.pow(1 - beatPhase, 2.2)
      };
    }
    const bpb = this.timeline.beatsPerBar || 4;
    const songBeat = Math.max(0, (this.elapsed - this.timeline.prepEnd) / this.timeline.beatSec);
    const beatInt = Math.floor(songBeat + 1e-5);
    const beatInBar = beatInt % bpb;
    const beatPhase = ((songBeat % 1) + 1) % 1;
    const isDownbeat = beatInBar === 0;
    return {
      inPrep: false,
      songBeat,
      beatsPerBar: bpb,
      beatInBar,
      isDownbeat,
      beatPhase,
      beatPulse: Math.pow(1 - beatPhase, 2.2)
    };
  }

  getSnapshot() {
    const seg = this.currentSeg;
    const beatState = this.getSongBeatState();
    return {
      mode: this.mode,
      level: this.level,
      timeline: this.timeline,
      elapsed: this.elapsed,
      seg,
      combo: this.combo,
      activeEvent: this.activeEvent,
      currentRate: this.currentRate,
      survivedEvents: Array.from(this.survivedEvents),
      todayRounds: this.todayClearedCount(),
      ...beatState
    };
  }

  startLoop() {
    if (this._raf) return;
    this._lastFrameMs = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this._lastFrameMs) / 1000));
      this._lastFrameMs = now;
      if (!this.bossHidden && !this._applyDebugFreeze) {
        this._step(dt);
      }
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }

  _step(dt) {
    if (!this.level || !this.timeline) return;

    if (this.mode === 'playing' && !this.bossHidden) {
      const prevSeg = this.currentSeg;
      const prevEv = this.activeEvent;
      const nextEvPreview = getActiveChristmasEvent(this.timeline, this.elapsed);
      // Smoothly ramp playback speed (+15% during Reindeer TURBO event, smooth glide back to 1.0x!)
      const targetRate = nextEvPreview?.rate || 1.0;
      this.currentRate += (targetRate - this.currentRate) * Math.min(1, dt * 6.5);
      this.elapsed += dt * this.currentRate;

      // Detect victory completion!
      if (this.elapsed >= this.timeline.endTime) {
        this.mode = 'complete';
        this.currentSeg = {
          stage: 'complete',
          stageIdx: this.timeline.acts.length + 1,
          actIdx: this.timeline.acts.length,
          totalActs: this.timeline.acts.length,
          actName: '全幕通关',
          mood: 'finale',
          kind: 'complete',
          lane: 'center',
          progress: 1,
          remaining: 0,
          comboEnd: this.timeline.maxCombo
        };
        this.combo = this.timeline.maxCombo;
        const secretBefore = this.getSecretUnlockStatus(this._allLevels || []);
        this.saveClear(this.level.id, this.combo, this.durationMin, this.difficulty);
        const todayCount = this.todayClearedCount();
        const secretAfter = this.getSecretUnlockStatus(this._allLevels || []);
        const justUnlockedSecret = !secretBefore.unlocked && secretAfter.unlocked;
        if (justUnlockedSecret) this._secretWasUnlocked = true;
        this.audio.isPlaying = false;
        if (this.level?.id === 'bright-eyes' && prevSeg && (prevSeg.kind === 'squeeze' || prevSeg.kind === 'half') && prevSeg.durBeats >= 3) {
          this.audio.playEyeOpenCue();
        }
        this.audio.playVictoryFanfare();
        this.highway.spawnVictoryCelebration(this.level.theme);
        this.haloFX.burst('#ffe066', 36, true);
        this.onComplete?.({
          level: this.level,
          combo: this.combo,
          todayRounds: todayCount,
          durationMin: this.durationMin,
          durationMeta: this.timeline.durationMeta,
          difficulty: this.difficulty,
          difficultyMeta: this.timeline.difficultyMeta,
          seedTag: this.timeline.seedTag,
          actsCount: this.timeline.acts.length,
          totalDuration: this.timeline.totalDuration,
          survivedEvents: Array.from(this.survivedEvents),
          justUnlockedSecret,
          secretStatus: secretAfter
        });
        this.onHudUpdate?.(this.getSnapshot());
        return;
      }

      const seg = findSegmentAt(this.timeline, this.elapsed);
      seg.progress = seg.dur ? Math.max(0, Math.min(1, (this.elapsed - seg.start) / seg.dur)) : 0;
      this.currentSeg = seg;
      const ev = getActiveChristmasEvent(this.timeline, this.elapsed);
      this.activeEvent = ev;

      // Dynamic Lv.3 Christmas Event transition audio & snowfirework bursts!
      const evChanged = (ev?.id || null) !== (prevEv?.id || null);
      if (evChanged) {
        if (ev) {
          this.audio.playEventChime(ev.id);
          if (ev.id === 'turbo') this.highway.spawnSnowSparkleTap('center', '#ffe27a');
        } else if (prevEv) {
          this.survivedEvents.add(prevEv.id);
          if (prevEv.id === 'gift') {
            this.highway.spawnSnowFireworks();
          }
        }
      }

      // Beat boundary audio cue + Reindeer Leap impulse!
      const segChanged = seg !== prevSeg;
      if (segChanged) {
        if (seg.kind === 'squeeze' || seg.kind === 'half' || seg.kind === 'relax') {
          this.audio.playTransitionCue(seg.kind, seg.actIdx || 1, seg.lane, seg.mood);
          if (seg.kind === 'squeeze') {
            this.haloFX.pulse = seg.mood === 'overdrive' || seg.mood === 'finale' ? 1.0 : 0.84;
            this.haloFX.burst(
              seg.mood === 'bridge' ? '#7ef6ff' : seg.mood === 'overdrive' || seg.mood === 'finale' ? this.level.theme.fastBright : this.level.theme.squeezeBright,
              seg.mood === 'bridge' ? 4 : 9,
              true
            );
            // Reindeer leaps joyfully onto every incoming squeeze block!
            this.highway.triggerSantaLeap(seg.lane === 'both' ? 1.35 : 0.9);
          } else if (seg.kind === 'relax' && seg.giftBox) {
            this.highway.spawnSnowFireworks();
          }
        }
        // Level 5 (bright-eyes) Audible Eyes-Closed / Open Crystal Sound Cues
        if (this.level?.id === 'bright-eyes') {
          const enteringLongClose = (seg.kind === 'squeeze' || seg.kind === 'half') && (seg.durBeats || 0) >= 3;
          const exitingLongClose =
            prevSeg && (prevSeg.kind === 'squeeze' || prevSeg.kind === 'half') && (prevSeg.durBeats || 0) >= 3 &&
            (seg.kind === 'relax' || seg.kind === 'complete');
          if (enteringLongClose) {
            this._lastEyeCloseTickBeat = -1;
            this.audio.playEyeCloseCue();
          } else if (exitingLongClose) {
            this._lastEyeCloseTickBeat = -1;
            this.audio.playEyeOpenCue();
          }
        }
      }

      // Level 5 (bright-eyes): Last 2 beats & 1 beat gentle rising droplet tick during long closed-eye holds!
      if (
        this.level?.id === 'bright-eyes' &&
        (seg.kind === 'squeeze' || seg.kind === 'half') &&
        (seg.durBeats || 0) >= 6
      ) {
        const remBeats = Math.max(0, seg.end - this.elapsed) / this.timeline.beatSec;
        const tickBeat = Math.ceil(remBeats - 1e-3);
        if ((tickBeat === 2 || tickBeat === 1) && tickBeat !== this._lastEyeCloseTickBeat) {
          this._lastEyeCloseTickBeat = tickBeat;
          this.audio.playEyeCloseTick(tickBeat);
        }
      }

      // Check gift-box completion celebration!
      if (prevSeg?.giftBox && !seg?.giftBox) {
        this.highway.spawnSnowFireworks();
      }

      const liveCombo = computeComboAtTime(this.timeline, this.elapsed, seg);
      let comboChanged = false;
      if (seg.kind === 'prep' || seg.stage === 'prep') {
        this.combo = 0;
      } else if (liveCombo > this.combo) {
        this.combo = liveCombo;
        comboChanged = true;
        this.haloFX.pulse = Math.max(this.haloFX.pulse, 0.62);
        if (seg.kind === 'squeeze' && !segChanged && seg.mood !== 'bridge') {
          this.haloFX.burst(seg.mood === 'overdrive' || seg.mood === 'finale' ? this.level.theme.fastBright : this.level.theme.squeezeBright, 5, true);
        }
      }

      const liveBeatInt = this.elapsed >= this.timeline.prepEnd
        ? Math.floor((this.elapsed - this.timeline.prepEnd) / this.timeline.beatSec + 1e-5)
        : -Math.ceil((this.timeline.prepEnd - this.elapsed) / this.timeline.beatSec) - 100;
      const beatChanged = liveBeatInt !== this._lastBeatInt;
      if (beatChanged) this._lastBeatInt = liveBeatInt;

      if (segChanged || evChanged || comboChanged || beatChanged || this._lastCountdownStr !== seg.remaining?.toFixed(1) || (seg.remaining || 0) < 0.15) {
        this._lastCountdownStr = seg.remaining?.toFixed(1);
        this.onHudUpdate?.(this.getSnapshot());
      }
      this.audio.syncTick({ elapsed: this.elapsed, timeline: this.timeline, activeSeg: seg, rate: this.currentRate });
    } else {
      this.activeEvent = null;
      this.currentSeg = {
        stage: this.mode === 'complete' ? 'complete' : 'prep',
        stageIdx: this.mode === 'complete' ? this.timeline.acts.length + 1 : 0,
        actIdx: this.mode === 'complete' ? this.timeline.acts.length : 0,
        totalActs: this.timeline.acts.length,
        actName: this.mode === 'complete' ? '全幕通关' : '准备出发',
        mood: this.mode === 'complete' ? 'finale' : 'warmup',
        kind: this.mode === 'complete' ? 'complete' : 'prep',
        lane: 'center',
        progress: this.mode === 'complete' ? 1 : 0,
        remaining: 0,
        comboEnd: this.combo
      };
    }

    this._renderVisuals(dt);
  }

  _renderVisuals(dt, { snapEyeTrack = false } = {}) {
    const seg = this.currentSeg;
    const theme = this.level.theme;
    const isPlaying = this.mode === 'playing';
    const isSqueeze = isPlaying && (seg?.kind === 'squeeze' || seg?.kind === 'half');
    const isHalf = isPlaying && seg?.kind === 'half';
    const isRapid = isPlaying && Boolean(seg?.isRapid);
    const isRelax = isPlaying && seg?.kind === 'relax';
    const mood = seg?.mood || 'warmup';
    const activeEvent = isPlaying ? this.activeEvent : null;
    const isTurbo = activeEvent?.id === 'turbo';
    const isFast = isPlaying && (mood === 'overdrive' || mood === 'finale' || mood === 'pyramid' || isRapid || isTurbo);
    const isSlow = isPlaying && (mood === 'endurance' || mood === 'bridge');
    const isComplete = this.mode === 'complete';
    const activeEyeTrack = isPlaying && !isComplete && this.level?.id === 'bright-eyes' && seg?.eyeTrack ? seg.eyeTrack : null;
    const eyeTrackPos = activeEyeTrack
      ? computeEyeTrackPosition(activeEyeTrack, seg?.progress || 0)
      : null;
    const masterProgress = isPlaying
      ? Math.max(0, Math.min(1, (this.elapsed - this.timeline.prepEnd) / Math.max(1, this.timeline.endTime - this.timeline.prepEnd)))
      : isComplete ? 1 : 0;

    const beatState = this.getSongBeatState();
    const visualState = {
      mode: this.mode,
      mood,
      activeEvent,
      isTurbo,
      isSqueeze,
      isHalf,
      isRapid,
      isRelax,
      isFast,
      isSlow,
      isComplete,
      lane: seg?.lane || 'center',
      neckPose: seg?.neckPose || '',
      progress: seg?.progress || 0,
      eyeTrack: activeEyeTrack,
      eyeTrackPos,
      masterProgress,
      ...beatState
    };

    this.mascotRig.update(dt, visualState, { snap: snapEyeTrack });
    this.haloFX.render(dt, { ...visualState, theme, christmasMode: this.christmasMode });

    const spectrum = this.audio.getSpectrumBars(
      isPlaying && beatState.inPrep ? performance.now() * 0.001 : (beatState.inPrep ? performance.now() * 0.001 : this.timeline.prepEnd + beatState.songBeat * this.timeline.beatSec),
      this.level.bpm * (this.currentRate || 1),
      isPlaying && !beatState.inPrep,
      isSqueeze,
      mood
    );
    this.highway.render(dt, {
      timeline: this.timeline,
      elapsed: isPlaying ? this.elapsed : -1.6,
      activeSeg: seg,
      mood,
      activeEvent,
      isTurbo,
      rate: this.currentRate || 1.0,
      theme,
      spectrum,
      mode: this.mode,
      ...beatState
    });
  }
}

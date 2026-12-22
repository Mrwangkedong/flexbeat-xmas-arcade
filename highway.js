/**
 * FLEX / BEAT ARCADE · Pure 2D Perspective Highway + Commercial-Illustration Santa Riding Rudolph (v11)
 * - Zero hands-free scoring burden: pure movement cues ('稳住发力' / '极速冲刺' / '巅峰蓄力' / '深吸回血' / '舒展放松')
 * - Signature Showpiece: Full 3/4 Side-Profile Galloping Red-Nosed Reindeer (Rudolph) with branched golden
 *   antlers, 4 articulated prancing hooves, glowing nose, jingle collar + Chibi Santa riding on a golden saddle
 *   (fluffy white beard, bouncing Santa hat, glowing golden reins, jingling bell & billowing red scarf!)
 * - Zero note-piercing laser sticks: refined hoof-level golden stardust, mini 6-point snowflakes & ripple rings
 * - Symmetric rounded Giant 5.5s Gift Box topped with a ribbon bow, Bokeh Snowfall, Mirror & Blizzard FX!
 */

export class HighwayRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 400;
    this.height = 260;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.gridOffset = 0;
    this.christmasMode = true;
    this.particles = [];
    this.floatTexts = [];
    this.shockwaves = [];
    this.santaTrail = [];
    this.snowflakes = [];
    this.flashAlpha = 0;
    this.flashColor = '#ffe07d';
    this.shakeTime = 0;

    // Santa + Rudolph Commercial-Illustration Spring Physics Rig
    this.santaXNorm = 0;
    this.santaVelX = 0;
    this.santaLift = 0;
    this.santaLiftVel = 0;
    this.santaTilt = 0;
    this.santaFacing = 1; // Smooth horizontal flip (-1 facing left-forward, +1 facing right-forward)
    this.santaTime = 0;
    this.santaPulse = 0;
    this.blizzardAlpha = 0;

    this._initSnowflakes();
    this.resize();
  }

  setChristmasMode(on) {
    this.christmasMode = Boolean(on);
    if (!this.christmasMode) {
      this.santaTrail = [];
    }
  }

  _initSnowflakes() {
    this.snowflakes = [];
    for (let i = 0; i < 28; i++) {
      this.snowflakes.push({
        x: Math.random(),
        y: Math.random(),
        r: 2.2 + Math.random() * 5.6,
        vy: 0.045 + Math.random() * 0.085,
        vx: (Math.random() - 0.5) * 0.028,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.12 + Math.random() * 0.24,
        warm: i % 3 === 0
      });
    }
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (targetW === this.canvas.width && targetH === this.canvas.height) return;
    this.width = w;
    this.height = h;
    this.dpr = dpr;
    this.canvas.width = targetW;
    this.canvas.height = targetH;
  }

  triggerSantaLeap(power = 1.0) {
    this.santaLiftVel = Math.max(this.santaLiftVel, 130 * power);
    this.santaPulse = Math.min(1.2, 0.85 * power);
    const cx = this.width * 0.5;
    const botHalf = Math.min(this.width * 0.44, 184);
    const px = cx + this.santaXNorm * botHalf;
    const py = this.height * 0.89 - 28;
    for (let i = 0; i < 8; i++) {
      const sideDir = i % 2 === 0 ? -1 : 1;
      this.particles.push({
        x: px + sideDir * (16 + Math.random() * 18),
        y: py + (Math.random() - 0.5) * 6,
        vx: sideDir * (24 + Math.random() * 54),
        vy: -6 - Math.random() * 14,
        r: 2.0 + Math.random() * 2.8,
        color: i % 3 === 0 ? '#eefaff' : i % 3 === 1 ? '#ffe27a' : '#ffffff',
        age: 0,
        life: 0.40 + Math.random() * 0.24,
        spark: i % 2 === 1,
        flake: i % 3 === 1,
        snow: i % 3 === 0,
        gentle: true
      });
    }
  }

  _seedSantaAuroraTrail() {
    // Legacy hook retired — zero vertical laser lines!
    this.santaTrail = [];
  }

  _seedSantaHoofSparks(lane, emit = true) {
    this.santaTrail = [];
    if (!emit) return;
    const xN = lane === 'L' ? -0.45 : lane === 'R' ? 0.45 : 0;
    const cx = this.width * 0.5;
    const botY = this.height * 0.89;
    const botHalf = Math.min(this.width * 0.44, 184);
    const px = cx + xN * botHalf;
    const py = botY - 27 - this.santaLift;
    for (let i = 0; i < 12; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      this.particles.push({
        x: px + side * (20 + Math.random() * 22),
        y: py + 4 + (Math.random() - 0.5) * 8,
        vx: side * (14 + Math.random() * 28) * 0.16,
        vy: (Math.random() - 0.5) * 6,
        r: 1.8 + Math.random() * 2.2,
        color: i % 3 === 0 ? '#ffe27a' : i % 3 === 1 ? '#ffffff' : '#96f6ff',
        age: 0,
        life: 0.75 + Math.random() * 0.3,
        spark: i % 2 === 0,
        flake: i % 3 === 1,
        gentle: true
      });
    }
  }

  /** Zero-pressure festive snow/star Easter egg when player playfully taps stage! */
  spawnSnowSparkleTap(lane = 'center', color = '#ffe27a') {
    const cx = lane === 'L' ? this.width * 0.28 : lane === 'R' ? this.width * 0.72 : this.width * 0.5;
    const cy = this.height * 0.86;
    this.flashAlpha = 0.24;
    this.flashColor = color;
    this.shockwaves.push({ x: cx, y: cy, r: 12, maxR: 88, color, age: 0, life: 0.40 });
    for (let i = 0; i < 16; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 145;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 55,
        r: 2.2 + Math.random() * 3.4,
        color: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#ffe27a' : color,
        age: 0,
        life: 0.48 + Math.random() * 0.34,
        spark: i % 2 === 0,
        flake: i % 3 === 0
      });
    }
    this.triggerSantaLeap(0.85);
  }

  /** Celebratory Snowfirework Shower (Gift Box completion & Victory!) */
  spawnSnowFireworks() {
    const cols = ['#ffe27a', '#7ef6ff', '#ff748c', '#54ffbd', '#ffffff'];
    for (let b = 0; b < 4; b++) {
      const bx = this.width * (0.22 + Math.random() * 0.56);
      const by = this.height * (0.22 + Math.random() * 0.44);
      const col = cols[b % cols.length];
      this.shockwaves.push({ x: bx, y: by, r: 8, maxR: 72, color: col, age: 0, life: 0.46 });
      for (let i = 0; i < 14; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 45 + Math.random() * 155;
        this.particles.push({
          x: bx,
          y: by,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 45,
          r: 2.2 + Math.random() * 3.5,
          color: i % 2 === 0 ? '#ffffff' : col,
          age: 0,
          life: 0.65 + Math.random() * 0.45,
          spark: i % 2 === 0,
          flake: i % 3 === 0
        });
      }
    }
    this.flashAlpha = 0.30;
    this.flashColor = '#ffe27a';
  }

  spawnManualCrit({ lane = 'center', label = '✨', color = '#ffe07d' }) {
    this.spawnSnowSparkleTap(lane, color);
  }

  spawnVictoryCelebration(theme) {
    this.spawnSnowFireworks();
    this.flashAlpha = 0.38;
    this.flashColor = '#ffe066';
  }

  /** Smooth perspective depth mapping: d = 0 at touch pad (bottom), d = 1 at far horizon (top) */
  depthToY(d, topY, botY) {
    const clamped = Math.max(-0.08, d);
    const persp = 1 / (1 + clamped * 2.55);
    const y0 = 1 / (1 + 2.55);
    const y1 = 1.0;
    const t = (persp - y0) / (y1 - y0);
    return topY + (botY - topY) * t;
  }

  depthToHalfW(d, topHalf, botHalf) {
    const clamped = Math.max(-0.08, d);
    const persp = 1 / (1 + clamped * 2.55);
    const y0 = 1 / (1 + 2.55);
    const y1 = 1.0;
    const t = (persp - y0) / (y1 - y0);
    return topHalf + (botHalf - topHalf) * t;
  }

  render(dt, state) {
    const safeDt = Math.min(dt, 0.05);
    if (this.width < 20 || this.height < 20) return;

    const { timeline, elapsed, activeSeg, theme, spectrum, mode } = state;
    const mood = state.mood || activeSeg?.mood || 'warmup';
    const activeEvent = state.activeEvent || null;
    const mirrorActive = activeEvent?.id === 'mirror';
    const blizzardActive = activeEvent?.id === 'blizzard';
    const isTurbo = activeEvent?.id === 'turbo' || mood === 'overdrive' || mood === 'finale';

    const W = this.width;
    const H = this.height;
    const ctx = this.ctx;

    const isPlaying = mode === 'playing';
    const isBridge = isPlaying && mood === 'bridge';
    const isHyper = isPlaying && (mood === 'overdrive' || mood === 'finale' || activeEvent?.id === 'turbo');
    const isPyramid = isPlaying && mood === 'pyramid';
    const isEndurance = isPlaying && mood === 'endurance';
    const isFast = isHyper || isPyramid || Boolean(isPlaying && activeSeg?.isRapid);
    const isSlow = isEndurance || isBridge;
    const isSqueeze = isPlaying && (activeSeg?.kind === 'squeeze' || activeSeg?.kind === 'half');
    const isRelax = isPlaying && activeSeg?.kind === 'relax';
    const lookahead = isHyper
      ? 1.55
      : isEndurance
        ? 2.55
        : isBridge
          ? 2.20
          : isPyramid
            ? 1.85
            : this.hasRapidNotes
              ? 1.65
              : (this.lookaheadHint || 1.80);

    const gridSpeed = (isBridge ? 0.65 : isHyper ? 2.8 : isPyramid ? 2.4 : isSlow ? 1.15 : 1.85) * (state.rate || 1.0);
    if (isPlaying) {
      this.gridOffset = (this.gridOffset + safeDt * gridSpeed) % 1;
    } else {
      this.gridOffset = (this.gridOffset + safeDt * 0.45) % 1;
    }

    this.flashAlpha = Math.max(0, this.flashAlpha - safeDt * 1.65);
    this.shakeTime = Math.max(0, this.shakeTime - safeDt);
    this.blizzardAlpha += ((blizzardActive ? 1 : 0) - this.blizzardAlpha) * Math.min(1, safeDt * 7);

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, W, H);

    if (this.shakeTime > 0) {
      const mag = this.shakeTime * 14;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag * 0.6);
    }

    const cx = W * 0.5;
    const topY = H * 0.09;
    const botY = H * 0.89;
    const topHalf = Math.min(W * 0.19, 76);
    const botHalf = Math.min(W * 0.44, 184);

    // Single Source of Truth: mirror lanes are statically pre-baked into seg.lane / note.lane!
    // NEVER dynamically flip lanes at render time (zero mid-flight note jump!).
    const effLane = activeSeg?.lane || 'center';

    // Update Santa + Rudolph Spring Physics Rig!
    this._beatState = {
      songBeat: Number.isFinite(state.songBeat) ? state.songBeat : 0,
      beatsPerBar: state.beatsPerBar || timeline?.beatsPerBar || 4,
      beatInBar: state.beatInBar || 0,
      isDownbeat: Boolean(state.isDownbeat),
      beatPhase: Number.isFinite(state.beatPhase) ? state.beatPhase : 0,
      beatPulse: Number.isFinite(state.beatPulse) ? state.beatPulse : 0,
      inPrep: Boolean(state.inPrep)
    };
    this._updateSantaSleigh(safeDt, { isPlaying, isSqueeze, isRelax, isBridge, isTurbo, effLane, activeSeg, beatPulse: this._beatState.beatPulse, isDownbeat: this._beatState.isDownbeat, inPrep: this._beatState.inPrep });

    // Subtle energetic radial glow behind touch pad (ZERO horizontal seam!)
    const padGlow = ctx.createRadialGradient(cx, botY, 4, cx, botY, botHalf * 1.15);
    const accentColor = isBridge
      ? '#6beeff'
      : isHyper
        ? '#ff5484'
        : mirrorActive
          ? '#58f2ff'
          : isPyramid
            ? '#c478ff'
            : isFast
              ? theme.fastMain
              : isSlow
                ? theme.slowMain
                : isSqueeze
                  ? theme.squeezeMain
                  : theme.relaxMain;
    const accentBright = isBridge
      ? '#d6fcff'
      : isHyper
        ? '#ffe27a'
        : mirrorActive
          ? '#d8fcff'
          : isPyramid
            ? '#f0ccff'
            : isFast
              ? theme.fastBright
              : isSlow
                ? theme.slowBright
                : isSqueeze
                  ? theme.squeezeBright
                  : theme.relaxBright;

    padGlow.addColorStop(0, isBridge ? 'rgba(90, 234, 255, 0.24)' : isSqueeze ? (isHyper ? 'rgba(255, 79, 130, 0.34)' : theme.squeezeGlow) : 'rgba(56, 217, 245, 0.20)');
    padGlow.addColorStop(0.55, 'rgba(10, 42, 62, 0.08)');
    padGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = padGlow;
    ctx.fillRect(0, 0, W, H);

    // 0. Soft Out-Of-Focus Warm-Winter Bokeh Snowfall (strictly low-interference background!)
    if (this.christmasMode) {
      this._drawBokehSnow(ctx, W, H, safeDt, isTurbo ? 1.8 : isHyper ? 1.45 : isBridge ? 0.6 : 1.0);
    }

    // 1. Live Dual-Side Towering Neon Equalizer Wings
    this._drawSideEqualizers(ctx, W, H, spectrum, accentColor, accentBright, isSqueeze && !isBridge, isHyper);

    // 2. Seamless Feather-Light Glass Highway Floor Rails
    this._drawHighwaySurface(ctx, cx, topY, botY, topHalf, botHalf, isBridge ? false : isSqueeze, isRelax || isBridge, mirrorActive);

    // 2.5 Alpine Christmas Ski Run Surroundings (Christmas Mode Only: rushing snow-pines, festive string lights & slalom gate flags!)
    if (this.christmasMode) {
      this._drawAlpineSkiProps(ctx, cx, topY, botY, topHalf, botHalf, isBridge ? false : isSqueeze, isHyper);
    }

    // 3. True Beat-Locked Musical Bar & Beat Lines!
    this._drawPerspectiveGrid(ctx, cx, topY, botY, topHalf, botHalf, isBridge ? false : isSqueeze, isHyper, mirrorActive, isPlaying && timeline ? timeline : null, elapsed, lookahead, isBridge);

    // 4. Luminous Ski Boost Ramps + Seamless Translucent Ice-Blue Powder-Ski Relax Ribbons!
    if (timeline && isPlaying) {
      this._drawnLabelRects = [];
      const previewPill = this._getUpcomingStageTransition(timeline, elapsed);
      this._reservedTopY = previewPill ? topY + 30 : topY + 6;

      const sortedNotes = [...timeline.notes].sort((a, b) => b.start - a.start);
      const isDual = timeline.level.laneMode === 'dual';

      for (const origNote of sortedNotes) {
        if (origNote.kind === 'prep' || origNote.kind === 'complete') {
          continue;
        }

        // Static Single Source of Truth: use pre-baked origNote.lane & origNote.mirrored directly!
        const note = origNote;

        if (note.kind === 'relax') {
          // Seamless translucent ice-blue powder-ski relax ribbon (NEVER enters _drawDualBoomNote!)
          this._drawRelaxRibbonNote(ctx, note, elapsed, lookahead, cx, topY, botY, topHalf, botHalf, isDual, timeline.level.dualLabels);
        } else if (note.giftBox) {
          this._drawSuperGiftNote(ctx, note, elapsed, lookahead, cx, topY, botY, topHalf, botHalf);
        } else if (note.mood === 'bridge' || note.kind === 'half') {
          // Bridge SPA deep-breath recovery uses a soft icy-cyan single-outline bar (NEVER rainbow BOOM!)
          this._drawSingleLaneNote(ctx, note, elapsed, lookahead, cx, topY, botY, topHalf, botHalf, theme, false, true, 'bridge');
        } else if (isDual && note.lane === 'both' && note.kind === 'squeeze') {
          this._drawDualBoomNote(ctx, note, elapsed, lookahead, cx, topY, botY, topHalf, botHalf, theme, timeline.level.dualLabels);
        } else if (isDual && (note.lane === 'L' || note.lane === 'R')) {
          this._drawDualLaneNote(ctx, note, elapsed, lookahead, cx, topY, botY, topHalf, botHalf, theme, isHyper, timeline.level.dualLabels);
        } else if (note.kind === 'squeeze') {
          this._drawSingleLaneNote(ctx, note, elapsed, lookahead, cx, topY, botY, topHalf, botHalf, theme, isHyper, isEndurance, mood);
        }
      }

      if (previewPill) {
        this._drawStageTransitionPill(ctx, cx, topY + 12, previewPill, theme);
      }
    } else {
      this._drawReadyPreviewCapsules(ctx, cx, topY, botY, topHalf, botHalf, theme, timeline?.level?.laneMode === 'dual', timeline?.level?.dualLabels);
    }

    // 5. Soft Ground-Level Hoof Stardust & Ripple Rings (ZERO vertical laser sticks!)
    if (this.christmasMode) {
      this._drawSantaHoofGlow(ctx, cx, botY, botHalf, { isSqueeze, isBridge, isTurbo, effLane });
    }

    // 6. Sculpted Touch Pad(s) — Pure Hands-Free Movement Guidance (100% level-driven dualLabels!)
    this._drawTouchPad(ctx, cx, botY, botHalf, theme, { ...activeSeg, lane: effLane }, isPlaying, isSqueeze, isHyper, isSlow, isBridge, mirrorActive, timeline?.level?.dualLabels, timeline?.level?.laneMode === 'dual');

    // 7. Lv.3 Blizzard Blind-Follow Frosted Ice-Crystal Mist Veil over bottom 32% judgment zone!
    if (this.blizzardAlpha > 0.02) {
      this._drawBlizzardVeil(ctx, W, H, topY, botY, botHalf, this.blizzardAlpha);
    }

    // 8. Draw Santa Riding Rudolph + Starlight Sleigh right atop the judgment line!
    if (this.christmasMode) {
      this._drawSantaSleigh(ctx, cx, botY, botHalf, { isPlaying, isSqueeze, isBridge, isTurbo, effLane, activeSeg });
    }

    // 9. Final countdown numbers (3 · 2 · 1) during last 1.5s of prep
    if (isPlaying && (activeSeg?.kind === 'prep' || activeSeg?.stage === 'prep')) {
      const rem = Math.max(0, activeSeg.end - elapsed);
      if (rem <= 1.45) {
        this._drawCountdown(ctx, cx, topY + (botY - topY) * 0.42, rem, theme);
      }
    }

    // 10. Radial flash, shockwaves, sparkling snow/star particles
    this._drawFXLayers(ctx, safeDt);

    ctx.restore();
  }

  _drawBokehSnow(ctx, W, H, dt, speedMult = 1.0) {
    ctx.save();
    for (const sf of this.snowflakes) {
      sf.y += sf.vy * dt * speedMult;
      sf.x += (sf.vx + Math.sin(this.santaTime * 0.9 + sf.phase) * 0.012) * dt;
      if (sf.y > 1.08) { sf.y = -0.06; sf.x = Math.random(); }
      if (sf.x < -0.08) sf.x = 1.08;
      if (sf.x > 1.08) sf.x = -0.08;

      const px = sf.x * W;
      const py = sf.y * H;
      const g = ctx.createRadialGradient(px, py, 0.4, px, py, sf.r * 2.2);
      if (sf.warm) {
        g.addColorStop(0, `rgba(255, 240, 195, ${(sf.alpha * 1.1).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(255, 224, 150, ${(sf.alpha * 0.45).toFixed(3)})`);
      } else {
        g.addColorStop(0, `rgba(220, 248, 255, ${(sf.alpha * 1.1).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(160, 232, 255, ${(sf.alpha * 0.42).toFixed(3)})`);
      }
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, sf.r * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /**
   * Spring-damper physics for Commercial-Illustration Santa Riding Rudolph:
   * - Smooth horizontal carving across L/R dual lanes + natural side-profile facing flip!
   * - Spring leap on squeeze beats, heroic rearing gallop, serene tuck-glide on relax/bridge,
   *   joyful rapid prancing on Turbo, and ground-level hoof stardust/snowflakes (ZERO upward laser sticks!)
   */
  _updateSantaSleigh(dt, { isPlaying, isSqueeze, isRelax, isBridge, isTurbo, effLane, activeSeg }) {
    this.santaTime += dt * (isTurbo ? 1.55 : 1.0);
    this.santaPulse *= Math.pow(0.03, dt);

    const targetX = effLane === 'L' ? -0.45 : effLane === 'R' ? 0.45 : 0;
    const kX = isPlaying ? 185 : 75;
    const dX = isPlaying ? 17 : 13;
    const ax = (targetX - this.santaXNorm) * kX - this.santaVelX * dX;
    this.santaVelX += ax * dt;
    this.santaXNorm += this.santaVelX * dt;

    // Smoothly flip riding direction (-1 = facing left-forward on L track, +1 = facing right-forward on R/center)
    const targetFacing = effLane === 'L' ? -1 : 1;
    this.santaFacing += (targetFacing - this.santaFacing) * Math.min(1, dt * 11);

    // Graceful banking tilt into turns!
    const targetTilt = Math.max(-13, Math.min(13, this.santaVelX * 5.2 + (effLane === 'L' ? -7 : effLane === 'R' ? 7 : 0)));
    this.santaTilt += (targetTilt - this.santaTilt) * Math.min(1, dt * 13);

    // Vertical spring hop physics
    const liftForce = -this.santaLift * 215 - this.santaLiftVel * 15.0;
    this.santaLiftVel += liftForce * dt;
    this.santaLift = Math.max(0, Math.min(26, this.santaLift + this.santaLiftVel * dt));

    if (isTurbo && isPlaying && Math.random() < 0.35) {
      this.santaLiftVel = Math.max(this.santaLiftVel, 48);
    }

    // Ground-Level Hoof Stardust, Mini Snowflakes & Sideways Sparkle Wisps (NEVER pierces upward notes!)
    const isActiveCharge = isPlaying && isSqueeze && !isBridge;
    const cx = this.width * 0.5;
    const botY = this.height * 0.89;
    const botHalf = Math.min(this.width * 0.44, 184);
    const px = cx + this.santaXNorm * botHalf;
    const hoofY = botY - 28 - this.santaLift;
    const facingDir = this.santaFacing >= 0 ? 1 : -1;

    if ((isActiveCharge || (isTurbo && isPlaying)) && dt > 0.001) {
      const rate = isTurbo ? 0.85 : (activeSeg && activeSeg.dur >= 2.2 ? 0.58 : 0.34);
      if (Math.random() < rate) {
        const backFlip = -facingDir; // Spray white snow & golden stardust sideways/back off hooves!
        const side = Math.random() < 0.65 ? backFlip : facingDir;
        const kindRoll = Math.random();
        this.particles.push({
          x: px + (Math.random() - 0.5) * 38,
          y: hoofY + 3 + (Math.random() - 0.5) * 6,
          vx: side * (18 + Math.random() * (isTurbo ? 58 : 36)),
          vy: kindRoll < 0.45 ? (-4 - Math.random() * 12) : ((Math.random() - 0.3) * 10),
          r: kindRoll < 0.45 ? (2.2 + Math.random() * 3.0) : (1.8 + Math.random() * 2.4),
          color: kindRoll < 0.45 ? '#eefaff' : Math.random() < 0.6 ? '#ffe27a' : '#96f7ff',
          age: 0,
          life: 0.36 + Math.random() * 0.26,
          spark: kindRoll >= 0.45 && kindRoll < 0.80,
          flake: kindRoll >= 0.80,
          snow: kindRoll < 0.45,
          gentle: true
        });
      }
    }
  }

  /** Soft luminous ground halo & gentle hoof ripple beneath Rudolph (ZERO note-piercing lines!) */
  _drawSantaHoofGlow(ctx, cx, botY, botHalf, { isSqueeze, isBridge, isTurbo, effLane }) {
    const px = cx + this.santaXNorm * botHalf;
    const py = botY - 25 - this.santaLift * 0.45;
    ctx.save();
    // Soft ground contact shadow + warm golden shimmer
    const g = ctx.createRadialGradient(px, py + 2, 2, px, py + 2, 42);
    const coreCol = isTurbo
      ? 'rgba(255, 162, 86, 0.42)'
      : isBridge
        ? 'rgba(128, 244, 255, 0.34)'
        : isSqueeze
          ? 'rgba(255, 226, 132, 0.36)'
          : 'rgba(180, 236, 255, 0.22)';
    g.addColorStop(0, coreCol);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(px, py + 2, 42, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pulse golden stardust ripple ring under hooves on squeeze / Turbo
    if (isSqueeze && !isBridge) {
      const ringCol = isTurbo ? '#ff8b66' : effLane === 'L' ? '#3cf4e4' : effLane === 'R' ? '#ff78be' : '#ffe27a';
      ctx.strokeStyle = ringCol;
      ctx.globalAlpha = 0.46 + this.santaPulse * 0.34;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(px, py + 2, 31 + this.santaPulse * 11, 6.2 + this.santaPulse * 2.2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * COMMERCIAL-ILLUSTRATION SHOWPIECE: Full 3/4 Side-Profile Galloping Red-Nosed Rudolph
   * with Chibi Santa Riding Squarely on His Saddle (~104px wide × ~84px tall)!
   * - Rudolph's 4 articulated prancing legs, fluffy white tail, chestnut body, cream belly,
   *   proud tall golden branched antlers, glowing red nose & jingle collar are 100% unobstructed!
   * - Santa sits on the red-gold saddle behind Rudolph's shoulders with fluffy snow-white beard,
   *   bouncing Santa hat, curved glowing golden reins, raised waving golden bell & streaming scarf!
   */
  _drawSantaSleigh(ctx, cx, botY, botHalf, { isPlaying, isSqueeze, isBridge, isTurbo, effLane, beatPulse = 0, isDownbeat = false, inPrep = false }) {
    const px = cx + this.santaXNorm * botHalf;
    const gallopFreq = isTurbo ? 18 : isSqueeze ? 11 : isBridge ? 3.0 : 5.5;
    // Lock Rudolph gallop cadence to real musical beat phase once playing past prep!
    const bPhase = this._beatState ? this._beatState.beatPhase : 0;
    const gallopPhase = (isPlaying && !inPrep) ? (bPhase * Math.PI * 2 + this.santaTime * (isTurbo ? 6 : 2.2)) : (this.santaTime * gallopFreq);
    const beatHop = (isPlaying && !inPrep) ? beatPulse * (isDownbeat ? 6.2 : 3.2) : 0;
    const hopBob = (isSqueeze
      ? Math.abs(Math.sin(gallopPhase)) * 4.0
      : isBridge
        ? Math.sin(gallopPhase) * 2.0
        : Math.sin(gallopPhase) * 1.8) + beatHop;
    const py = botY - 30 - this.santaLift - hopBob;
    // Large commercial-sticker readable scale (~98–108px wide on 440px desktop & ~92px on 390px mobile!)
    const sc = Math.max(0.76, Math.min(1.02, botHalf / 172));

    // Smooth horizontal flip (-1 facing left-forward, +1 facing right-forward)
    const rawFacing = this.santaFacing;
    const flipScale = (rawFacing >= 0 ? 1 : -1) * Math.max(0.18, Math.abs(rawFacing));

    // Dynamic gallop angles for all 4 distinct Rudolph legs!
    const gAmp = isSqueeze || isTurbo ? 1.0 : isBridge ? 0.34 : 0.52;
    const frontA = Math.sin(gallopPhase) * 9.5 * gAmp;
    const frontB = Math.sin(gallopPhase + 1.05) * 8.5 * gAmp;
    const backA = Math.sin(gallopPhase + Math.PI) * 9.0 * gAmp;
    const backB = Math.sin(gallopPhase + Math.PI + 0.95) * 8.0 * gAmp;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate((this.santaTilt * Math.PI) / 180);
    ctx.scale(flipScale * sc, sc);

    // 0. Warm Luminous Sticker Outer Rim Glow (guarantees crisp pop on any note color!)
    ctx.save();
    ctx.shadowColor = isTurbo ? 'rgba(255, 168, 72, 0.78)' : 'rgba(255, 232, 146, 0.62)';
    ctx.shadowBlur = isTurbo ? 20 : 14;
    ctx.fillStyle = 'rgba(255, 230, 150, 0.16)';
    ctx.beginPath();
    ctx.ellipse(2, -30, 44, 28, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // ==================== LOWER HERO: FULL UNOBSTRUCTED GALLOPING RUDOLPH ====================
    ctx.save();
    // Subtle heroic gallop body pitch (rear lifts chest higher on squeeze!)
    const bodyPitch = isSqueeze ? -0.09 - Math.sin(gallopPhase) * 0.05 : isTurbo ? -0.06 : 0;
    ctx.rotate(bodyPitch);
    ctx.translate(0, -18);

    // Helper for crisp tapered reindeer leg + dark espresso hoof!
    const drawDeerLeg = (hx, hy, swingX, liftY, isFar) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const kx = hx + swingX * 0.52 + (hx > 0 ? 4 : -5);
      const ky = hy + 8.5 + liftY * 0.45;
      const fx = hx + swingX + (hx > 0 ? 8 : -6);
      const fy = Math.min(-1, hy + 16.5 + liftY);
      // Subtle warm dark outline for sticker crispness
      ctx.strokeStyle = '#53280f';
      ctx.lineWidth = 6.2;
      ctx.beginPath();
      ctx.moveTo(hx, hy); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy);
      ctx.stroke();
      // Inner chestnut leg fill
      ctx.strokeStyle = isFar ? '#8e4b1e' : '#c77534';
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      ctx.moveTo(hx, hy); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy);
      ctx.stroke();
      // Cute dark espresso hoof
      ctx.fillStyle = '#3b1c0b';
      ctx.beginPath();
      ctx.ellipse(fx + 1.2, fy + 0.5, 3.2, 2.0, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // 1. Far-side legs (rendered behind body)
    drawDeerLeg(-18, 5, backB, isSqueeze ? -2 : 0, true);
    drawDeerLeg(16, 4, frontB, isSqueeze ? -4 : 0, true);

    // 2. Cute Fluffy White Cotton Tail (wagging behind!)
    const tailWag = Math.sin(gallopPhase * 1.4) * 2.2;
    ctx.save();
    ctx.translate(-31, -4 + tailWag * 0.4);
    ctx.fillStyle = '#fffaf2';
    ctx.strokeStyle = '#d9c3a5';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-3, -3, 6.5, 4.8, -0.45 + tailWag * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(-5, -5, 3.5, 2.6, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Streamlined Warm Chestnut Reindeer Body + Cream Underbelly
    const bodyGrad = ctx.createRadialGradient(-2, -8, 4, -2, 0, 32);
    bodyGrad.addColorStop(0, '#e8984e');
    bodyGrad.addColorStop(0.55, '#bf6a2a');
    bodyGrad.addColorStop(1, '#7c3c15');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#ffebc2';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(-3, 0, 27, 14.5, -0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Soft Cream Belly
    ctx.fillStyle = '#f8ddb5';
    ctx.beginPath();
    ctx.ellipse(-2, 7.5, 19.5, 6.2, -0.02, 0, Math.PI * 2);
    ctx.fill();

    // 4. Near-side legs (rendered cleanly in front of torso!)
    drawDeerLeg(-21, 6, backA, isSqueeze ? -3 : 0, false);
    drawDeerLeg(19, 5, frontA, isSqueeze ? -6 : 0, false);

    // 5. Ruby-Red & Gold Saddle Blanket draped on Rudolph's back
    ctx.save();
    ctx.fillStyle = '#d91f3f';
    ctx.strokeStyle = '#ffe07d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-18, -13);
    ctx.quadraticCurveTo(-4, -15.5, 10, -13);
    ctx.lineTo(11, 2);
    ctx.quadraticCurveTo(-4, 5, -19, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Gold saddle corner dot
    ctx.fillStyle = '#ffe894';
    ctx.beginPath();
    ctx.arc(-4, -1, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Arched Neck, Collar & Proud Side-Profile Head (FAR IN FRONT OF SANTA — 100% VISIBLE!)
    ctx.save();
    ctx.translate(22, -6);
    // Graceful chestnut neck bridge
    ctx.fillStyle = '#c4712f';
    ctx.beginPath();
    ctx.moveTo(-10, 5);
    ctx.quadraticCurveTo(-2, -6, 4, -14);
    ctx.lineTo(15, -10);
    ctx.quadraticCurveTo(14, 2, 6, 10);
    ctx.closePath();
    ctx.fill();

    // Festive Red & White Collar around Neck!
    ctx.save();
    ctx.translate(1.5, -2);
    ctx.rotate(0.42);
    ctx.fillStyle = '#e62244';
    ctx.strokeStyle = '#fff8ee';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-5.5, -3.5, 17, 5.2, 2.6);
    ctx.fill();
    ctx.stroke();
    // Gleaming Golden Jingle Bell on Collar!
    ctx.shadowColor = '#ffd24c';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#ffe173';
    ctx.strokeStyle = '#995c09';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(4.2, 4.0, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#754504';
    ctx.beginPath();
    ctx.arc(4.2, 4.8, 1.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Tall Gleaming Branched Golden Antlers (Far + Near Beams for Sticker Depth!)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Far antler (slightly deeper amber)
    ctx.strokeStyle = '#8b5212';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(2, -22); ctx.quadraticCurveTo(-4, -36, 5, -44);
    ctx.moveTo(0, -33); ctx.lineTo(-6, -37);
    ctx.stroke();
    ctx.strokeStyle = '#e8b343';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(2, -22); ctx.quadraticCurveTo(-4, -36, 5, -44);
    ctx.moveTo(0, -33); ctx.lineTo(-6, -37);
    ctx.stroke();

    // Near main golden antler (Heroic multi-tine rack!)
    ctx.strokeStyle = '#784008';
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.moveTo(7, -22);
    ctx.quadraticCurveTo(9, -36, 20, -46);
    ctx.moveTo(10, -32); ctx.lineTo(5, -40);
    ctx.moveTo(13, -37); ctx.lineTo(21, -37);
    ctx.moveTo(16, -42); ctx.lineTo(12, -49);
    ctx.stroke();
    ctx.strokeStyle = '#ffe178';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(7, -22);
    ctx.quadraticCurveTo(9, -36, 20, -46);
    ctx.moveTo(10, -32); ctx.lineTo(5, -40);
    ctx.moveTo(13, -37); ctx.lineTo(21, -37);
    ctx.moveTo(16, -42); ctx.lineTo(12, -49);
    ctx.stroke();
    ctx.restore();

    // Perked Cute Reindeer Ear
    ctx.save();
    ctx.translate(-1, -22);
    ctx.rotate(-0.48);
    ctx.fillStyle = '#c87735';
    ctx.strokeStyle = '#ffebc2';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.2, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f8c4a0';
    ctx.beginPath();
    ctx.ellipse(0, 0.5, 2.1, 4.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Proud Side-Profile Head + Soft Muzzle
    const headGrad = ctx.createRadialGradient(8, -20, 2, 11, -16, 15);
    headGrad.addColorStop(0, '#ec9d52');
    headGrad.addColorStop(0.65, '#c46f2c');
    headGrad.addColorStop(1, '#8c471a');
    ctx.fillStyle = headGrad;
    ctx.strokeStyle = '#ffedc8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(10, -16, 13, 10.5, 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Cream muzzle puff
    ctx.fillStyle = '#f8ddb5';
    ctx.beginPath();
    ctx.ellipse(21, -13.5, 6.2, 4.4, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Expressive Anime Eye (relax happy crescent vs sparkling focused catchlight!)
    if (isBridge || (!isSqueeze && isPlaying)) {
      ctx.strokeStyle = '#2d1507';
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(13, -18.5, 2.8, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#1b0c04';
      ctx.beginPath();
      ctx.ellipse(13.2, -18.5, 2.6, 3.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(14.0, -19.6, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // SIGNATURE RADIANT 3D GLOWING RED RUDOLPH NOSE!
    const nosePulse = 0.88 + 0.18 * Math.sin(this.santaTime * 12) + this.santaPulse * 0.35;
    const noseR = (isSqueeze || isTurbo ? 4.8 : 4.2) * nosePulse;
    ctx.save();
    // Radiant soft scarlet beacon glow
    const ng = ctx.createRadialGradient(24.5, -13.5, 1, 24.5, -13.5, noseR * 3.4);
    ng.addColorStop(0, 'rgba(255, 58, 86, 0.92)');
    ng.addColorStop(0.45, 'rgba(255, 42, 74, 0.36)');
    ng.addColorStop(1, 'rgba(255, 42, 74, 0)');
    ctx.fillStyle = ng;
    ctx.beginPath();
    ctx.arc(24.5, -13.5, noseR * 3.4, 0, Math.PI * 2);
    ctx.fill();

    const coreNose = ctx.createRadialGradient(23.2, -15.0, 0.6, 24.5, -13.5, noseR * 1.15);
    coreNose.addColorStop(0, '#ff9aa8');
    coreNose.addColorStop(0.4, '#ff2446');
    coreNose.addColorStop(1, '#a80822');
    ctx.fillStyle = coreNose;
    ctx.beginPath();
    ctx.arc(24.5, -13.5, noseR, 0, Math.PI * 2);
    ctx.fill();
    // Glossy white highlight dot
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(23.1, -15.0, noseR * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore(); // end Rudolph head

    // ==================== UPPER HERO: CHIBI SANTA SEATED ON SADDLE ====================
    ctx.save();
    ctx.translate(-6, -13);
    const leanX = isSqueeze ? 1.8 : isTurbo ? 2.8 : 0;

    // 7. Cozy Plump Brown Gift Sack tucked behind Santa!
    ctx.save();
    const sackGrad = ctx.createRadialGradient(-20, -8, 2, -19, -5, 15);
    sackGrad.addColorStop(0, '#c27a3e');
    sackGrad.addColorStop(1, '#6f3c18');
    ctx.fillStyle = sackGrad;
    ctx.strokeStyle = '#ffe5b8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-18, -4, 11.5, 13.5, 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Sack top cinch + gold cord + tiny candy cane tip peeking out
    ctx.strokeStyle = '#ffe27a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-22, -14); ctx.lineTo(-14, -12);
    ctx.stroke();
    ctx.strokeStyle = '#ff3b5c';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-18, -16); ctx.lineTo(-15, -23); ctx.quadraticCurveTo(-13, -26, -10, -24);
    ctx.stroke();
    ctx.restore();

    // 8. Flowing Crimson & Gold Scarf billowing backward in the winter wind!
    const scarfWave = Math.sin(gallopPhase * 1.35) * (isTurbo ? 5.5 : 3.6);
    const scarfLen = isTurbo ? 32 : isSqueeze ? 26 : 20;
    ctx.save();
    ctx.strokeStyle = '#a80d28';
    ctx.lineWidth = 6.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4 + leanX, -17);
    ctx.quadraticCurveTo(-4 - scarfLen * 0.55, -20 + scarfWave, -4 - scarfLen, -14 + scarfWave * 1.2);
    ctx.stroke();
    ctx.strokeStyle = '#f22949';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(-4 + leanX, -17);
    ctx.quadraticCurveTo(-4 - scarfLen * 0.55, -20 + scarfWave, -4 - scarfLen, -14 + scarfWave * 1.2);
    ctx.stroke();
    // Crisp gold racing stripe & tasseled end
    ctx.strokeStyle = '#ffe27a';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-6 + leanX, -17);
    ctx.quadraticCurveTo(-4 - scarfLen * 0.55, -20 + scarfWave, -4 - scarfLen, -14 + scarfWave * 1.2);
    ctx.stroke();
    ctx.restore();

    // 9. Back/Right Arm Raised Triumphantly Waving a Miniature Shiny Golden Bell!
    const bellWave = Math.sin(gallopPhase * 1.5) * 0.25;
    ctx.save();
    ctx.translate(2 + leanX, -12);
    ctx.rotate(-0.42 + bellWave);
    ctx.strokeStyle = '#d91c3c';
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(-4, -10); ctx.lineTo(4, -15);
    ctx.stroke();
    // Fluffy white glove cuff + mittened hand
    ctx.fillStyle = '#fffaf5';
    ctx.beginPath();
    ctx.arc(4.5, -15.5, 3.0, 0, Math.PI * 2);
    ctx.fill();
    // Shiny Miniature Golden Bell held up!
    ctx.save();
    ctx.translate(6.5, -18.5);
    ctx.rotate(0.3 + bellWave * 1.6);
    ctx.shadowColor = '#ffd24c';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#ffe173';
    ctx.strokeStyle = '#995c09';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, 3.6, Math.PI, 0);
    ctx.lineTo(4.2, 3.2);
    ctx.lineTo(-4.2, 3.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // 10. Santa's Jolly Rounded Crimson Coat + White Fur Hem + Black Belt & Gold Buckle!
    const coatGrad = ctx.createLinearGradient(-10, -14, 12, 6);
    coatGrad.addColorStop(0, '#ff3c5c');
    coatGrad.addColorStop(1, '#b8122d');
    ctx.fillStyle = coatGrad;
    ctx.strokeStyle = '#ffebc2';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(leanX, -4, 13.0, 11.2, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Jet-black leather belt + gleaming burnished gold buckle
    ctx.fillStyle = '#1b141a';
    ctx.fillRect(-12.2 + leanX, -6, 24.4, 3.6);
    ctx.fillStyle = '#ffe170';
    ctx.strokeStyle = '#995c09';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.roundRect(-1.5 + leanX, -6.6, 6.5, 4.8, 1.2);
    ctx.fill();
    ctx.stroke();

    // Fluffy white fur coat bottom hem
    ctx.fillStyle = '#fffaf4';
    ctx.beginPath();
    ctx.ellipse(leanX, 4.5, 13.2, 3.8, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Cute Black Boots resting squarely alongside Rudolph's saddle
    ctx.fillStyle = '#1c151e';
    ctx.strokeStyle = '#ffe5b8';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(-4 + leanX, 10.2, 5.2, 3.0, 0.1, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(6.5 + leanX, 10.4, 5.2, 3.0, 0.15, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // 11. Front Arm + Glowing Golden Rein Connecting Directly to Rudolph's Collar!
    ctx.save();
    ctx.strokeStyle = '#e01f40';
    ctx.lineWidth = 4.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(3 + leanX, -9);
    ctx.quadraticCurveTo(9 + leanX, -5, 13 + leanX, -2);
    ctx.stroke();
    // Luminous golden curved rein linking Santa's hand to Rudolph's gold collar bell!
    ctx.strokeStyle = '#ffe27a';
    ctx.shadowColor = '#ffd24c';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(13.5 + leanX, -2);
    ctx.quadraticCurveTo(22, -1, 29.5, -9);
    ctx.stroke();
    ctx.shadowBlur = 0;
    // White fur cuff + mittened rein hand
    ctx.fillStyle = '#fffaf5';
    ctx.beginPath();
    ctx.arc(13.5 + leanX, -2, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 12. Chibi Santa Profile Head + ICONIC FLUFFY SNOW-WHITE BEARD!
    ctx.save();
    ctx.translate(leanX, -19);
    // Rosy face
    ctx.fillStyle = '#ffdfc8';
    ctx.strokeStyle = '#ffebc2';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(2, 0, 8.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cute rosy cheek + tiny button nose
    ctx.fillStyle = 'rgba(255, 96, 132, 0.56)';
    ctx.beginPath();
    ctx.ellipse(4.2, 1.5, 2.4, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff8ca0';
    ctx.beginPath();
    ctx.arc(9.6, -0.5, 1.7, 0, Math.PI * 2);
    ctx.fill();

    // Expressive Santa eye (relax happy smile ^ vs sparkle focused)
    if (isBridge || (!isSqueeze && isPlaying)) {
      ctx.strokeStyle = '#241118';
      ctx.lineWidth = 1.7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(5.6, -2.2, 2.1, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#1b0b12';
      ctx.beginPath();
      ctx.arc(5.8, -2.2, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(6.3, -2.8, 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    // FLUFFY SCULPTED SNOW-WHITE BEARD (cascades joyfully over coat collar!)
    ctx.fillStyle = '#fffdf9';
    ctx.strokeStyle = '#d3e4f4';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(9.5, 1.2);
    ctx.quadraticCurveTo(12.2, 5.5, 8.0, 9.5);
    ctx.quadraticCurveTo(4.5, 13.8, -0.5, 11.4);
    ctx.quadraticCurveTo(-5.0, 9.5, -4.5, 4.5);
    ctx.quadraticCurveTo(2.0, 3.8, 9.5, 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Mouth mustache curve over beard
    ctx.strokeStyle = '#ffead0';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(7.8, 2.8, 2.4, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    // 13. Tilted Classic Crimson Santa Hat + Thick White Brim + Bouncing Pom-Pom!
    const pomBob = Math.sin(gallopPhase * 1.6) * 2.2;
    ctx.fillStyle = '#eb1e42';
    ctx.strokeStyle = '#ffebc2';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-6, -5);
    ctx.quadraticCurveTo(-1, -18, 10, -7);
    // Trailing floppy Santa cap tip behind head
    ctx.quadraticCurveTo(-2, -8, -6, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Second lush drooping back-cap curve ending in bouncing pom-pom
    ctx.fillStyle = '#d41436';
    ctx.beginPath();
    ctx.moveTo(-5, -6);
    ctx.quadraticCurveTo(-14, -14, -15, -9 + pomBob * 0.45);
    ctx.quadraticCurveTo(-10, -10, -5, -6);
    ctx.closePath();
    ctx.fill();
    // Fluffy white fur hat brim
    ctx.fillStyle = '#fffdf9';
    ctx.strokeStyle = '#d8e6f2';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.ellipse(2.2, -6.2, 9.8, 3.3, 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Beat-bouncing Snow-White Pom-Pom!
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-15.5, -8.5 + pomBob, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore(); // end Santa head
    ctx.restore(); // end Santa saddle rider
    ctx.restore(); // end Rudolph body/gallop

    ctx.restore(); // end Santa + Rudolph master transform
  }

  /**
   * Lv.3 BLIZZARD BLIND-FOLLOW: Ethereal Frosted Ice-Crystal Mist Veil covering bottom 32%!
   */
  _drawBlizzardVeil(ctx, W, H, topY, botY, botHalf, alpha) {
    const cx = W * 0.5;
    const veilTop = botY - (botY - topY) * 0.34;
    ctx.save();
    ctx.globalAlpha = alpha;
    const grad = ctx.createLinearGradient(0, veilTop - 16, 0, H);
    grad.addColorStop(0, 'rgba(180, 240, 255, 0)');
    grad.addColorStop(0.24, 'rgba(165, 232, 255, 0.34)');
    grad.addColorStop(0.65, 'rgba(198, 240, 255, 0.56)');
    grad.addColorStop(1, 'rgba(220, 245, 255, 0.66)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx - botHalf * 0.72, veilTop - 10);
    ctx.lineTo(cx + botHalf * 0.72, veilTop - 10);
    ctx.lineTo(cx + botHalf * 1.04, H - 10);
    ctx.lineTo(cx - botHalf * 1.04, H - 10);
    ctx.closePath();
    ctx.fill();

    // Shimmering ice-crystal flurries inside the mist
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 8; i++) {
      const fx = W * (0.16 + ((i * 0.11 + this.santaTime * 0.06) % 0.68));
      const fy = veilTop + 12 + ((i * 23) % 52);
      const r = 3.5 + (i % 3) * 1.5;
      ctx.beginPath();
      ctx.moveTo(fx, fy - r); ctx.lineTo(fx, fy + r);
      ctx.moveTo(fx - r, fy); ctx.lineTo(fx + r, fy);
      ctx.stroke();
    }

    // Crisp compact blind-follow status badge right at snow-line
    const bw = 166;
    this._roundRect(ctx, cx - bw * 0.5, veilTop - 6, bw, 22, 11);
    ctx.fillStyle = 'rgba(12, 42, 68, 0.86)';
    ctx.fill();
    ctx.strokeStyle = '#9cf6ff';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.font = '900 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('❄️ 暴雪盲跟 · 提前读上方谱面', cx, veilTop + 5);
    ctx.restore();
  }

  /**
   * Lv.3 SUPER CHRISTMAS GIFT BOX HOLD (5.5s Ribbon-Wrapped Giant Present Bar!)
   */
  _drawSuperGiftNote(ctx, note, nowT, lookahead, cx, topY, botY, topHalf, botHalf) {
    const dNear = (note.start - nowT) / lookahead;
    const dFar = (note.end - nowT) / lookahead;
    if (dNear > 1.04 || dFar < -0.05) return;

    const visNear = Math.max(-0.02, dNear);
    const visFar = Math.min(1.02, dFar);
    if (visFar <= visNear + 0.002) return;

    const yBot = this.depthToY(visNear, topY, botY);
    const yTop = this.depthToY(visFar, topY, botY);
    const hPx = yBot - yTop;
    if (hPx < 4) return;

    const hwBot = this.depthToHalfW(visNear, topHalf, botHalf);
    const hwTop = this.depthToHalfW(visFar, topHalf, botHalf);
    const isActive = nowT >= note.start && nowT <= note.end;
    const alpha = (dNear < 0.85 && dFar >= 0.90) ? 0.96 : Math.max(0, Math.min(1, (1.04 - visFar) / 0.28));

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = '#ffd24c';
    ctx.shadowBlur = isActive ? 28 : 16;

    const wTop = hwTop * 0.44;
    const wBot = hwBot * 0.44;
    const r = Math.min(16, hPx * 0.4);
    this._roundQuad(ctx, cx - wTop, cx + wTop, yTop, cx - wBot, cx + wBot, yBot, r);

    const g = ctx.createLinearGradient(cx - wBot, yTop, cx + wBot, yBot);
    g.addColorStop(0, '#ff5268');
    g.addColorStop(0.5, '#e62246');
    g.addColorStop(1, '#ff5268');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = isActive ? 3.0 : 2.0;
    ctx.strokeStyle = '#ffe585';
    ctx.stroke();

    // Wide burnished gold & emerald Christmas ribbon running down center + festive cross bands!
    ctx.save();
    ctx.clip();
    ctx.shadowBlur = 0;
    const ribbonW = Math.max(10, (wTop + wBot) * 0.16);
    ctx.fillStyle = '#ffd24c';
    ctx.fillRect(cx - ribbonW * 0.75, yTop, ribbonW * 1.5, hPx);
    for (let by = yTop + hPx * 0.24; by < yBot - 10; by += Math.max(26, hPx * 0.26)) {
      ctx.fillStyle = 'rgba(40, 214, 128, 0.86)';
      ctx.fillRect(cx - wBot, by - 3, wBot * 2, 6);
    }
    ctx.restore();

    // Adorable Symmetric Crimson & Gold Ribbon Bow perched cleanly on top of the Giant Gift Box!
    if (hPx >= 42) {
      ctx.save();
      ctx.shadowColor = '#ffd24c';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ff3d5e';
      ctx.strokeStyle = '#ffe588';
      ctx.lineWidth = 1.4;
      // Left bow loop
      ctx.beginPath();
      ctx.ellipse(cx - 11, yTop - 2, 10.5, 5.2, -0.22, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Right bow loop
      ctx.beginPath();
      ctx.ellipse(cx + 11, yTop - 2, 10.5, 5.2, 0.22, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Center golden knot
      ctx.fillStyle = '#ffe074';
      ctx.beginPath();
      ctx.arc(cx, yTop - 2, 4.4, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Lift label cleanly into upper-middle zone so full-sized Santa + Rudolph below NEVER cover text!
    if (hPx >= 28) {
      const labelY = isActive && hPx >= 110 ? yTop + hPx * 0.38 : (yTop + yBot) * 0.5;
      ctx.shadowBlur = 0;
      ctx.font = '900 13px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.4;
      ctx.strokeStyle = '#4e0812';
      ctx.strokeText(note.label || '🎁 5.5s 礼盒', cx, labelY);
      ctx.fillStyle = '#fff8dc';
      ctx.fillText(note.label || '🎁 5.5s 礼盒', cx, labelY);
    }
    ctx.restore();
  }

  _drawSideEqualizers(ctx, W, H, spectrum, accentColor, accentBright, isSqueeze, isFast) {
    if (!spectrum || !spectrum.length) return;
    const n = Math.min(18, spectrum.length);
    const eqTop = H * 0.16;
    const eqBot = H * 0.84;
    const spanH = eqBot - eqTop;
    const stepY = spanH / n;
    const barH = Math.max(3, stepY * 0.56);
    const maxBarW = Math.min(54, Math.max(28, W * 0.13));

    for (let i = 0; i < n; i++) {
      const distFromMid = Math.abs((i + 0.5) / n - 0.5) * 2;
      const energy = spectrum[Math.min(n - 1, Math.floor(distFromMid * (n - 1)))];
      const amp = Math.max(0.18, Math.min(1.25, energy * (isSqueeze ? 1.25 : 0.82)));
      const wPx = Math.max(7, amp * maxBarW);
      const y = eqTop + i * stepY;
      const edgeFade = 1 - Math.pow(distFromMid, 1.8) * 0.35;

      const gradL = ctx.createLinearGradient(0, y, wPx, y);
      gradL.addColorStop(0, 'rgba(255,255,255,0.06)');
      gradL.addColorStop(0.65, this.christmasMode && i % 5 === 0 ? '#ff5c7c' : accentColor);
      gradL.addColorStop(1, accentBright);
      ctx.save();
      ctx.globalAlpha = (isSqueeze ? 0.76 : 0.42) * edgeFade;
      ctx.fillStyle = gradL;
      this._roundRect(ctx, 0, y, wPx, barH, 4);
      ctx.fill();

      const gradR = ctx.createLinearGradient(W, y, W - wPx, y);
      gradR.addColorStop(0, 'rgba(255,255,255,0.06)');
      gradR.addColorStop(0.65, this.christmasMode && i % 5 === 0 ? '#2ef2a6' : accentColor);
      gradR.addColorStop(1, accentBright);
      ctx.fillStyle = gradR;
      this._roundRect(ctx, W - wPx, y, wPx, barH, 4);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawHighwaySurface(ctx, cx, topY, botY, topHalf, botHalf, isSqueeze, isRelax, mirrorActive = false) {
    const bg = ctx.createLinearGradient(cx, topY, cx, botY);
    bg.addColorStop(0.0, 'rgba(6, 22, 34, 0.00)');
    bg.addColorStop(0.28, 'rgba(6, 22, 34, 0.14)');
    bg.addColorStop(0.76, isSqueeze ? 'rgba(28, 22, 18, 0.30)' : 'rgba(6, 22, 34, 0.26)');
    bg.addColorStop(1.0, isSqueeze ? 'rgba(42, 24, 14, 0.42)' : 'rgba(6, 22, 34, 0.38)');

    ctx.beginPath();
    ctx.moveTo(cx - topHalf, topY);
    ctx.lineTo(cx + topHalf, topY);
    ctx.lineTo(cx + botHalf, botY);
    ctx.lineTo(cx - botHalf, botY);
    ctx.closePath();
    ctx.fillStyle = bg;
    ctx.fill();

    const midGrad = ctx.createLinearGradient(cx, topY, cx, botY);
    midGrad.addColorStop(0.0, 'rgba(140, 232, 255, 0.0)');
    midGrad.addColorStop(0.35, mirrorActive ? 'rgba(92, 245, 255, 0.42)' : isSqueeze ? 'rgba(255, 214, 128, 0.28)' : 'rgba(110, 230, 255, 0.22)');
    midGrad.addColorStop(1.0, mirrorActive ? 'rgba(140, 250, 255, 0.78)' : isSqueeze ? 'rgba(255, 214, 128, 0.56)' : 'rgba(110, 230, 255, 0.48)');
    ctx.strokeStyle = midGrad;
    ctx.lineWidth = mirrorActive ? 2.4 : 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.lineTo(cx, botY);
    ctx.stroke();

    const railL = ctx.createLinearGradient(cx - topHalf, topY, cx - botHalf, botY);
    railL.addColorStop(0.0, 'rgba(130, 230, 255, 0.0)');
    railL.addColorStop(0.30, mirrorActive ? 'rgba(92, 246, 255, 0.55)' : isSqueeze ? 'rgba(255, 206, 120, 0.40)' : 'rgba(90, 224, 255, 0.36)');
    railL.addColorStop(1.0, mirrorActive ? '#88fbff' : isSqueeze ? 'rgba(255, 226, 150, 0.92)' : 'rgba(125, 240, 255, 0.85)');
    ctx.strokeStyle = railL;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx - topHalf, topY);
    ctx.lineTo(cx - botHalf, botY);
    ctx.stroke();

    const railR = ctx.createLinearGradient(cx + topHalf, topY, cx + botHalf, botY);
    railR.addColorStop(0.0, 'rgba(130, 230, 255, 0.0)');
    railR.addColorStop(0.30, mirrorActive ? 'rgba(92, 246, 255, 0.55)' : isSqueeze ? 'rgba(255, 206, 120, 0.40)' : 'rgba(90, 224, 255, 0.36)');
    railR.addColorStop(1.0, mirrorActive ? '#88fbff' : isSqueeze ? 'rgba(255, 226, 150, 0.92)' : 'rgba(125, 240, 255, 0.85)');
    ctx.strokeStyle = railR;
    ctx.beginPath();
    ctx.moveTo(cx + topHalf, topY);
    ctx.lineTo(cx + botHalf, botY);
    ctx.stroke();
  }

  /**
   * ALPINE CHRISTMAS SKI RUN PROPS (Christmas Mode Only):
   * - Perspective-rushing minimalist snow-pines flanking both outer dark edges (low-contrast 0.22~0.40 alpha)
   * - Festive string-light beads (warm gold / ruby / mint) softly pulsing along both run rails
   * - Crisp red-and-white alpine slalom gate flags perched at the left & right tips of the judgment line
   */
  _drawAlpineSkiProps(ctx, cx, topY, botY, topHalf, botHalf, isSqueeze, isHyper) {
    ctx.save();

    // 1. Minimalist Perspective-Rushing Snow Pines outside both highway rails!
    const treeCount = 5;
    const speedPhase = (this.gridOffset * (isHyper ? 0.52 : 0.36)) % 1;
    for (let s = -1; s <= 1; s += 2) {
      for (let i = 0; i < treeCount; i++) {
        const p = (i / treeCount + speedPhase) % 1;
        const d = (1 - p) * 1.65 - 0.1;
        const y = this.depthToY(Math.max(0.18, 1.55 - p * 1.55), topY, botY);
        if (y < topY + 10 || y > botY + 12) continue;
        const hw = this.depthToHalfW(Math.max(0, 1.55 - p * 1.55), topHalf, botHalf);
        const sc = 0.44 + p * 0.92;
        const edgeJitter = (i % 2 === 0 ? 18 : 26) * sc;
        const tx = cx + s * (hw + edgeJitter);
        // Keep trees neatly inside canvas width with smooth edge fade
        if (tx < -18 || tx > this.width + 18) continue;

        const envFade = Math.sin(Math.min(1, p) * Math.PI);
        const alpha = (0.22 + p * 0.20) * envFade;
        if (alpha <= 0.02) continue;

        ctx.save();
        ctx.translate(tx, y);
        ctx.scale(sc, sc);
        ctx.globalAlpha = alpha;

        // Soft snowy ground mound
        ctx.fillStyle = 'rgba(200, 240, 255, 0.22)';
        ctx.beginPath();
        ctx.ellipse(0, 0, 13, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // 3-tier Nordic pine silhouette (clean geometric winter cutout)
        const tiers = [
          [[0, -34], [-10, -18], [10, -18]],
          [[0, -25], [-13, -8], [13, -8]],
          [[0, -15], [-15, 0], [15, 0]]
        ];
        ctx.fillStyle = '#0e3642';
        for (const tri of tiers) {
          ctx.beginPath();
          ctx.moveTo(tri[0][0], tri[0][1]);
          ctx.lineTo(tri[1][0], tri[1][1]);
          ctx.lineTo(tri[2][0], tri[2][1]);
          ctx.closePath();
          ctx.fill();
        }
        // Delicate moonlit snowcap highlights on upper bough edges
        ctx.strokeStyle = 'rgba(224, 248, 255, 0.78)';
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        for (const tri of tiers) {
          ctx.beginPath();
          ctx.moveTo(tri[1][0] * 0.72, tri[1][1] + (tri[0][1] - tri[1][1]) * 0.28);
          ctx.lineTo(tri[0][0], tri[0][1]);
          ctx.lineTo(tri[2][0] * 0.72, tri[2][1] + (tri[0][1] - tri[2][1]) * 0.28);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // 2. Festive String-Light Bulbs gently breathing along both perspective run edges!
    const bulbColors = ['#ffe07d', '#ff6e8a', '#60f5d8', '#ffe58f', '#7cecff'];
    const bulbCount = 11;
    const pulseBase = 0.65 + 0.35 * Math.sin(this.santaTime * (isSqueeze ? 9 : 4));
    for (let i = 1; i <= bulbCount; i++) {
      const f = i / (bulbCount + 0.5);
      const y = topY + (botY - topY) * Math.pow(f, 1.32);
      const hw = topHalf + (botHalf - topHalf) * Math.pow(f, 1.32);
      const col = bulbColors[i % bulbColors.length];
      const r = 1.4 + f * 2.1;
      const alpha = (0.35 + f * 0.45) * (i % 2 === 0 ? pulseBase : 1.15 - pulseBase * 0.35);

      ctx.save();
      ctx.globalAlpha = Math.min(0.88, Math.max(0.08, alpha));
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = isSqueeze ? 10 : 6;
      ctx.beginPath();
      ctx.arc(cx - hw, y, r, 0, Math.PI * 2);
      ctx.arc(cx + hw, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3. Crisp Red-and-White Alpine Ski Slalom Gate Flags at Judgment Line Left & Right Tips!
    for (const s of [-1, 1]) {
      const gx = cx + s * (botHalf + 6);
      const gy = botY;
      ctx.save();
      ctx.translate(gx, gy);
      if (s === 1) ctx.scale(-1, 1); // Mirror inward cleanly
      ctx.globalAlpha = 0.88;
      // Gate pole
      ctx.strokeStyle = '#ff4b66';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.lineTo(0, -24);
      ctx.stroke();
      // White ski pole stripe
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(0, -12);
      ctx.moveTo(0, -18);
      ctx.lineTo(0, -22);
      ctx.stroke();
      // Crisp red & white slalom pennant pointing inward!
      ctx.fillStyle = '#ff3d5c';
      ctx.beginPath();
      ctx.moveTo(1, -23);
      ctx.lineTo(15, -18.5);
      ctx.lineTo(1, -13.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff9f5';
      ctx.beginPath();
      ctx.moveTo(1, -23);
      ctx.lineTo(7, -21);
      ctx.lineTo(7, -15.8);
      ctx.lineTo(1, -13.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  /**
   * SEAMLESS TRANSLUCENT ICE-BLUE POWDER-SKI RELAX RIBBON (ALL relax segments across all 6 levels!):
   * - Low-saturation translucent ice-blue powder fill (ZERO thick neon glow!)
   * - Delicate icy-white dashed ski-lane borders + twin gossamer-slim parallel ski carving tracks!
   * - Soft low-contrast label ('放平滑行' / '睁眼滑行' / '滑行放松') — NEVER 'BOOM!'!
   */
  _drawRelaxRibbonNote(ctx, note, nowT, lookahead, cx, topY, botY, topHalf, botHalf, isDual = false, dualLabels = null) {
    const dNear = (note.start - nowT) / lookahead;
    const dFar = (note.end - nowT) / lookahead;
    if (dNear > 1.04 || dFar < -0.05) return;

    const visNear = Math.max(-0.02, dNear);
    const visFar = Math.min(1.02, dFar);
    if (visFar <= visNear + 0.002) return;

    const yBot = this.depthToY(visNear, topY, botY);
    const yTop = this.depthToY(visFar, topY, botY);
    const hPx = yBot - yTop;
    if (hPx < 3) return;

    const hwBot = this.depthToHalfW(visNear, topHalf, botHalf);
    const hwTop = this.depthToHalfW(visFar, topHalf, botHalf);
    const isActive = nowT >= note.start && nowT <= note.end;

    // Dual-lane ('both') relax spans cleanly across the twin tracks; single-lane spans center ski ribbon
    const spanFactor = isDual && note.lane === 'both' ? 0.41 : 0.28;
    const wBot = hwBot * spanFactor;
    const wTop = hwTop * spanFactor;

    const rawHorizon = Math.max(0, Math.min(1, (1.04 - visFar) / 0.26));
    const exitAlpha = dFar < 0 ? Math.max(0, (dFar + 0.05) / 0.05) : 1;
    const alpha = rawHorizon * exitAlpha;
    if (alpha <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowBlur = 0; // ZERO heavy neon halo — unmistakably serene & low-glare!

    const rad = Math.min(16, hPx * 0.42, wBot * 0.55);
    this._roundQuad(ctx, cx - wTop, cx + wTop, yTop, cx - wBot, cx + wBot, yBot, rad);

    const powderGrad = ctx.createLinearGradient(cx, yTop, cx, yBot);
    powderGrad.addColorStop(0.0, 'rgba(145, 224, 255, 0.13)');
    powderGrad.addColorStop(1.0, 'rgba(210, 245, 255, 0.23)');
    ctx.fillStyle = powderGrad;
    ctx.fill();

    // Crisp icy-white dashed ski-track borders + twin gossamer-slim parallel ski carving lines
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(220, 250, 255, 0.22)';
    ctx.lineWidth = 1.1;
    ctx.setLineDash([]);
    const trackOffTop = Math.max(4, wTop * 0.36);
    const trackOffBot = Math.max(6, wBot * 0.36);
    ctx.beginPath();
    ctx.moveTo(cx - trackOffTop, yTop); ctx.lineTo(cx - trackOffBot, yBot);
    ctx.moveTo(cx + trackOffTop, yTop); ctx.lineTo(cx + trackOffBot, yBot);
    ctx.stroke();

    // Subtle flowing snow-drift sheen ticks along the carve tracks
    const chevCount = Math.max(1, Math.floor(hPx / 36));
    const shift = (this.gridOffset * 0.5) % 1;
    ctx.strokeStyle = 'rgba(218, 248, 255, 0.24)';
    ctx.lineWidth = 1.2;
    for (let k = 0; k < chevCount; k++) {
      const f = ((k / chevCount) + shift / chevCount) % 1;
      const cy = yTop + hPx * f;
      const cw = (wTop + (wBot - wTop) * f) * 0.62;
      ctx.beginPath();
      ctx.moveTo(cx - cw * 0.55, cy - 3);
      ctx.lineTo(cx, cy + 2);
      ctx.lineTo(cx + cw * 0.55, cy - 3);
      ctx.stroke();
    }
    ctx.restore();

    // Outer icy-white dashed boundary
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = isActive ? 'rgba(198, 246, 255, 0.62)' : 'rgba(185, 240, 255, 0.48)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // Soft low-contrast glide label (NEVER 'BOOM!'!)
    const labelY = isActive && hPx >= 96 ? yTop + hPx * 0.35 : (yTop + yBot) * 0.5;
    if (hPx >= 24 && labelY > (this._reservedTopY || topY) + 10) {
      const lbl = note.relaxLabel || (note.mood === 'bridge' ? '滑行放松' : (dualLabels?.relax || (isDual ? '放平滑行' : '滑行放松')));
      const fontSize = Math.max(10, Math.min(12.2, (wTop + wBot) * 0.13));
      ctx.font = `700 ${fontSize.toFixed(1)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(198, 242, 255, 0.72)';
      ctx.fillText(lbl, cx, labelY);
    }

    ctx.restore();
  }

  _drawPerspectiveGrid(ctx, cx, topY, botY, topHalf, botHalf, isSqueeze, isFast, mirrorActive = false, timeline = null, elapsed = 0, lookahead = 1.8, isBridge = false) {
    const bpb = timeline?.beatsPerBar || 4;
    const beatSec = timeline?.beatSec || (60 / (timeline?.bpm || 120));

    if (timeline && Number.isFinite(elapsed)) {
      // TRUE MUSICAL BEAT-LOCKED STAFF LINES: downbeat bar lines glow warm-gold/ice-white!
      const nowBeat = (elapsed - timeline.prepEnd) / beatSec;
      const lookaheadBeats = Math.max(3, lookahead / beatSec);
      const firstBeat = Math.max(0, Math.ceil(nowBeat - 0.05));
      const lastBeat = Math.min(timeline.totalBeats + bpb, Math.floor(nowBeat + lookaheadBeats) + 1);

      for (let b = lastBeat; b >= firstBeat; b--) {
        const d = (b - nowBeat) / lookaheadBeats;
        if (d < -0.02 || d > 1.02) continue;
        const y = this.depthToY(Math.max(0, Math.min(1, d)), topY, botY);
        const hw = this.depthToHalfW(Math.max(0, Math.min(1, d)), topHalf, botHalf);
        const isDownbeat = b % bpb === 0;
        const fadeIn = Math.min(1, (1.02 - d) / 0.24);
        const fadeOut = d < 0.04 ? Math.max(0.15, d / 0.04) : 1.0;
        const baseAlpha = fadeIn * fadeOut;

        if (isDownbeat) {
          // Luminous Musical Measure Downbeat Line + Subtle Warm Bar Glow!
          const barAlpha = Math.min(0.82, baseAlpha * (this.christmasMode ? 0.72 : 0.54));
          const col = isBridge
            ? `rgba(148, 244, 255, ${barAlpha.toFixed(3)})`
            : mirrorActive
              ? `rgba(116, 248, 255, ${barAlpha.toFixed(3)})`
              : this.christmasMode
                ? `rgba(255, 226, 122, ${barAlpha.toFixed(3)})`
                : `rgba(255, 214, 134, ${(barAlpha * 0.85).toFixed(3)})`;
          const lg = ctx.createLinearGradient(cx - hw, y, cx + hw, y);
          lg.addColorStop(0, 'rgba(255, 226, 122, 0)');
          lg.addColorStop(0.14, col);
          lg.addColorStop(0.5, `rgba(255, 250, 224, ${(barAlpha * 1.15).toFixed(3)})`);
          lg.addColorStop(0.86, col);
          lg.addColorStop(1, 'rgba(255, 226, 122, 0)');
          ctx.save();
          ctx.strokeStyle = lg;
          ctx.lineWidth = 1.3 + d * 1.3;
          ctx.beginPath();
          ctx.moveTo(cx - hw, y);
          ctx.lineTo(cx + hw, y);
          ctx.stroke();
          // Subtle golden downbeat side diamonds on rails in Christmas mode!
          if (this.christmasMode && d > 0.08 && d < 0.94) {
            ctx.fillStyle = `rgba(255, 236, 152, ${(barAlpha * 0.95).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(cx - hw, y, 1.7 + d * 1.4, 0, Math.PI * 2);
            ctx.arc(cx + hw, y, 1.7 + d * 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else {
          // Regular musical beat fine hairline
          const beatAlpha = baseAlpha * (isFast ? 0.24 : 0.16);
          if (beatAlpha > 0.01) {
            ctx.strokeStyle = mirrorActive
              ? `rgba(116, 248, 255, ${beatAlpha.toFixed(3)})`
              : isSqueeze
                ? `rgba(255, 220, 152, ${beatAlpha.toFixed(3)})`
                : `rgba(140, 232, 255, ${beatAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.95;
            ctx.beginPath();
            ctx.moveTo(cx - hw, y);
            ctx.lineTo(cx + hw, y);
            ctx.stroke();
          }
        }
      }
    } else {
      const lines = 6;
      for (let i = 0; i < lines; i++) {
        const phase = ((i / lines) + this.gridOffset / lines) % 1;
        const d = (1 - phase) * 1.05;
        const y = this.depthToY(d, topY, botY);
        const hw = this.depthToHalfW(d, topHalf, botHalf);
        const alpha = Math.sin(phase * Math.PI) * (isFast ? 0.30 : 0.20);
        if (alpha <= 0.01) continue;
        ctx.strokeStyle = `rgba(140, 232, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(cx - hw, y);
        ctx.lineTo(cx + hw, y);
        ctx.stroke();
      }
    }

    // Judgment bar at botY (flashes subtly golden on musical Bar Downbeats!)
    const downFlash = (!this._beatState?.inPrep && this._beatState?.isDownbeat) ? (this._beatState.beatPulse || 0) : 0;
    const barGrad = ctx.createLinearGradient(cx - botHalf, botY, cx + botHalf, botY);
    barGrad.addColorStop(0, 'rgba(56, 217, 245, 0.0)');
    barGrad.addColorStop(0.2, isSqueeze ? 'rgba(255, 214, 118, 0.88)' : 'rgba(90, 232, 255, 0.78)');
    barGrad.addColorStop(0.5, '#ffffff');
    barGrad.addColorStop(0.8, isSqueeze ? 'rgba(255, 214, 118, 0.88)' : 'rgba(90, 232, 255, 0.78)');
    barGrad.addColorStop(1, 'rgba(56, 217, 245, 0.0)');
    ctx.save();
    if (downFlash > 0.25) {
      ctx.shadowColor = isBridge ? '#7beeff' : '#ffe27a';
      ctx.shadowBlur = 10 + downFlash * 10;
    }
    ctx.strokeStyle = barGrad;
    ctx.lineWidth = 2.4 + downFlash * 1.1;
    ctx.beginPath();
    ctx.moveTo(cx - botHalf, botY);
    ctx.lineTo(cx + botHalf, botY);
    ctx.stroke();
    ctx.restore();
  }

  _drawSingleLaneNote(ctx, note, nowT, lookahead, cx, topY, botY, topHalf, botHalf, theme, isFast, isSlow, mood = 'warmup') {
    const dNear = (note.start - nowT) / lookahead;
    const dFar = (note.end - nowT) / lookahead;
    if (dNear > 1.04 || dFar < -0.05) return;

    const visNear = Math.max(-0.02, dNear);
    const visFar = Math.min(1.02, dFar);
    if (visFar <= visNear + 0.002) return;

    const yBot = this.depthToY(visNear, topY, botY);
    const yTop = this.depthToY(visFar, topY, botY);
    const hPx = yBot - yTop;
    if (hPx < 3) return;

    const hwBot = this.depthToHalfW(visNear, topHalf, botHalf);
    const hwTop = this.depthToHalfW(visFar, topHalf, botHalf);
    const spanFactor = 0.29;
    const wBot = hwBot * spanFactor;
    const wTop = hwTop * spanFactor;

    const isActive = nowT >= note.start && nowT <= note.end;
    const isHalf = note.kind === 'half';
    const isBridge = mood === 'bridge';
    const colMain = isBridge
      ? '#6ae8ff'
      : note.kind === 'relax'
        ? theme.relaxMain
        : isHalf
          ? '#36e4d0'
          : isFast
            ? theme.fastMain
            : isSlow
              ? theme.slowMain
              : theme.squeezeMain;
    const colBright = isBridge
      ? '#d6fcff'
      : note.kind === 'relax'
        ? theme.relaxBright
        : isHalf
          ? '#b2fff7'
          : isFast
            ? theme.fastBright
            : isSlow
              ? theme.slowBright
              : theme.squeezeBright;
    const glowCol = isBridge ? 'rgba(106, 232, 255, 0.44)' : note.kind === 'relax' ? theme.relaxGlow : theme.squeezeGlow;

    const rawHorizon = Math.max(0, Math.min(1, (1.04 - visFar) / 0.28));
    const horizonAlpha = (dNear < 0.85 && dFar >= 0.90) ? Math.max(0.75, rawHorizon) : rawHorizon;
    const exitAlpha = dFar < 0 ? Math.max(0, (dFar + 0.05) / 0.05) : 1;
    const alpha = horizonAlpha * exitAlpha;
    if (alpha <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = alpha;

    ctx.shadowColor = colMain;
    ctx.shadowBlur = isActive ? 22 : 12;

    const r = Math.min(18, hPx * 0.46, wBot * 0.65);
    const bodyGrad = ctx.createLinearGradient(cx, yTop, cx, yBot);
    if (isActive) {
      bodyGrad.addColorStop(0, colBright);
      bodyGrad.addColorStop(0.55, colMain);
      bodyGrad.addColorStop(1, '#ffffff');
    } else {
      bodyGrad.addColorStop(0, 'rgba(255,255,255,0.44)');
      bodyGrad.addColorStop(0.28, colMain);
      bodyGrad.addColorStop(1, colBright);
    }

    ctx.beginPath();
    ctx.moveTo(cx - wTop + r, yTop);
    ctx.lineTo(cx + wTop - r, yTop);
    ctx.quadraticCurveTo(cx + wTop, yTop, cx + wTop + (wBot - wTop) * 0.25, yTop + r);
    ctx.lineTo(cx + wBot, yBot - r);
    ctx.quadraticCurveTo(cx + wBot, yBot, cx + wBot - r, yBot);
    ctx.lineTo(cx - wBot + r, yBot);
    ctx.quadraticCurveTo(cx - wBot, yBot, cx - wBot, yBot - r);
    ctx.lineTo(cx - wTop - (wBot - wTop) * 0.25, yTop + r);
    ctx.quadraticCurveTo(cx - wTop, yTop, cx - wTop + r, yTop);
    ctx.closePath();

    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Delicate Christmas Alpine Ski Boost Chevrons (») + Golden Ribbon Center Glint on Exertion Ramps!
    ctx.save();
    ctx.clip();
    if (this.christmasMode && note.kind === 'squeeze' && !isBridge && hPx >= 30) {
      ctx.fillStyle = 'rgba(255, 240, 175, 0.24)';
      ctx.fillRect(cx - 2.5, yTop, 5, hPx);
      // Flowing translucent ski speed-boost chevrons (»)
      const nCh = Math.max(1, Math.floor(hPx / 38));
      const ph = (this.gridOffset * 0.55) % 1;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let k = 0; k < nCh; k++) {
        const f = ((k / nCh) + ph / nCh) % 1;
        const cy = yTop + hPx * f;
        const cw = Math.max(6, (wTop + (wBot - wTop) * f) * 0.44);
        ctx.beginPath();
        ctx.moveTo(cx - cw, cy - 4);
        ctx.lineTo(cx, cy + 4);
        ctx.lineTo(cx + cw, cy - 4);
        ctx.stroke();
      }
    }
    const gloss = ctx.createLinearGradient(cx, yTop, cx, yBot);
    gloss.addColorStop(0, 'rgba(255,255,255,0.48)');
    gloss.addColorStop(0.32, 'rgba(255,255,255,0.08)');
    gloss.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gloss;
    ctx.fillRect(cx - wBot - 4, yTop, (wBot + 4) * 2, hPx);
    ctx.restore();

    ctx.lineWidth = isActive ? 2.4 : 1.5;
    ctx.strokeStyle = isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.78)';
    ctx.stroke();

    ctx.shadowBlur = 0;
    const labelTextAnchor = isActive && hPx >= 115
      ? yTop + (yBot - yTop) * 0.36
      : (yTop + yBot) * 0.5;
    const chordW = wTop + wBot;

    if (hPx >= 34 && labelTextAnchor > (this._reservedTopY || topY) + 10) {
      const tag = note.kind === 'relax'
        ? (isBridge ? '慢呼放空' : '吸气 · 放松')
        : note.label || (isHalf ? '一阶轻收' : isActive ? '稳住发力!' : '发力');
      const fontSize = Math.max(10.5, Math.min(13.5, chordW * 0.155));
      ctx.font = `900 ${fontSize.toFixed(1)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillStyle = (note.kind === 'relax' || isHalf || isBridge) ? '#e8fcff' : isFast ? '#ffffff' : '#240f03';
      if (note.kind === 'relax' || isHalf || isBridge || isFast) {
        ctx.shadowColor = 'rgba(0, 18, 34, 0.85)';
        ctx.shadowBlur = 4;
      }
      ctx.fillText(tag, cx, labelTextAnchor);
      this._registerLabelRect(cx, labelTextAnchor, chordW, fontSize + 6);
    } else if (hPx >= 16 && chordW >= 42 && labelTextAnchor > (this._reservedTopY || topY) + 8) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, labelTextAnchor - 4.2);
      ctx.lineTo(cx, labelTextAnchor + 4.2);
      ctx.stroke();

      if (note.label && note.label.length <= 4 && hPx >= 22 && this._canPlaceLabel(cx, labelTextAnchor, 54, 18)) {
        ctx.shadowBlur = 0;
        ctx.font = '900 10.5px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = (note.kind === 'relax' || isHalf) ? '#e8fcff' : isFast ? '#ffffff' : '#240f03';
        ctx.fillText(note.label, cx, labelTextAnchor);
      }
    }

    ctx.restore();
  }

  _drawDualBoomNote(ctx, note, nowT, lookahead, cx, topY, botY, topHalf, botHalf, theme, dualLabels = null) {
    const dNear = (note.start - nowT) / lookahead;
    const dFar = (note.end - nowT) / lookahead;
    if (dNear > 1.04 || dFar < -0.05) return;

    const visNear = Math.max(-0.02, dNear);
    const visFar = Math.min(1.02, dFar);
    if (visFar <= visNear + 0.002) return;

    const yBot = this.depthToY(visNear, topY, botY);
    const yTop = this.depthToY(visFar, topY, botY);
    const hPx = yBot - yTop;
    if (hPx < 4) return;

    const hwBot = this.depthToHalfW(visNear, topHalf, botHalf);
    const hwTop = this.depthToHalfW(visFar, topHalf, botHalf);

    const isActive = nowT >= note.start && nowT <= note.end;
    const rawHorizon = Math.max(0, Math.min(1, (1.04 - visFar) / 0.28));
    const horizonAlpha = (dNear < 0.85 && dFar >= 0.90) ? Math.max(0.75, rawHorizon) : rawHorizon;
    const exitAlpha = dFar < 0 ? Math.max(0, (dFar + 0.05) / 0.05) : 1;
    const alpha = horizonAlpha * exitAlpha;
    if (alpha <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = '#ffd966';
    ctx.shadowBlur = isActive ? 24 : 14;

    const xT0 = cx - hwTop * 0.42;
    const xT1 = cx + hwTop * 0.42;
    const xB0 = cx - hwBot * 0.46;
    const xB1 = cx + hwBot * 0.46;
    const grad = ctx.createLinearGradient(xB0, yTop, xB1, yTop);
    grad.addColorStop(0, '#2ef2e2');
    grad.addColorStop(0.5, '#ffe074');
    grad.addColorStop(1, '#ff64b4');

    const rad = Math.min(16, hPx * 0.44, (xT1 - xT0) * 0.4);
    this._roundQuad(ctx, xT0, xT1, yTop, xB0, xB1, yBot, rad);
    ctx.fillStyle = grad;
    ctx.fill();

    // Flowing Alpine Ski Speed-Boost Chevrons (») inside Rainbow BOOM! Ramp!
    if (this.christmasMode && hPx >= 46) {
      ctx.save();
      ctx.clip();
      ctx.shadowBlur = 0;
      const nCh = Math.max(1, Math.floor(hPx / 42));
      const ph = (this.gridOffset * 0.6) % 1;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.30)';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let k = 0; k < nCh; k++) {
        const f = ((k / nCh) + ph / nCh) % 1;
        const cy = yTop + hPx * f;
        const cw = ((xT1 - xT0) * (1 - f) + (xB1 - xB0) * f) * 0.32;
        ctx.beginPath();
        ctx.moveTo(cx - cw, cy - 4.5);
        ctx.lineTo(cx, cy + 4.5);
        ctx.lineTo(cx + cw, cy - 4.5);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.lineWidth = isActive ? 2.6 : 1.6;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    const labelY = isActive && hPx >= 66 ? yTop + (yBot - yTop) * 0.34 : (yTop + yBot) * 0.5;
    const avgW = (xT1 - xT0 + xB1 - xB0) * 0.5;
    if (hPx >= 28 && labelY > (this._reservedTopY || topY) + 8 && this._canPlaceLabel(cx, labelY, avgW, 22)) {
      ctx.shadowBlur = 0;
      ctx.font = `900 ${avgW >= 88 ? 13.5 : 12}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#200d02';
      const lbl = note.label && note.label !== 'BOOM!' ? note.label : (dualLabels?.both || '双脚齐勾 BOOM!');
      ctx.fillText(lbl, cx, labelY);
    }

    ctx.restore();
  }

  _drawDualLaneNote(ctx, note, nowT, lookahead, cx, topY, botY, topHalf, botHalf, theme, isFast, dualLabels = null) {
    const dNear = (note.start - nowT) / lookahead;
    const dFar = (note.end - nowT) / lookahead;
    if (dNear > 1.04 || dFar < -0.05) return;

    const visNear = Math.max(-0.02, dNear);
    const visFar = Math.min(1.02, dFar);
    if (visFar <= visNear + 0.002) return;

    const yBot = this.depthToY(visNear, topY, botY);
    const yTop = this.depthToY(visFar, topY, botY);
    const hPx = yBot - yTop;
    if (hPx < 3) return;

    const hwBot = this.depthToHalfW(visNear, topHalf, botHalf);
    const hwTop = this.depthToHalfW(visFar, topHalf, botHalf);

    const isLeft = note.lane === 'L';
    const isMirroredNote = Boolean(note.mirrored);
    const xTop0 = isLeft ? cx - hwTop * 0.86 : cx + hwTop * 0.06;
    const xTop1 = isLeft ? cx - hwTop * 0.06 : cx + hwTop * 0.86;
    const xBot0 = isLeft ? cx - hwBot * 0.86 : cx + hwBot * 0.06;
    const xBot1 = isLeft ? cx - hwBot * 0.06 : cx + hwBot * 0.86;
    const midX = (xTop0 + xTop1 + xBot0 + xBot1) * 0.25;
    const midY = (yTop + yBot) * 0.5;
    const avgW = (xTop1 - xTop0 + xBot1 - xBot0) * 0.5;

    const isActive = nowT >= note.start && nowT <= note.end;
    // Keep Left = Lane L color, Right = Lane R color so user's brain never confuses Left vs Right;
    // apply icy-cyan electric mirror rim sparkle exclusively on statically-baked mirrored notes!
    const colMain = isLeft ? (theme.laneL || '#2ef2e2') : (theme.laneR || '#ff64b4');
    const horizonAlpha = Math.max(0, Math.min(1, (1.04 - visNear) / 0.24));
    const exitAlpha = dFar < 0 ? Math.max(0, (dFar + 0.05) / 0.05) : 1;
    const alpha = horizonAlpha * exitAlpha;
    if (alpha <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = isMirroredNote ? '#7ef8ff' : colMain;
    ctx.shadowBlur = isMirroredNote ? (isActive ? 22 : 14) : (isActive ? 18 : 9);

    const grad = ctx.createLinearGradient(midX, yTop, midX, yBot);
    grad.addColorStop(0, isMirroredNote ? '#d4fdff' : '#ffffff');
    grad.addColorStop(0.35, colMain);
    grad.addColorStop(1, isActive ? '#ffffff' : colMain);

    const rad = Math.min(10, hPx * 0.42, avgW * 0.42);
    this._roundQuad(ctx, xTop0, xTop1, yTop, xBot0, xBot1, yBot, rad);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = isMirroredNote ? (isActive ? 2.6 : 2.1) : (isActive ? 2.2 : 1.3);
    ctx.strokeStyle = isMirroredNote ? '#c6fcff' : (isActive ? '#ffffff' : 'rgba(255,255,255,0.68)');
    ctx.stroke();

    const labelY = isActive && hPx >= 66 ? yTop + (yBot - yTop) * 0.34 : midY;
    if (hPx >= 26 && avgW >= 48 && labelY > (this._reservedTopY || topY) + 8) {
      const customLbl = note.label ? note.label.trim() : '';
      const baseLbl = (isActive
        ? (customLbl || (isLeft ? (dualLabels?.LActive || '左脚稳踩!') : (dualLabels?.RActive || '右脚稳踩!')))
        : (isLeft ? (dualLabels?.L || 'L 左脚') : (dualLabels?.R || 'R 右脚')));
      const label = isMirroredNote
        ? (baseLbl.startsWith('⇄') ? baseLbl : `⇄ ${baseLbl}`)
        : baseLbl;
      const fontSize = avgW >= 72 ? 11.2 : 10.2;
      if (this._canPlaceLabel(midX, labelY, avgW + 4, fontSize + 6)) {
        ctx.shadowBlur = 0;
        ctx.font = `900 ${fontSize}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isLeft ? '#052428' : '#2f061a';
        ctx.fillText(label, midX, labelY);
      }
    }

    ctx.restore();
  }

  _registerLabelRect(cx, cy, w, h) {
    this._drawnLabelRects.push({ x0: cx - w * 0.5, x1: cx + w * 0.5, y0: cy - h * 0.5, y1: cy + h * 0.5 });
  }

  _canPlaceLabel(cx, cy, w, h) {
    const x0 = cx - w * 0.5;
    const x1 = cx + w * 0.5;
    const y0 = cy - h * 0.5;
    const y1 = cy + h * 0.5;
    for (const r of this._drawnLabelRects) {
      if (!(x1 < r.x0 || x0 > r.x1 || y1 < r.y0 || y0 > r.y1)) return false;
    }
    this._registerLabelRect(cx, cy, w, h);
    return true;
  }

  _drawReadyPreviewCapsules(ctx, cx, topY, botY, topHalf, botHalf, theme, isDual = false, dualLabels = null) {
    if (isDual) {
      const duals = [
        { xSign: -1, d0: 0.24, d1: 0.52, label: dualLabels?.L || 'L 左脚', col: theme.laneL || '#2ef2e2', bright: '#b4fff8' },
        { xSign: 1, d0: 0.10, d1: 0.38, label: dualLabels?.R || 'R 右脚', col: theme.laneR || '#ff64b4', bright: '#ffc8e6' }
      ];
      for (const item of duals) {
        const yTop = this.depthToY(item.d1, topY, botY);
        const yBot = this.depthToY(item.d0, topY, botY);
        const hwBot = this.depthToHalfW(item.d0, topHalf, botHalf);
        const hwTop = this.depthToHalfW(item.d1, topHalf, botHalf);
        const xT0 = cx + (item.xSign < 0 ? -hwTop * 0.78 : hwTop * 0.08);
        const xT1 = cx + (item.xSign < 0 ? -hwTop * 0.08 : hwTop * 0.78);
        const xB0 = cx + (item.xSign < 0 ? -hwBot * 0.78 : hwBot * 0.08);
        const xB1 = cx + (item.xSign < 0 ? -hwBot * 0.08 : hwBot * 0.78);
        ctx.save();
        ctx.globalAlpha = 0.82;
        const g = ctx.createLinearGradient(cx, yTop, cx, yBot);
        g.addColorStop(0, item.bright);
        g.addColorStop(1, item.col);
        this._roundQuad(ctx, xT0, xT1, yTop, xB0, xB1, yBot, 12);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.68)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.font = '900 11.5px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        ctx.fillStyle = '#061c26';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.label, (xT0 + xT1 + xB0 + xB1) * 0.25, (yTop + yBot) * 0.5);
        ctx.restore();
      }
      return;
    }

    const demos = [
      { d0: 0.24, d1: 0.56, label: '亮块发力', col: theme.squeezeMain, bright: theme.squeezeBright, darkInk: true }
    ];
    for (const item of demos) {
      const yTop = this.depthToY(item.d1, topY, botY);
      const yBot = this.depthToY(item.d0, topY, botY);
      const wBot = this.depthToHalfW(item.d0, topHalf, botHalf) * 0.29;
      const wTop = this.depthToHalfW(item.d1, topHalf, botHalf) * 0.29;
      const r = Math.min(14, (yBot - yTop) * 0.45);
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(cx - wTop + r, yTop);
      ctx.lineTo(cx + wTop - r, yTop);
      ctx.quadraticCurveTo(cx + wTop, yTop, cx + wTop + (wBot - wTop) * 0.25, yTop + r);
      ctx.lineTo(cx + wBot, yBot - r);
      ctx.quadraticCurveTo(cx + wBot, yBot, cx + wBot - r, yBot);
      ctx.lineTo(cx - wBot + r, yBot);
      ctx.quadraticCurveTo(cx - wBot, yBot, cx - wBot, yBot - r);
      ctx.lineTo(cx - wTop - (wBot - wTop) * 0.25, yTop + r);
      ctx.quadraticCurveTo(cx - wTop, yTop, cx - wTop + r, yTop);
      ctx.closePath();
      const g = ctx.createLinearGradient(cx, yTop, cx, yBot);
      g.addColorStop(0, item.bright);
      g.addColorStop(1, item.col);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillStyle = item.darkInk ? '#240f03' : '#06212c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.label, cx, (yTop + yBot) * 0.5);
      ctx.restore();
    }
  }

  _getRelaxHintText(levelId) {
    if (levelId === 'sugar-foot') return '双脚放平 · 放松';
    if (levelId === 'bright-eyes') return '睁眼望远 · 放松';
    if (levelId === 'turtle-neck') return '缓慢舒展 · 放松';
    if (levelId === 'stress-fist') return '松手吐气 · 放松';
    if (levelId === 'angel-wings') return '展翅深吸 · 放松';
    return '舒展放松';
  }

  /** Subtle, low-glare translucent ice-cyan whisper floating cleanly above Rudolph on open relax tracks */
  _drawRelaxTrackHint(ctx, cx, topY, botY, text) {
    const y = Math.min(botY - 94, Math.max(topY + 46, topY + (botY - topY) * 0.44));
    ctx.save();
    ctx.font = '800 13px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(176, 244, 255, 0.74)';
    ctx.shadowColor = 'rgba(8, 36, 54, 0.8)';
    ctx.shadowBlur = 8;
    ctx.fillText(text, cx, y);
    ctx.restore();
  }

  _getUpcomingStageTransition(timeline, elapsed) {
    if (!timeline?.stagePreviews?.length) return null;
    const theme = timeline.level.theme;
    for (const pv of timeline.stagePreviews) {
      if (elapsed >= pv.start && elapsed < pv.end) {
        const col = pv.isEvent
          ? '#ffe066'
          : pv.tone === 'bridge'
            ? '#7ef6ff'
            : pv.tone === 'overdrive' || pv.tone === 'finale'
              ? '#ff7c94'
              : pv.tone === 'pyramid'
                ? '#d79eff'
                : pv.tone === 'slow'
                  ? theme.slowBright
                  : theme.squeezeBright;
        return { text: pv.text, col };
      }
    }
    return null;
  }

  _drawStageTransitionPill(ctx, cx, y, pill, theme) {
    ctx.save();
    ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const tw = ctx.measureText(pill.text).width;
    const pw = Math.min(this.width - 24, tw + 26);
    const ph = 24;
    this._roundRect(ctx, cx - pw * 0.5, y - ph * 0.5, pw, ph, 12);
    ctx.fillStyle = 'rgba(6, 20, 32, 0.86)';
    ctx.fill();
    ctx.strokeStyle = pill.col || theme.squeezeBright;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(pill.text, cx, y + 0.5);
    ctx.restore();
  }

  /**
   * PURE HANDS-FREE TOUCH PAD (ZERO keyboard/click score pressure! Fixed Bridge -> '深吸回血'!)
   */
  _drawTouchPad(ctx, cx, botY, botHalf, theme, activeSeg, isPlaying, isSqueeze, isFast, isSlow, isBridge = false, mirrorActive = false, dualLabels = null, isDualLevel = false) {
    const isDualLane = activeSeg?.lane === 'L' || activeSeg?.lane === 'R' || ((activeSeg?.lane === 'both' || !isPlaying) && isDualLevel);

    if (isDualLane) {
      const pads = [
        {
          x: cx - botHalf * 0.48,
          label: dualLabels ? (mirrorActive ? dualLabels.mirrorPadL : dualLabels.padL) : (mirrorActive ? '⇄ 左脚' : 'L 左脚'),
          active: isPlaying && isSqueeze && (activeSeg?.lane === 'L' || activeSeg?.lane === 'both'),
          col: theme.laneL || '#2ef2e2'
        },
        {
          x: cx + botHalf * 0.48,
          label: dualLabels ? (mirrorActive ? dualLabels.mirrorPadR : dualLabels.padR) : (mirrorActive ? '⇄ 右脚' : 'R 右脚'),
          active: isPlaying && isSqueeze && (activeSeg?.lane === 'R' || activeSeg?.lane === 'both'),
          col: theme.laneR || '#ff64b4'
        }
      ];
      for (const p of pads) {
        ctx.save();
        const rx = botHalf * 0.40;
        const ry = 18;
        ctx.beginPath();
        ctx.ellipse(p.x, botY, rx, ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.active ? p.col : isBridge ? 'rgba(10, 48, 66, 0.72)' : 'rgba(10, 32, 48, 0.72)';
        ctx.shadowColor = p.active ? p.col : 'rgba(56, 217, 245, 0.28)';
        ctx.shadowBlur = p.active ? 22 : 8;
        ctx.fill();
        ctx.lineWidth = p.active ? 2.6 : 1.5;
        ctx.strokeStyle = p.active ? '#ffffff' : 'rgba(140, 236, 255, 0.55)';
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.font = '900 12.5px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        ctx.fillStyle = p.active ? '#061820' : '#dff8ff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.label, p.x, botY + 0.5);
        ctx.restore();
      }
      return;
    }

    const pulse = isSqueeze && !isBridge ? 1.0 + Math.sin(performance.now() * 0.018) * 0.04 : 1.0;
    const rx = botHalf * 0.56 * pulse;
    const ry = 21 * pulse;
    const rimCol = isBridge
      ? '#7ef6ff'
      : isFast
        ? theme.fastMain
        : isSlow
          ? theme.slowMain
          : isSqueeze
            ? theme.squeezeMain
            : theme.relaxMain;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, botY, rx + 6, ry + 4, 0, 0, Math.PI * 2);
    ctx.strokeStyle = isSqueeze && !isBridge ? 'rgba(255, 240, 180, 0.78)' : 'rgba(120, 235, 255, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, botY, rx, ry, 0, 0, Math.PI * 2);
    const pg = ctx.createRadialGradient(cx, botY - 4, 4, cx, botY, rx);
    if (isBridge) {
      pg.addColorStop(0, 'rgba(130, 244, 255, 0.85)');
      pg.addColorStop(1, 'rgba(10, 44, 66, 0.92)');
    } else if (isSqueeze) {
      pg.addColorStop(0, '#ffffff');
      pg.addColorStop(0.45, rimCol);
      pg.addColorStop(1, isFast ? '#b81b12' : '#d67812');
    } else {
      pg.addColorStop(0, 'rgba(34, 92, 118, 0.85)');
      pg.addColorStop(1, 'rgba(7, 26, 38, 0.92)');
    }
    ctx.fillStyle = pg;
    ctx.shadowColor = rimCol;
    ctx.shadowBlur = isSqueeze ? 22 : 12;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = isSqueeze ? '#ffffff' : 'rgba(135, 238, 255, 0.72)';
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.font = '900 13px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillStyle = (isSqueeze && !isBridge && !isFast) ? '#200b03' : isBridge ? '#062230' : '#e8fbff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // PURE HANDS-FREE MOVEMENT GUIDANCE — ZERO CLICK/KEYBOARD SCORE PROMPTS!
    const lbl = !isPlaying
      ? '准备出发'
      : isBridge
        ? '深吸回血'
        : activeSeg?.kind === 'relax'
          ? '舒展放松'
          : isSlow
            ? '巅峰蓄力'
            : isFast || activeSeg?.isRapid
              ? '极速冲刺'
              : '稳住发力';
    ctx.fillText(lbl, cx, botY + 0.5);
    ctx.restore();
  }

  _drawCountdown(ctx, cx, cy, rem, theme) {
    const num = Math.max(1, Math.ceil(rem));
    const frac = rem - Math.floor(rem);
    const sc = 0.88 + frac * 0.36;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.font = '900 58px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = theme.squeezeMain;
    ctx.shadowBlur = 24;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(String(num), 0, 0);
    ctx.restore();
  }

  _drawFXLayers(ctx, dt) {
    if (this.flashAlpha > 0.01) {
      const cx = this.width * 0.5;
      const botY = this.height * 0.89;
      const rad = Math.max(this.width * 0.46, 150);
      ctx.save();
      const fg = ctx.createRadialGradient(cx, botY, 6, cx, botY, rad);
      fg.addColorStop(0, this.flashColor);
      fg.addColorStop(0.42, this.flashColor);
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = this.flashAlpha * 0.72;
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(cx, botY, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.age += dt;
      if (sw.age >= sw.life) {
        this.shockwaves.splice(i, 1);
        continue;
      }
      const p = sw.age / sw.life;
      const r = sw.r + (sw.maxR - sw.r) * (1 - Math.pow(1 - p, 2.4));
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p);
      ctx.strokeStyle = sw.color;
      ctx.shadowColor = sw.color;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 3.6 * (1 - p * 0.65);
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.age += dt;
      if (pt.age >= pt.life) {
        this.particles.splice(i, 1);
        continue;
      }
      if (pt.gentle) {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= Math.pow(0.18, dt);
        pt.vy *= Math.pow(0.24, dt);
      } else {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 210 * dt;
      }
      const alpha = Math.max(0, 1 - pt.age / pt.life);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = pt.color;
      ctx.shadowColor = pt.color;
      ctx.shadowBlur = 8;
      if (pt.snow) {
        // Soft delicate white powder-snow spray puff kicked up by Rudolph's hooves!
        ctx.fillStyle = 'rgba(238, 250, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r * (0.55 + 0.55 * alpha), 0, Math.PI * 2);
        ctx.fill();
      } else if (pt.flake) {
        // Delicate 6-point snowflake sparkle!
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.age * 4);
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = 1.4;
        const r = pt.r * 1.1;
        ctx.beginPath();
        ctx.moveTo(0, -r); ctx.lineTo(0, r);
        ctx.moveTo(-r * 0.86, -r * 0.5); ctx.lineTo(r * 0.86, r * 0.5);
        ctx.moveTo(-r * 0.86, r * 0.5); ctx.lineTo(r * 0.86, -r * 0.5);
        ctx.stroke();
      } else if (pt.spark) {
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.age * 7);
        ctx.fillRect(-pt.r * 0.7, -pt.r * 0.7, pt.r * 1.4, pt.r * 1.4);
      } else {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    for (let i = this.floatTexts.length - 1; i >= 0; i--) {
      const ft = this.floatTexts[i];
      ft.age += dt;
      if (ft.age >= ft.life) {
        this.floatTexts.splice(i, 1);
        continue;
      }
      ft.y += ft.vy * dt;
      ft.vy *= Math.pow(0.28, dt);
      const p = ft.age / ft.life;
      const alpha = p < 0.72 ? 1 : Math.max(0, (1 - p) / 0.28);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '900 17px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(5, 14, 24, 0.88)';
      ctx.shadowColor = ft.color;
      ctx.shadowBlur = 14;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  _roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  _roundQuad(ctx, xT0, xT1, yT, xB0, xB1, yB, r) {
    // Mathematically exact, 100% left/right symmetric rounded trapezoid — ZERO top-left corner notch!
    const topLen = Math.hypot(xB1 - xT1, yB - yT) || 1;
    const tTop = Math.min(0.45, r / topLen);
    const rtX = xT1 + (xB1 - xT1) * tTop;
    const rtY = yT + (yB - yT) * tTop;
    const ltX = xT0 + (xB0 - xT0) * tTop;
    const ltY = yT + (yB - yT) * tTop;

    ctx.beginPath();
    ctx.moveTo(xT0 + r, yT);
    ctx.lineTo(xT1 - r, yT);
    ctx.quadraticCurveTo(xT1, yT, rtX, rtY);
    ctx.lineTo(xB1, yB - r);
    ctx.quadraticCurveTo(xB1, yB, xB1 - r, yB);
    ctx.lineTo(xB0 + r, yB);
    ctx.quadraticCurveTo(xB0, yB, ltX, ltY);
    ctx.quadraticCurveTo(xT0, yT, xT0 + r, yT);
    ctx.closePath();
  }
}

import { CHRISTMAS_SONGS, getSongForLevel, midiToFreq, chordMidisToFreqs } from './songs.js?v=23';

/**
 * FLEX / BEAT ARCADE · Beat-Locked Zero-Drift Multi-Voice Christmas & Synthwave Engine (v14)
 * - Single Source of Truth: `songBeat = (elapsed - timeline.prepEnd) / (60 / level.bpm)`
 * - 140ms Web Audio lookahead scheduler on exact 0.5-beat (8th-note) grid -> 0.00ms A/V drift!
 * - Never double-multiplies `rate` (Turbo smoothly speeds both elapsed & lookahead horizon cleanly!)
 * - 4-Voice Arrangement (Lead + Harmony Chords + Bass + Time-Signature-Aware Percussion/Sleigh Bells):
 *     * 4/4 (Jingle Bells / Deck the Halls / Joy to the World)
 *     * 3/4 Waltz & Dramatic March (We Wish You / Carol of the Bells)
 *     * 6/8 / 3-beat Celesta Lullaby (Silent Night — ZERO harsh drums!)
 *     * 'bridge' SPA Act -> Music-box celesta & lush Rhodes pads (drums drop out!)
 *     * 'overdrive' / 'finale' -> Live +2 semitone Key Change lift + full sleigh-bell & drum energy!
 *     * Classic ⚡ Theme toggle -> Cyber Synthwave timbre toggle on the exact same beat-locked song!
 */

export class ArcadeAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.analyser = null;
    this.freqData = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.christmasMode = true;
    this.bpm = 120;
    this.song = CHRISTMAS_SONGS['sugar-foot'];
    this.isPlaying = false;
    this.nextSubBeat = 0;
    this.lastPrepBeat = -1;
    this.lastActMood = 'warmup';
    this.freqSmooth = new Float32Array(28);
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.76;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 12;
      comp.ratio.value = 4;
      comp.attack.value = 0.004;
      comp.release.value = 0.12;

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.90;
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.88;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.72;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

      this.musicGain.connect(comp);
      this.sfxGain.connect(comp);
      comp.connect(this.analyser);
      this.analyser.connect(this.master);
      this.master.connect(this.ctx.destination);

      const len = Math.floor(this.ctx.sampleRate * 0.24);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.76, this.ctx.currentTime, 0.015);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setChristmasMode(on) {
    this.christmasMode = Boolean(on);
  }

  resetSession(bpm = 120, song = null) {
    this.bpm = Number(bpm) || 120;
    this.song = song || getSongForLevel('sugar-foot');
    this.isPlaying = true;
    this.nextSubBeat = 0;
    this.lastPrepBeat = -1;
    this.lastActMood = 'warmup';
    this.ensureContext();
  }

  /**
   * Zero-Drift Beat-Locked Web Audio Lookahead Scheduler!
   * `songBeat` is derived from engine.elapsed (which already advances by `dt * currentRate`),
   * so we NEVER double-multiply `rate` into beat positions — only wall-clock wait time divides by `effRate`.
   */
  syncTick({ elapsed, timeline, activeSeg, rate = 1.0 }) {
    if (!this.isPlaying || !timeline || !activeSeg) return;

    const effRate = Math.max(0.5, Number(rate) || 1.0);
    const bpm = timeline.level?.bpm || this.bpm;
    const beatSec = 60 / bpm;
    const realBeatSec = beatSec / effRate;
    const song = timeline.song || getSongForLevel(timeline.level?.id);
    const beatsPerBar = song.beatsPerBar || 4;

    // 1) 1-Bar Beat-Locked Prep Count-In (4-3-2-1 for 4/4, 3-2-1 for 3/4!)
    if (elapsed < timeline.prepEnd - 1e-4) {
      const prepBeatPos = elapsed / beatSec;
      const lookaheadPrepBeats = 0.14 / realBeatSec;
      const maxPrepIdx = Math.min(
        (timeline.prepBeats || beatsPerBar) - 1,
        Math.floor(prepBeatPos + lookaheadPrepBeats)
      );
      while (this.lastPrepBeat < maxPrepIdx) {
        this.lastPrepBeat += 1;
        const waitSec = Math.max(0, this.lastPrepBeat * beatSec - elapsed) / effRate;
        if (!this.muted && this.ctx && this.ctx.state === 'running') {
          const isAccent = this.lastPrepBeat === 0;
          this._playCountdownPip(isAccent, this.ctx.currentTime + waitSec);
        }
      }
      // Keep song scheduler parked precisely at beat 0 until prepEnd
      if (elapsed < timeline.prepEnd - 0.06) {
        this.nextSubBeat = 0;
      }
      return;
    }

    // 2) Act mood transition flourish
    const mood = activeSeg.mood || 'warmup';
    if (mood !== this.lastActMood) {
      this.lastActMood = mood;
      if (!this.muted && this.ctx && this.ctx.state === 'running') {
        this.playActTransition(mood);
      }
    }

    // 3) Exact Beat-Locked 0.5-Beat Lookahead Music Scheduler
    const songBeat = Math.max(0, (elapsed - timeline.prepEnd) / beatSec);
    if (this.nextSubBeat < songBeat - 0.6) {
      // Catch up cleanly after seek/freeze/tab switch without audio burst
      this.nextSubBeat = Math.floor(songBeat * 2) / 2;
    }

    if (this.muted || !this.ctx || this.ctx.state !== 'running') {
      this.nextSubBeat = Math.ceil(songBeat * 2) / 2;
      return;
    }

    const lookaheadSec = 0.14;
    const horizonBeat = songBeat + lookaheadSec / realBeatSec;

    // Guard against huge background-tab resumes (> 4 beats queued)
    const clampedHorizon = Math.min(horizonBeat, this.nextSubBeat + 4.0);

    while (this.nextSubBeat <= clampedHorizon) {
      const subBeat = this.nextSubBeat;
      const waitSec = Math.max(0, (subBeat - songBeat) * realBeatSec);
      const audioTime = this.ctx.currentTime + waitSec;
      this._scheduleSubBeat(subBeat, audioTime, realBeatSec, song, activeSeg);
      this.nextSubBeat = Number((subBeat + 0.5).toFixed(4));
    }
  }

  _scheduleSubBeat(subBeat, audioTime, realBeatSec, song, activeSeg) {
    const beatsPerBar = song.beatsPerBar || 4;
    const loopBeats = song.loopBars * beatsPerBar;
    const modBeat = ((subBeat % loopBeats) + loopBeats) % loopBeats;
    const barIdx = Math.floor((modBeat + 1e-4) / beatsPerBar) % song.loopBars;
    const beatInBar = ((modBeat + 1e-4) % beatsPerBar);
    const isWholeBeat = Math.abs(beatInBar - Math.round(beatInBar)) < 1e-3;
    const intBeat = Math.round(beatInBar); // 0 .. beatsPerBar-1
    const totalBeatIndex = Math.floor(subBeat + 1e-4);

    const mood = activeSeg?.mood || 'warmup';
    const isBridge = mood === 'bridge';
    const isSilentNight = song.percStyle === '6lullaby';
    const isWaltz = song.percStyle === '3waltz';
    const isMarch3 = song.percStyle === '3march';
    const isOverdrive = mood === 'overdrive' || mood === 'finale';
    const isHighEnergy = isOverdrive || mood === 'pyramid';
    const isXmas = Boolean(this.christmasMode);

    // Real Musical Evolution: +2 Semitone Key Change during Overdrive & Finale!
    const transpose = isOverdrive ? 2 : 0;
    const chordMidis = song.chords[barIdx % song.chords.length] || [60, 64, 67];
    const bassMidi = song.bass[totalBeatIndex % song.bass.length] ?? chordMidis[0] - 12;

    // ==================== VOICE 1: LEAD MELODY (Exact Pitch via MIDI!) ====================
    const melody = song.melody || [];
    for (let i = 0; i < melody.length; i++) {
      const [nStart, nMidi, nDur, nVel = 0.95] = melody[i];
      if (Math.abs(nStart - modBeat) < 1e-3) {
        const freq = midiToFreq(nMidi + transpose);
        const durSec = Math.max(0.075, nDur * realBeatSec);
        if (isBridge || isSilentNight) {
          // Ethereal Celesta / Music-Box Lead (heavenly pure tones!)
          this._playCelestaLead(freq, durSec, 0.17 * nVel, audioTime, isXmas);
        } else if (!isXmas) {
          // Classic ⚡ Synthwave Lead on exact same beat-locked classical melody!
          this._playSynthwaveLead(freq, durSec, 0.14 * nVel, audioTime);
        } else {
          this._playChristmasLead(freq, durSec, 0.18 * nVel, song.timbre, audioTime);
        }
        // Subtle high octave sparkle on overdrive/finale downbeats!
        if (isOverdrive && isWholeBeat && intBeat === 0 && isXmas) {
          this._playBellOvertone(freq * 2, Math.min(0.32, durSec * 0.55), 0.065 * nVel, audioTime);
        }
      }
    }

    // ==================== VOICE 2: HARMONY CHORDS ====================
    const chordFreqs = chordMidisToFreqs(chordMidis, transpose);
    if (isWholeBeat && intBeat === 0) {
      if (isBridge || isSilentNight) {
        this._playWarmChordPad(chordFreqs, realBeatSec * (beatsPerBar * 0.96), isSilentNight ? 0.115 : 0.13, {
          soft: true,
          timbre: 'epiano',
          audioTime
        });
      } else if (isWaltz) {
        // True 3/4 Waltz: Lush Downbeat chord (softer warm harp strings for shoulder-melt & celticFlute!)
        const isSoftWaltz = song.timbre === 'xmasHarp' || song.timbre === 'celticFlute';
        this._playWarmChordPad(chordFreqs, realBeatSec * 2.85, isSoftWaltz ? 0.105 : (isHighEnergy ? 0.135 : 0.115), {
          soft: isSoftWaltz,
          timbre: isXmas ? (isSoftWaltz ? 'epiano' : 'strings') : 'synthwave',
          audioTime
        });
      } else {
        this._playWarmChordPad(chordFreqs, realBeatSec * (beatsPerBar * 0.92), isHighEnergy ? 0.13 : 0.11, {
          soft: false,
          timbre: isXmas ? song.timbre : 'synthwave',
          audioTime
        });
      }
    } else if (isWaltz && isWholeBeat && (intBeat === 1 || intBeat === 2) && !isBridge) {
      // True 3/4 Waltz "嚓-嚓" crisp upper-triad stabs on Beats 2 & 3!
      const upperTriad = chordFreqs.slice(1);
      this._playWaltzChordPulse(upperTriad, realBeatSec * 0.68, isHighEnergy ? 0.088 : 0.072, audioTime, isXmas);
    }

    // ==================== VOICE 3: GROOVE / WALTZ BASS ====================
    const bassFreq = midiToFreq(bassMidi + transpose);
    if (isWholeBeat) {
      if (isBridge || isSilentNight) {
        // Serene cello/sub warmth only on Bar Downbeat (zero percussive thump!)
        if (intBeat === 0) {
          this._playSubPulse(midiToFreq(Math.min(bassMidi, 48) + transpose), realBeatSec * (beatsPerBar * 0.9), 0.11, audioTime);
        }
      } else if (isWaltz) {
        // Waltz BOOM-嚓-嚓: rich root pulse on Beat 1, soft alto support on 2 & 3
        if (intBeat === 0) {
          this._playPluckBass(bassFreq, realBeatSec * 0.95, 0.28, audioTime);
        } else {
          this._playSubPulse(bassFreq * 2, realBeatSec * 0.45, 0.10, audioTime);
        }
      } else if (isMarch3) {
        // Driving Carol of the Bells epic 3/4 bass
        this._playPluckBass(bassFreq, realBeatSec * 0.85, isHighEnergy ? 0.30 : 0.25, audioTime);
      } else {
        // Bouncy 4/4 electro bass
        if (isHighEnergy || intBeat === 0 || intBeat === 2) {
          this._playPluckBass(bassFreq, realBeatSec * 0.82, isHighEnergy ? 0.28 : 0.23, audioTime);
        } else {
          this._playSubPulse(bassFreq, realBeatSec * 0.55, 0.16, audioTime);
        }
      }
    }

    // ==================== VOICE 4: TIME-SIGNATURE PERCUSSION & SLEIGH BELLS ====================
    if (isBridge || isSilentNight) {
      // Silent Night & Bridge SPA: ZERO heavy drums! Only ultra-gentle crystalline twinkle on bar downbeat!
      if (isXmas && isWholeBeat && intBeat === 0 && barIdx % 2 === 0 && !isBridge) {
        this._playSleighBell(0.032, audioTime);
      }
      return;
    }

    if (isWaltz) {
      if (song.timbre === 'celticFlute') {
        // Celtic Flute Clinical Spa 3/4: ultra-gentle heartbeat cello pulse on Beat 1 + whisper brush on Beats 2 & 3 (ZERO harsh drums!)
        if (isWholeBeat && intBeat === 0) {
          this._playKick(song.id === 'greensleeves' ? 0.36 : 0.44, audioTime);
        } else if (isWholeBeat && (intBeat === 1 || intBeat === 2)) {
          this._playHat(0.055, 0.032, audioTime);
          if (isXmas && intBeat === 2) this._playSleighBell(0.028, audioTime);
        }
      } else {
        // Authentic 3/4 Waltz Percussion: Beat 1 warm soft kick, Beats 2 & 3 airy waltz brush/sleigh bell!
        if (isWholeBeat && intBeat === 0) {
          this._playKick(isHighEnergy ? 0.68 : 0.56, audioTime);
        } else if (isWholeBeat && (intBeat === 1 || intBeat === 2)) {
          this._playHat(isHighEnergy ? 0.15 : 0.10, 0.042, audioTime);
          if (isXmas) this._playSleighBell(intBeat === 2 ? 0.068 : 0.042, audioTime);
        }
        if (isHighEnergy && !isWholeBeat) {
          this._playHat(0.08, 0.028, audioTime);
        }
      }
    } else if (isMarch3) {
      // Urgent 3/4 Carol of the Bells Battle Drive!
      if (isWholeBeat && intBeat === 0) {
        this._playKick(isHighEnergy ? 0.86 : 0.76, audioTime);
      } else if ((isHighEnergy || isOverdrive) && !isWholeBeat && intBeat === 2) {
        this._playKick(0.54, audioTime);
      }
      if (isWholeBeat && intBeat === 1) {
        this._playClap(isHighEnergy ? 0.34 : 0.24, audioTime);
      }
      if (!isWholeBeat) {
        this._playHat(isHighEnergy ? 0.14 : 0.09, 0.032, audioTime);
        if (isXmas && modBeat % 1.5 < 1e-3) this._playSleighBell(0.065, audioTime);
      }
    } else {
      // 4/4 Pop / Electro / Triumphal Drive (Jingle Bells / Deck the Halls / Joy to the World!)
      if (isWholeBeat && (intBeat === 0 || (isHighEnergy && intBeat === 2))) {
        this._playKick(isHighEnergy ? 0.82 : 0.68, audioTime);
      }
      if (isWholeBeat && (intBeat === 1 || intBeat === 3)) {
        this._playClap(isHighEnergy ? 0.30 : 0.21, audioTime);
      }
      if (!isWholeBeat) {
        const isOffbeatHalf = intBeat === 1 || (intBeat === 3 && isHighEnergy);
        this._playHat(isOffbeatHalf ? 0.14 : 0.08, isOffbeatHalf ? 0.048 : 0.028, audioTime);
        if (isXmas && isOffbeatHalf) {
          this._playSleighBell(isHighEnergy ? 0.078 : 0.046, audioTime);
        }
      }
    }
  }

  // ==================== SIGNATURE INSTRUMENT SYNTHS ====================

  _playChristmasLead(freq, durSec, amp, timbre, audioTime) {
    if (!this.ctx || this.muted) return;
    const t0 = audioTime;

    if (timbre === 'organ') {
      // Grand Cathedral / Holiday Pipe Organ (fundamental + 2nd + 3rd warm harmonics)
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(3400, t0);
      flt.frequency.exponentialRampToValueAtTime(1800, t0 + durSec);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(amp * 0.86, t0 + 0.028);
      g.gain.setValueAtTime(amp * 0.72, t0 + Math.max(0.04, durSec * 0.72));
      g.gain.exponentialRampToValueAtTime(0.001, t0 + durSec + 0.08);
      flt.connect(g);
      g.connect(this.musicGain);
      [
        [1, 'triangle', 1.0],
        [2, 'sine', 0.42],
        [3, 'sine', 0.18]
      ].forEach(([mult, type, gain]) => {
        const osc = this.ctx.createOscillator();
        const og = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq * mult, t0);
        og.gain.value = gain;
        osc.connect(og);
        og.connect(flt);
        osc.start(t0);
        osc.stop(t0 + durSec + 0.1);
      });
      return;
    }

    if (timbre === 'xmasHarp') {
      // Warm Winter Harp + Velvety Spa Strings (soothing plucked nylon + soft string halo!)
      const t0 = audioTime;
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(2400, t0);
      flt.frequency.exponentialRampToValueAtTime(680, t0 + Math.min(1.8, durSec * 1.4));
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(amp * 0.92, t0 + 0.014);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + Math.min(2.0, durSec * 1.45) + 0.06);
      flt.connect(g);
      g.connect(this.musicGain);

      const harpOsc = this.ctx.createOscillator();
      harpOsc.type = 'triangle';
      harpOsc.frequency.setValueAtTime(freq, t0);
      harpOsc.connect(flt);
      harpOsc.start(t0);
      harpOsc.stop(t0 + Math.min(2.0, durSec * 1.45) + 0.08);

      // Silky velvet string undertone (gentle slow-attack sine)
      const strOsc = this.ctx.createOscillator();
      const strG = this.ctx.createGain();
      strOsc.type = 'sine';
      strOsc.frequency.setValueAtTime(freq, t0);
      strG.gain.setValueAtTime(0.001, t0);
      strG.gain.linearRampToValueAtTime(amp * 0.34, t0 + Math.min(0.14, durSec * 0.4));
      strG.gain.exponentialRampToValueAtTime(0.001, t0 + durSec + 0.08);
      strOsc.connect(strG);
      strG.connect(this.musicGain);
      strOsc.start(t0);
      strOsc.stop(t0 + durSec + 0.1);

      this._playBellOvertone(freq * 2, Math.min(0.28, durSec * 0.55), amp * 0.18, t0);
      return;
    }

    if (timbre === 'celticFlute') {
      // Ethereal Celtic Bamboo Flute + Winter Harp + Warm Cello Glow (zero harsh upper harmonics!)
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(2150, t0);
      flt.frequency.exponentialRampToValueAtTime(1180, t0 + Math.max(0.2, durSec));
      const fg = this.ctx.createGain();
      fg.gain.setValueAtTime(0.001, t0);
      fg.gain.linearRampToValueAtTime(amp * 0.86, t0 + 0.075);
      fg.gain.setValueAtTime(amp * 0.72, t0 + Math.max(0.09, durSec * 0.78));
      fg.gain.exponentialRampToValueAtTime(0.001, t0 + durSec + 0.14);
      flt.connect(fg);
      fg.connect(this.musicGain);

      // Breathy pure flute fundamental + delicate 2nd harmonic shimmer
      const f1 = this.ctx.createOscillator();
      const g1 = this.ctx.createGain();
      f1.type = 'sine';
      f1.frequency.setValueAtTime(freq, t0);
      g1.gain.value = 0.82;
      f1.connect(g1);
      g1.connect(flt);
      f1.start(t0);
      f1.stop(t0 + durSec + 0.16);

      const f2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      f2.type = 'triangle';
      f2.frequency.setValueAtTime(freq * 2, t0);
      g2.gain.value = 0.16;
      f2.connect(g2);
      g2.connect(flt);
      f2.start(t0);
      f2.stop(t0 + durSec + 0.16);

      // Subtle winter harp pluck transient underneath the flute onset
      const hp = this.ctx.createOscillator();
      const hg = this.ctx.createGain();
      hp.type = 'triangle';
      hp.frequency.setValueAtTime(freq * 0.5, t0);
      hg.gain.setValueAtTime(0.001, t0);
      hg.gain.linearRampToValueAtTime(amp * 0.24, t0 + 0.012);
      hg.gain.exponentialRampToValueAtTime(0.001, t0 + Math.min(0.65, durSec * 0.8) + 0.05);
      hp.connect(hg);
      hg.connect(this.musicGain);
      hp.start(t0);
      hp.stop(t0 + Math.min(0.65, durSec * 0.8) + 0.07);
      return;
    }

    if (timbre === 'epic') {
      // Dramatic Carol of the Bells String Ensemble (dual detuned sawtooth + crisp bell transient)
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(3600, t0);
      flt.frequency.exponentialRampToValueAtTime(980, t0 + durSec);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(amp * 0.85, t0 + 0.014);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + durSec + 0.06);
      flt.connect(g);
      g.connect(this.musicGain);
      [-5, 5].forEach((cents) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t0);
        osc.detune.setValueAtTime(cents, t0);
        osc.connect(flt);
        osc.start(t0);
        osc.stop(t0 + durSec + 0.08);
      });
      this._playBellOvertone(freq * 2, Math.min(0.28, durSec * 0.7), amp * 0.28, t0);
      return;
    }

    // Bright Holiday Sleigh / Brass-Bell / Waltz Violin-Chime Lead
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(timbre === 'brassbell' ? 3800 : 3200, t0);
    flt.frequency.exponentialRampToValueAtTime(1100, t0 + durSec);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(amp, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + durSec + 0.05);
    flt.connect(g);
    g.connect(this.musicGain);

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = timbre === 'brassbell' ? 'sawtooth' : 'triangle';
    osc2.type = timbre === 'waltz' ? 'sine' : 'triangle';
    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq, t0);
    osc2.detune.setValueAtTime(4.5, t0);
    osc1.connect(flt);
    osc2.connect(flt);
    osc1.start(t0);
    osc2.start(t0);
    osc1.stop(t0 + durSec + 0.07);
    osc2.stop(t0 + durSec + 0.07);

    // Crisp sleigh-chime attack glint
    this._playBellOvertone(freq * 2, Math.min(0.24, durSec * 0.65), amp * 0.30, t0);
  }

  _playCelestaLead(freq, durSec, amp, audioTime, isXmas) {
    if (!this.ctx || this.muted) return;
    const t0 = audioTime;
    // Pure crystalline music-box tine (sine fundamental + silvery 2x & 3x overtones)
    this._tone(freq, freq, Math.min(1.6, durSec * 1.35), 'sine', amp, t0, this.musicGain, 0.006);
    this._tone(freq * 2, freq * 2, Math.min(0.65, durSec * 0.75), 'sine', amp * 0.30, t0, this.musicGain, 0.004);
    if (isXmas) {
      this._tone(freq * 3, freq * 3, Math.min(0.26, durSec * 0.4), 'sine', amp * 0.11, t0, this.musicGain, 0.003);
    }
  }

  _playSynthwaveLead(freq, durSec, amp, audioTime) {
    if (!this.ctx || this.muted) return;
    const t0 = audioTime;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.Q.value = 3.2;
    flt.frequency.setValueAtTime(4200, t0);
    flt.frequency.exponentialRampToValueAtTime(680, t0 + durSec);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(amp, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + durSec + 0.05);
    flt.connect(g);
    g.connect(this.musicGain);
    [-6, 6].forEach((cents) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t0);
      osc.detune.setValueAtTime(cents, t0);
      osc.connect(flt);
      osc.start(t0);
      osc.stop(t0 + durSec + 0.07);
    });
  }

  _playWaltzChordPulse(freqs, durSec, amp, audioTime, isXmas) {
    if (!this.ctx || this.muted) return;
    const t0 = audioTime;
    freqs.forEach((f, idx) => {
      this._tone(f, f, durSec, isXmas ? 'triangle' : 'sawtooth', amp / Math.max(1, freqs.length), t0 + idx * 0.004, this.musicGain, 0.012);
    });
  }

  _playBellOvertone(freq, durSec, amp, audioTime) {
    if (!this.ctx || this.muted || freq > 7000) return;
    this._tone(freq, freq, durSec, 'sine', amp, audioTime, this.musicGain, 0.004);
  }

  // ==================== EVENT / TRANSITION / VICTORY SFX ====================

  playEventChime(eventId) {
    if (!this.ensureContext() || this.muted) return;
    const now = this.ctx.currentTime;
    if (eventId === 'turbo') {
      this._playSleighBell(0.22, now);
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        this._tone(f, f * 1.03, 0.22, 'triangle', 0.16, now + i * 0.055, this.sfxGain);
      });
    } else if (eventId === 'mirror') {
      this._tone(987.77, 523.25, 0.24, 'sine', 0.18, now, this.sfxGain);
      this._tone(523.25, 1046.5, 0.28, 'triangle', 0.16, now + 0.12, this.sfxGain);
    } else if (eventId === 'blizzard') {
      [1318.5, 1567.98, 2093.0].forEach((f, i) => {
        this._tone(f, f * 0.99, 0.55, 'sine', 0.11, now + i * 0.08, this.sfxGain);
      });
    } else if (eventId === 'gift') {
      this._playSleighBell(0.24, now);
      [523.25, 659.25, 783.99, 1046.5, 1567.98].forEach((f, i) => {
        this._tone(f, f, 0.38, 'triangle', 0.18, now + i * 0.045, this.sfxGain);
      });
    }
  }

  playActTransition(mood) {
    if (!this.ensureContext() || this.muted) return;
    const now = this.ctx.currentTime;
    if (mood === 'bridge') {
      [659.25, 523.25, 440.0].forEach((f, idx) => {
        this._tone(f, f * 0.99, 0.42, 'sine', 0.14, now + idx * 0.09, this.sfxGain);
      });
    } else if (mood === 'overdrive' || mood === 'pyramid' || mood === 'finale') {
      [440.0, 554.37, 659.25, 880.0].forEach((f, idx) => {
        this._tone(f, f * 1.02, 0.24, 'triangle', 0.17, now + idx * 0.045, this.sfxGain);
      });
    } else {
      this._tone(523.25, 659.25, 0.16, 'triangle', 0.14, now, this.sfxGain);
    }
  }

  playTransitionCue(kind, actIdx = 1, lane = 'center', mood = 'warmup') {
    if (!this.ensureContext() || this.muted) return;
    const now = this.ctx.currentTime;
    if (mood === 'bridge') {
      const base = kind === 'relax' ? 392.0 : 493.88;
      this._tone(base, kind === 'relax' ? 329.63 : 587.33, 0.28, 'sine', 0.10, now, this.sfxGain);
      return;
    }
    if (kind === 'squeeze' || kind === 'half') {
      const pitchMult = lane === 'R' ? 1.189 : lane === 'L' ? 1.0 : (kind === 'half' ? 0.89 : mood === 'overdrive' ? 1.26 : 1.0);
      const base = 523.25 * pitchMult;
      this._tone(base, base * 1.498, 0.085, 'triangle', 0.19, now, this.sfxGain);
      this._tone(base * 1.498, base * 2.0, 0.13, 'sine', kind === 'half' ? 0.11 : 0.17, now + 0.035, this.sfxGain);
    } else if (kind === 'relax') {
      this._tone(mood === 'endurance' ? 118 : 112, 46, mood === 'endurance' ? 0.34 : 0.18, 'sine', 0.22, now, this.sfxGain);
      this._tone(587.33, 392.0, 0.12, 'sine', 0.075, now, this.sfxGain);
    }
  }

  playManualHit(kind = 'squeeze', lane = 'center') {
    if (!this.ensureContext() || this.muted) return;
    const now = this.ctx.currentTime;
    const freqBase = lane === 'R' ? 783.99 : lane === 'L' ? 659.25 : (kind === 'squeeze' ? 698.46 : 523.25);
    this._tone(freqBase, freqBase * 1.5, 0.09, 'triangle', 0.26, now, this.sfxGain);
    this._tone(freqBase * 2, freqBase * 2.5, 0.075, 'sine', 0.16, now + 0.015, this.sfxGain);
  }

  /**
   * Level 5 (bright-eyes) Audible Eye-Spa Cues — unmistakable eyes-closed guidance!
   * 1) playEyeCloseCue(): gentle descending singing-bowl/celesta (E5 -> B4) = softly close eyes
   * 2) playEyeCloseTick(beatsLeft): subtle rising water-drop tick (G5 -> A5) on last 2 & 1 beats
   * 3) playEyeOpenCue(): sparkling ascending 4-note crystal harp arpeggio (C6-E6-G6-C7, 55ms steps) = open eyes!
   */
  playEyeCloseCue() {
    if (!this.ensureContext() || this.muted) return;
    if (this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this._tone(659.25, 656.0, 0.56, 'sine', 0.18, now, this.sfxGain, 0.025);
    this._tone(1318.51, 1318.51, 0.30, 'sine', 0.045, now, this.sfxGain, 0.02);
    this._tone(493.88, 490.0, 0.70, 'sine', 0.19, now + 0.11, this.sfxGain, 0.03);
    this._tone(987.77, 987.77, 0.34, 'sine', 0.04, now + 0.11, this.sfxGain, 0.025);
  }

  playEyeCloseTick(beatsLeft = 2) {
    if (!this.ensureContext() || this.muted) return;
    if (this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const freq = beatsLeft <= 1 ? 880.0 : 783.99; // A5 on final beat, G5 on penultimate beat
    this._tone(freq, freq * 1.008, 0.28, 'sine', 0.15, now, this.sfxGain, 0.008);
    this._tone(freq * 2, freq * 2, 0.14, 'sine', 0.045, now, this.sfxGain, 0.005);
  }

  playEyeOpenCue() {
    if (!this.ensureContext() || this.muted) return;
    if (this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    // Bright, unmistakable ascending 4-note crystal harp / wind-chime arpeggio (C6 -> E6 -> G6 -> C7)
    const notes = [1046.5, 1318.51, 1567.98, 2093.0];
    notes.forEach((f, idx) => {
      const t0 = now + idx * 0.055;
      const dur = idx === notes.length - 1 ? 0.72 : 0.44;
      this._tone(f, f, dur, 'sine', 0.24, t0, this.sfxGain, 0.004);
      this._tone(f, f, dur * 0.78, 'triangle', 0.10, t0, this.sfxGain, 0.004);
      if (f * 2 <= 5800) {
        this._tone(f * 2, f * 2, dur * 0.42, 'sine', 0.075, t0, this.sfxGain, 0.003);
      }
    });
  }

  playVictoryFanfare() {
    if (!this.ensureContext() || this.muted) return;
    const now = this.ctx.currentTime;
    if (this.christmasMode) {
      const jingleEnd = [
        [783.99, 0.00], [1046.5, 0.13], [880.0, 0.26], [987.77, 0.39], [783.99, 0.52],
        [1046.5, 0.72], [1318.5, 0.72], [1567.98, 0.72]
      ];
      jingleEnd.forEach(([f, dt]) => {
        this._tone(f, f, 0.44, 'triangle', 0.21, now + dt, this.sfxGain);
        this._tone(f * 2, f * 2, 0.30, 'sine', 0.09, now + dt, this.sfxGain);
      });
      this._playSleighBell(0.24, now);
      setTimeout(() => this._playSleighBell(0.16, this.ctx?.currentTime || 0), 240);
      return;
    }
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
    notes.forEach((f, idx) => {
      const t0 = now + idx * 0.07;
      this._tone(f, f, 0.44, 'triangle', 0.22, t0, this.sfxGain);
      this._tone(f * 2, f * 2, 0.28, 'sine', 0.09, t0, this.sfxGain);
    });
  }

  // ==================== LOW-LEVEL WEB AUDIO PRIMITIVES ====================

  _playSleighBell(amp = 0.08, audioTime = null) {
    if (!this.ctx || !this.noiseBuffer || this.muted) return;
    const now = audioTime ?? this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp1 = this.ctx.createBiquadFilter();
    bp1.type = 'bandpass';
    bp1.frequency.value = 5400;
    bp1.Q.value = 7.5;
    const bp2 = this.ctx.createBiquadFilter();
    bp2.type = 'bandpass';
    bp2.frequency.value = 8600;
    bp2.Q.value = 9.0;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(amp, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
    src.connect(bp1);
    src.connect(bp2);
    bp1.connect(g);
    bp2.connect(g);
    g.connect(this.musicGain);
    src.start(now);
    src.stop(now + 0.15);
  }

  _playWarmChordPad(freqs, durSec, amp, { soft = false, timbre = 'epiano', audioTime = null } = {}) {
    if (!this.ctx || this.muted) return;
    const now = audioTime ?? this.ctx.currentTime;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(soft ? 1250 : timbre === 'synthwave' ? 2200 : 1750, now);
    flt.frequency.exponentialRampToValueAtTime(soft ? 460 : 680, now + durSec);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(amp, now + (soft ? 0.16 : 0.045));
    g.gain.exponentialRampToValueAtTime(0.001, now + durSec);
    flt.connect(g);
    g.connect(this.musicGain);

    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = soft ? 'sine' : timbre === 'strings' ? 'sawtooth' : (idx === 0 ? 'sawtooth' : 'triangle');
      osc.frequency.setValueAtTime(f, now);
      osc.connect(flt);
      osc.start(now);
      osc.stop(now + durSec + 0.04);
    });
  }

  _playPluckBass(freq, durSec, amp, audioTime = null) {
    if (!this.ctx || this.muted) return;
    const now = audioTime ?? this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const flt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(920, now);
    flt.frequency.exponentialRampToValueAtTime(210, now + durSec);
    g.gain.setValueAtTime(amp, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + durSec);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + durSec + 0.02);
  }

  _playCountdownPip(accent = false, audioTime = null) {
    if (!this.ensureContext() || this.muted) return;
    const now = audioTime ?? this.ctx.currentTime;
    const f = accent ? 1046.5 : 659.25;
    this._tone(f, f * 1.03, accent ? 0.16 : 0.095, 'triangle', accent ? 0.30 : 0.21, now, this.sfxGain);
  }

  _playKick(amp = 0.65, audioTime = null) {
    if (!this.ctx || this.muted) return;
    const now = audioTime ?? this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(148, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
    g.gain.setValueAtTime(amp, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  _playHat(amp = 0.12, durSec = 0.035, audioTime = null) {
    if (!this.ctx || !this.noiseBuffer || this.muted) return;
    const now = audioTime ?? this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6800;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(amp, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + durSec);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.musicGain);
    src.start(now);
    src.stop(now + durSec + 0.01);
  }

  _playClap(amp = 0.24, audioTime = null) {
    if (!this.ctx || !this.noiseBuffer || this.muted) return;
    const now = audioTime ?? this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1850;
    bp.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(amp, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.musicGain);
    src.start(now);
    src.stop(now + 0.11);
  }

  _playSubPulse(freq, durSec, amp, audioTime = null) {
    if (!this.ctx || this.muted) return;
    const now = audioTime ?? this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(amp, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + durSec);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + durSec + 0.02);
  }

  _tone(f0, f1, durSec, type, amp, t0, dest, attackSec = 0) {
    if (!this.ctx || this.muted) return;
    if (attackSec > 0) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f0, t0);
      if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + durSec);
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(amp, t0 + attackSec);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + durSec);
      osc.connect(g);
      g.connect(dest);
      osc.start(t0);
      osc.stop(t0 + durSec + 0.02);
      return;
    }
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t0);
    if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + durSec);
    g.gain.setValueAtTime(amp, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + durSec);
    osc.connect(g);
    g.connect(dest);
    osc.start(t0);
    osc.stop(t0 + durSec + 0.02);
  }

  getSpectrumBars(timeSec, liveBpm, isPlaying, isSqueeze, mood = 'warmup') {
    const count = 28;
    const bars = this.freqSmooth;
    let hasReal = false;
    if (this.analyser && this.freqData && !this.muted && this.ctx && this.ctx.state === 'running') {
      this.analyser.getByteFrequencyData(this.freqData);
      let sum = 0;
      for (let i = 0; i < 20; i++) sum += this.freqData[i];
      hasReal = sum > 40;
    }
    if (hasReal) {
      for (let i = 0; i < count; i++) {
        const bin = Math.min(this.freqData.length - 1, Math.floor((i / count) * (this.freqData.length * 0.65)));
        const norm = this.freqData[bin] / 255;
        bars[i] = bars[i] * 0.56 + norm * 0.44;
      }
      return bars;
    }
    const beatPhase = (timeSec * (liveBpm / 60)) % 1;
    const kickPulse = Math.pow(1 - beatPhase, 2.2);
    const energy = mood === 'bridge' ? 0.36 : mood === 'overdrive' || mood === 'finale' ? 1.12 : isSqueeze ? 0.88 : 0.45;
    for (let i = 0; i < count; i++) {
      const u = i / (count - 1);
      const wave = Math.abs(Math.sin(timeSec * 3.8 + i * 0.42)) * 0.45 + Math.abs(Math.cos(timeSec * 5.2 - i * 0.25)) * 0.3;
      const lowBoost = Math.max(0, 1 - u * 1.35) * kickPulse * (isSqueeze ? 0.72 : 0.38);
      const val = Math.max(0.08, Math.min(1, (0.14 + wave * 0.48 + lowBoost) * energy));
      bars[i] = bars[i] * 0.4 + val * 0.6;
    }
    return bars;
  }
}

/**
 * FLEX / BEAT ARCADE · Main Application Orchestrator (v13 — Lean High-Retention Alpine Ski Christmas Edition)
 * - Pure Hands-Free Visual Follow (ZERO manual crit score counters or keyboard clicking pressure!)
 * - Default 🎄 Alpine Warm-Winter Christmas Ski Theme + Instant 🎄/⚡ Topbar Toggle
 * - 3-Tier Ergonomic Relaxation Intensity (🌿 轻柔唤醒 / 🔥 深度舒展 / ⚡ 彻底松绑 + Physiological Safety Tiers)
 * - Ultra-Lean 3-Button High-Retention Victory Flow: 🔥 加强一档 | ▶ 下一动作 | ↺ 再来一局
 * - 0ms Instant Boss-Key Dashboard (圣诞大促流量洪峰 & 平安夜封网值班大屏 / Classic CoreMesh)
 */

import {
  ARCADE_LEVELS,
  DURATION_OPTIONS,
  DIFFICULTY_OPTIONS,
  EYE_TRACK_COPY,
  buildLevelTimeline,
  getDurationMeta,
  getDifficultyMeta
} from './levels.js?v=23';
import { getSongForLevel } from './songs.js?v=23';
import { ArcadeAudioEngine } from './audio.js?v=23';
import { MascotSpringRig } from './mascots.js?v=23';
import { HaloRingFX, ArcadeEngine } from './engine.js?v=23';
import { HighwayRenderer } from './highway.js?v=23';

const $ = (id) => document.getElementById(id);

function formatMMSS(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function boot() {
  let christmasMode = true; // Always default to 🎄 Alpine Christmas Ski Theme on page load!
  let activeLevelIdx = 0; // Default Level 1 = 🍬 饭后控糖·双脚发电局!
  let activeDurationMin = 1;
  let activeDifficulty = 1; // 1 = 🌿 轻柔唤醒 | 2 = 🔥 深度舒展 | 3 = ⚡ 彻底松绑
  let activeSeed = 0x2026;
  let bossActive = false;
  let bossTimer = 0;

  const audio = new ArcadeAudioEngine();
  audio.setChristmasMode(christmasMode);
  const haloFX = new HaloRingFX($('haloCanvas'));
  const highway = new HighwayRenderer($('highwayCanvas'));
  const mascotRig = new MascotSpringRig($('mascotStage'));

  const ui = {
    phoneStage: $('phoneStage'),
    stageBadge: $('stageBadge'),
    stageBadgeBtn: $('stageBadgeBtn'),
    hudMeta: $('hudMeta'),
    themeToggleBtn: $('themeToggleBtn'),
    themeToggleIcon: $('themeToggleIcon'),
    muteBtn: $('muteBtn'),
    bossKeyBtn: $('bossKeyBtn'),
    masterProgressFill: $('masterProgressFill'),
    masterProgressSleigh: $('masterProgressSleigh'),
    masterProgressTree: $('masterProgressTree'),
    beatMeterStrip: $('beatMeterStrip'),
    beatMeterSong: $('beatMeterSong'),
    beatMeterDots: $('beatMeterDots'),
    sideCueLeft: $('sideCueLeft'),
    sideCueRight: $('sideCueRight'),
    leftArrow: $('leftArrow'),
    leftWord: $('leftWord'),
    leftSub: $('leftSub'),
    rightArrow: $('rightArrow'),
    rightWord: $('rightWord'),
    rightSub: $('rightSub'),
    bottomCuePill: $('bottomCuePill'),
    bottomCueText: $('bottomCueText'),
    bottomCueCountdown: $('bottomCueCountdown'),
    levelGoalMini: $('levelGoalMini'),

    introOverlay: $('introOverlay'),
    introKicker: $('introKicker'),
    introTitle: $('introTitle'),
    introMantra: $('introMantra'),
    introDurationRow: $('introDurationRow'),
    introDiffRow: $('introDiffRow'),
    introActPreview: $('introActPreview'),
    introRerollBtn: $('introRerollBtn'),
    introTip: $('introTip'),
    startPlayBtn: $('startPlayBtn'),
    introPickLevelBtn: $('introPickLevelBtn'),

    railDurationRow: $('railDurationRow'),
    railDiffRow: $('railDiffRow'),
    railActPreview: $('railActPreview'),
    railRerollBtn: $('railRerollBtn'),
    railClearedPill: $('railClearedPill'),

    sheetDurationRow: $('sheetDurationRow'),
    sheetDiffRow: $('sheetDiffRow'),
    sheetActPreview: $('sheetActPreview'),
    sheetRerollBtn: $('sheetRerollBtn'),

    dualTapZones: $('dualTapZones'),
    tapZoneL: $('tapZoneL'),
    tapZoneR: $('tapZoneR'),

    victoryOverlay: $('victoryOverlay'),
    vHeroCombo: $('vHeroCombo'),
    vHeroBadge: $('vHeroBadge'),
    victoryHeadline: $('victoryHeadline'),
    victoryLeanSub: $('victoryLeanSub'),
    levelUpBtn: $('levelUpBtn'),
    nextLevelBtn: $('nextLevelBtn'),
    replayBtn: $('replayBtn'),

    levelSheet: $('levelSheet'),
    sheetBackdrop: $('sheetBackdrop'),
    closeSheetBtn: $('closeSheetBtn'),
    levelDrawerBtn: $('levelDrawerBtn'),
    mobileLevelGrid: $('mobileLevelGrid'),
    stageToast: $('stageToast'),

    desktopLevelList: $('desktopLevelList'),

    bossOverlay: $('bossOverlay'),
    bossExitBtn: $('bossExitBtn'),
    bossTitleText: $('bossTitleText'),
    bossEnvTag: $('bossEnvTag'),
    bossClock: $('bossClock'),
    bkLbl1: $('bkLbl1'),
    bkAvail: $('bkAvail'),
    bkSub1: $('bkSub1'),
    bkLbl2: $('bkLbl2'),
    bkLatency: $('bkLatency'),
    bkSub2: $('bkSub2'),
    bkLbl3: $('bkLbl3'),
    bkQps: $('bkQps'),
    bkSub3: $('bkSub3'),
    bkLbl4: $('bkLbl4'),
    bkSub4: $('bkSub4'),
    bossTableHead: $('bossTableHead'),
    bossTableBody: $('bossTableBody'),
    bossLogHead: $('bossLogHead'),
    bossLogStream: $('bossLogStream')
  };

  const engine = new ArcadeEngine({
    audio,
    haloFX,
    highway,
    mascotRig,
    onHudUpdate: (snap) => syncStageUI(snap),
    onComplete: (report) => showVictoryModal(report)
  });
  engine.setChristmasMode(christmasMode);

  const formatSeedHex = (n) => `#${(Number(n) >>> 0).toString(16).toUpperCase().slice(0, 4).padStart(4, '0')}`;
  const rollSeed = () => Math.floor(0x1000 + Math.random() * 0xefff);

  const CLASSIC_MANTRAS = {
    'sugar-foot': '看屏跟霓虹节拍 · L/R 双脚发电压血糖',
    'stress-fist': '看屏跟霓虹节拍 · 捏爆紧急需求解压',
    'shoulder-melt': '看屏跟霓虹节拍 · 耸肩蓄压瞬间沉肩 + 左右拉斜方肌',
    'neck-stretch': '科学三平面护颈 · 60°平转 + 45°拉提肩胛肌 + 后颈放松',
    'turtle-neck': '看屏跟霓虹节拍 · 二阶收颈秒变天鹅颈',
    'angel-wings': '看屏跟霓虹节拍 · 三连脉冲振翼开肩背',
    'bright-eyes': '看屏追星转眼 · 闭眼听清脆铃音睁眼',
    'kegel-arcade': '看屏跟霓虹节拍 · 吐气上提吸气松，完成核心三阶隐形修炼'
  };
  const XMAS_MANTRAS = {
    'sugar-foot': '看屏跟圣诞驯鹿 · L/R 双脚发电压血糖',
    'stress-fist': '看屏跟圣诞驯鹿 · 捏爆节前需求解压',
    'shoulder-melt': '看屏跟圣诞驯鹿 · 耸肩蓄压瞬间沉肩 + 左右拉斜方肌',
    'neck-stretch': '科学三平面护颈 · 60°平转 + 45°拉提肩胛肌 + 后颈放松',
    'turtle-neck': '看屏跟圣诞驯鹿 · 二阶收颈秒变天鹅颈',
    'angel-wings': '看屏跟圣诞驯鹿 · 三连脉冲振翼开肩背',
    'bright-eyes': '看屏追星转眼 · 闭眼听清脆铃音睁眼',
    'kegel-arcade': '看屏跟圣诞驯鹿 · 吐气上提吸气松，解锁圣诞核心压轴彩蛋'
  };

  function syncThemeCopy(level) {
    if (!level) return;
    if (ui.introMantra) {
      ui.introMantra.textContent = christmasMode
        ? (XMAS_MANTRAS[level.id] || '看屏跟圣诞驯鹿 · 解放双手工位跟练')
        : (CLASSIC_MANTRAS[level.id] || '看屏跟霓虹节拍 · 解放双手工位跟练');
    }
    if (ui.introTip) {
      ui.introTip.textContent = christmasMode
        ? '解放双手纯看屏跟练 · 随时按 B 键 0ms 开启平安夜封网值班大屏'
        : '解放双手纯看屏跟练 · 随时按 B 键 0ms 开启核心监控值班大屏';
    }
    const cheatRows = document.querySelectorAll('.rail-cheatsheet .cheat-row');
    if (cheatRows.length >= 3) {
      const sp0 = cheatRows[0].querySelectorAll('span');
      if (sp0[0]) sp0[0].innerHTML = christmasMode ? '🙌 <strong>解放双手</strong>' : '🙌 <strong>解放双手</strong>';
      if (sp0[1]) sp0[1].textContent = christmasMode ? '· 纯看屏幕跟圣诞驯鹿节奏发力' : '· 纯看屏幕跟霓虹节拍精准发力';
      const sp1 = cheatRows[1].querySelectorAll('span');
      if (sp1[1]) sp1[1].textContent = christmasMode ? '· 0ms 瞬切「平安夜封网值班大屏」' : '· 0ms 瞬切「核心监控值班大屏」';
    }
  }

  // ==================== CHRISTMAS THEME SWITCHER (🎄 / ⚡) ====================
  function applyChristmasTheme(on) {
    christmasMode = Boolean(on);
    document.body.classList.toggle('theme-xmas', christmasMode);
    document.body.classList.toggle('theme-classic', !christmasMode);
    ui.themeToggleBtn.classList.toggle('active-xmas', christmasMode);
    ui.themeToggleIcon.textContent = christmasMode ? '🎄' : '⚡';
    ui.themeToggleBtn.title = christmasMode
      ? '当前：🎄 高山圣诞滑雪主题（点击切回 ⚡ 原版赛博皮肤）'
      : '当前：⚡ 原版赛博主题（点击开启 🎄 高山圣诞滑雪皮肤）';

    const diamond = ui.stageBadgeBtn.querySelector('.stage-diamond');
    if (diamond) diamond.textContent = christmasMode ? '🎄' : '◆';
    const railEyebrow = document.querySelector('.rail-eyebrow');
    if (railEyebrow) railEyebrow.textContent = christmasMode ? 'FLEX / BEAT · WARM-WINTER XMAS' : 'FLEX / BEAT · 7 MAIN + 1 SECRET';

    engine.setChristmasMode(christmasMode);
    seedBossDashboard();
    syncThemeCopy(engine.level);
    if (engine.level) {
      if (engine.mode === 'complete') {
        const victoryState = engine.mascotRig?.type ? {
          mode: 'complete',
          progress: 1,
          masterProgress: 1,
          mood: 'finale',
          isSqueeze: false,
          isFast: false,
          isSlow: false,
          isComplete: true,
          christmasMode
        } : null;
        if (victoryState) engine.mascotRig.update(0.016, victoryState);
      }
      engine.forceRedraw();
    }
  }

  // ==================== DURATION & DIFFICULTY SWITCHERS ====================
  function renderSelectorRows() {
    [ui.introDurationRow, ui.railDurationRow, ui.sheetDurationRow].forEach((box) => {
      if (!box) return;
      box.innerHTML = '';
      DURATION_OPTIONS.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `dur-pill${opt.min === activeDurationMin ? ' active' : ''}`;
        btn.dataset.dur = String(opt.min);
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(opt.min === activeDurationMin));
        btn.textContent = `${opt.icon} ${opt.label}`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectDuration(opt.min);
        });
        box.appendChild(btn);
      });
    });

    [ui.introDiffRow, ui.railDiffRow, ui.sheetDiffRow].forEach((box) => {
      if (!box) return;
      box.innerHTML = '';
      DIFFICULTY_OPTIONS.forEach((diff) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `diff-pill${diff.level === activeDifficulty ? ' active' : ''}`;
        btn.dataset.diff = String(diff.level);
        btn.title = diff.desc;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(diff.level === activeDifficulty));
        btn.textContent = `${diff.stars} ${diff.label}`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectDifficulty(diff.level);
        });
        box.appendChild(btn);
      });
    });
  }

  function updateActAndSeedPreview(level) {
    const tl = engine.timeline || buildLevelTimeline(level, activeDurationMin, { difficulty: activeDifficulty, seed: activeSeed });
    const dMeta = getDurationMeta(activeDurationMin);
    const diffMeta = getDifficultyMeta(activeDifficulty);
    const seeded = activeDifficulty >= 2;
    const seedHex = formatSeedHex(activeSeed);

    const fullLine = seeded
      ? `${dMeta.icon} ${diffMeta.stars} 新松解谱 ${seedHex} · ${tl.acts.length} 幕 · ${Math.round(tl.totalDuration)}s · ${tl.maxCombo} 连击`
      : `${dMeta.icon} ${tl.shortActPreview} · ${tl.maxCombo} 连击`;
    const compactLine = seeded
      ? `${diffMeta.stars} 智能编排 ${seedHex} · ${tl.acts.length} 幕`
      : tl.actSummary;

    if (ui.introActPreview) ui.introActPreview.textContent = fullLine;
    if (ui.railActPreview) ui.railActPreview.textContent = compactLine;
    if (ui.sheetActPreview) ui.sheetActPreview.textContent = fullLine;

    [ui.introRerollBtn, ui.railRerollBtn, ui.sheetRerollBtn].forEach((btn) => {
      if (!btn) return;
      btn.hidden = !seeded;
      btn.textContent = `🎲 ${seedHex}`;
    });
  }

  function selectDuration(durationMin) {
    const nextMin = Number(durationMin) === 2 ? 2 : Number(durationMin) === 3 ? 3 : 1;
    if (nextMin === activeDurationMin) return;
    activeDurationMin = nextMin;
    renderSelectorRows();
    selectLevel(activeLevelIdx, { autoStart: engine.mode === 'playing', durationMin: activeDurationMin, difficulty: activeDifficulty, seed: activeSeed });
  }

  function selectDifficulty(diffLevel, { customSeed = null } = {}) {
    const nextDiff = Number(diffLevel) === 3 ? 3 : Number(diffLevel) === 2 ? 2 : 1;
    activeDifficulty = nextDiff;
    if (nextDiff >= 2) {
      activeSeed = customSeed || rollSeed();
    }
    renderSelectorRows();
    selectLevel(activeLevelIdx, { autoStart: engine.mode === 'playing', durationMin: activeDurationMin, difficulty: activeDifficulty, seed: activeSeed });
  }

  function rerollSeed() {
    activeSeed = rollSeed();
    selectLevel(activeLevelIdx, { autoStart: engine.mode === 'playing', durationMin: activeDurationMin, difficulty: activeDifficulty, seed: activeSeed });
  }

  // ==================== SESSION ONLY TOAST & 7+1 SECRET LAUNCHER LISTS ====================
  let _stageToastTimer = null;
  function showStageToast(msg, durationMs = 3200) {
    if (!ui.stageToast) return;
    ui.stageToast.textContent = msg;
    ui.stageToast.classList.add('visible');
    ui.stageToast.setAttribute('aria-hidden', 'false');
    clearTimeout(_stageToastTimer);
    _stageToastTimer = setTimeout(() => {
      ui.stageToast.classList.remove('visible');
      ui.stageToast.setAttribute('aria-hidden', 'true');
    }, durationMs);
  }

  function renderLevelLists() {
    engine.setAllLevels(ARCADE_LEVELS);
    const clearedMap = engine.progress?.cleared || {};
    const secretStatus = engine.getSecretUnlockStatus(ARCADE_LEVELS);

    if (ui.railClearedPill) {
      ui.railClearedPill.textContent = secretStatus.unlocked
        ? `${secretStatus.clearedMainLevels}/${secretStatus.mainCount} · 🎁已解锁`
        : `已通 ${secretStatus.clearedMainLevels} / ${secretStatus.mainCount}`;
    }
    if (ui.introPickLevelBtn) {
      ui.introPickLevelBtn.textContent = secretStatus.unlocked
        ? `${ARCADE_LEVELS.length} 大关卡`
        : `${secretStatus.mainCount} 大关卡`;
    }

    const renderInto = (target, closeOnClick) => {
      target.innerHTML = '';
      ARCADE_LEVELS.forEach((lvl, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.levelId = lvl.id;

        // Secret 8th Level — Locked State (100% ZERO SPOILERS: no emoji/name/song leak!)
        if (lvl.secret && !secretStatus.unlocked) {
          btn.className = 'lvl-card is-locked';
          btn.dataset.locked = '1';
          btn.setAttribute('aria-label', '神秘圣诞隐藏局，完成前 7 关全部 3 档放松强度后解锁');
          btn.innerHTML = `
            <div class="lvl-emoji is-locked-emoji">🎁</div>
            <div class="lvl-body">
              <div class="lvl-top">
                <span class="lvl-name">${lvl.index}. 神秘圣诞隐藏局 · ???</span>
                <span class="lvl-bpm is-locked-badge">🔒 隐藏彩蛋</span>
              </div>
              <div class="lvl-goal">
                <span class="lvl-song-tag is-locked-sub">🔒 全通前 7 关全 3 档解锁 · ${secretStatus.clearedSlots} / ${secretStatus.totalSlots}</span>
              </div>
            </div>`;
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            btn.classList.remove('is-shake');
            void btn.offsetWidth;
            btn.classList.add('is-shake');
            clearTimeout(btn._shakeTimer);
            btn._shakeTimer = setTimeout(() => btn.classList.remove('is-shake'), 460);
            showStageToast(`🔒 完成前 7 关全部 3 档放松强度即可解锁神秘彩蛋（当前 ${secretStatus.clearedSlots} / ${secretStatus.totalSlots}）`);
          });
          target.appendChild(btn);
          return;
        }

        // Normal Main Levels (1..7) OR Unlocked Secret Level (8)
        const done = clearedMap[lvl.id];
        const clearedDiffs = Array.from(new Set((Array.isArray(done?.diffs) ? done.diffs : []).map(Number).filter((d) => d === 1 || d === 2 || d === 3))).sort();
        const diffIcons = DIFFICULTY_OPTIONS
          .filter((d) => clearedDiffs.includes(d.level))
          .map((d) => d.stars)
          .join('');
        const all3Cleared = clearedDiffs.length >= 3;
        const diffBadgeHtml = diffIcons
          ? `<span class="lvl-diff-mini${all3Cleared ? ' is-mastered' : ''}">${diffIcons}${all3Cleared ? ' ✓' : ''}</span>`
          : '';

        btn.className = `lvl-card${idx === activeLevelIdx ? ' active' : ''}${lvl.easterEgg ? ' is-easter-egg is-unlocked-secret' : ''}`;

        const badgeHtml = lvl.secret
          ? `<span class="lvl-bpm easter-egg">🎉 已解锁</span>`
          : `<span class="lvl-bpm">${lvl.bpm} BPM</span>`;

        const song = getSongForLevel(lvl.id);
        const songTag = `<span class="lvl-song-tag">🎵 ${song.shortTag}</span>`;

        btn.innerHTML = `
          <div class="lvl-emoji">${lvl.emoji}</div>
          <div class="lvl-body">
            <div class="lvl-top">
              <span class="lvl-name">${lvl.index}. ${lvl.name}</span>
              ${badgeHtml}
            </div>
            <div class="lvl-goal">
              ${songTag}
              ${diffBadgeHtml}
            </div>
          </div>`;

        btn.addEventListener('click', () => {
          audio.ensureContext();
          selectLevel(idx, { autoStart: engine.mode === 'playing' || closeOnClick, durationMin: activeDurationMin, difficulty: activeDifficulty, seed: activeSeed });
          if (closeOnClick) closeLevelSheet();
        });
        target.appendChild(btn);
      });
    };

    renderInto(ui.desktopLevelList, false);
    renderInto(ui.mobileLevelGrid, true);
  }

  function selectLevel(idx, { autoStart = false, durationMin = activeDurationMin, difficulty = activeDifficulty, seed = activeSeed } = {}) {
    engine.setAllLevels(ARCADE_LEVELS);
    let targetIdx = ((idx % ARCADE_LEVELS.length) + ARCADE_LEVELS.length) % ARCADE_LEVELS.length;
    if (!engine.isLevelUnlocked(ARCADE_LEVELS[targetIdx], ARCADE_LEVELS)) {
      const curOk = engine.isLevelUnlocked(ARCADE_LEVELS[activeLevelIdx], ARCADE_LEVELS);
      targetIdx = curOk ? activeLevelIdx : 0;
    }
    activeLevelIdx = targetIdx;
    activeDurationMin = Number(durationMin) === 2 ? 2 : Number(durationMin) === 3 ? 3 : 1;
    activeDifficulty = Number(difficulty) === 3 ? 3 : Number(difficulty) === 2 ? 2 : 1;
    activeSeed = Number(seed) || activeSeed;
    const level = ARCADE_LEVELS[activeLevelIdx];

    applyThemeVars(level);
    ui.victoryOverlay.classList.remove('visible');
    ui.victoryOverlay.setAttribute('aria-hidden', 'true');

    const dMeta = getDifficultyMeta(activeDifficulty);
    const seedHex = formatSeedHex(activeSeed);

    const song = getSongForLevel(level.id);
    ui.introKicker.textContent = `🎵 ${song.titleEn} · ${song.timeSigLabel} · ${level.bpm} BPM · ${dMeta.stars} ${dMeta.label}`;
    syncBeatMeterDots(level, -1);
    ui.introTitle.textContent = level.fullTitle;
    syncThemeCopy(level);
    ui.levelGoalMini.textContent = activeDifficulty >= 2
      ? `${dMeta.stars} ${dMeta.label} ${seedHex} · 解放双手看屏跟练`
      : `${dMeta.stars} ${dMeta.label} · 解放双手看屏跟练`;
    ui.dualTapZones.classList.toggle('active', level.laneMode === 'dual');

    renderSelectorRows();
    engine.loadLevel(level, { autoStart, durationMin: activeDurationMin, difficulty: activeDifficulty, seed: activeSeed });
    updateActAndSeedPreview(level);
    engine.forceRedraw();
    renderLevelLists();
  }

  function applyThemeVars(level) {
    const t = level.theme;
    const r = document.documentElement.style;
    r.setProperty('--bg-c', t.bgCenter);
    r.setProperty('--bg-m', t.bgMid);
    r.setProperty('--bg-e', t.bgEdge);
    r.setProperty('--sq-main', t.squeezeMain);
    r.setProperty('--sq-bright', t.squeezeBright);
    r.setProperty('--sq-glow', t.squeezeGlow);
    r.setProperty('--rx-main', t.relaxMain);
    r.setProperty('--rx-bright', t.relaxBright);
    r.setProperty('--rx-glow', t.relaxGlow);
    r.setProperty('--fast-main', t.fastMain);
    r.setProperty('--fast-bright', t.fastBright);
    r.setProperty('--accent', t.accent);
  }

  function deriveSideCues(level, seg, isPlaying) {
    if (!isPlaying || !seg || seg.kind === 'prep' || seg.kind === 'complete') {
      if (level.id === 'sugar-foot') return [{ arrow: '▲', txt: '左脚' }, { arrow: '▲', txt: '右脚' }];
      if (level.id === 'stress-fist') return [{ arrow: '✊', txt: '蓄力' }, { arrow: '💢', txt: '待发' }];
      if (level.id === 'shoulder-melt') return [{ arrow: '▲', txt: '耸肩' }, { arrow: '▲', txt: '松颈' }];
      if (level.id === 'neck-stretch') return [{ arrow: '←', txt: '60°转' }, { arrow: '↙', txt: '45°拉' }];
      if (level.id === 'turtle-neck') return [{ arrow: '◀', txt: '呼气' }, { arrow: '◀', txt: '收颈' }];
      if (level.id === 'angel-wings') return [{ arrow: '▲', txt: '沉肩' }, { arrow: '▲', txt: '展翼' }];
      if (level.id === 'bright-eyes') return [{ arrow: '▼', txt: '闭目' }, { arrow: '▼', txt: '润眼' }];
      return [{ arrow: '▲', txt: '吐气' }, { arrow: '▲', txt: '上提' }];
    }
    const isRx = seg.kind === 'relax';
    const isHalf = seg.kind === 'half';
    const isMirror = snapMirrorActive();
    if (seg.mood === 'bridge') {
      return isRx ? [{ arrow: '🌊', txt: '慢呼' }, { arrow: '🌊', txt: '回血' }] : [{ arrow: '🌊', txt: '深吸' }, { arrow: '🌊', txt: '充电' }];
    }
    if (level.id === 'sugar-foot') {
      if (seg.lane === 'L') return [isRx ? { arrow: '▼', txt: '滑行' } : { arrow: isMirror ? '⇄' : '▲', txt: '左脚' }, { arrow: '·', txt: '待命' }];
      if (seg.lane === 'R') return [{ arrow: '·', txt: '待命' }, isRx ? { arrow: '▼', txt: '滑行' } : { arrow: isMirror ? '⇄' : '▲', txt: '右脚' }];
      if (seg.lane === 'both') return isRx ? [{ arrow: '▼', txt: '滑行' }, { arrow: '▼', txt: '放松' }] : [{ arrow: isMirror ? '⇄' : '▲', txt: '双踩' }, { arrow: isMirror ? '⇄' : '▲', txt: '满电' }];
    }
    if (level.id === 'stress-fist') {
      return isRx ? [{ arrow: '▼', txt: '吐气' }, { arrow: '▼', txt: '松手' }] : [{ arrow: '▲', txt: '呼气' }, { arrow: '💥', txt: seg.isRapid ? '狂捏' : '握拳' }];
    }
    if (level.id === 'shoulder-melt') {
      if (isRx) return [{ arrow: '▼', txt: '沉肩' }, { arrow: '▼', txt: '融化' }];
      if (seg.lane === 'L') return [isMirror ? { arrow: '⇄', txt: '左倾' } : { arrow: '↙', txt: '左倾' }, { arrow: '·', txt: '拉右肩' }];
      if (seg.lane === 'R') return [{ arrow: '·', txt: '拉左肩' }, isMirror ? { arrow: '⇄', txt: '右倾' } : { arrow: '↘', txt: '右倾' }];
      return [isMirror ? { arrow: '⇄', txt: '双肩' } : { arrow: '▲', txt: '双肩' }, isMirror ? { arrow: '⇄', txt: '耸提' } : { arrow: '▲', txt: '耸提' }];
    }
    if (level.id === 'neck-stretch') {
      const pose = seg.neckPose || '';
      if (seg.mood === 'bridge') {
        return isRx ? [{ arrow: '▲', txt: '回正' }, { arrow: '▲', txt: '慢吸气' }] : [{ arrow: '▼', txt: '轻低头' }, { arrow: '·', txt: '拉后颈' }];
      }
      if (isRx) return [{ arrow: '▲', txt: '回正' }, { arrow: '▲', txt: '慢吸气' }];
      if (pose === 'turn' && seg.lane === 'L') return [{ arrow: '←', txt: '左转' }, { arrow: '·', txt: '拉右颈' }];
      if (pose === 'turn' && seg.lane === 'R') return [{ arrow: '·', txt: '拉左颈' }, { arrow: '→', txt: '右转' }];
      if (pose === 'diag45' && seg.lane === 'L') return [{ arrow: '↙', txt: '左前45°' }, { arrow: '·', txt: '提肩胛' }];
      if (pose === 'diag45' && seg.lane === 'R') return [{ arrow: '·', txt: '提肩胛' }, { arrow: '↘', txt: '右前45°' }];
      return [{ arrow: '▼', txt: '轻低头' }, { arrow: '·', txt: '拉后颈' }];
    }
    if (level.id === 'turtle-neck') {
      return isRx
        ? [{ arrow: '▶', txt: '吸气' }, { arrow: '▶', txt: '舒展' }]
        : isHalf
          ? [{ arrow: '◀', txt: '轻呼' }, { arrow: '◀', txt: '微收' }]
          : [{ arrow: '◀', txt: '稳住' }, { arrow: '◀', txt: '深收' }];
    }
    if (level.id === 'angel-wings') {
      return isRx ? [{ arrow: '▼', txt: '吸气' }, { arrow: '▼', txt: '展翅' }] : [{ arrow: '▲', txt: '呼气' }, { arrow: '▲', txt: seg.isRapid ? '振翼' : '夹背' }];
    }
    if (level.id === 'bright-eyes') {
      if (seg.eyeTrack && EYE_TRACK_COPY[seg.eyeTrack]) {
        const m = EYE_TRACK_COPY[seg.eyeTrack];
        return [{ arrow: m.leftArrow, txt: m.leftWord }, { arrow: m.rightArrow, txt: m.rightWord }];
      }
      if (isRx) return [{ arrow: '▲', txt: '远眺' }, { arrow: '▲', txt: '星光' }];
      if ((seg.kind === 'squeeze' || seg.kind === 'half') && (seg.durBeats || 0) >= 3) {
        return [{ arrow: '🔔', txt: '闭眼' }, { arrow: '👂', txt: '听铃' }];
      }
      return [{ arrow: '▼', txt: '轻眨' }, { arrow: '✨', txt: '润眼' }];
    }
    return isRx ? [{ arrow: '▼', txt: '吸气' }, { arrow: '▼', txt: '放松' }] : [{ arrow: '▲', txt: '吐气' }, { arrow: '▲', txt: '上提' }];
  }

  let _beatMeterLevelId = '';
  let _beatDotEls = [];

  function syncBeatMeterDots(level, activeBeatInBar = -1) {
    if (!ui.beatMeterDots || !ui.beatMeterSong || !level) return;
    const song = getSongForLevel(level.id);
    const bpb = song.beatsPerBar || 4;
    const meterLabel = christmasMode
      ? `🎵 ${song.titleEn} · ${song.timeSigLabel}`
      : `⚡ ${song.titleEn} · ${song.timeSigLabel}`;
    if (_beatMeterLevelId !== `${level.id}_${bpb}_${christmasMode}`) {
      _beatMeterLevelId = `${level.id}_${bpb}_${christmasMode}`;
      ui.beatMeterDots.innerHTML = '';
      _beatDotEls = [];
      for (let i = 0; i < bpb; i++) {
        const dot = document.createElement('span');
        dot.className = `beat-dot${i === 0 ? ' is-downbeat' : ''}`;
        ui.beatMeterDots.appendChild(dot);
        _beatDotEls.push(dot);
      }
    }
    if (ui.beatMeterSong.textContent !== meterLabel) {
      ui.beatMeterSong.textContent = meterLabel;
    }
    _beatDotEls.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === activeBeatInBar);
    });
  }

  function snapMirrorActive() {
    return engine.activeEvent?.id === 'mirror';
  }

  function syncStageUI(snap) {
    const { mode, level, elapsed, seg, combo, timeline } = snap;
    const activeDot = mode === 'playing' ? snap.beatInBar : -1;
    syncBeatMeterDots(level, activeDot);
    const isReady = mode === 'ready';
    const isComplete = mode === 'complete';
    const isPlaying = mode === 'playing';

    ui.introOverlay.classList.toggle('hidden', !isReady);

    const dMeta = getDurationMeta(activeDurationMin);
    const diffMeta = getDifficultyMeta(activeDifficulty);

    // .stage-diamond already renders 🎄 (Xmas) or ◆ (Classic)
    const stageText = isReady
      ? level.name.split('·')[0]
      : isComplete
        ? '全幕通关'
        : seg?.stage === 'prep'
          ? '预备 | 节拍启动'
          : seg?.actName || '一幕 · 节拍唤醒';
    if (ui.stageBadge.textContent !== stageText) ui.stageBadge.textContent = stageText;

    const remTotal = isPlaying ? Math.max(0, timeline.totalDuration - elapsed) : timeline.totalDuration;
    const evTag = snap.activeEvent ? ` · ${snap.activeEvent.icon}` : '';
    const groupStr = isReady
      ? `${activeDurationMin}min · ${diffMeta.stars}${diffMeta.shortLabel}`
      : isComplete
        ? `${timeline.acts.length}幕全通 · ${level.bpm}拍`
        : `第 ${Math.max(1, seg?.actIdx || 1)}/${timeline.acts.length} 幕 · ${formatMMSS(remTotal)}${evTag}`;
    if (ui.hudMeta.textContent !== groupStr) ui.hudMeta.textContent = groupStr;

    const progPct = isPlaying
      ? Math.max(0, Math.min(100, (elapsed / Math.max(1, timeline.totalDuration)) * 100))
      : isComplete ? 100 : 0;
    ui.masterProgressFill.style.width = `${progPct.toFixed(2)}%`;
    if (ui.masterProgressSleigh) {
      ui.masterProgressSleigh.style.left = `calc(${progPct.toFixed(2)}%)`;
      ui.masterProgressSleigh.classList.toggle('is-hidden', christmasMode === false && progPct < 99 && progPct < 1);
      ui.masterProgressSleigh.textContent = christmasMode ? '🛷' : '⚡';
    }
    if (ui.masterProgressTree) {
      ui.masterProgressTree.textContent = isComplete ? (christmasMode ? '🌟' : '✨') : (christmasMode ? '🎄' : '🏁');
      ui.masterProgressTree.classList.toggle('is-lit', isComplete);
    }

    const mood = seg?.mood || 'warmup';
    const isBridge = isPlaying && mood === 'bridge';
    const isOverdrive = isPlaying && (mood === 'overdrive' || mood === 'finale' || snap.activeEvent?.id === 'turbo');
    const isFast = isOverdrive || (isPlaying && (mood === 'pyramid' || Boolean(seg?.isRapid)));
    const isSlow = isPlaying && mood === 'endurance';
    const isSqueeze = isPlaying && (seg?.kind === 'squeeze' || seg?.kind === 'half');

    ui.phoneStage.classList.toggle('mood-bridge', isBridge);
    ui.phoneStage.classList.toggle('mood-overdrive', isOverdrive);
    ui.phoneStage.classList.toggle('mood-squeeze', isSqueeze && !isFast && !isBridge);
    ui.phoneStage.classList.toggle('mood-relax', !isSqueeze && !isBridge && !isOverdrive);

    const t = level.theme;
    const r = document.documentElement.style;
    if (isBridge) {
      r.setProperty('--state-color', '#6beeff');
      r.setProperty('--state-bright', '#d6fcff');
      r.setProperty('--state-glow', 'rgba(107, 238, 255, 0.38)');
    } else if (isOverdrive) {
      r.setProperty('--state-color', '#ff4f82');
      r.setProperty('--state-bright', '#ffe07d');
      r.setProperty('--state-glow', 'rgba(255, 79, 130, 0.50)');
    } else if (mood === 'pyramid') {
      r.setProperty('--state-color', '#c478ff');
      r.setProperty('--state-bright', '#f2d4ff');
      r.setProperty('--state-glow', 'rgba(196, 120, 255, 0.48)');
    } else if (isSlow || isSqueeze) {
      r.setProperty('--state-color', isSlow ? t.slowMain : t.squeezeMain);
      r.setProperty('--state-bright', isSlow ? t.slowBright : t.squeezeBright);
      r.setProperty('--state-glow', t.squeezeGlow);
    } else {
      r.setProperty('--state-color', t.relaxMain);
      r.setProperty('--state-bright', t.relaxBright);
      r.setProperty('--state-glow', t.relaxGlow);
    }

    const [lTag, rTag] = deriveSideCues(level, seg, isPlaying);
    if (ui.leftArrow.textContent !== lTag.arrow) ui.leftArrow.textContent = lTag.arrow;
    if (ui.leftWord.textContent !== lTag.txt) ui.leftWord.textContent = lTag.txt;
    const leftSubStr = level.leftSubLabel || '呼吸';
    if (ui.leftSub.textContent !== leftSubStr) ui.leftSub.textContent = leftSubStr;

    if (ui.rightArrow.textContent !== rTag.arrow) ui.rightArrow.textContent = rTag.arrow;
    if (ui.rightWord.textContent !== rTag.txt) ui.rightWord.textContent = rTag.txt;
    const rightSubStr = `连击 ${String(Math.min(999, combo)).padStart(2, '0')}`;
    if (ui.rightSub.textContent !== rightSubStr) ui.rightSub.textContent = rightSubStr;

    ui.sideCueLeft.classList.toggle('active', isSqueeze && (seg?.lane === 'L' || seg?.lane === 'both' || seg?.lane === 'center'));
    ui.sideCueRight.classList.toggle('active', isSqueeze && (seg?.lane === 'R' || seg?.lane === 'both' || seg?.lane === 'center'));

    ui.bottomCuePill.classList.toggle('mood-bridge', isBridge);
    ui.bottomCuePill.classList.toggle('mood-overdrive', isOverdrive);
    ui.bottomCuePill.classList.toggle('mood-squeeze', isSqueeze && !isFast && !isBridge);
    ui.bottomCuePill.classList.toggle('mood-fast', isFast && !isOverdrive);

    if (isReady || seg?.stage === 'prep') {
      ui.bottomCueText.textContent = seg?.cueText || '准备跟练';
      ui.bottomCueCountdown.textContent = '';
      ui.bottomCuePill.classList.remove('has-countdown');
    } else if (isComplete) {
      ui.bottomCueText.textContent = '滑行通关';
      ui.bottomCueCountdown.textContent = '';
      ui.bottomCuePill.classList.remove('has-countdown');
    } else {
      const cueStr = seg?.cueText || '保持节奏';
      if (ui.bottomCueText.textContent !== cueStr) ui.bottomCueText.textContent = cueStr;
      const liveRem = typeof seg?.remaining === 'number' && seg.remaining > 0
        ? `${Math.max(0.1, seg.remaining).toFixed(1)}s`
        : '';
      if (ui.bottomCueCountdown.textContent !== liveRem) ui.bottomCueCountdown.textContent = liveRem;
      ui.bottomCuePill.classList.toggle('has-countdown', Boolean(liveRem));
    }
  }

  /**
   * ULTRA-LEAN HIGH-RETENTION 3-BUTTON VICTORY SCREEN:
   * 1) 🔥 加强一档 (smart progression: 🌿轻柔唤醒→🔥深度舒展→⚡彻底松绑→2min/3min彻底松绑→换套新松解谱)
   * 2) ▶ 下一动作
   * 3) ↺ 再来一局 (auto-rolls fresh choreography seed when diff >= 2)
   */
  function computeNextChallenge(durationMin, diffLevel) {
    if (diffLevel === 1) {
      return { nextDiff: 2, nextDur: durationMin, label: '🔥 加强一档 · 深度舒展', isMax: false };
    }
    if (diffLevel === 2) {
      return { nextDiff: 3, nextDur: durationMin, label: '⚡ 顶配松绑 · 彻底松绑', isMax: false };
    }
    if (durationMin === 1) {
      return { nextDiff: 3, nextDur: 2, label: '⚡ 加时松绑 · 2 min 彻底松绑', isMax: false };
    }
    if (durationMin === 2) {
      return { nextDiff: 3, nextDur: 3, label: '👑 满血畅练 · 3 min 彻底松绑', isMax: false };
    }
    return { nextDiff: 3, nextDur: 3, label: '🎲 满血封神 · 换套新松解谱', isMax: true };
  }

  function showVictoryModal(report) {
    const { level, combo, durationMin = 1, durationMeta, difficultyMeta, actsCount = 3, justUnlockedSecret = false } = report;
    const dMeta = durationMeta || getDurationMeta(durationMin);
    const diffMeta = difficultyMeta || getDifficultyMeta(engine.difficulty);
    const nextChal = computeNextChallenge(Number(durationMin) || 1, Number(engine.difficulty) || 1);

    ui.vHeroCombo.textContent = String(combo);
    ui.vHeroBadge.textContent = `全连通关 · ${diffMeta.stars} ${diffMeta.label} · ${dMeta.label}`;
    ui.victoryHeadline.textContent = `${level.name.replace(/·.*$/, '')} · 滑行通关!`;
    ui.victoryLeanSub.textContent = justUnlockedSecret
      ? `${actsCount} 幕全通 · ${combo} 连击 · 🎉 全 21 项达成 · 神秘圣诞隐藏局已解锁！`
      : `${actsCount} 幕全通 · ${combo} 连击`;

    ui.levelUpBtn.textContent = nextChal.label;
    ui.levelUpBtn.classList.toggle('is-max-challenge', nextChal.isMax);

    ui.victoryOverlay.classList.add('visible');
    ui.victoryOverlay.setAttribute('aria-hidden', 'false');
    renderLevelLists();
    if (justUnlockedSecret) {
      showStageToast('🎉 已通前 7 关全 3 档（21/21）· 神秘圣诞隐藏局已解锁！', 4600);
    }
  }

  function launchEscalatedChallenge() {
    const nextChal = computeNextChallenge(Number(engine.durationMin) || activeDurationMin, Number(engine.difficulty) || activeDifficulty);
    selectLevel(activeLevelIdx, {
      autoStart: true,
      durationMin: nextChal.nextDur,
      difficulty: nextChal.nextDiff,
      seed: nextChal.nextDiff >= 2 ? rollSeed() : activeSeed
    });
  }

  function replayWithFreshSeed() {
    selectLevel(activeLevelIdx, {
      autoStart: true,
      durationMin: activeDurationMin,
      difficulty: activeDifficulty,
      seed: activeDifficulty >= 2 ? rollSeed() : activeSeed
    });
  }

  // ---- Level Sheet ----
  function openLevelSheet() {
    ui.levelSheet.classList.add('open');
    ui.levelSheet.setAttribute('aria-hidden', 'false');
  }
  function closeLevelSheet() {
    ui.levelSheet.classList.remove('open');
    ui.levelSheet.setAttribute('aria-hidden', 'true');
  }

  // ==================== 0ms INSTANT BOSS-KEY DASHBOARD ====================
  const xmasLogTemplates = [
    ['PASS', '[eve-freeze-guard] 圣诞大促封网变更锁校验通过 · 零违规写请求 (0/0 allowed)'],
    ['INFO', '[xmas-promo-gateway] 领券并发 QPS=28,640/s · P99=12.4ms · 限流令牌桶余量 54%'],
    ['PASS', '[santa-coupon-svc] 红包库存分片 0~63 实时对账无损 · 漏发率 0.0000%'],
    ['WARN', '[reindeer-dispatch-worker] 华东机房平安夜瞬时流量 +38% · 已自动扩容至 48 Pods'],
    ['PASS', '[xmas-promo-gateway] CDN 边缘缓存命中率 98.7% · 核心静态资源全绿'],
    ['INFO', '[eve-freeze-guard] 值班巡检 #129: MySQL 主从复制延迟 0.21ms (阈值 < 50ms)'],
    ['PASS', '[santa-coupon-svc] Redis 热点券模板预热命中 99.4% · RTT 0.64ms'],
    ['INFO', '[reindeer-dispatch-worker] Kafka 积压消费 lag=0 (consumer-group=eve-promo-v4)'],
    ['WARN', '[xmas-promo-gateway] 异常爬虫特征拦截 1,420 次/分 · 正常用户零感知'],
    ['PASS', '[eve-freeze-guard] 平安夜零点压测预案 Dry-Run 12/12 项全部 PASS'],
    ['INFO', '[santa-coupon-svc] 分布式幂等锁校验正常 · 重复核销拦截率 100.0%'],
    ['PASS', '[Prometheus] 64/64 核心实例存活 · JVM 堆水位 39.8% · FullGC 0次'],
    ['INFO', '[reindeer-dispatch-worker] 多活机房同步链路 RTT 1.18ms · 熔断器 CLOSED'],
    ['PASS', '[eve-freeze-guard] 圣诞大促 Holding Healthy · 值班妹子已备好热可可与护腰垫']
  ];

  const classicLogTemplates = [
    ['INFO', 'Compiler: incremental build settlement-core (342 classes, cache hit 96.4%)'],
    ['PASS', 'Unit test OrderLedgerSpec: 142/142 passed in 1.84s (coverage 91.2%)'],
    ['WARN', 'Canary pod mq-consumer-worker-5f9b: P99 tail latency spiked to 24.1ms (SLO < 25ms)'],
    ['INFO', 'K8s Deployment/mq-consumer-worker: rolling update 4/6 pods Ready (P99 11.2ms)'],
    ['PASS', 'Canary verification gate passed: error rate 0.000% < threshold 0.05%'],
    ['WARN', 'Redis shard-03 memory watermark 78.4% — scheduled online defrag in 120s'],
    ['INFO', 'Redis Cluster shard-03: cache hit ratio 99.41%, avg RTT 0.68ms'],
    ['INFO', 'Kafka partition rebalance complete (consumer-group=q4-billing-v3, lag=0)'],
    ['PASS', 'Static security scan & SBOM verification passed (0 High/Critical CVEs)'],
    ['INFO', 'Prometheus scrape cycle finished (48 targets up, JVM heap 41.2%, GC 5.8ms)'],
    ['WARN', 'gRPC pool risk-engine-rpc: transient retry 2/4096 reqs recovered via backup AZ'],
    ['PASS', 'Reconcile batch #88412 checksum verified across 12,480 ledger entries']
  ];

  const xmasRows = [
    ['xmas-promo-gateway', 'sha-xmas26a', 4.1, '2.8ms', 'HEALTHY', 'ok'],
    ['santa-coupon-svc', 'sha-santa91', 9.4, '5.2ms', 'HEALTHY', 'ok'],
    ['reindeer-dispatch-worker', 'sha-rudlp08', 11.7, '6.1ms', 'HEALTHY', 'ok'],
    ['eve-freeze-guard', 'sha-lock100', 1.2, '1.1ms', 'FREEZE-ON', 'ok'],
    ['holiday-cdn-router', 'sha-edge44f', 3.6, '2.4ms', 'CANARY 50%', 'warn'],
    ['chimney-settlement', 'sha-gift77c', 14.2, '7.9ms', 'HEALTHY', 'ok']
  ];

  const classicRows = [
    ['auth-gateway-v3', 'sha-9f4a21c', 4.2, '3.1ms', 'HEALTHY', 'ok'],
    ['ledger-settlement', 'sha-4c8e90b', 11.6, '6.4ms', 'HEALTHY', 'ok'],
    ['risk-engine-rpc', 'sha-71d0f3e', 16.4, '8.2ms', 'HEALTHY', 'ok'],
    ['inventory-cache-svc', 'sha-2a6b118', 2.9, '2.0ms', 'HEALTHY', 'ok'],
    ['mq-consumer-worker', 'sha-8e31dc4', 9.1, '5.5ms', 'CANARY 50%', 'warn'],
    ['billing-reconcile-job', 'sha-55f09a2', 18.3, '9.8ms', 'HEALTHY', 'ok']
  ];

  let fakeLogCursor = 0;

  function formatBossLogRow(tag, msg, customDate = null) {
    const dt = customDate || new Date();
    const ts = dt.toTimeString().slice(0, 8);
    const cls = tag === 'PASS' ? 'ok' : tag === 'WARN' ? 'warn' : 'info';
    return `<span class="ts">[${ts}]</span> <span class="${cls}">[${tag}]</span> ${msg}`;
  }

  function seedBossDashboard() {
    const isX = christmasMode;
    const templates = isX ? xmasLogTemplates : classicLogTemplates;
    const rows = isX ? xmasRows : classicRows;

    ui.bossTitleText.textContent = isX
      ? 'CoreMesh · 圣诞大促流量洪峰 & 平安夜封网值班大屏'
      : 'CoreMesh · Q4 核心微服务架构评审 & CI/CD 实时监控台';
    ui.bossEnvTag.textContent = isX ? 'EVE-FREEZE-26' : 'PROD-CN-EAST-2';
    ui.bkLbl1.textContent = 'Cluster Availability';
    ui.bkAvail.textContent = isX ? '99.996%' : '99.994%';
    ui.bkSub1.textContent = isX ? '64 / 64 Pods Healthy' : '48 / 48 Pods Healthy';
    ui.bkLbl2.textContent = isX ? 'xmas-promo-gateway P99' : 'Order-API P99 Latency';
    ui.bkLatency.textContent = isX ? '12.8 ms' : '13.8 ms';
    ui.bkSub2.textContent = 'SLO Target < 25.0 ms';
    ui.bkLbl3.textContent = isX ? 'santa-coupon-svc QPS' : 'Gateway QPS (1m avg)';
    ui.bkQps.textContent = isX ? '28,460 /s' : '14,820 /s';
    ui.bkSub3.textContent = isX ? 'Freeze Guard: ARMED' : 'Peak Headroom 68%';
    ui.bkLbl4.textContent = isX ? 'eve-freeze-guard Watch' : 'Pipeline Build #4829';
    ui.bkSub4.textContent = isX ? 'On-call: SRE-Promo-Night' : 'Branch: release/q4-settlement';
    ui.bossTableHead.textContent = isX ? '平安夜封网核心微服务链路矩阵（圣诞零点流量护航）' : '核心服务链路健康矩阵（Q4 变更冻结窗口评审）';
    ui.bossLogHead.textContent = isX ? '封网值班实时守护与压测日志流' : 'CI/CD 实时构建与压测日志流';

    ui.bossTableBody.innerHTML = rows
      .map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="mono">${r[2].toFixed(1)}</td><td class="mono">${r[3]}</td><td><span class="b-pill ${r[5]}">${r[4]}</span></td></tr>`)
      .join('');

    ui.bossLogStream.innerHTML = '';
    const base = Date.now();
    const count = 14;
    for (let i = 0; i < count; i++) {
      const [tag, msg] = templates[i % templates.length];
      const div = document.createElement('div');
      div.className = 'boss-log-line';
      div.innerHTML = formatBossLogRow(tag, msg, new Date(base - (count - i) * 2100));
      ui.bossLogStream.appendChild(div);
    }
    fakeLogCursor = count % templates.length;
    ui.bossClock.textContent = `${new Date().toTimeString().slice(0, 8)} CST`;
  }

  function pushBossLogLine() {
    const isX = christmasMode;
    const templates = isX ? xmasLogTemplates : classicLogTemplates;
    const [tag, msg] = templates[fakeLogCursor++ % templates.length];
    const now = new Date();
    const div = document.createElement('div');
    div.className = 'boss-log-line';
    div.innerHTML = formatBossLogRow(tag, msg, now);
    ui.bossLogStream.appendChild(div);
    while (ui.bossLogStream.children.length > 14) {
      ui.bossLogStream.removeChild(ui.bossLogStream.firstChild);
    }

    ui.bossClock.textContent = `${now.toTimeString().slice(0, 8)} CST`;
    ui.bkLatency.textContent = isX
      ? `${(11.8 + Math.random() * 2.4).toFixed(1)} ms`
      : `${(12.4 + Math.random() * 2.8).toFixed(1)} ms`;
    ui.bkQps.textContent = isX
      ? `${(27800 + Math.floor(Math.random() * 1620)).toLocaleString()} /s`
      : `${(14200 + Math.floor(Math.random() * 840)).toLocaleString()} /s`;
  }

  function setBossMode(on) {
    bossActive = Boolean(on);
    ui.bossOverlay.classList.toggle('active', bossActive);
    ui.bossOverlay.setAttribute('aria-hidden', String(!bossActive));
    engine.setBossHidden(bossActive);
    if (bossActive) {
      pushBossLogLine();
      clearInterval(bossTimer);
      bossTimer = setInterval(pushBossLogLine, 1250);
    } else {
      clearInterval(bossTimer);
      bossTimer = 0;
    }
  }

  // ==================== EVENT WIRING ====================
  $('startPlayBtn').addEventListener('click', (e) => { e.stopPropagation(); audio.ensureContext(); engine.startRun(); });
  $('introPickLevelBtn').addEventListener('click', (e) => { e.stopPropagation(); openLevelSheet(); });
  ui.stageBadgeBtn.addEventListener('click', () => openLevelSheet());
  ui.levelDrawerBtn.addEventListener('click', () => openLevelSheet());
  ui.sheetBackdrop.addEventListener('click', closeLevelSheet);
  ui.closeSheetBtn.addEventListener('click', closeLevelSheet);

  ui.themeToggleBtn.addEventListener('click', () => applyChristmasTheme(!christmasMode, true));

  ui.introRerollBtn.addEventListener('click', (e) => { e.stopPropagation(); rerollSeed(); });
  ui.railRerollBtn.addEventListener('click', (e) => { e.stopPropagation(); rerollSeed(); });
  ui.sheetRerollBtn.addEventListener('click', (e) => { e.stopPropagation(); rerollSeed(); });

  ui.muteBtn.addEventListener('click', () => {
    const muted = audio.toggleMute();
    ui.muteBtn.classList.toggle('is-muted', muted);
    ui.muteBtn.title = muted ? '已静音（点击开启音游电子乐）' : '静音音游电子乐';
  });

  ui.bossKeyBtn.addEventListener('click', () => setBossMode(true));
  ui.bossExitBtn.addEventListener('click', () => setBossMode(false));

  ui.levelUpBtn.addEventListener('click', () => launchEscalatedChallenge());
  ui.nextLevelBtn.addEventListener('click', () => {
    engine.setAllLevels(ARCADE_LEVELS);
    const nextIdx = (activeLevelIdx + 1) % ARCADE_LEVELS.length;
    const safeIdx = engine.isLevelUnlocked(ARCADE_LEVELS[nextIdx], ARCADE_LEVELS) ? nextIdx : 0;
    selectLevel(safeIdx, {
      autoStart: true,
      durationMin: activeDurationMin,
      difficulty: activeDifficulty,
      seed: activeDifficulty >= 2 ? rollSeed() : activeSeed
    });
  });
  ui.replayBtn.addEventListener('click', () => replayWithFreshSeed());

  // Invisible Judge Demo Backdoor: 5 rapid clicks on #railClearedPill within 2s unlocks secret preview in memory!
  let _secretTapTimestamps = [];
  function unlockSecretDemo() {
    engine.setAllLevels(ARCADE_LEVELS);
    engine.unlockSecretForDemo();
    renderLevelLists();
    showStageToast('🎁 演示模式：本次会话已临时解锁第 8 关神秘彩蛋（刷新页面自动重置）', 4200);
  }
  if (ui.railClearedPill) {
    ui.railClearedPill.addEventListener('click', () => {
      const now = Date.now();
      _secretTapTimestamps = _secretTapTimestamps.filter((t) => now - t <= 2000);
      _secretTapTimestamps.push(now);
      if (_secretTapTimestamps.length >= 5) {
        _secretTapTimestamps = [];
        unlockSecretDemo();
      }
    });
  }

  // Joyful uncounted snow-star click delight (ZERO pressure!)
  $('energyOrbWrap').addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    engine.triggerManualHit('center');
  });

  $('highwayStage').addEventListener('pointerdown', (e) => {
    if (e.target.closest('.intro-card')) return;
    if (engine.level?.laneMode === 'dual') {
      const rect = ui.phoneStage.getBoundingClientRect();
      const side = (e.clientX - rect.left) < rect.width * 0.5 ? 'L' : 'R';
      engine.triggerManualHit(side);
    } else {
      engine.triggerManualHit('center');
    }
  });

  ui.tapZoneL.addEventListener('pointerdown', (e) => { e.stopPropagation(); engine.triggerManualHit('L'); });
  ui.tapZoneR.addEventListener('pointerdown', (e) => { e.stopPropagation(); engine.triggerManualHit('R'); });

  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const key = e.key.toLowerCase();

    if (key === 'b' || key === 'escape') {
      if (ui.levelSheet.classList.contains('open') && key === 'escape') { closeLevelSheet(); return; }
      e.preventDefault();
      setBossMode(!bossActive);
      return;
    }
    if (bossActive) return;

    if (e.code === 'Space') {
      e.preventDefault();
      if (engine.mode === 'ready') engine.startRun();
      else if (engine.mode === 'playing') engine.triggerManualHit('center');
    } else if (key === 'r') {
      replayWithFreshSeed();
    } else if (key === 't') {
      applyChristmasTheme(!christmasMode, true);
    } else if (key === '1') {
      selectDuration(1);
    } else if (key === '2') {
      selectDuration(2);
    } else if (key === '3') {
      selectDuration(3);
    }
  });

  // Crisp HiDPI ResizeObserver + synchronous forceRedraw()
  let resizePending = false;
  const handleForceResize = () => engine.forceRedraw();
  const scheduleResize = () => {
    engine.forceRedraw();
    if (resizePending) return;
    resizePending = true;
    requestAnimationFrame(() => {
      resizePending = false;
      engine.forceRedraw();
    });
  };
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(scheduleResize);
    ro.observe(ui.phoneStage);
    ro.observe($('highwayStage'));
    ro.observe($('energyOrbWrap'));
  }
  window.addEventListener('resize', handleForceResize);
  window.visualViewport?.addEventListener('resize', handleForceResize);

  // Expose clean deterministic QA API
  window.flexArcade = {
    engine,
    audio,
    highway,
    mascotRig,
    selectLevel,
    selectDuration,
    selectDifficulty,
    rerollSeed,
    computeNextChallenge,
    unlockSecret: unlockSecretDemo,
    getSecretStatus: () => engine.getSecretUnlockStatus(ARCADE_LEVELS),
    resetSessionProgress: () => {
      engine.loadStorage();
      if (!engine.isLevelUnlocked(engine.level, ARCADE_LEVELS)) {
        selectLevel(0, { autoStart: false });
      } else {
        renderLevelLists();
      }
    },
    setChristmasTheme: (on) => applyChristmasTheme(on, false),
    setBossMode,
    freezeAndSeek(seconds) {
      if (seconds === null || seconds < 0) {
        engine._applyDebugFreeze = true;
        engine.mode = 'ready';
        engine.elapsed = 0;
        engine.combo = 0;
        ui.victoryOverlay.classList.remove('visible');
        ui.victoryOverlay.setAttribute('aria-hidden', 'true');
        engine.forceRedraw();
        syncStageUI(engine.getSnapshot());
        return;
      }
      engine._applyDebugFreeze = true;
      engine.seekTo(seconds, { snapPose: true });
      if (seconds >= engine.timeline.endTime) {
        engine.mode = 'complete';
        engine.combo = engine.timeline.maxCombo;
        engine.currentSeg = {
          stage: 'complete',
          stageIdx: engine.timeline.acts.length + 1,
          actIdx: engine.timeline.acts.length,
          totalActs: engine.timeline.acts.length,
          actName: '全幕通关',
          mood: 'finale',
          kind: 'complete',
          lane: 'center',
          progress: 1,
          remaining: 0,
          comboEnd: engine.timeline.maxCombo
        };
        showVictoryModal({
          level: engine.level,
          combo: engine.timeline.maxCombo,
          durationMin: engine.durationMin || 1,
          durationMeta: engine.timeline.durationMeta,
          difficultyMeta: getDifficultyMeta(engine.difficulty),
          actsCount: engine.timeline.acts.length
        });
        engine.mascotRig.update(0.016, 'victory', 1.0, { christmasMode });
        engine.highway.spawnVictoryCelebration(engine.level.theme);
      } else {
        ui.victoryOverlay.classList.remove('visible');
        ui.victoryOverlay.setAttribute('aria-hidden', 'true');
      }
      engine.forceRedraw();
      syncStageUI(engine.getSnapshot());
    },
    resumeLoop() {
      engine._applyDebugFreeze = false;
    },
    triggerDemoCrit(lane = 'center') {
      engine.highway.spawnSnowSparkleTap(lane, '#eefaff');
      engine.highway.triggerSantaLeap(1.05);
      engine.forceRedraw();
    },
    forceRedraw: () => engine.forceRedraw()
  };

  // Initial Christmas Alpine Ski Boot -> Hero Level 1 = 🍬 饭后控糖·双脚发电局!
  engine.setAllLevels(ARCADE_LEVELS);
  applyChristmasTheme(christmasMode, false);
  selectLevel(0, { autoStart: false, durationMin: 1, difficulty: 1 });
  engine.forceRedraw();
  engine.startLoop();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

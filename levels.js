import { CHRISTMAS_SONGS, getSongForLevel } from './songs.js?v=23';

/**
 * FLEX / BEAT ARCADE · Beat-Locked Classical Christmas Rhythm Choreography Engine (v21)
 * - 100% Beat-Locked Coordinate System: ZERO arbitrary float seconds!
 * - Every segment & note specifies exact `startBeat`, `endBeat`, `durBeats` (multiples of 0.5 beats),
 *   `barIdx`, and `beatInBar`, mapped deterministically via `start = prepEnd + startBeat * (60 / bpm)`.
 * - Prep strictly equals 1 full musical bar (`beatsPerBar * beatSec`) so Beat 0 lands on Bar 1 Downbeat!
 * - 8 Exclusive Songs × 3 Durations (1/2/3 min) × 3 Relaxation Intensities = 72 Beat-Locked Charts!
 */

export const DURATION_OPTIONS = [
  { min: 1, icon: '⚡', label: '1 min', tierTitle: '快充通关', tierClass: 'dur-1', actCount: 3 },
  { min: 2, icon: '🔥', label: '2 min', tierTitle: '大师通关', tierClass: 'dur-2', actCount: 5 },
  { min: 3, icon: '👑', label: '3 min', tierTitle: '传说通关', tierClass: 'dur-3', actCount: 7 }
];

export const DIFFICULTY_OPTIONS = [
  { level: 1, stars: '🌿', shortLabel: '轻柔', label: '轻柔唤醒', fullLabel: '🌿 轻柔唤醒', desc: '经典原曲节拍 · 零负担温柔舒展' },
  { level: 2, stars: '🔥', shortLabel: '深度', label: '深度舒展', fullLabel: '🔥 深度舒展', desc: '拍格算法新谱 · 立体激活拒绝背板' },
  { level: 3, stars: '⚡', shortLabel: '松绑', label: '彻底松绑', fullLabel: '⚡ 彻底松绑', desc: '深度热敷礼盒 + 镜像/雪幕/燃动彩蛋全开' }
];

export function getDurationMeta(durationMin = 1) {
  return DURATION_OPTIONS.find((d) => d.min === Number(durationMin)) || DURATION_OPTIONS[0];
}

export function getDifficultyMeta(difficulty = 1) {
  return DIFFICULTY_OPTIONS.find((d) => d.level === Number(difficulty)) || DIFFICULTY_OPTIONS[0];
}

/** Deterministic PRNG (Mulberry32) for reproducible Markov beat variations across seeds */
function createRng(seed) {
  let a = (Number(seed) >>> 0) || 0x9e3779b9;
  return function rand() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const ARCADE_LEVELS = [
  {
    id: 'sugar-foot',
    index: 1,
    emoji: '🍬',
    name: '饭后控糖·双脚发电局',
    fullTitle: '饭后控糖·双脚发电局',
    subtitle: '120 拍《Jingle Bells》· 4/4 拍踩副歌双轨发电压血糖',
    songId: 'jingle-bells',
    songShortTag: 'Jingle Bells · 4/4',
    timeSigLabel: '4/4',
    goalTag: '激活比目鱼肌 · 餐后压血糖',
    leftSubLabel: '双轨发电',
    rhythmDna: '阶梯电音踩点型',
    dnaTag: 'L/R 踩副歌 + 三连 BOOM',
    bpm: 120,
    laneMode: 'dual',
    dualLabels: {
      padL: 'L 左脚', padR: 'R 右脚', mirrorPadL: '⇄ 左脚', mirrorPadR: '⇄ 右脚',
      L: 'L 左脚', R: 'R 右脚', LActive: '左脚稳踩!', RActive: '右脚稳踩!',
      both: '双脚齐勾 BOOM!', relax: '放平滑行'
    },
    mascotType: 'sugar-feet',
    victoryTitle: '人体控糖核电站',
    christmasVictoryTitle: '暖冬控糖圣诞鹿',
    victoryQuote: '左右比目鱼肌无缝踩死《Jingle Bells》副歌，餐后血糖曲线被硬生生踩平！',
    theme: {
      bgCenter: '#143a5c',
      bgMid: '#0a1e38',
      bgEdge: '#040d1b',
      squeezeMain: '#ff9f3b',
      squeezeBright: '#ffe38d',
      squeezeGlow: 'rgba(255, 159, 59, 0.48)',
      relaxMain: '#3ce8ff',
      relaxBright: '#b5fbff',
      relaxGlow: 'rgba(60, 232, 255, 0.42)',
      fastMain: '#ff5ca8',
      fastBright: '#ffb4de',
      fastGlow: 'rgba(255, 92, 168, 0.56)',
      slowMain: '#2ef2d6',
      slowBright: '#9bffee',
      laneL: '#2ef2e2',
      laneR: '#ff64b4',
      accent: '#2ef2e2'
    }
  },
  {
    id: 'stress-fist',
    index: 2,
    emoji: '💥',
    name: '暴打需求·捏拳解压局',
    fullTitle: '暴打需求·捏拳解压局',
    subtitle: '132 拍《Carol of the Bells》· 3/4 史诗三连重击粉碎 DDL',
    songId: 'carol-of-the-bells',
    songShortTag: 'Carol of the Bells · 3/4',
    timeSigLabel: '3/4',
    goalTag: '防鼠标手 · 情绪一键清零',
    leftSubLabel: '呼吸',
    rhythmDna: '3/4 战歌连击型',
    dnaTag: '哒-哒重击 + 3拍机关枪',
    bpm: 132,
    laneMode: 'single',
    mascotType: 'stress-fist',
    victoryTitle: '需求粉碎机 MAX',
    christmasVictoryTitle: '平安夜发版守护神',
    victoryQuote: '踩着《Carol of the Bells》暗黑三拍战鼓，所有离谱 DDL 统统捏成雪花！',
    theme: {
      bgCenter: '#3e162c',
      bgMid: '#210b1a',
      bgEdge: '#0d040c',
      squeezeMain: '#ff7043',
      squeezeBright: '#ffc17a',
      squeezeGlow: 'rgba(255, 112, 67, 0.54)',
      relaxMain: '#8fa8ff',
      relaxBright: '#cad8ff',
      relaxGlow: 'rgba(143, 168, 255, 0.44)',
      fastMain: '#ff3b6b',
      fastBright: '#ff9eb8',
      fastGlow: 'rgba(255, 59, 107, 0.62)',
      slowMain: '#ffad33',
      slowBright: '#ffe27a',
      accent: '#ff7043'
    }
  },
  {
    id: 'shoulder-melt',
    index: 3,
    emoji: '🧣',
    name: '融化肩颈·耸肩沉肩局',
    fullTitle: '融化肩颈·耸肩沉肩局',
    subtitle: '96 拍《O Christmas Tree》· 温泉3/4 耸沉肩卸压 + 左右拉斜方肌',
    songId: 'o-christmas-tree',
    songShortTag: 'O Christmas Tree · 3/4',
    timeSigLabel: '3/4',
    goalTag: '卸掉斜方肌铁块 · 瞬间松肩',
    leftSubLabel: '肩颈松解',
    rhythmDna: '耸沉融化 + 左右拉肩型',
    dnaTag: '双肩耸沉 + 左右斜方拉伸',
    bpm: 96,
    laneMode: 'dual',
    dualLabels: {
      padL: 'L 左倾', padR: 'R 右倾', mirrorPadL: '⇄ 左倾', mirrorPadR: '⇄ 右倾',
      L: 'L 左倾拉肩', R: 'R 右倾拉肩', LActive: '左倾拉右肩!', RActive: '右倾拉左肩!',
      both: '双肩耸提蓄压!', relax: '沉肩融化滑行'
    },
    mascotType: 'shoulder-cloud',
    victoryTitle: '云朵肩颈大师',
    christmasVictoryTitle: '暖冬温泉松肩王',
    victoryQuote: '伴随《O Christmas Tree》暖冬竖琴耸肩蓄压瞬间沉落，斜方肌铁块彻底融化成云朵！',
    theme: {
      bgCenter: '#2a2442',
      bgMid: '#13162a',
      bgEdge: '#060912',
      squeezeMain: '#ffbf4c',
      squeezeBright: '#ffebb3',
      squeezeGlow: 'rgba(255, 191, 76, 0.50)',
      relaxMain: '#45edc4',
      relaxBright: '#c2fff0',
      relaxGlow: 'rgba(69, 237, 196, 0.44)',
      fastMain: '#ff9654',
      fastBright: '#ffd4ad',
      fastGlow: 'rgba(255, 150, 84, 0.54)',
      slowMain: '#ffd262',
      slowBright: '#fff2bc',
      laneL: '#3ef0c4',
      laneR: '#ffaa4c',
      accent: '#ffbf4c'
    }
  },
  {
    id: 'neck-stretch',
    index: 4,
    emoji: '🦌',
    name: '科学舒颈·颈椎慢拉局',
    fullTitle: '科学舒颈·颈椎慢拉局',
    subtitle: '90 拍《What Child Is This》· 3/4 科学三平面颈椎慢拉',
    songId: 'greensleeves',
    songShortTag: 'Greensleeves · 3/4',
    timeSigLabel: '3/4',
    goalTag: '60°平转 + 45°提肩胛肌 + 后颈',
    leftSubLabel: '三平面护颈',
    rhythmDna: '科学三平面静力慢拉型',
    dnaTag: '60°平转 / 45°斜前 / 后颈深拉',
    bpm: 90,
    laneMode: 'dual',
    dualLabels: {
      padL: 'L 左侧舒颈', padR: 'R 右侧舒颈', mirrorPadL: '⇄ 左侧舒颈', mirrorPadR: '⇄ 右侧舒颈',
      L: 'L 左转看肩', R: 'R 右转看肩', LActive: '左转慢拉!', RActive: '右转慢拉!',
      both: '温柔低头拉后颈', relax: '吸气缓慢回正'
    },
    mascotType: 'neck-fawn',
    victoryTitle: '天鹅颈康复师',
    christmasVictoryTitle: '极光驯鹿护颈官',
    victoryQuote: '伴随《绿袖子》90 BPM 精准科学保持时长，三平面深层释放胸锁乳突肌、提肩胛肌与后颈张力！',
    theme: {
      bgCenter: '#0d3b36',
      bgMid: '#072322',
      bgEdge: '#031012',
      squeezeMain: '#3be3a8',
      squeezeBright: '#baffea',
      squeezeGlow: 'rgba(59, 227, 168, 0.48)',
      relaxMain: '#ffd88a',
      relaxBright: '#fff3d1',
      relaxGlow: 'rgba(255, 216, 138, 0.44)',
      fastMain: '#4de6c2',
      fastBright: '#c2fff0',
      fastGlow: 'rgba(77, 230, 194, 0.50)',
      slowMain: '#ffe094',
      slowBright: '#fff6d6',
      laneL: '#3be3a8',
      laneR: '#ffd479',
      accent: '#3be3a8'
    }
  },
  {
    id: 'turtle-neck',
    index: 5,
    emoji: '🐢',
    name: '反乌龟颈·天鹅变身局',
    fullTitle: '反乌龟颈·天鹅变身局',
    subtitle: '112 拍《Deck the Halls》· 4/4 二段收颈踩准 Fa-la-la',
    songId: 'deck-the-halls',
    songShortTag: 'Deck the Halls · 4/4',
    timeSigLabel: '4/4',
    goalTag: '告别探颈富贵包 · 收出下颌线',
    leftSubLabel: '呼吸',
    rhythmDna: '二段阶梯定格型',
    dnaTag: '微收→深收 + 天鹅定格',
    bpm: 112,
    laneMode: 'single',
    mascotType: 'turtle',
    victoryTitle: '天鹅颈原型机',
    christmasVictoryTitle: '极光鹿角气质王',
    victoryQuote: '踩着《Deck the Halls》优雅二段水平后收，探颈瞬间变身极光鹿角天鹅！',
    theme: {
      bgCenter: '#0c4042',
      bgMid: '#062529',
      bgEdge: '#031215',
      squeezeMain: '#32f5b8',
      squeezeBright: '#a6ffdf',
      squeezeGlow: 'rgba(50, 245, 184, 0.46)',
      relaxMain: '#58c8ff',
      relaxBright: '#b0e4ff',
      relaxGlow: 'rgba(88, 200, 255, 0.40)',
      fastMain: '#ff8a52',
      fastBright: '#ffc29e',
      fastGlow: 'rgba(255, 138, 82, 0.50)',
      slowMain: '#ffd15c',
      slowBright: '#fff0a8',
      accent: '#32f5b8'
    }
  },
  {
    id: 'angel-wings',
    index: 6,
    emoji: '🦋',
    name: '开背反卷·气场全开局',
    fullTitle: '开背反卷·气场全开局',
    subtitle: '116 拍《We Wish You》· 纯正 3/4 华尔兹三连振翼',
    songId: 'we-wish-you',
    songShortTag: 'We Wish You · 3/4 华尔兹',
    timeSigLabel: '3/4',
    goalTag: '告别圆肩驼背 · 挺拔气场',
    leftSubLabel: '呼吸',
    rhythmDna: '3/4 华尔兹振翼型',
    dnaTag: '三连华尔兹脉冲 + 定格',
    bpm: 116,
    laneMode: 'single',
    mascotType: 'butterfly',
    victoryTitle: '气场两米八·鎏金蝶',
    christmasVictoryTitle: '极光冰雪羽翼王',
    victoryQuote: '伴随纯正 3/4 华尔兹三连震翼夹背，圆肩驼背一键清零，气场直达两米八！',
    theme: {
      bgCenter: '#2b1657',
      bgMid: '#160c30',
      bgEdge: '#090516',
      squeezeMain: '#b870ff',
      squeezeBright: '#e2b8ff',
      squeezeGlow: 'rgba(184, 112, 255, 0.50)',
      relaxMain: '#48ebff',
      relaxBright: '#b0f7ff',
      relaxGlow: 'rgba(72, 235, 255, 0.42)',
      fastMain: '#ff5978',
      fastBright: '#ff9cb0',
      fastGlow: 'rgba(255, 89, 120, 0.56)',
      slowMain: '#ffb444',
      slowBright: '#ffe08a',
      accent: '#d08eff'
    }
  },
  {
    id: 'bright-eyes',
    index: 7,
    emoji: '👀',
    name: '拯救干眼·水润眨眼局',
    fullTitle: '拯救干眼·水润眨眼局',
    subtitle: '84 拍《Silent Night》· 闭眼听上行水晶铃睁眼 + 圣诞星光追眼操',
    songId: 'silent-night',
    songShortTag: 'Silent Night · 6/8 摇篮',
    timeSigLabel: '6/8',
    goalTag: '闭眼听铃睁眼 · 星光追眼操',
    leftSubLabel: '护眼节拍',
    rhythmDna: '听铃润眼 + 星光追眼型',
    dnaTag: '闭眼听铃 + 圣诞星转眼操',
    bpm: 84,
    laneMode: 'single',
    mascotType: 'sparkle-eyes',
    victoryTitle: '4K 星河护眼官',
    christmasVictoryTitle: '极夜星瞳守护官',
    victoryQuote: '在《Silent Night》空灵八音盒摇篮曲里温柔眨眼热敷，眸光重现 4K 星河！',
    theme: {
      bgCenter: '#0d3f5e',
      bgMid: '#072136',
      bgEdge: '#030e19',
      squeezeMain: '#50e8ff',
      squeezeBright: '#c2fbff',
      squeezeGlow: 'rgba(80, 232, 255, 0.48)',
      relaxMain: '#7da6ff',
      relaxBright: '#cde0ff',
      relaxGlow: 'rgba(125, 166, 255, 0.42)',
      fastMain: '#38f6d2',
      fastBright: '#b2ffef',
      fastGlow: 'rgba(56, 246, 210, 0.50)',
      slowMain: '#ffca64',
      slowBright: '#ffebad',
      accent: '#6beeff'
    }
  },
  {
    id: 'kegel-arcade',
    index: 8,
    emoji: '🍑',
    name: '核心隐藏局·凯格尔彩蛋',
    fullTitle: '核心隐藏局·凯格尔彩蛋',
    subtitle: '120 拍《Joy to the World》· 4/4 凯旋下行音阶凯格尔三阶',
    songId: 'joy-to-the-world',
    songShortTag: 'Joy to the World · 4/4',
    timeSigLabel: '4/4',
    goalTag: '隐形核心修炼 · 压轴彩蛋',
    leftSubLabel: '呼吸',
    rhythmDna: '经典凯格尔三阶递增型',
    dnaTag: '4拍唤醒 → 快肌 → 8拍蓄力',
    easterEgg: true,
    secret: true,
    easterBadge: '🎉 已解锁',
    bpm: 120,
    laneMode: 'single',
    mascotType: 'peach',
    victoryTitle: '隐形核心宗师',
    christmasVictoryTitle: '平安夜隐形核心宗师',
    victoryQuote: '伴随《Joy to the World》凯旋下行音阶完成隐形核心三阶修炼，稳坐工位气场拉满！',
    theme: {
      bgCenter: '#0e444d',
      bgMid: '#062832',
      bgEdge: '#03141a',
      squeezeMain: '#ffaa3b',
      squeezeBright: '#ffe07d',
      squeezeGlow: 'rgba(255, 168, 48, 0.50)',
      relaxMain: '#38d9f5',
      relaxBright: '#9bf3ff',
      relaxGlow: 'rgba(56, 217, 245, 0.44)',
      fastMain: '#ff5442',
      fastBright: '#ff9c66',
      fastGlow: 'rgba(255, 84, 66, 0.56)',
      slowMain: '#ffbf3c',
      slowBright: '#fff0a6',
      accent: '#2ef2e2'
    }
  }
];

export const CHRISTMAS_EVENTS = {
  mirror: {
    id: 'mirror',
    icon: '🔄',
    name: '圣诞镜像反转',
    shortBadge: '🔄 镜像反转生效中',
    durBeats4: 16,
    durBeats3: 12,
    desc: 'L / R 轨道丝滑左右互换！开启左右脑防打架模式'
  },
  blizzard: {
    id: 'blizzard',
    icon: '❄️',
    name: '暴雪盲跟考验',
    shortBadge: '❄️ 暴雪盲跟 · 提前读谱!',
    durBeats4: 16,
    durBeats3: 12,
    desc: '判定线前 32% 升起雪雾！盯紧上方音符与鼓点'
  },
  turbo: {
    id: 'turbo',
    icon: '🛷',
    name: '驯鹿涡轮超速',
    shortBadge: '🛷 TURBO +15% 狂飙!',
    durBeats4: 16,
    durBeats3: 12,
    desc: '雪橇铃响起！节拍 +15% 涡轮冲刺后再平滑回落'
  },
  gift: {
    id: 'gift',
    icon: '🎁',
    name: '超级圣诞礼盒蓄力',
    shortBadge: '🎁 超级礼盒撑到底!',
    durBeats4: 10,
    durBeats3: 9,
    desc: '整小节超长丝带礼盒蓄力条！撑到底炸开满屏雪花烟花'
  }
};

const LEVEL_COPY = {
  'sugar-foot': {
    prep: '预备 4 拍 · 铃儿响叮当出发',
    s1SqL: '左脚稳勾蓄电', s1SqR: '右脚稳勾蓄电', s1Rx: '粉雪放平滑行',
    dnaName: '副歌切分踩电',
    tripleBoom: '双脚 BOOM 齐发电!',
    s3Sq: '双脚满电压血糖', s3Rx: '足底深吸稳压',
    bridgeSq: '深吸 · 脚踝回血', bridgeRx: '慢呼 · 轻晃脚尖',
    odSqL: '超频左电门!', odSqR: '超频右电门!', odBoom: 'OVERDRIVE 双脚核爆!',
    pySqL: '金字塔左踩', pySqR: '金字塔右踩',
    finBoom: 'FINALE 满电冲线!'
  },
  'stress-fist': {
    prep: '预备 3 拍 · 钟声战鼓擂响',
    s1Sq: '憋火重握蓄力', s1Rx: '佛系弹开松手',
    dnaName: '钟声三连狂暴',
    punchLight: '轻捏蓄力!',
    punchHeavy: '狠捏爆 DDL!!',
    punchMid: '3 拍机关枪连打!',
    s3Sq: '终极大捏粉碎 DDL', s3Rx: '彻底甩手放空',
    bridgeSq: '中场佛系深吸', bridgeRx: '放下鼠标 · 慢吐气',
    odHit: '机关枪暴击!!', odHeavy: '一拳干飞改需求!!',
    pySq: '钟声加速捏!', pyRx: '极速弹开',
    finBoom: 'FINALE 彻底清空!'
  },
  'shoulder-melt': {
    prep: '预备 3 拍 · 圣诞树竖琴松肩',
    s1Sq: '双肩向上轻耸', s1SqL: '头向左倒 · 拉伸右肩颈', s1SqR: '头向右倒 · 拉伸左肩颈', s1Rx: '呼气瞬间沉肩融化',
    dnaName: '耸沉卸压 + 左右拉肩',
    s3Sq: '温泉深层耸肩蓄压', s3Rx: '长吐气彻底沉肩融化',
    bridgeSq: '中场深吸 · 卸掉肩颈压力', bridgeRx: '沉肩慢呼 · 温暖松解',
    pyBoth: '渐进深耸蓄压!', pyMelt: '瞬间沉肩融化!',
    finBoom: 'FINALE 云朵肩颈达成!'
  },
  'neck-stretch': {
    prep: '预备 3 拍 · 绿袖子极光舒颈',
    s1SqL: '下巴微收 · 慢向左转 60°', s1SqR: '下巴微收 · 慢向右转 60°', s1Rx: '吸气缓慢回正中立位',
    dnaName: '科学三平面慢拉',
    s3Sq: '深层筋膜松解保持', s3Rx: '吸气缓慢抬头回正',
    bridgeSq: '双手轻放膝 · 呼气轻低头拉后颈', bridgeRx: '吸气轻柔抬头 · 温暖回血',
    finBoom: 'FINALE 极光天鹅舒颈!'
  },
  'turtle-neck': {
    prep: '预备 4 拍 · 装点天鹅颈',
    s1Sq: '水平轻收校准', s1Rx: '舒缓柔和回位',
    dnaName: 'Fa-la-la 阶梯收颈',
    stepHalf: '一阶 · 水平微收',
    stepDeep: '二阶 · 再深收 1cm!',
    stepRx: '粉雪柔和舒展',
    rhythmTap: '韵律干脆后收', rhythmRx: '柔和微松呼吸',
    s3Sq: '高贵天鹅颈定格', s3Rx: '长呼舒展肩颈',
    bridgeSq: '端坐深吸回血', bridgeRx: '肩颈下沉慢吐气',
    odTap: '提速利落回缩!', odDeep: '极速深收下颌线!',
    pyTap: '阶梯收颈!', pyDeep: '紧凑深定格!', pyRx: '柔顺舒缓',
    finBoom: 'FINALE 气质拉满!'
  },
  'angel-wings': {
    prep: '预备 3 拍 · 华尔兹展翼',
    s1Sq: '沉肩稳稳夹背', s1Rx: '双肩前后舒展',
    dnaName: '华尔兹三连振翼',
    pulse1: '一发脉冲夹背!',
    pulse2: '二发脉冲加力!',
    pulse3: '三连顶峰定格!',
    peakHold: '鎏金顶峰夹紧!',
    peakRx: '大展翅滑行舒展',
    s3Sq: '大开大合深背蓄力', s3Rx: '开肩畅快深吸',
    bridgeSq: '温柔抱肩深吸', bridgeRx: '沉肩慢呼放松背',
    odPulse: '超频振翼爆发!', odPeak: 'OVERDRIVE 背部起飞!',
    pyPulse: '华尔兹脉冲夹!', pyRx: '展翅换气',
    finBoom: 'FINALE 气场两米八!'
  },
  'bright-eyes': {
    prep: '预备 3 拍 · 平安夜摇篮 SPA',
    s1Sq: '温柔长闭润泽 6 拍', s1Rx: '睁眼远眺星光 6 拍',
    dnaName: '摇篮清屏轻眨',
    blinkFast: '清屏轻眨!',
    starGaze: '睁眼滑行 · 星光远眺!',
    s3Sq: '闭目热敷润眼 SPA', s3Rx: '满眼星光远眺',
    bridgeSq: '闭眼慢吸养神', bridgeRx: '温热掌心敷眼',
    odBlink: '灵动清屏眨!', odGaze: '泪膜水润远眺!',
    pyBlink: '摇篮灵动眨!', pyRx: '舒目亮眼',
    finBoom: 'FINALE 4K 清晰视界!'
  },
  'kegel-arcade': {
    prep: '预备 4 拍 · 普世欢腾压轴',
    s1Sq: '上提稳住 4 拍', s1Rx: '吸气滑行放松',
    dnaName: '凯旋极速快肌',
    fastSq: '快节奏收紧!', fastRx: '瞬间滑行',
    s3Sq: '极致持续蓄力', s3Rx: '彻底放松释放',
    bridgeSq: '中场柔和吐纳', bridgeRx: '核心彻底松解',
    odSq: 'OVERDRIVE 爆发快肌!', odRx: '极速换气',
    pySq: '倒金字塔收紧!', pyRx: '利落松开',
    finBoom: 'FINALE 巅峰锁定!'
  }
};

export const EYE_TRACK_COPY = {
  cw: {
    mode: 'cw',
    baseCue: '⭐ 顺时针追星转眼',
    relaxLabel: '⭐ 顺时针转眼',
    leftArrow: '↻',
    leftWord: '顺转',
    rightArrow: '⭐',
    rightWord: '追星'
  },
  ccw: {
    mode: 'ccw',
    baseCue: '⭐ 逆时针追星转眼',
    relaxLabel: '⭐ 逆时针转眼',
    leftArrow: '↺',
    leftWord: '逆转',
    rightArrow: '⭐',
    rightWord: '追星'
  },
  lr: {
    mode: 'lr',
    baseCue: '⭐ 左右追星扫视',
    relaxLabel: '⭐ 左右扫视',
    leftArrow: '⇄',
    leftWord: '左右',
    rightArrow: '⭐',
    rightWord: '扫视'
  },
  fig8: {
    mode: 'fig8',
    baseCue: '⭐ ∞字星轨转眼',
    relaxLabel: '⭐ ∞字追星',
    leftArrow: '∞',
    leftWord: '星轨',
    rightArrow: '⭐',
    rightWord: '转眼'
  }
};

/** Deterministic normalized [-1, 1] eye-tracking star coordinates for bright-eyes (seek-safe!) */
export function computeEyeTrackPosition(mode, progress = 0) {
  const p = ((Number(progress) || 0) % 1 + 1) % 1;
  if (mode === 'cw') {
    const ang = -Math.PI / 2 + p * Math.PI * 2;
    return { x: Math.cos(ang), y: Math.sin(ang), mode: 'cw' };
  }
  if (mode === 'ccw') {
    const ang = -Math.PI / 2 - p * Math.PI * 2;
    return { x: Math.cos(ang), y: Math.sin(ang), mode: 'ccw' };
  }
  if (mode === 'lr') {
    return { x: Math.sin(p * Math.PI * 2), y: 0, mode: 'lr' };
  }
  if (mode === 'fig8') {
    return { x: Math.sin(p * Math.PI * 2), y: 0.52 * Math.sin(p * Math.PI * 4), mode: 'fig8' };
  }
  return { x: 0, y: 0, mode: '' };
}

function copyFor(level) {
  return LEVEL_COPY[level.id] || LEVEL_COPY['kegel-arcade'];
}

/**
 * Pure Beat-Locked Timeline Composer!
 * Every segment and note is authored in exact musical beats (`durBeats` in multiples of 0.5 beats).
 */
function makeComposer(level, durationMin, { difficulty = 1, seed = null } = {}) {
  const diff = Number(difficulty) === 3 ? 3 : Number(difficulty) === 2 ? 2 : 1;
  const diffMeta = getDifficultyMeta(diff);
  const chartSeed = diff >= 2
    ? (Number.isFinite(Number(seed)) && Number(seed) > 0 ? Math.floor(Number(seed)) : Math.floor(0x1000 + Math.random() * 0xefff))
    : 0;
  const rng = createRng((chartSeed || 1225) ^ (level.index * 997) ^ (durationMin * 313));
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];

  const song = getSongForLevel(level.id);
  const bpb = song.beatsPerBar || 4;
  const beatSec = 60 / song.bpm;

  const segments = [];
  const notes = [];
  const acts = [];
  const stagePreviews = [];
  const events = []; // Lv.3 dynamic Christmas events
  const C = copyFor(level);

  // State cursor strictly tracked in exact musical beats (`beatCur`)!
  let beatCur = 0;
  let combo = 0;

  const beatToSec = (b) => b * beatSec;

  function startAct({ idx, key, name, shortName, mood, previewTone }) {
    const startBeat = beatCur;
    const start = beatToSec(startBeat);
    if (idx > 1) {
      const previewBeats = bpb >= 4 ? 2.5 : 2.0;
      stagePreviews.push({
        start: Math.max(beatSec, start - beatToSec(previewBeats)),
        end: start + 0.14,
        text: `下一幕 · ${shortName}`,
        tone: previewTone || mood
      });
    }
    const actObj = { idx, key, name, shortName, mood, startBeat, endBeat: startBeat, start, end: start };
    acts.push(actObj);
    return actObj;
  }

  function endAct(actObj) {
    actObj.endBeat = beatCur;
    actObj.end = beatToSec(beatCur);
  }

  function pushSeg({
    actIdx,
    totalActs,
    actName,
    mood,
    kind, // 'prep' | 'squeeze' | 'half' | 'relax'
    lane = 'center',
    durBeats,
    baseCue,
    noteLabel = '',
    relaxLabel = '',
    comboInc = null,
    isRapid = false,
    isStepHalf = false,
    giftBox = false,
    neckPose = ''
  }) {
    // Round to clean 0.5-beat precision to eliminate float noise
    const cleanDurBeats = Math.round(Number(durBeats) * 2) / 2;
    const startBeat = beatCur;
    const endBeat = Number((startBeat + cleanDurBeats).toFixed(4));
    const barIdx = kind === 'prep' ? -1 : Math.floor((startBeat + 1e-5) / bpb);
    const beatInBar = kind === 'prep' ? 0 : Number(((startBeat + 1e-5) % bpb).toFixed(4));

    const start = startBeat * beatSec;
    const dur = cleanDurBeats * beatSec;
    const end = endBeat * beatSec;

    const inc = comboInc !== null
      ? comboInc
      : kind === 'relax' || kind === 'prep'
        ? 0
        : Math.max(1, Math.round(cleanDurBeats));

    const comboStart = combo;
    combo += inc;
    const comboEnd = combo;
    const comboStepSec = inc > 0 ? dur / inc : 0;

    const seg = {
      id: segments.length,
      stage: `act${actIdx}`,
      stageIdx: actIdx,
      actIdx,
      totalActs,
      actName,
      mood,
      kind,
      lane,
      startBeat,
      endBeat,
      durBeats: cleanDurBeats,
      barIdx,
      beatInBar,
      start,
      end,
      dur,
      baseCue,
      cueText: baseCue,
      noteLabel,
      relaxLabel,
      comboStart,
      comboEnd,
      comboStepSec,
      isRapid,
      isStepHalf,
      giftBox,
      neckPose
    };
    segments.push(seg);
    if (kind !== 'prep') {
      notes.push({
        id: notes.length,
        stage: seg.stage,
        actIdx,
        mood,
        kind,
        lane,
        startBeat,
        endBeat,
        durBeats: cleanDurBeats,
        barIdx,
        beatInBar,
        start,
        end,
        dur,
        label: noteLabel,
        relaxLabel,
        isRapid,
        isStepHalf,
        giftBox,
        neckPose
      });
    }
    beatCur = endBeat;
    return seg;
  }

  function pushAct(actSpec, fn) {
    const actObj = startAct(actSpec);
    fn(actObj);
    endAct(actObj);
  }

  // ==================== ACT 1: BEAT-LOCKED WAKE-UP OVERTURE ====================
  function addActWarmup(actIdx, totalActs, actName) {
    pushAct(
      { idx: actIdx, key: 'warmup', name: actName, shortName: '原曲唤醒', mood: 'warmup' },
      () => {
        if (level.id === 'sugar-foot') {
          // 4/4 Jingle Bells: 2-bar cycles (L 2b -> glide 2b | R 2b -> glide 2b) + 2-bar bridge-in!
          for (let i = 0; i < 3; i++) {
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'L', durBeats: 2, baseCue: C.s1SqL, noteLabel: 'L 唤醒' });
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', durBeats: 2, baseCue: C.s1Rx, relaxLabel: '放平滑行' });
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'R', durBeats: 2, baseCue: C.s1SqR, noteLabel: 'R 唤醒' });
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', durBeats: 2, baseCue: C.s1Rx, relaxLabel: '放平滑行' });
          }
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'L', durBeats: 2, baseCue: C.s1SqL, noteLabel: 'L 衔接' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'R', durBeats: 2, baseCue: C.s1SqR, noteLabel: 'R 衔接' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', durBeats: 4, baseCue: C.s1Rx, relaxLabel: '放平滑行' });
          // Total: 36 beats = 9 bars = 18.0s
        } else if (level.id === 'stress-fist') {
          // 3/4 Carol of the Bells: 5 cycles × (3 beats grip + 3 beats release) + 6 beats charge + 3 beats ready = 39 beats (13 bars)
          for (let i = 0; i < 5; i++) {
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', durBeats: 3, baseCue: C.s1Sq, noteLabel: '憋火握紧' });
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', durBeats: 3, baseCue: C.s1Rx, relaxLabel: '放平松手' });
          }
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', durBeats: 6, baseCue: '火气攒满了...', noteLabel: '高压蓄力' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', durBeats: 3, baseCue: '准备出拳!!', relaxLabel: '放平蓄势' });
        } else if (level.id === 'shoulder-melt') {
          // 3/4 O Christmas Tree (96 BPM): 12 exact bars = 36 beats (22.5s), strictly >= 3 beats cervical-safe!
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'both', durBeats: 3, baseCue: '双肩向上耸提蓄压', noteLabel: '双肩耸提蓄压!' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', durBeats: 3, baseCue: '呼气瞬间沉肩融化', relaxLabel: '沉肩融化滑行' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'L', durBeats: 3, baseCue: C.s1SqL, noteLabel: 'L 左倾拉肩' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', durBeats: 3, baseCue: '优雅回正 · 沉肩放松', relaxLabel: '沉肩融化滑行' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'both', durBeats: 3, baseCue: '双肩再次向上耸提', noteLabel: '双肩耸提蓄压!' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', durBeats: 3, baseCue: '呼气彻底沉肩融化', relaxLabel: '沉肩融化滑行' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'R', durBeats: 3, baseCue: C.s1SqR, noteLabel: 'R 右倾拉肩' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', durBeats: 3, baseCue: '优雅回正 · 沉肩放松', relaxLabel: '沉肩融化滑行' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'both', durBeats: 6, baseCue: '双肩深耸蓄压 · 6拍', noteLabel: '双肩深耸蓄压!' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', durBeats: 6, baseCue: '长吐气彻底沉肩融化', relaxLabel: '沉肩融化滑行' });
        } else if (level.id === 'neck-stretch') {
          // 3/4 Greensleeves (90 BPM): 12 exact bars = 36 beats (24.0s) gentle 3-plane mobility warmup!
          // Strictly >= 3 beats everywhere; ZERO hyperextension!
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'L', neckPose: 'turn', durBeats: 3, baseCue: C.s1SqL, noteLabel: 'L 左转看肩' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', neckPose: '', durBeats: 3, baseCue: C.s1Rx, relaxLabel: '吸气缓慢回正' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'R', neckPose: 'turn', durBeats: 3, baseCue: C.s1SqR, noteLabel: 'R 右转看肩' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', neckPose: '', durBeats: 3, baseCue: C.s1Rx, relaxLabel: '吸气缓慢回正' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'L', neckPose: 'turn', durBeats: 3, baseCue: C.s1SqL, noteLabel: 'L 左转看肩' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', neckPose: '', durBeats: 3, baseCue: C.s1Rx, relaxLabel: '吸气缓慢回正' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'R', neckPose: 'turn', durBeats: 3, baseCue: C.s1SqR, noteLabel: 'R 右转看肩' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', neckPose: '', durBeats: 3, baseCue: C.s1Rx, relaxLabel: '吸气缓慢回正' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', lane: 'both', neckPose: 'flex', durBeats: 6, baseCue: '呼气轻低头 · 拉长后颈枕下肌', noteLabel: '温柔低头拉后颈' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', lane: 'both', neckPose: '', durBeats: 6, baseCue: '吸气缓慢抬头回正中立位', relaxLabel: '吸气缓慢回正' });
        } else if (level.id === 'turtle-neck') {
          // 4/4 Deck the Halls: 3 cycles × (4 beats soft tuck + 4 beats glide) + 2+4+2+4 staircase = 36 beats (9 bars)
          for (let i = 0; i < 3; i++) {
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', durBeats: 4, baseCue: C.s1Sq, noteLabel: '水平微收' });
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', durBeats: 4, baseCue: C.s1Rx, relaxLabel: '放平滑行' });
          }
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'half', durBeats: 2, baseCue: C.stepHalf, noteLabel: '一阶微收', isStepHalf: true });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', durBeats: 4, baseCue: C.stepDeep, noteLabel: '深收定格!' });
          pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', durBeats: 2, baseCue: C.stepRx, relaxLabel: '滑行放松' });
        } else if (level.id === 'angel-wings') {
          // 3/4 Waltz We Wish You: 6 cycles × (3 beats tuck + 3 beats wings open) = 36 beats (12 bars)
          for (let i = 0; i < 6; i++) {
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', durBeats: 3, baseCue: C.s1Sq, noteLabel: '沉肩夹背' });
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', durBeats: 3, baseCue: C.s1Rx, relaxLabel: '展翅滑行' });
          }
        } else if (level.id === 'bright-eyes') {
          // 6/8 (3 beats/bar) Silent Night: 3 cycles × (6 beats gentle close + 6 beats starry gaze) = 36 beats (12 bars)
          for (let i = 0; i < 3; i++) {
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', durBeats: 6, baseCue: C.s1Sq, noteLabel: '长闭润眼' });
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', durBeats: 6, baseCue: C.s1Rx, relaxLabel: '睁眼滑行' });
          }
        } else {
          // 4/4 Joy to the World: 5 cycles × (4 beats lift + 4 beats relax) = 40 beats (10 bars)
          for (let i = 0; i < 5; i++) {
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'squeeze', durBeats: 4, baseCue: C.s1Sq, noteLabel: '上提稳住' });
            pushSeg({ actIdx, totalActs, actName, mood: 'warmup', kind: 'relax', durBeats: 4, baseCue: C.s1Rx, relaxLabel: '滑行放松' });
          }
        }
      }
    );
  }

  // ==================== SIGNATURE BEAT-LOCKED RHYTHM DNA (100% SONG-SYNCED!) ====================
  function addSignatureBlock(actIdx, totalActs, actName, mood, cycles = 3) {
    const isMarkov = diff >= 2;
    const isDevil = diff === 3;

    if (level.id === 'shoulder-melt') {
      // 3/4 《O Christmas Tree》 (96 BPM): Medically cervical-safe steady shrugs + alternating trapezius tilts!
      // STRICTLY ZERO segments < 3 beats! Every cycle is an exact multiple of 3 beats (24 or 27 beats = 8 or 9 bars)!
      const safeBlocks = [
        [
          ['squeeze', 'both', 3, '双肩向上耸提蓄压', '双肩耸提蓄压!'],
          ['relax', 'both', 3, '呼气瞬间沉肩融化', ''],
          ['squeeze', 'L', 3, C.s1SqL, 'L 左倾拉肩'],
          ['relax', 'both', 3, '优雅回正 · 松开右肩', ''],
          ['squeeze', 'both', 3, '双肩再次耸提蓄压', '双肩耸提蓄压!'],
          ['relax', 'both', 3, '呼气彻底沉肩融化', ''],
          ['squeeze', 'R', 3, C.s1SqR, 'R 右倾拉肩'],
          ['relax', 'both', 3, '优雅回正 · 沉肩融松', '']
        ],
        [
          ['squeeze', 'both', 3, '双肩向上耸提蓄压', '双肩耸提蓄压!'],
          ['relax', 'both', 3, '呼气瞬间沉肩融化', ''],
          ['squeeze', 'R', 3, C.s1SqR, 'R 右倾拉肩'],
          ['relax', 'both', 3, '优雅回正 · 松开左肩', ''],
          ['squeeze', 'both', 3, '双肩再次耸提蓄压', '双肩耸提蓄压!'],
          ['relax', 'both', 3, '呼气彻底沉肩融化', ''],
          ['squeeze', 'L', 3, C.s1SqL, 'L 左倾拉肩'],
          ['relax', 'both', 3, '优雅回正 · 沉肩融松', '']
        ],
        [
          ['squeeze', 'both', 6, '双肩深度耸提蓄压 · 6拍', '双肩深耸蓄压!'],
          ['relax', 'both', 3, '长吐气沉肩融化', ''],
          ['squeeze', 'L', 3, C.s1SqL, 'L 左倾拉肩'],
          ['relax', 'both', 3, '柔和回正松肩', ''],
          ['squeeze', 'both', 3, '双肩耸提蓄压', '双肩耸提蓄压!'],
          ['relax', 'both', 3, '吸气沉肩松解', ''],
          ['squeeze', 'R', 3, C.s1SqR, 'R 右倾拉肩'],
          ['relax', 'both', 3, '彻底沉肩放松', '']
        ]
      ];
      for (let c = 0; c < cycles; c++) {
        const seq = !isMarkov ? safeBlocks[0] : pick(safeBlocks);
        const isHot = mood === 'overdrive' || mood === 'finale';
        seq.forEach(([kind, lane, dB, cue, lbl]) => {
          pushSeg({
            actIdx, totalActs, actName, mood, kind, lane, durBeats: dB,
            baseCue: kind === 'relax' ? cue : (isHot && lane === 'both' ? `${cue} · 升调松解` : cue),
            noteLabel: kind === 'squeeze' ? lbl : '',
            relaxLabel: kind === 'relax' ? '沉肩融化滑行' : ''
          });
        });
      }
    } else if (level.id === 'neck-stretch') {
      // 3/4 《What Child Is This (Greensleeves)》 (90 BPM -> 3b=2.0s, 6b=4.0s, 9b=6.0s, 12b=8.0s!):
      // Clinically safe 3-plane cervical stretching with genuine hold-duration progression across tiers!
      //   Lv.1 🌿 轻柔唤醒: 1:1 mobility (3b=2.0s hold + 3b=2.0s return; 6b flex)
      //   Lv.2 🔥 深度舒展: 2:1 static stretch (6b=4.0s hold + 3b=2.0s return across SCM/Levator/Suboccipital!)
      //   Lv.3 ⚡ 彻底松绑: Deep myofascial Golgi-tendon threshold (6b=4.0s & 9b=6.0s holds + 3b return!)
      const C_TURN_L = ['squeeze', 'L', 'turn', '下巴微收 · 慢向左转 60°', 'L 左转看肩'];
      const C_TURN_R = ['squeeze', 'R', 'turn', '下巴微收 · 慢向右转 60°', 'R 右转看肩'];
      const C_DIAG_L = ['squeeze', 'L', 'diag45', '左前45°低头 · 拉伸右提肩胛肌', 'L 左前45°低头'];
      const C_DIAG_R = ['squeeze', 'R', 'diag45', '右前45°低头 · 拉伸左提肩胛肌', 'R 右前45°低头'];
      const C_FLEX = ['squeeze', 'both', 'flex', '呼气轻低头 · 拉长后颈枕下肌', '温柔低头拉后颈'];
      const RX3 = ['relax', 'both', '', 3, '吸气缓慢回正中立位', ''];
      const RX6 = ['relax', 'both', '', 6, '吸气缓慢抬头回正中立位', ''];

      const blockLv1Even = [
        [...C_TURN_L.slice(0, 3), 3, C_TURN_L[3], C_TURN_L[4]], RX3,
        [...C_TURN_R.slice(0, 3), 3, C_TURN_R[3], C_TURN_R[4]], RX3,
        [...C_FLEX.slice(0, 3), 6, C_FLEX[3], C_FLEX[4]], RX6
      ]; // 24 beats = 8 bars
      const blockLv1Odd = [
        [...C_DIAG_L.slice(0, 3), 3, C_DIAG_L[3], C_DIAG_L[4]], RX3,
        [...C_DIAG_R.slice(0, 3), 3, C_DIAG_R[3], C_DIAG_R[4]], RX3,
        [...C_FLEX.slice(0, 3), 6, C_FLEX[3], C_FLEX[4]], RX6
      ]; // 24 beats = 8 bars

      const blocksLv2 = [
        // 27b (9 bars): 45° Levator Scapulae L/R (6b=4s) + Suboccipital Flex (6b=4s)
        [[...C_DIAG_L.slice(0, 3), 6, C_DIAG_L[3], C_DIAG_L[4]], RX3, [...C_DIAG_R.slice(0, 3), 6, C_DIAG_R[3], C_DIAG_R[4]], RX3, [...C_FLEX.slice(0, 3), 6, C_FLEX[3], C_FLEX[4]], RX3],
        // 27b (9 bars): 60° SCM Turn L/R (6b=4s) + Suboccipital Flex (6b=4s)
        [[...C_TURN_L.slice(0, 3), 6, C_TURN_L[3], C_TURN_L[4]], RX3, [...C_TURN_R.slice(0, 3), 6, C_TURN_R[3], C_TURN_R[4]], RX3, [...C_FLEX.slice(0, 3), 6, C_FLEX[3], C_FLEX[4]], RX3],
        // 30b (10 bars): Left 3-Plane Static (6b turn + 6b diag45 + 6b flex)
        [[...C_TURN_L.slice(0, 3), 6, C_TURN_L[3], C_TURN_L[4]], RX3, [...C_DIAG_L.slice(0, 3), 6, C_DIAG_L[3], C_DIAG_L[4]], RX3, [...C_FLEX.slice(0, 3), 6, C_FLEX[3], C_FLEX[4]], RX6],
        // 30b (10 bars): Right 3-Plane Static (6b turn + 6b diag45 + 6b flex)
        [[...C_TURN_R.slice(0, 3), 6, C_TURN_R[3], C_TURN_R[4]], RX3, [...C_DIAG_R.slice(0, 3), 6, C_DIAG_R[3], C_DIAG_R[4]], RX3, [...C_FLEX.slice(0, 3), 6, C_FLEX[3], C_FLEX[4]], RX6]
      ];

      const blocksLv3 = [
        // 30b (10 bars): 45° Levator L/R (6b) + 9b (6.0s) Deep Suboccipital Golgi Release
        [[...C_DIAG_L.slice(0, 3), 6, C_DIAG_L[3], C_DIAG_L[4]], RX3, [...C_DIAG_R.slice(0, 3), 6, C_DIAG_R[3], C_DIAG_R[4]], RX3, [...C_FLEX.slice(0, 3), 9, '深层吐气低头 · 9拍释放枕下肌', '深层后颈拉 9拍'], RX3],
        // 30b (10 bars): 60° SCM Turn (6b) + Opposite 45° Levator (6b) + 9b Deep Suboccipital
        [[...C_TURN_L.slice(0, 3), 6, C_TURN_L[3], C_TURN_L[4]], RX3, [...C_DIAG_R.slice(0, 3), 6, C_DIAG_R[3], C_DIAG_R[4]], RX3, [...C_FLEX.slice(0, 3), 9, '深层吐气低头 · 9拍释放枕下肌', '深层后颈拉 9拍'], RX3],
        // 33b (11 bars): Dual 9b (6.0s) Levator Scapulae Fascia Melt + 6b Flex
        [[...C_DIAG_L.slice(0, 3), 9, '左前45°深层低头 · 9拍松解右提肩胛肌', '左45°深拉 9拍'], RX3, [...C_DIAG_R.slice(0, 3), 9, '右前45°深层低头 · 9拍松解左提肩胛肌', '右45°深拉 9拍'], RX3, [...C_FLEX.slice(0, 3), 6, C_FLEX[3], C_FLEX[4]], RX3],
        // 33b (11 bars): Right 60° Turn (6b) + Dual 9b Deep Fascia Levator L/R
        [[...C_TURN_R.slice(0, 3), 6, C_TURN_R[3], C_TURN_R[4]], RX3, [...C_DIAG_L.slice(0, 3), 9, '左前45°深层低头 · 9拍松解右提肩胛肌', '左45°深拉 9拍'], RX3, [...C_DIAG_R.slice(0, 3), 9, '右前45°深层低头 · 9拍松解左提肩胛肌', '右45°深拉 9拍'], RX3]
      ];

      for (let c = 0; c < cycles; c++) {
        const seq = diff === 1
          ? (c % 2 === 0 ? blockLv1Even : blockLv1Odd)
          : diff === 2
            ? pick(blocksLv2)
            : pick(blocksLv3);
        const isHot = mood === 'overdrive' || mood === 'finale';
        seq.forEach(([kind, lane, pose, dB, cue, lbl]) => {
          pushSeg({
            actIdx, totalActs, actName, mood, kind, lane, neckPose: pose, durBeats: dB,
            baseCue: kind === 'relax' ? cue : (isHot && lane === 'both' ? `${cue} · 升调深松` : cue),
            noteLabel: kind === 'squeeze' ? lbl : '',
            relaxLabel: kind === 'relax' ? '吸气缓慢回正' : ''
          });
        });
      }
    } else if (level.id === 'sugar-foot') {
      // 1:1 LOCKED TO 《Jingle Bells》 4/4 CHORUS (8 bars = 32 beats per full chorus!)
      // Markov Lv.2/3 varies strictly inside 4-beat bars using half-beats (0.5) & syncopated beats!
      const barTemplates = [
        [[0.5, 'L'], [0.5, 'R'], [1.0, 'L'], [0.5, 'rx'], [0.5, 'R'], [1.0, 'L']],
        [[0.5, 'R'], [0.5, 'R'], [1.0, 'L'], [0.5, 'rx'], [0.5, 'L'], [1.0, 'R']],
        [[1.0, 'L'], [0.5, 'R'], [0.5, 'L'], [0.5, 'R'], [0.5, 'R'], [1.0, 'L']],
        [[0.5, 'L'], [0.5, 'rx'], [0.5, 'R'], [0.5, 'R'], [1.0, 'L'], [1.0, 'R']]
      ];
      for (let c = 0; c < cycles; c++) {
        if (!isMarkov) {
          // Exact 1:1 《Jingle Bells》 8-Bar Chorus Choreography (32 beats):
          // Bar 1: Jin-gle bells -> L(1) R(1) L(2)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚切分!', noteLabel: 'L 左脚', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚切分!', noteLabel: 'R 右脚', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 2, baseCue: '左脚稳住!', noteLabel: 'L 稳住' });
          // Bar 2: Jin-gle bells -> R(1) L(1) R(2)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚切分!', noteLabel: 'R 右脚', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚切分!', noteLabel: 'L 左脚', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 2, baseCue: '右脚稳住!', noteLabel: 'R 稳住' });
          // Bar 3: Jin-gle all the -> L(1) R(1) L(1) R(1)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚!', noteLabel: 'L!', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚!', noteLabel: 'R!', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚蓄力!', noteLabel: 'L!', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚蓄力!', noteLabel: 'R!', isRapid: true });
          // Bar 4: WAY!! -> 双脚齐勾 BOOM!(3) + 放平(1)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'both', durBeats: 3, baseCue: mood === 'overdrive' ? C.odBoom : C.tripleBoom, noteLabel: '双脚齐勾 BOOM!' });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', lane: 'both', durBeats: 1, baseCue: '轻落换气', relaxLabel: '放平滑行' });
          // Bar 5: Oh what fun it -> L(1) L(1) R(1) R(1)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚连踩!', noteLabel: 'L', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚连踩!', noteLabel: 'L', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚连踩!', noteLabel: 'R', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚连踩!', noteLabel: 'R', isRapid: true });
          // Bar 6: is to ride in a -> L(1) R(1) BOOM!(2)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚!', noteLabel: 'L!', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚!', noteLabel: 'R!', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'both', durBeats: 2, baseCue: C.tripleBoom, noteLabel: '双脚齐勾 BOOM!' });
          // Bar 7: one-horse o-pen -> R(1) L(1) R(1) L(1)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚冲刺!', noteLabel: 'R', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚冲刺!', noteLabel: 'L', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'R', durBeats: 1, baseCue: '右脚冲刺!', noteLabel: 'R', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'L', durBeats: 1, baseCue: '左脚冲刺!', noteLabel: 'L', isRapid: true });
          // Bar 8: Chorus Resolve -> 双脚齐勾 BOOM!(2) + 放平滑行(2)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'both', durBeats: 2, baseCue: C.tripleBoom, noteLabel: '双脚齐勾 BOOM!' });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', lane: 'both', durBeats: 2, baseCue: C.s1Rx, relaxLabel: '放平滑行' });
        } else {
          // Lv.2/3 Markov Chorus (16 beats = 4 exact bars per cycle; 2 cycles in chorus = 32 beats):
          // Bars A & B: Strict 4/4 half-beat Markov syncopations summing to exact 4.0 beats each!
          for (let b = 0; b < 2; b++) {
            const tpl = pick(barTemplates);
            tpl.forEach(([dB, act]) => {
              if (act === 'rx') {
                pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', lane: 'both', durBeats: dB, baseCue: '切分换脚', relaxLabel: '放平', isRapid: true });
              } else {
                pushSeg({
                  actIdx, totalActs, actName, mood, kind: 'squeeze', lane: act, durBeats: dB,
                  baseCue: act === 'L' ? C.odSqL : C.odSqR,
                  noteLabel: act === 'L' ? 'L 变奏' : 'R 变奏',
                  isRapid: dB <= 0.5
                });
              }
            });
          }
          // Bar C: 4-beat alternating rapid climb (0.5 × 6 + 1) -> exact 4 beats!
          const startSide = rng() < 0.5 ? 'L' : 'R';
          const seq = [startSide, startSide === 'L' ? 'R' : 'L', startSide, startSide === 'L' ? 'R' : 'L', startSide, startSide === 'L' ? 'R' : 'L'];
          seq.forEach((s) => {
            pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: s, durBeats: 0.5, baseCue: s === 'L' ? '左切分!' : '右切分!', noteLabel: s, isRapid: true });
          });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'both', durBeats: 1, baseCue: C.tripleBoom, noteLabel: 'BOOM!' });
          // Bar D: 3-beat hold BOOM! + 1-beat powder glide = 4 beats!
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', lane: 'both', durBeats: 3, baseCue: mood === 'overdrive' || mood === 'finale' ? C.odBoom : C.tripleBoom, noteLabel: '双脚齐勾 BOOM!' });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', lane: 'both', durBeats: 1, baseCue: '粉雪换气', relaxLabel: '放平滑行' });
        }
      }
    } else if (level.id === 'stress-fist') {
      // 3/4 《Carol of the Bells》: EVERY bar = EXACT 3 beats!
      // Lv.1: Iconic 6-bar (18-beat) Carol Phrase:
      //   Bar 1: DA(1) - rest(0.5) - da(0.5) - HEAVY(1) [mirrors C5(1) B4(0.5) C5(0.5) A4(1)!]
      //   Bar 2: Relax(3)
      //   Bar 3: Machine-gun 3 hits: (0.5 sq + 0.5 rx) × 3 = 3 beats!
      //   Bar 4: Machine-gun 3 hits: (0.5 sq + 0.5 rx) × 3 = 3 beats!
      //   Bar 5-6: Heavy Crush DDL(6 beats = 2 bars) + Full Release(3 beats = 1 bar)!
      // Lv.2/3 Markov chooses among strict 3-beat bar combos summing to exact 3.0 beats!
      const bar3Combos = [
        [[1.0, 'sq', '轻捏!'], [0.5, 'rx', ''], [0.5, 'sq', '轻捏!'], [1.0, 'sq', '重击!']],
        [[0.5, 'sq', '哒!'], [0.5, 'rx', ''], [0.5, 'sq', '哒!'], [0.5, 'rx', ''], [1.0, 'sq', '狠捏!']],
        [[0.5, 'sq', '爆!'], [0.5, 'rx', ''], [1.0, 'sq', '爆!'], [1.0, 'sq', '爆!']]
      ];
      for (let c = 0; c < cycles; c++) {
        if (!isMarkov) {
          // Bar 1 (3 beats)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 1, baseCue: C.punchLight, noteLabel: '轻捏', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 0.5, baseCue: '弹开', relaxLabel: '松', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 0.5, baseCue: C.punchLight, noteLabel: '轻捏', isRapid: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 1, baseCue: C.punchHeavy, noteLabel: '狠捏爆!' });
          // Bar 2 (3 beats)
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 3, baseCue: '甩手释压!', relaxLabel: '放平滑行' });
        } else {
          // Bar 1-2 (6 beats = 2 strict 3/4 Markov bars!)
          for (let k = 0; k < 2; k++) {
            const tpl = pick(bar3Combos);
            tpl.forEach(([dB, kTag, lbl]) => {
              pushSeg({
                actIdx, totalActs, actName, mood, kind: kTag === 'rx' ? 'relax' : 'squeeze', durBeats: dB,
                baseCue: kTag === 'rx' ? '弹开!' : (mood === 'overdrive' || mood === 'finale' ? C.odHit : C.punchLight),
                noteLabel: kTag === 'sq' ? lbl : '',
                relaxLabel: '放平',
                isRapid: dB <= 0.5
              });
            });
          }
        }
        // Bars 3 & 4: Machine-Gun 3-punch bars (0.5 + 0.5) × 3 = EXACT 3 beats per bar!
        const barsGun = isDevil ? 3 : 2;
        for (let b = 0; b < barsGun; b++) {
          for (let h = 0; h < 3; h++) {
            pushSeg({
              actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 0.5,
              baseCue: mood === 'overdrive' || mood === 'finale' ? C.odHit : C.punchMid,
              noteLabel: '爆!', isRapid: true
            });
            pushSeg({
              actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 0.5,
              baseCue: '弹开!', relaxLabel: '', isRapid: true
            });
          }
        }
        // Climax Crush: 6 beats (2 bars) Heavy Crush + 3 beats (1 bar) Release!
        pushSeg({
          actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 6,
          baseCue: mood === 'overdrive' || mood === 'finale' ? C.odHeavy : C.punchHeavy,
          noteLabel: '粉碎 DDL!!'
        });
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 3, baseCue: '呼——太爽了!', relaxLabel: '放平释压' });
      }
    } else if (level.id === 'turtle-neck') {
      // 4/4 《Deck the Halls》 (112 BPM): Cervical-Safe + 100% locked to *Deck the halls* & *Fa-la-la-la-la*!
      const markovStair = [[2, 2], [1.5, 2.5], [2, 2], [1.5, 1.5, 1]];
      for (let c = 0; c < cycles; c++) {
        // Bars 1 & 2 (*Deck the halls with boughs of holly*): 4 beats [一阶微收 + 二阶深收]
        if (!isMarkov) {
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'half', durBeats: 2, baseCue: C.stepHalf, noteLabel: '一阶微收', isStepHalf: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 2, baseCue: mood === 'overdrive' || mood === 'finale' ? C.odDeep : C.stepDeep, noteLabel: '深收定格!' });
        } else {
          const [dHalf, dDeep] = markovStair[0];
          const [hB, dB] = rng() < 0.5 ? [2, 2] : [1.5, 2.5];
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'half', durBeats: hB, baseCue: C.stepHalf, noteLabel: '一阶微收', isStepHalf: true });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: dB, baseCue: mood === 'overdrive' || mood === 'finale' ? C.odDeep : C.stepDeep, noteLabel: '深收定格!' });
        }
        // Bar 2 (*Fa-la-la-la-la, la-la-la-LA!*): 4 beats = 天鹅定格(2) + 放平(1) + 轻收(1)
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 2, baseCue: '天鹅优雅定格!', noteLabel: '天鹅定格' });
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 1, baseCue: C.rhythmRx, relaxLabel: '放平', isRapid: true });
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 1, baseCue: mood === 'overdrive' || mood === 'finale' ? C.odTap : C.rhythmTap, noteLabel: '点收', isRapid: true });
        // Bar 3: Playful Fa-la-la point-tuck (2 beats) + Swan Hold (2 beats) = 4 beats
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 1, baseCue: C.rhythmRx, relaxLabel: '放平', isRapid: true });
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 1, baseCue: C.odTap, noteLabel: '点收', isRapid: true });
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 2, baseCue: '舒展定格!', noteLabel: '舒展' });
        // Bar 4: Full 4-beat serene breathing glide!
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 4, baseCue: C.stepRx, relaxLabel: '滑行放松' });
      }
    } else if (level.id === 'angel-wings') {
      // 3/4 WALTZ 《We Wish You a Merry Christmas》 (116 BPM):
      // Iconic 3-bar (9-beat) Waltz Wing Flutter Cycle → exact match to 3/4 waltz phrasing!
      const waltzBar1Opts = [
        [[1, '脉1'], [0.5, 'rx'], [1, '脉2'], [0.5, 'rx']],
        [[0.5, '脉1'], [0.5, 'rx'], [1, '脉2'], [1, '脉3']],
        [[0.5, '脉1'], [0.5, 'rx'], [0.5, '脉2'], [0.5, 'rx'], [1, '脉3']]
      ];
      for (let c = 0; c < cycles; c++) {
        // Bar 1 (3 beats): Waltz 3-Pulse Wing Flutter (1 + 0.5 + 1 + 0.5 = 3 beats)
        const bar1 = isMarkov ? pick(waltzBar1Opts) : waltzBar1Opts[0];
        bar1.forEach(([dB, tag]) => {
          if (tag === 'rx') {
            pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: dB, baseCue: '微松', relaxLabel: '放平', isRapid: true });
          } else {
            pushSeg({
              actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: dB,
              baseCue: mood === 'overdrive' || mood === 'finale' ? C.odPulse : C.pulse1,
              noteLabel: tag, isRapid: dB <= 0.5
            });
          }
        });
        // Bar 2 (3 beats — "Merry Christmas!"): Lush Golden Peak Hold (3 beats)!
        pushSeg({
          actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 3,
          baseCue: mood === 'overdrive' || mood === 'finale' ? C.odPeak : C.peakHold,
          noteLabel: '鎏金顶峰定格!'
        });
        // Bar 3 (3 beats): Wide Wings-Open Powder Glide (3 beats)!
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 3, baseCue: C.peakRx, relaxLabel: '大展翅滑行' });
        // Overdrive / Lv.3 adds a second playful 3-beat wing bar (= 12 beats = 4 waltz bars!)
        if ((mood === 'overdrive' || mood === 'finale') && isMarkov) {
          for (let p = 0; p < 2; p++) {
            pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 0.5, baseCue: C.odPulse, noteLabel: '振翼', isRapid: true });
            pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 0.5, baseCue: '展翅', relaxLabel: '', isRapid: true });
          }
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 1, baseCue: C.odPeak, noteLabel: '起飞!' });
          pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 3, baseCue: C.peakRx, relaxLabel: '大展翅滑行' });
        }
      }
    } else if (level.id === 'bright-eyes') {
      // 6/8 (3 beats/bar) 《Silent Night》 (84 BPM):
      // Gentle 2-bar (6-beat) closed-eye hydration + 2-bar (6-beat) starry gaze + 1-bar gentle blink clearing!
      const blinkBarOpts = [
        [[1, 'sq'], [0.5, 'rx'], [1, 'sq'], [0.5, 'rx']],
        [[0.5, 'sq'], [0.5, 'rx'], [0.5, 'sq'], [0.5, 'rx'], [1, 'sq']]
      ];
      for (let c = 0; c < cycles; c++) {
        // Bars 1–2 ("Si-lent night", 6 beats): Gentle long blink hydration
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 6, baseCue: mood === 'overdrive' || mood === 'finale' ? C.s3Sq : C.s1Sq, noteLabel: '温柔长闭润眼' });
        // Bars 3–4 ("Ho-ly night", 6 beats): Wide starry gaze
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 6, baseCue: mood === 'overdrive' || mood === 'finale' ? C.odGaze : C.starGaze, relaxLabel: '睁眼滑行' });
        // Bar 5 (3 beats): Gentle clearing blinks (1 + 0.5 + 1 + 0.5 = 3 beats)
        const bTpl = isMarkov ? pick(blinkBarOpts) : blinkBarOpts[0];
        bTpl.forEach(([dB, kTag]) => {
          pushSeg({
            actIdx, totalActs, actName, mood, kind: kTag === 'rx' ? 'relax' : 'squeeze', durBeats: dB,
            baseCue: kTag === 'rx' ? '睁眼' : C.blinkFast,
            noteLabel: kTag === 'sq' ? '清屏眨' : '',
            relaxLabel: '放平',
            isRapid: dB <= 0.5
          });
        });
        // Bar 6 (3 beats): Starry eye-spa glide
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 3, baseCue: C.starGaze, relaxLabel: '星光远眺' });
      }
    } else {
      // 4/4 《Joy to the World》 (120 BPM): Fast-twitch Kegel pulses locked strictly to 1-beat / 0.5-beat grid!
      for (let c = 0; c < cycles; c++) {
        if (!isMarkov) {
          // 4 bars (16 beats) crisp on-beat 1s lift + 1s glide
          for (let b = 0; b < 8; b++) {
            pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 1, baseCue: mood === 'overdrive' || mood === 'finale' ? C.odSq : C.fastSq, noteLabel: '快肌!', isRapid: true });
            pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 1, baseCue: C.fastRx, relaxLabel: '放平', isRapid: true });
          }
        } else {
          // 4 bars (16 beats) strict 0.5-beat 8th-note Markov fast-twitch bursts!
          const modePick = pick([0, 1]);
          for (let bar = 0; bar < 4; bar++) {
            const halves = (bar + modePick) % 2 === 0;
            const d = halves ? 0.5 : 1.0;
            const reps = halves ? 4 : 2;
            for (let r = 0; r < reps; r++) {
              pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: d, baseCue: C.odSq, noteLabel: halves ? '变奏!' : '快肌!', isRapid: true });
              pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: d, baseCue: C.fastRx, relaxLabel: '', isRapid: true });
            }
          }
        }
        // 1 bar (4 beats) Anchor Lift + 1 bar (4 beats) Glide Release
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'squeeze', durBeats: 4, baseCue: C.s1Sq, noteLabel: '上提稳住!' });
        pushSeg({ actIdx, totalActs, actName, mood, kind: 'relax', durBeats: 4, baseCue: C.fastRx, relaxLabel: '滑行放松' });
      }
    }
  }

  /** BRIDGE SPA ACT (Strictly beat-locked bars! Auto-switches music to soft Celesta + Rhodes pads!) */
  function addBridgeAct(actIdx, totalActs) {
    pushAct(
      { idx: actIdx, key: 'bridge', name: `${actIdx}幕 · 中场回血`, shortName: '中场回血', mood: 'bridge', previewTone: 'bridge' },
      () => {
        const bridgeCues = [
          [C.bridgeSq, C.bridgeRx],
          ['中场摸鱼回血 · 八音盒充电', '卸掉肩膀压力 · 慢吐气'],
          ['最后深吸一口 · 准备升调狂飙', '稳住呼吸 · 高能即将来袭!']
        ];
        // 4/4: 4b inhale + 4b glide × 3 = 24 beats (12.0s); 3/4: 3b + 3b × 3 = 18 beats
        const holdB = bpb;
        const glideB = bpb;
        const label = actNameFor(actIdx, '中场回血');
        if (level.id === 'neck-stretch') {
          // 3/4 (18 beats = 6 bars): Gentle seated posterior-neck breathing SPA (6b flex + 3b calm return × 2)
          for (let i = 0; i < 2; i++) {
            pushSeg({
              actIdx, totalActs, actName: label, mood: 'bridge', kind: 'half', lane: 'both', neckPose: 'flex',
              durBeats: 6, baseCue: i === 0 ? '双手轻放膝 · 呼气轻低头松后颈' : '长笛深吸慢吐 · 轻柔舒展枕下肌',
              noteLabel: '温柔低头养神', isStepHalf: true
            });
            pushSeg({
              actIdx, totalActs, actName: label, mood: 'bridge', kind: 'relax', lane: 'both', neckPose: '',
              durBeats: 3, baseCue: '吸气缓慢抬头 · 温暖回血', relaxLabel: '吸气缓慢回正'
            });
          }
          return;
        }
        for (let i = 0; i < 3; i++) {
          const [sq, rx] = bridgeCues[i];
          pushSeg({ actIdx, totalActs, actName: label, mood: 'bridge', kind: 'half', lane: 'center', durBeats: holdB, baseCue: sq, noteLabel: '深吸回血', isStepHalf: true });
          pushSeg({ actIdx, totalActs, actName: label, mood: 'bridge', kind: 'relax', lane: 'center', durBeats: glideB, baseCue: rx, relaxLabel: '滑行放松' });
        }
      }
    );
  }

  function actNameFor(actIdx, shortName) {
    return `${actIdx}幕 · ${shortName}`;
  }

  /** PYRAMID RUSH ACT (3min Act 3): Beat-Compressed Musical Acceleration (strict multiples of 0.5 beats!) */
  function addPyramidRushAct(actIdx, totalActs) {
    const actName = actNameFor(actIdx, '倒金字塔');
    pushAct(
      { idx: actIdx, key: 'pyramid', name: actName, shortName: '倒金字塔变速', mood: 'pyramid', previewTone: 'pyramid' },
      () => {
        if (level.id === 'sugar-foot') {
          // Paired L + R waves strictly aligned to 4/4 bars:
          // {dB:2,rx:2}*2 (16b = 4 bars) + {dB:1,rx:1}*2 (8b = 2 bars) + {dB:0.5,rx:0.5}*4 (8b = 2 bars) + BOOM(4)+relax(4) (8b = 2 bars) = 40 beats = 10 exact 4/4 bars!
          const waves = [
            { dB: 2, rx: 2, rapid: false }, { dB: 2, rx: 2, rapid: false },
            { dB: 1, rx: 1, rapid: true },  { dB: 1, rx: 1, rapid: true },
            { dB: 0.5, rx: 0.5, rapid: true }, { dB: 0.5, rx: 0.5, rapid: true },
            { dB: 0.5, rx: 0.5, rapid: true }, { dB: 0.5, rx: 0.5, rapid: true }
          ];
          waves.forEach((w) => {
            const first = diff >= 2 && rng() < 0.5 ? 'R' : 'L';
            const sec = first === 'L' ? 'R' : 'L';
            pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'squeeze', lane: first, durBeats: w.dB, baseCue: first === 'L' ? C.pySqL : C.pySqR, noteLabel: `${first} ${w.dB}拍`, isRapid: w.rapid });
            pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'relax', lane: 'both', durBeats: w.rx, baseCue: '换脚!', relaxLabel: '放平', isRapid: w.rapid });
            pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'squeeze', lane: sec, durBeats: w.dB, baseCue: sec === 'L' ? C.pySqL : C.pySqR, noteLabel: `${sec} ${w.dB}拍`, isRapid: w.rapid });
            pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'relax', lane: 'both', durBeats: w.rx, baseCue: '加速逼近!', relaxLabel: '放平', isRapid: w.rapid });
          });
          pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'squeeze', lane: 'both', durBeats: 4, baseCue: '双脚齐踩冲顶!', noteLabel: '双脚 BOOM!' });
          pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'relax', lane: 'both', durBeats: 4, baseCue: C.s1Rx, relaxLabel: '放平滑行' });
        } else if (level.id === 'shoulder-melt') {
          // 3/4 Safe Progressive Shoulder-Neck Release Pyramid (30 beats = 10 exact 3/4 bars, ZERO < 3 beat whips!)
          const steps = [
            ['squeeze', 'both', 6, '一阶 · 双肩深耸蓄压 (6拍)', '双肩深耸蓄压!'],
            ['relax', 'both', 3, '瞬间沉肩融化卸力', ''],
            ['squeeze', 'L', 3, '二阶 · 左倾拉伸右斜方肌', 'L 左倾拉肩'],
            ['relax', 'both', 3, '呼气回正松解右肩', ''],
            ['squeeze', 'R', 3, '三阶 · 右倾拉伸左斜方肌', 'R 右倾拉肩'],
            ['relax', 'both', 3, '呼气回正松解左肩', ''],
            ['squeeze', 'both', 6, '温泉顶峰 · 双肩深耸融压', '双肩温泉深耸!'],
            ['relax', 'both', 3, '长吐气彻底沉肩漂浮', '']
          ];
          steps.forEach(([kind, lane, dB, cue, lbl]) => {
            pushSeg({
              actIdx, totalActs, actName, mood: 'pyramid', kind, lane, durBeats: dB,
              baseCue: cue, noteLabel: lbl, relaxLabel: kind === 'relax' ? '沉肩融化滑行' : ''
            });
          });
        } else if (level.id === 'neck-stretch') {
          // 3/4 Scientific Progressive Static Hold Ladder (36 beats = 12 exact 3/4 bars = 24.0s):
          // Step 1: 3-beat (2.0s) 60° L/R horizontal turns -> Step 2: 6-beat (4.0s) 45° L/R levator deep stretch
          // -> Step 3: 9-beat (6.0s) gentle posterior suboccipital deep hold -> 3-beat calm neutral return!
          const ladder = [
            ['squeeze', 'L', 'turn', 3, '一阶平转 · 下巴微收慢向左转 60°', '左转看肩 3拍'],
            ['squeeze', 'R', 'turn', 3, '一阶平转 · 下巴微收慢向右转 60°', '右转看肩 3拍'],
            ['squeeze', 'both', 'flex', 3, '一阶过渡 · 轻低头舒展后颈', '轻低头 3拍'],
            ['relax', 'both', '', 3, '吸气缓慢抬头回正中立位', ''],
            ['squeeze', 'L', 'diag45', 6, '二阶深拉 · 左前45°低头拉伸右提肩胛肌', '左前45° 6拍'],
            ['squeeze', 'R', 'diag45', 6, '二阶深拉 · 右前45°低头拉伸左提肩胛肌', '右前45° 6拍'],
            ['squeeze', 'both', 'flex', 9, '三阶顶峰 · 9拍拉长后颈枕下肌群', '后颈深拉 9拍'],
            ['relax', 'both', '', 3, '长吸气缓慢抬头回正 · 彻底松绑', '']
          ];
          ladder.forEach(([kind, lane, pose, dB, cue, lbl]) => {
            pushSeg({
              actIdx, totalActs, actName, mood: 'pyramid', kind, lane, neckPose: pose, durBeats: dB,
              baseCue: cue, noteLabel: kind === 'squeeze' ? lbl : '', relaxLabel: kind === 'relax' ? '吸气缓慢回正' : ''
            });
          });
        } else if (level.id === 'bright-eyes') {
          // 6/8 (3 beats/bar) Gentle Celesta Pyramid: 6 -> 3 -> 1.5 -> 0.5 gentle blink wave (18 beats = 6 bars)!
          const waves = [
            [3, 'sq', '3拍润眼', false], [3, 'rx', '', false],
            [1, 'sq', '清屏眨', false], [0.5, 'rx', '', false], [1, 'sq', '清屏眨', false], [0.5, 'rx', '', false],
            [0.5, 'sq', '轻眨!', true], [0.5, 'rx', '', true], [0.5, 'sq', '轻眨!', true], [0.5, 'rx', '', true], [1, 'sq', '深闭!', false],
            [6, 'rx', '', false]
          ];
          waves.forEach(([dB, kTag, lbl, rap]) => {
            pushSeg({
              actIdx, totalActs, actName, mood: 'pyramid',
              kind: kTag === 'rx' ? 'relax' : 'squeeze',
              durBeats: dB,
              baseCue: kTag === 'rx' ? C.starGaze : C.pyBlink,
              noteLabel: kTag === 'sq' ? lbl : '',
              relaxLabel: '睁眼滑行',
              isRapid: rap
            });
          });
        } else if (bpb === 3) {
          // 3/4 Pyramid Rush (Carol / We Wish You) — exact 3-beat bar alignment (18 beats = 6 bars)!
          const bars3 = [
            [[2, 'sq', '2拍蓄', false], [1, 'rx', '', false]],
            [[2, 'sq', '2拍蓄', false], [1, 'rx', '', false]],
            [[1.5, 'sq', '1.5拍', false], [1.5, 'rx', '', false]],
            [[1, 'sq', '1拍提', true], [0.5, 'rx', '', true], [1, 'sq', '1拍提', true], [0.5, 'rx', '', true]],
            [[0.5, 'sq', '半拍!', true], [0.5, 'rx', '', true], [0.5, 'sq', '半拍!', true], [0.5, 'rx', '', true], [1, 'sq', '冲顶!', true]]
          ];
          const leadTxt = C.pySq || C.pyPulse || C.pyTap || '金字塔冲刺';
          bars3.forEach((bar) => {
            bar.forEach(([dB, kTag, lbl, rap]) => {
              pushSeg({
                actIdx, totalActs, actName, mood: 'pyramid',
                kind: kTag === 'rx' ? 'relax' : 'squeeze',
                durBeats: dB,
                baseCue: kTag === 'rx' ? C.pyRx : `${leadTxt} ${lbl}`,
                noteLabel: kTag === 'sq' ? lbl : '',
                relaxLabel: '放平',
                isRapid: rap
              });
            });
          });
          pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'relax', durBeats: 3, baseCue: '稳住呼吸', relaxLabel: '滑行放松' });
        } else {
          // 4/4 Pyramid Rush (Deck the Halls / Joy to the World) — exact 4-beat bars!
          const pairs = [
            { sq: 3, rx: 1, lbl: '3拍' },
            { sq: 2, rx: 2, lbl: '2拍' },
            { sq: 1.5, rx: 0.5, lbl: '1.5拍', rapid: true }, { sq: 1, rx: 1, lbl: '1拍', rapid: true },
            { sq: 0.5, rx: 0.5, lbl: '0.5拍!', rapid: true }, { sq: 0.5, rx: 0.5, lbl: '疾速!', rapid: true },
            { sq: 1, rx: 1, lbl: '稳住', rapid: true }, { sq: 2, rx: 2, lbl: '舒展' }
          ];
          const leadTxt = C.pySq || C.pyTap || '金字塔冲刺';
          pairs.forEach((st) => {
            pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'squeeze', durBeats: st.sq, baseCue: `${leadTxt} ${st.lbl}`, noteLabel: st.lbl, isRapid: Boolean(st.rapid) });
            pushSeg({ actIdx, totalActs, actName, mood: 'pyramid', kind: 'relax', durBeats: st.rx, baseCue: C.pyRx, relaxLabel: '滑行放松', isRapid: Boolean(st.rapid) });
          });
        }
      }
    );
  }

  /** ENDURANCE CLIMAX ACT: Strictly Bar-Locked Multi-Bar Deep Holds! */
  function addEnduranceAct(actIdx, totalActs, actName, { escalating = false, overdriveBoost = false } = {}) {
    pushAct(
      { idx: actIdx, key: 'endurance', name: actName, shortName: escalating ? '铁人极限耐力' : '终极深蓄冲刺', mood: 'endurance', previewTone: 'slow' },
      () => {
        const label = actNameFor(actIdx, escalating ? '铁人极限耐力' : '终极深蓄冲刺');
        if (level.id === 'neck-stretch') {
          // 3-Plane Clinical Deep Holds: [6, 6, 9] (1m/2m) or [6, 9, 12] (3m Ironman) + 3b calm neutral return!
          // Sequence: Left 45° Levator -> Right 45° Levator -> Centered Posterior Suboccipital Flex
          const holdsBeats = escalating ? [6, 9, 12] : [6, 6, 9];
          const plan = [
            { lane: 'L', pose: 'diag45', cueBase: '左前45°深拉右提肩胛肌', lblBase: '左前45°深拉' },
            { lane: 'R', pose: 'diag45', cueBase: '右前45°深拉左提肩胛肌', lblBase: '右前45°深拉' },
            { lane: 'both', pose: 'flex', cueBase: '温柔低头后颈深拉', lblBase: '后颈深拉' }
          ];
          plan.forEach((item, i) => {
            const hB = holdsBeats[i];
            const hd = Number((hB * beatSec).toFixed(1));
            pushSeg({
              actIdx, totalActs, actName: label, mood: 'endurance', kind: 'squeeze',
              lane: item.lane, neckPose: item.pose, durBeats: hB,
              baseCue: `${item.cueBase} · ${hB}拍`,
              noteLabel: `${item.lblBase} ${hd.toFixed(0)}s!`
            });
            pushSeg({
              actIdx, totalActs, actName: label, mood: 'endurance', kind: 'relax',
              lane: 'both', neckPose: '', durBeats: 3,
              baseCue: '吸气缓慢抬头回正 · 温暖松解',
              relaxLabel: '吸气缓慢回正'
            });
          });
          return;
        }
        const lane = level.laneMode === 'dual' ? 'both' : 'center';
        // Strictly bar-aligned durations in beats (every deep hold lands on Bar Downbeat!)
        const holdsBeats = bpb === 4
          ? (escalating ? [8, 12, 12] : overdriveBoost ? [8, 8, 12] : [6, 6, 8])
          : (level.id === 'bright-eyes' ? [6, 6, 9] : level.id === 'shoulder-melt' ? [6, 6, 9] : escalating ? [6, 9, 12] : [6, 6, 9]);
        const restsBeats = bpb === 4
          ? (escalating ? [4, 4, 4] : overdriveBoost ? [4, 4, 4] : [2, 2, 4])
          : [3, 3, 3];

        holdsBeats.forEach((hB, i) => {
          const hd = Number((hB * beatSec).toFixed(1));
          pushSeg({
            actIdx, totalActs, actName, mood: 'endurance', kind: 'squeeze', lane, durBeats: hB,
            baseCue: `${C.s3Sq} · ${hB}拍`,
            noteLabel: `深度蓄力 ${hd.toFixed(1)}s!`
          });
          pushSeg({
            actIdx, totalActs, actName, mood: 'endurance', kind: 'relax', lane,
            durBeats: restsBeats[i],
            baseCue: C.s3Rx,
            relaxLabel: '滑行放松'
          });
        });
      }
    );
  }

  // ==================== COMPOSE NONLINEAR ACTS (ALL BEAT-LOCKED!) ====================
  const totalActs = durationMin === 1 ? 3 : durationMin === 2 ? 5 : 7;

  // Prep = EXACTLY 1 FULL MUSICAL BAR (`beatsPerBar` beats)!
  const prepBeats = bpb;
  const prepEnd = prepBeats * beatSec;
  pushSeg({
    actIdx: 0, totalActs, actName: '准备出发', mood: 'warmup', kind: 'prep', lane: 'center', durBeats: prepBeats, baseCue: C.prep
  });

  // Scale cycles cleanly so 1/2/3 min sit around ~54-60s / ~104-120s / ~165-185s across all BPMs!
  const cycScale = (base4, base3 = base4) => (bpb === 3 ? base3 : base4);

  if (durationMin === 1) {
    addActWarmup(1, totalActs, '一幕 · 原曲唤醒');
    pushAct(
      { idx: 2, key: 'signature', name: `二幕 · ${C.dnaName}`, shortName: C.dnaName, mood: 'groove', previewTone: 'fast' },
      () => {
        if (level.id === 'sugar-foot') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else if (level.id === 'stress-fist') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', cycScale(2, 2));
        else if (level.id === 'shoulder-melt') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else if (level.id === 'neck-stretch') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else if (level.id === 'turtle-neck') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 3);
        else if (level.id === 'angel-wings') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', diff >= 2 ? 4 : 5);
        else if (level.id === 'bright-eyes') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
      }
    );
    addEnduranceAct(3, totalActs, '三幕 · 终极蓄力', { escalating: false, overdriveBoost: false });
  } else if (durationMin === 2) {
    addActWarmup(1, totalActs, '一幕 · 原曲唤醒');
    pushAct(
      { idx: 2, key: 'signature', name: `二幕 · ${C.dnaName}`, shortName: C.dnaName, mood: 'groove', previewTone: 'fast' },
      () => {
        if (level.id === 'sugar-foot') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else if (level.id === 'stress-fist') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 3);
        else if (level.id === 'shoulder-melt') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else if (level.id === 'turtle-neck') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 4);
        else if (level.id === 'angel-wings') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', diff >= 2 ? 5 : 6);
        else if (level.id === 'bright-eyes') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
      }
    );
    addBridgeAct(3, totalActs);
    pushAct(
      { idx: 4, key: 'overdrive', name: '四幕 · OVERDRIVE (+2半音升调!)', shortName: 'OVERDRIVE 升调狂飙', mood: 'overdrive', previewTone: 'overdrive' },
      () => {
        if (level.id === 'sugar-foot') addSignatureBlock(4, totalActs, '四幕 · OVERDRIVE', 'overdrive', 2);
        else if (level.id === 'stress-fist') addSignatureBlock(4, totalActs, '四幕 · OVERDRIVE', 'overdrive', 3);
        else if (level.id === 'shoulder-melt') addSignatureBlock(4, totalActs, '四幕 · OVERDRIVE', 'overdrive', 2);
        else if (level.id === 'neck-stretch') addSignatureBlock(4, totalActs, '四幕 · OVERDRIVE', 'overdrive', 2);
        else if (level.id === 'turtle-neck') addSignatureBlock(4, totalActs, '四幕 · OVERDRIVE', 'overdrive', 4);
        else if (level.id === 'angel-wings') addSignatureBlock(4, totalActs, '四幕 · OVERDRIVE', 'overdrive', diff >= 2 ? 5 : 5);
        else if (level.id === 'bright-eyes') addSignatureBlock(4, totalActs, '四幕 · OVERDRIVE', 'overdrive', 2);
        else addSignatureBlock(4, totalActs, '四幕 · OVERDRIVE', 'overdrive', 3);
      }
    );
    addEnduranceAct(5, totalActs, '五幕 · 巅峰深蓄', { escalating: false, overdriveBoost: true });
  } else {
    addActWarmup(1, totalActs, '一幕 · 序曲唤醒');
    pushAct(
      { idx: 2, key: 'groove', name: `二幕 · ${C.dnaName}`, shortName: C.dnaName, mood: 'groove', previewTone: 'fast' },
      () => {
        if (level.id === 'sugar-foot') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 3);
        else if (level.id === 'stress-fist') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 4);
        else if (level.id === 'shoulder-melt') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else if (level.id === 'neck-stretch') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 2);
        else if (level.id === 'turtle-neck') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 5);
        else if (level.id === 'angel-wings') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', diff >= 2 ? 6 : 6);
        else if (level.id === 'bright-eyes') addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 3);
        else addSignatureBlock(2, totalActs, `二幕 · ${C.dnaName}`, 'groove', 3);
      }
    );
    addPyramidRushAct(3, totalActs);
    addBridgeAct(4, totalActs);
    pushAct(
      { idx: 5, key: 'overdrive', name: '五幕 · OVERDRIVE (+2半音升调!)', shortName: 'OVERDRIVE 升调狂潮', mood: 'overdrive', previewTone: 'overdrive' },
      () => {
        if (level.id === 'sugar-foot') addSignatureBlock(5, totalActs, '五幕 · OVERDRIVE', 'overdrive', 3);
        else if (level.id === 'stress-fist') addSignatureBlock(5, totalActs, '五幕 · OVERDRIVE', 'overdrive', 4);
        else if (level.id === 'shoulder-melt') addSignatureBlock(5, totalActs, '五幕 · OVERDRIVE', 'overdrive', 2);
        else if (level.id === 'neck-stretch') addSignatureBlock(5, totalActs, '五幕 · OVERDRIVE', 'overdrive', 1);
        else if (level.id === 'turtle-neck') addSignatureBlock(5, totalActs, '五幕 · OVERDRIVE', 'overdrive', 5);
        else if (level.id === 'angel-wings') addSignatureBlock(5, totalActs, '五幕 · OVERDRIVE', 'overdrive', diff >= 2 ? 6 : 7);
        else if (level.id === 'bright-eyes') addSignatureBlock(5, totalActs, '五幕 · OVERDRIVE', 'overdrive', 4);
        else addSignatureBlock(5, totalActs, '五幕 · OVERDRIVE', 'overdrive', 4);
      }
    );
    addEnduranceAct(6, totalActs, '六幕 · 铁人极限耐力', { escalating: true });
    pushAct(
      { idx: 7, key: 'finale', name: '七幕 · FINALE 升调终章', shortName: 'FINALE 终章', mood: 'finale', previewTone: 'finale' },
      () => {
        const finCycles = level.id === 'sugar-foot' ? 2 : level.id === 'turtle-neck' ? 3 : level.id === 'angel-wings' ? 4 : 2;
        addSignatureBlock(7, totalActs, '七幕 · FINALE 终章', 'finale', finCycles);
        const lane = level.laneMode === 'dual' ? 'both' : 'center';
        const finHoldBeats = level.id === 'neck-stretch' ? 9 : (bpb === 4 ? 8 : 6);
        const finRelaxBeats = bpb === 4 ? 4 : 3;
        pushSeg({
          actIdx: 7, totalActs, actName: '七幕 · FINALE 终章', mood: 'finale', kind: 'squeeze', lane,
          neckPose: level.id === 'neck-stretch' ? 'flex' : '',
          durBeats: finHoldBeats, baseCue: C.finBoom, noteLabel: 'FINALE!'
        });
        pushSeg({ actIdx: 7, totalActs, actName: '七幕 · FINALE 终章', mood: 'finale', kind: 'relax', lane, durBeats: finRelaxBeats, baseCue: '大师完美冲线!', relaxLabel: '滑行放松' });
      }
    );
  }

  const totalDuration = beatCur * beatSec;
  const endTime = totalDuration;

  // ==================== BRIGHT-EYES EXCLUSIVE: STAR TRACKING EYE EXERCISE METADATA ====================
  // Zero changes to any durBeats or bar math! Strictly enriches long relax segments with eyeTrack choreography
  // and labels long closed-eye rests with audible chime guidance.
  if (level.id === 'bright-eyes') {
    const activeTrackPool = ['cw', 'ccw', 'lr', 'fig8'];
    const warmupTrackPool = ['cw', 'ccw', 'lr'];
    const bridgeTrackPool = ['lr', 'cw'];
    let warmupIdx = 0;
    let activeIdx = 0;
    let bridgeIdx = 0;

    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      const nt = notes.find(
        (n) => n.actIdx === seg.actIdx && Math.abs(n.startBeat - seg.startBeat) < 1e-6 && Math.abs(n.endBeat - seg.endBeat) < 1e-6
      );
      if (seg.mood !== 'bridge' && (seg.kind === 'squeeze' || seg.kind === 'half') && seg.durBeats >= 3) {
        seg.baseCue = seg.durBeats >= 6 ? '闭眼润泽 · 听铃音再睁眼' : '闭眼润泽 · 听铃再睁眼';
        seg.cueText = seg.baseCue;
        seg.noteLabel = '闭眼听铃';
        if (nt) {
          nt.label = '闭眼听铃';
        }
      } else if (seg.kind === 'relax' && seg.durBeats >= 3) {
        const trackMode = seg.mood === 'warmup'
          ? warmupTrackPool[warmupIdx++ % warmupTrackPool.length]
          : seg.mood === 'bridge'
            ? bridgeTrackPool[bridgeIdx++ % bridgeTrackPool.length]
            : activeTrackPool[activeIdx++ % activeTrackPool.length];
        const tMeta = EYE_TRACK_COPY[trackMode];
        seg.eyeTrack = trackMode;
        seg.baseCue = tMeta.baseCue;
        seg.cueText = tMeta.baseCue;
        seg.relaxLabel = tMeta.relaxLabel;
        if (nt) {
          nt.eyeTrack = trackMode;
          nt.relaxLabel = tMeta.relaxLabel;
        }
      }
    }
  }

  // ==================== LV.3 BEAT-LOCKED DYNAMIC CHRISTMAS EVENTS ====================
  // Ergonomic Safety Policy:
  // - Class A Soothing/Recovery levels (shoulder-melt / neck-stretch / turtle-neck / angel-wings / bright-eyes): ZERO turbo speedup!
  // - Class B Active/Dynamic levels (sugar-foot / stress-fist / kegel-arcade): allow turbo where biomechanically safe.
  if (diff === 3) {
    const eventPool = level.id === 'sugar-foot'
      ? ['mirror', 'turbo', 'gift', 'blizzard']
      : (level.id === 'shoulder-melt' || level.id === 'neck-stretch')
        ? ['mirror', 'gift', 'blizzard']
        : (level.id === 'stress-fist' || level.id === 'kegel-arcade')
          ? ['turbo', 'blizzard', 'gift']
          : ['gift', 'blizzard'];
    const targetEventCount = durationMin === 1 ? 2 : durationMin === 2 ? 3 : 5;
    const bridgeAct = acts.find((a) => a.mood === 'bridge');

    // Single-pass L/R & 左/右 swap — zero chance of double-flipping composite words!
    const swapLR = (txt) => {
      if (!txt) return txt;
      return String(txt).replace(/[LR]|左|右/g, (c) => ({ L: 'R', R: 'L', '左': '右', '右': '左' }[c]));
    };

    const flipLane = (lane) => (lane === 'L' ? 'R' : lane === 'R' ? 'L' : lane);

    const snapToSegBoundary = (targetBeat, preferSide = 'start') => {
      const bounds = [];
      for (const s of segments) {
        if (s.kind === 'prep') continue;
        bounds.push(preferSide === 'end' ? s.endBeat : s.startBeat);
      }
      bounds.push(beatCur);
      const uniq = Array.from(new Set(bounds)).sort((a, b) => a - b);
      let best = uniq[0] ?? targetBeat;
      let bestDiff = Math.abs(best - targetBeat);
      for (const b of uniq) {
        const d = Math.abs(b - targetBeat);
        if (d < bestDiff - 1e-6 || (Math.abs(d - bestDiff) <= 1e-6 && b > best)) {
          best = b;
          bestDiff = d;
        }
      }
      return best;
    };

    // Always snap event cursors to exact musical Bar Downbeats (beat % bpb === 0)!
    let cursorBeat = bpb * 6; // ~10–12s in

    for (let i = 0; i < targetEventCount && cursorBeat < beatCur - bpb * 4; i++) {
      if (bridgeAct && cursorBeat + bpb * 4 > bridgeAct.startBeat - bpb * 2 && cursorBeat < bridgeAct.endBeat + bpb * 2) {
        cursorBeat = Math.ceil((bridgeAct.endBeat + bpb * 2) / bpb) * bpb;
      }
      if (cursorBeat >= beatCur - bpb * 4) break;

      const evKey = eventPool[i % eventPool.length];
      const evDef = CHRISTMAS_EVENTS[evKey];
      const durBeats = bpb === 4 ? evDef.durBeats4 : evDef.durBeats3;
      const endBeatEv = Math.min(beatCur - bpb, cursorBeat + durBeats);
      if (endBeatEv <= cursorBeat + bpb) break;

      const startT = cursorBeat * beatSec;
      const endT = endBeatEv * beatSec;

      // Event preview banner 2 beats before trigger!
      stagePreviews.push({
        start: Math.max(beatSec * 2, startT - beatSec * 2),
        end: startT + 0.14,
        text: `🎄 圣诞事件 · ${evDef.icon} ${evDef.name}!`,
        tone: 'overdrive',
        isEvent: true
      });

      if (evKey === 'gift') {
        // Pick an existing non-bridge squeeze segment (>= 6 beats) starting closest to cursorBeat to dress as a true Bar-Locked Super Gift Box!
        const cand = notes
          .filter((n) => n.kind === 'squeeze' && !n.giftBox && n.mood !== 'bridge' && n.durBeats >= 6 && Math.abs(n.startBeat - cursorBeat) <= bpb * 4)
          .sort((a, b) => Math.abs(a.startBeat - cursorBeat) - Math.abs(b.startBeat - cursorBeat))[0];
        if (cand) {
          cand.giftBox = true;
          const segMatch = segments.find(
            (s) => s.kind !== 'prep' && s.actIdx === cand.actIdx && Math.abs(s.startBeat - cand.startBeat) < 1e-6 && Math.abs(s.endBeat - cand.endBeat) < 1e-6
          );
          if (segMatch) {
            segMatch.giftBox = true;
            segMatch.actName = '🎁 超级礼盒';
          }
          events.push({
            id: evKey,
            icon: evDef.icon,
            name: evDef.name,
            shortBadge: `🎁 ${(cand.durBeats * beatSec).toFixed(1)}s 超级礼盒撑到底!`,
            startBeat: cand.startBeat,
            endBeat: cand.endBeat + 1,
            start: cand.start,
            end: cand.end + beatSec,
            rate: 1.0
          });
          cursorBeat = Math.ceil((cand.endBeat + bpb * 4) / bpb) * bpb;
          continue;
        }
      }

      if (evKey === 'mirror') {
        // Snap mirror boundaries strictly onto segment boundaries so a single note is NEVER split in half!
        let mStartBeat = snapToSegBoundary(cursorBeat, 'start');
        let mEndBeat = snapToSegBoundary(Math.min(beatCur - bpb, mStartBeat + durBeats), 'end');
        if (mEndBeat <= mStartBeat + 2) {
          mEndBeat = snapToSegBoundary(Math.min(beatCur - bpb, mStartBeat + Math.max(6, durBeats)), 'end');
        }
        const mStartT = mStartBeat * beatSec;
        const mEndT = mEndBeat * beatSec;

        // Replace preview banner timing to match exact snapped mirrorStart
        const lastPreview = stagePreviews[stagePreviews.length - 1];
        if (lastPreview && lastPreview.isEvent) {
          lastPreview.start = Math.max(beatSec * 2, mStartT - beatSec * 2);
          lastPreview.end = mStartT + 0.14;
        }

        const mirrorEv = {
          id: evKey,
          icon: evDef.icon,
          name: evDef.name,
          shortBadge: evDef.shortBadge,
          startBeat: mStartBeat,
          endBeat: mEndBeat,
          start: mStartT,
          end: mEndT,
          rate: 1.0,
          baked: true
        };
        events.push(mirrorEv);
        cursorBeat = Math.ceil((mEndBeat + bpb * 5) / bpb) * bpb;
        continue;
      }

      events.push({
        id: evKey,
        icon: evDef.icon,
        name: evDef.name,
        shortBadge: evDef.shortBadge,
        startBeat: cursorBeat,
        endBeat: endBeatEv,
        start: startT,
        end: endT,
        rate: evKey === 'turbo' ? 1.15 : 1.0
      });
      cursorBeat = Math.ceil((endBeatEv + bpb * 5) / bpb) * bpb;
    }

    // Static Bake of ALL Mirror Events directly onto segments & notes (Single Source of Truth -> ZERO mid-flight note teleport!)
    for (const ev of events) {
      if (ev.id !== 'mirror') continue;
      for (const seg of segments) {
        if (seg.kind === 'prep') continue;
        if (seg.startBeat >= ev.startBeat - 1e-6 && seg.endBeat <= ev.endBeat + 1e-6) {
          seg.lane = flipLane(seg.lane);
          seg.mirrored = true;
          seg.baseCue = swapLR(seg.baseCue);
          const mirroredCue = swapLR(seg.cueText);
          seg.cueText = mirroredCue.startsWith('⇄') ? mirroredCue : `⇄ ${mirroredCue}`;
          seg.noteLabel = swapLR(seg.noteLabel);
        }
      }
      for (const nt of notes) {
        if (nt.startBeat >= ev.startBeat - 1e-6 && nt.endBeat <= ev.endBeat + 1e-6) {
          nt.lane = flipLane(nt.lane);
          nt.mirrored = true;
          nt.label = swapLR(nt.label);
        }
      }
    }

    stagePreviews.sort((a, b) => a.start - b.start);
    events.sort((a, b) => a.start - b.start);
  }

  const durationMeta = getDurationMeta(durationMin);
  const actChainText = acts.map((a) => a.shortName).join(' → ');
  const seedTag = diff >= 2 ? `#${chartSeed.toString(16).toUpperCase().padStart(4, '0')}` : '';

  return {
    level,
    song,
    beatsPerBar: bpb,
    timeSigLabel: song.timeSigLabel,
    durationMin,
    durationMeta,
    difficulty: diff,
    difficultyMeta: diffMeta,
    chartSeed,
    seedTag,
    bpm: song.bpm,
    beatSec,
    prepBeats,
    prepEnd,
    totalBeats: beatCur,
    endTime,
    totalDuration,
    maxCombo: combo,
    acts,
    events,
    actSummary: `${acts.length} 幕 · ${actChainText}`,
    shortActPreview: `${song.titleEn} · ${song.timeSigLabel} · ${acts.length} 幕 · ${Math.round(totalDuration)}s`,
    segments,
    notes,
    stagePreviews
  };
}

export function buildLevelTimeline(level, durationMin = 1, opts = {}) {
  return makeComposer(level, Number(durationMin) || 1, opts);
}

export function getActiveChristmasEvent(timeline, elapsed) {
  if (!timeline?.events?.length) return null;
  for (const ev of timeline.events) {
    if (elapsed >= ev.start && elapsed < ev.end) return ev;
  }
  return null;
}

export function computeComboAtTime(timeline, elapsed, seg) {
  if (!timeline || !seg) return 0;
  if (elapsed >= timeline.endTime) return timeline.maxCombo;
  if ((seg.kind !== 'squeeze' && seg.kind !== 'half') || !seg.comboStepSec) {
    return seg.comboEnd || 0;
  }
  const local = Math.max(0, elapsed - seg.start);
  const ticks = Math.min(seg.comboEnd - seg.comboStart, Math.floor(local / seg.comboStepSec) + 1);
  return Math.min(timeline.maxCombo, seg.comboStart + Math.max(1, ticks));
}

export function findSegmentAt(timeline, elapsed) {
  if (!timeline) return null;
  if (elapsed >= timeline.endTime) {
    return {
      stage: 'complete',
      stageIdx: timeline.acts.length + 1,
      actIdx: timeline.acts.length,
      totalActs: timeline.acts.length,
      actName: '全幕通关',
      mood: 'finale',
      kind: 'complete',
      lane: 'center',
      startBeat: timeline.totalBeats,
      endBeat: timeline.totalBeats + 1,
      durBeats: 1,
      start: timeline.endTime,
      end: timeline.endTime + 1,
      dur: 1,
      progress: 1,
      remaining: 0,
      baseCue: timeline.level.victoryTitle,
      cueText: timeline.level.victoryTitle,
      comboStart: timeline.maxCombo,
      comboEnd: timeline.maxCombo
    };
  }
  const e = Math.max(0, elapsed);
  let lo = 0;
  let hi = timeline.segments.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const s = timeline.segments[mid];
    if (e < s.start) hi = mid - 1;
    else if (e >= s.end) lo = mid + 1;
    else {
      s.progress = s.dur ? Math.max(0, Math.min(1, (e - s.start) / s.dur)) : 1;
      s.remaining = Math.max(0.1, s.end - e);
      return s;
    }
  }
  const last = timeline.segments[timeline.segments.length - 1];
  last.progress = 1;
  last.remaining = 0.1;
  return last;
}

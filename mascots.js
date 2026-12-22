/**
 * FLEX / BEAT ARCADE · Championship-Grade 2D Vector Mascots + Limited Christmas Skins (v10)
 * Toggle `svg.classList.toggle('is-xmas', christmasMode)` to seamlessly swap ALL 6 mascots
 * between Cyber Arcade Original and Cyber Warm-Winter Christmas Limited Edition!
 */

export function getMascotSVGMarkup(type, idSuffix = 'main') {
  const uid = `${type}-${idSuffix}`;
  switch (type) {
    case 'peach':
      return `
        <svg class="mascot-svg" viewBox="0 0 220 220" aria-label="水蜜桃吉祥物">
          <defs>
            <radialGradient id="peachBody-${uid}" cx="38%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#fff6ee"/>
              <stop offset="28%" stop-color="#ffd5c2"/>
              <stop offset="68%" stop-color="#ff8da3"/>
              <stop offset="100%" stop-color="#e54e75"/>
            </radialGradient>
            <radialGradient id="peachGloss-${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(255,255,255,0.78)"/>
              <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
            </radialGradient>
            <linearGradient id="leafA-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#afff8a"/>
              <stop offset="55%" stop-color="#40d67a"/>
              <stop offset="100%" stop-color="#198754"/>
            </linearGradient>
            <linearGradient id="leafB-${uid}" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#96f8ff"/>
              <stop offset="55%" stop-color="#2fd49c"/>
              <stop offset="100%" stop-color="#13755d"/>
            </linearGradient>
            <linearGradient id="xmasCap-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ff6b6b"/>
              <stop offset="55%" stop-color="#e62946"/>
              <stop offset="100%" stop-color="#a8102b"/>
            </linearGradient>
            <filter id="softGlow-${uid}" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#ff7287" flood-opacity="0.38"/>
            </filter>
          </defs>
          <g class="mascot-rig" filter="url(#softGlow-${uid})">
            <!-- Original Lush Crown Leaves -->
            <g class="xmas-orig-only peach-crown" transform="translate(110, 48)">
              <path d="M-2,6 C-16,-22 -48,-24 -52,-8 C-36,12 -14,16 -2,6 Z" fill="url(#leafA-${uid})" stroke="rgba(255,255,255,0.48)" stroke-width="1.5"/>
              <path d="M-4,4 Q-26,-6 -42,-6" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.8" stroke-linecap="round"/>
              <path d="M2,6 C16,-26 50,-24 54,-6 C38,14 14,17 2,6 Z" fill="url(#leafB-${uid})" stroke="rgba(255,255,255,0.50)" stroke-width="1.5"/>
              <path d="M4,4 Q28,-6 44,-6" fill="none" stroke="rgba(255,255,255,0.48)" stroke-width="1.8" stroke-linecap="round"/>
              <path d="M0,8 Q-3,-12 4,-24" fill="none" stroke="#9c6244" stroke-width="6.5" stroke-linecap="round"/>
              <path d="M-1,6 Q-3,-10 2,-20" fill="none" stroke="#d89b79" stroke-width="2" stroke-linecap="round"/>
            </g>
            <!-- XMAS LIMITED: Jaunty Slouchy Mini Santa Hat tucked right on top! -->
            <g class="xmas-only" transform="translate(110, 54)">
              <!-- Floppy red velvet cap leaning right -->
              <path d="M-26,2 C-20,-28 8,-42 36,-26 C26,-16 18,-6 22,2 Z" fill="url(#xmasCap-${uid})" stroke="rgba(255,235,235,0.68)" stroke-width="1.6"/>
              <path d="M-28,2 Q0,-8 26,2 Q24,10 -2,8 Q-28,10 -28,2 Z" fill="#fff8f4" stroke="rgba(220,190,190,0.4)" stroke-width="1.2"/>
              <!-- Fluffy pom-pom bouncing on tip -->
              <circle cx="38" cy="-23" r="9.5" fill="#fffaf7" stroke="rgba(255,220,225,0.65)" stroke-width="1.2"/>
              <!-- Tiny holly leaf accent -->
              <path d="M-16,3 C-24,-6 -36,-4 -34,4 C-26,9 -18,7 -16,3 Z" fill="#2fd478"/>
              <circle cx="-18" cy="4" r="3.4" fill="#ffd24c"/>
            </g>
            <!-- Plump velvety peach silhouette -->
            <path class="peach-torso" d="M110,54
              C74,52 42,84 42,126
              C42,164 72,186 96,179
              C104,177 108,171 110,167
              C112,171 116,177 124,179
              C148,186 178,164 178,126
              C178,84 146,52 110,54 Z"
              fill="url(#peachBody-${uid})" stroke="rgba(255,244,240,0.62)" stroke-width="2"/>
            <path d="M110,58 C103,75 102,94 110,114" fill="none" stroke="rgba(218,68,108,0.22)" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="76" cy="95" rx="22" ry="33" transform="rotate(-18 76 95)" fill="url(#peachGloss-${uid})"/>
            <circle cx="87" cy="74" r="6" fill="rgba(255,255,255,0.58)"/>
            <ellipse class="m-blush" cx="71" cy="138" rx="16" ry="9.5" fill="#ff4575" opacity="0.50"/>
            <ellipse class="m-blush" cx="149" cy="138" rx="16" ry="9.5" fill="#ff4575" opacity="0.50"/>
          </g>
          ${renderCuteFaceGroup(110, 126, uid, undefined, '#5c162d')}
        </svg>`;

    case 'sugar-feet':
      return `
        <svg class="mascot-svg" viewBox="0 0 220 220" aria-label="双脚发电圣诞毛线袜吉祥物">
          <defs>
            <linearGradient id="footL-${uid}" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stop-color="#b4fff8"/>
              <stop offset="45%" stop-color="#28ebd8"/>
              <stop offset="100%" stop-color="#0a8ea6"/>
            </linearGradient>
            <linearGradient id="footR-${uid}" x1="85%" y1="10%" x2="15%" y2="95%">
              <stop offset="0%" stop-color="#ffc8e6"/>
              <stop offset="45%" stop-color="#ff5ca8"/>
              <stop offset="100%" stop-color="#b51d68"/>
            </linearGradient>
            <linearGradient id="batBg-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="rgba(255,255,255,0.24)"/>
              <stop offset="100%" stop-color="rgba(12,26,54,0.78)"/>
            </linearGradient>
            <!-- Red/White Knitted Christmas Sock ClipPaths -->
            <clipPath id="sockClipL-${uid}">
              <path d="M44,92 C44,82 88,82 94,94 C99,108 99,128 90,142 C81,152 50,152 38,140 C28,130 34,110 44,92 Z"/>
            </clipPath>
            <clipPath id="sockClipR-${uid}">
              <path d="M176,92 C176,82 132,82 126,94 C121,108 121,128 130,142 C139,152 170,152 182,140 C192,130 186,110 176,92 Z"/>
            </clipPath>
            <clipPath id="glucClip-${uid}">
              <rect x="30" y="160" width="160" height="32" rx="9"/>
            </clipPath>
          </defs>

          <!-- ORIGINAL: Top Neon Energy Battery -->
          <g class="xmas-orig-only sugar-battery" transform="translate(52, 16)">
            <rect x="0" y="4" width="108" height="28" rx="8.5" fill="url(#batBg-${uid})" stroke="rgba(255,255,255,0.48)" stroke-width="2"/>
            <rect x="108" y="11" width="8" height="14" rx="3" fill="rgba(255,255,255,0.75)"/>
            <rect class="bat-seg" data-i="0" x="5" y="9" width="22" height="18" rx="4" fill="#28ebd8"/>
            <rect class="bat-seg" data-i="1" x="30" y="9" width="22" height="18" rx="4" fill="#28ebd8"/>
            <rect class="bat-seg" data-i="2" x="55" y="9" width="22" height="18" rx="4" fill="#ffae42"/>
            <rect class="bat-seg" data-i="3" x="80" y="9" width="23" height="18" rx="4" fill="#ff5ca8"/>
          </g>

          <!-- XMAS LIMITED: Mini Neon Christmas Tree Battery (lights up tier-by-tier -> Golden Topper Star!) -->
          <g class="xmas-only sugar-xmas-tree" transform="translate(110, 32)">
            <!-- Tree silhouette glow -->
            <polygon points="0,-24 -22,8 22,8" fill="#136b47" stroke="#5effc4" stroke-width="1.4"/>
            <polygon points="0,-6 -30,26 30,26" fill="#0f573d" stroke="#5effc4" stroke-width="1.4"/>
            <!-- 4 Progressive Glowing Light Tiers (bottom -> top!) -->
            <circle class="bat-seg" data-i="0" cx="-13" cy="19" r="4.6" fill="#ff5ca8"/>
            <circle class="bat-seg" data-i="0" cx="13" cy="19" r="4.6" fill="#2ef2e2"/>
            <circle class="bat-seg" data-i="1" cx="-9" cy="10" r="4.2" fill="#ffd24c"/>
            <circle class="bat-seg" data-i="1" cx="9" cy="10" r="4.2" fill="#ff7052"/>
            <circle class="bat-seg" data-i="2" cx="-5" cy="1" r="3.8" fill="#64ffda"/>
            <circle class="bat-seg" data-i="2" cx="5" cy="1" r="3.8" fill="#ffd24c"/>
            <circle class="bat-seg" data-i="3" cx="0" cy="-8" r="4.0" fill="#ff7eb6"/>
            <!-- Golden Star Topper (ignites brightly at 100%!) -->
            <path class="tree-star-top" d="M0,-32 L2.5,-25.5 L9,-25 L3.8,-21 L5.5,-14.5 L0,-18 L-5.5,-14.5 L-3.8,-21 L-9,-25 L-2.5,-25.5 Z" fill="#ffe166" stroke="#ffffff" stroke-width="1"/>
          </g>

          <!-- Dynamic Lightning Arcs shooting from Left & Right Feet straight into Tree/Battery! -->
          <path class="bolt-arc-l" d="M64,84 Q66,64 84,48" fill="none" stroke="#7effef" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="6 4" opacity="0"/>
          <path class="bolt-arc-r" d="M156,84 Q154,64 136,48" fill="none" stroke="#ff9fd4" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="6 4" opacity="0"/>

          <!-- LEFT CHIBI FOOT (Original Cyan OR Red/White Striped Christmas Knit Sock!) -->
          <g class="foot-left">
            <circle class="xmas-orig-only" cx="52" cy="84" r="6.2" fill="#6bfdf2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <circle class="xmas-orig-only" cx="62" cy="79" r="5.5" fill="#6bfdf2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <circle class="xmas-orig-only" cx="72" cy="79" r="5.3" fill="#6bfdf2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <circle class="xmas-orig-only" cx="81" cy="82" r="4.9" fill="#6bfdf2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <circle class="xmas-orig-only" cx="88" cy="87" r="4.6" fill="#6bfdf2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <path d="M44,92 C44,82 88,82 94,94 C99,108 99,128 90,142 C81,152 50,152 38,140 C28,130 34,110 44,92 Z"
              fill="url(#footL-${uid})" stroke="rgba(255,255,255,0.68)" stroke-width="2"/>
            <ellipse cx="70" cy="121" rx="22" ry="18" fill="rgba(255,255,255,0.16)"/>
            <!-- Christmas Red/White Striped Knitted Sock Overlay -->
            <g class="xmas-only" clip-path="url(#sockClipL-${uid})">
              <rect x="30" y="80" width="76" height="78" fill="#d9223e"/>
              <rect x="30" y="96" width="76" height="10" fill="#fff5eb"/>
              <rect x="30" y="116" width="76" height="10" fill="#fff5eb"/>
              <rect x="30" y="136" width="76" height="10" fill="#fff5eb"/>
              <!-- Knit diagonal herringbone shimmer -->
              <path d="M36,92 L96,120 M34,110 L94,138" stroke="rgba(255,255,255,0.16)" stroke-width="3"/>
            </g>
            <!-- Fluffy White Fur Cuff (Xmas) -->
            <path class="xmas-only" d="M40,86 Q48,78 58,82 Q68,78 78,82 Q88,78 96,86 Q94,95 86,93 Q76,96 68,92 Q58,96 48,93 Q40,95 40,86 Z"
              fill="#fffaf5" stroke="rgba(255,215,220,0.75)" stroke-width="1.3"/>
            <circle cx="72" cy="120" r="14" fill="#09384c" stroke="rgba(255,255,255,0.85)" stroke-width="1.8"/>
            <text x="72" y="121" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="14" font-weight="900">L</text>
          </g>

          <!-- RIGHT CHIBI FOOT (Original Rose OR Red/White Striped Christmas Knit Sock!) -->
          <g class="foot-right">
            <circle class="xmas-orig-only" cx="168" cy="84" r="6.2" fill="#ff9fd2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <circle class="xmas-orig-only" cx="158" cy="79" r="5.5" fill="#ff9fd2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <circle class="xmas-orig-only" cx="148" cy="79" r="5.3" fill="#ff9fd2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <circle class="xmas-orig-only" cx="139" cy="82" r="4.9" fill="#ff9fd2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <circle class="xmas-orig-only" cx="132" cy="87" r="4.6" fill="#ff9fd2" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
            <path d="M176,92 C176,82 132,82 126,94 C121,108 121,128 130,142 C139,152 170,152 182,140 C192,130 186,110 176,92 Z"
              fill="url(#footR-${uid})" stroke="rgba(255,255,255,0.68)" stroke-width="2"/>
            <ellipse cx="150" cy="121" rx="22" ry="18" fill="rgba(255,255,255,0.16)"/>
            <!-- Christmas Red/White Striped Knitted Sock Overlay -->
            <g class="xmas-only" clip-path="url(#sockClipR-${uid})">
              <rect x="114" y="80" width="76" height="78" fill="#d9223e"/>
              <rect x="114" y="96" width="76" height="10" fill="#fff5eb"/>
              <rect x="114" y="116" width="76" height="10" fill="#fff5eb"/>
              <rect x="114" y="136" width="76" height="10" fill="#fff5eb"/>
              <path d="M184,92 L124,120 M186,110 L126,138" stroke="rgba(255,255,255,0.16)" stroke-width="3"/>
            </g>
            <path class="xmas-only" d="M124,86 Q132,78 142,82 Q152,78 162,82 Q172,78 180,86 Q180,95 172,93 Q162,96 152,92 Q144,96 134,93 Q126,95 124,86 Z"
              fill="#fffaf5" stroke="rgba(255,215,220,0.75)" stroke-width="1.3"/>
            <circle cx="148" cy="120" r="14" fill="#520d34" stroke="rgba(255,255,255,0.85)" stroke-width="1.8"/>
            <text x="148" y="120" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="14" font-weight="900">R</text>
          </g>

          <path class="sugar-bolt" d="M112,102 L103,120 L111,120 L107,138 L119,116 L111,116 Z" fill="#ffe169"/>

          <!-- Strictly Clipped Mini Glucose Meter Window -->
          <g class="sugar-curve-box">
            <rect x="28" y="158" width="164" height="36" rx="10" fill="rgba(5,16,34,0.86)" stroke="rgba(120,235,255,0.45)" stroke-width="1.6"/>
            <g clip-path="url(#glucClip-${uid})">
              <rect x="76" y="166" width="112" height="10" fill="rgba(46,242,210,0.14)"/>
              <text x="36" y="180" fill="rgba(190,236,255,0.86)" font-size="10" font-weight="800">血糖曲线</text>
              <path class="sugar-curve-line" d="M82,175 Q106,162 128,175 T184,175" fill="none" stroke="#ff7052" stroke-width="3.2" stroke-linecap="round"/>
            </g>
          </g>
        </svg>`;

    case 'turtle':
      return `
        <svg class="mascot-svg" viewBox="0 0 220 220" aria-label="反乌龟颈圣诞小鹿吉祥物">
          <defs>
            <radialGradient id="shellG-${uid}" cx="38%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#a4ffe3"/>
              <stop offset="44%" stop-color="#28c794"/>
              <stop offset="100%" stop-color="#0d6658"/>
            </radialGradient>
            <radialGradient id="headG-${uid}" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#eaffdf"/>
              <stop offset="60%" stop-color="#88eb93"/>
              <stop offset="100%" stop-color="#35a45f"/>
            </radialGradient>
          </defs>

          <!-- Tiny Glowing Office Laptop on Right -->
          <g class="turtle-laptop" transform="translate(174, 140)">
            <rect x="-4" y="-32" width="44" height="30" rx="5" fill="#0d2238" stroke="#58e2ff" stroke-width="2"/>
            <line x1="3" y1="-23" x2="22" y2="-23" stroke="#38e8dc" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="3" y1="-16" x2="31" y2="-16" stroke="#ffd166" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="3" y1="-9" x2="18" y2="-9" stroke="#ff7eb6" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M-10,1 L44,1 L40,7 L-8,7 Z" fill="#7aa2c4"/>
          </g>

          <!-- Left Office-Worker Turtle Shell -->
          <g class="turtle-shell">
            <rect x="44" y="156" width="18" height="16" rx="7" fill="#5ed97c" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
            <rect x="88" y="156" width="18" height="16" rx="7" fill="#5ed97c" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
            <ellipse cx="76" cy="144" rx="46" ry="22" fill="#f7e3b5" stroke="rgba(255,255,255,0.45)" stroke-width="1.8"/>
            <path d="M22,144 C22,92 48,74 76,74 C104,74 130,92 130,144 Z" fill="url(#shellG-${uid})" stroke="rgba(255,255,255,0.68)" stroke-width="2.2"/>
            <polygon points="76,84 97,96 97,120 76,132 55,120 55,96" fill="rgba(255,255,255,0.20)" stroke="rgba(255,255,255,0.48)" stroke-width="1.6"/>
            <line x1="55" y1="96" x2="32" y2="108" stroke="rgba(255,255,255,0.36)" stroke-width="2"/>
            <line x1="97" y1="96" x2="120" y2="108" stroke="rgba(255,255,255,0.36)" stroke-width="2"/>
            <line x1="76" y1="132" x2="76" y2="147" stroke="rgba(255,255,255,0.36)" stroke-width="2"/>
            <ellipse cx="58" cy="94" rx="12" ry="7" fill="rgba(255,255,255,0.36)" transform="rotate(-22 58 94)"/>
          </g>

          <!-- ORIGINAL: Radiant Golden Swan Crown -->
          <g class="xmas-orig-only turtle-crown" opacity="0">
            <path d="M84,22 L93,36 L102,14 L111,36 L120,22 L117,42 L87,42 Z" fill="#ffd95e" stroke="#fff7cc" stroke-width="1.6"/>
            <circle cx="102" cy="14" r="3" fill="#fff"/>
            <path d="M150,48 L152,54 L158,56 L152,58 L150,64 L148,58 L142,56 L148,54 Z" fill="#ffe680"/>
            <path d="M174,30 L175.5,34 L179.5,35.5 L175.5,37 L174,41 L172.5,37 L168.5,35.5 L172.5,34 Z" fill="#7affea"/>
          </g>

          <!-- XMAS LIMITED: Radiant Glowing Reindeer Antlers + Star Halo (pops on Squeeze!) -->
          <g class="xmas-only turtle-xmas-antlers" opacity="0">
            <!-- Left & Right luminous golden-crimson glowing reindeer antlers -->
            <path d="M-12,-20 L-22,-36 M-18,-29 L-10,-34 M-15,-25 L-25,-26" stroke="#ffd966" stroke-width="4.2" stroke-linecap="round" fill="none"/>
            <path d="M12,-20 L22,-36 M18,-29 L10,-34 M15,-25 L25,-26" stroke="#ffd966" stroke-width="4.2" stroke-linecap="round" fill="none"/>
            <!-- Glowing little Rudolph nose dot + headband star -->
            <circle cx="-22" cy="-36" r="2.8" fill="#fff7c2"/>
            <circle cx="22" cy="-36" r="2.8" fill="#fff7c2"/>
            <circle cx="0" cy="-24" r="3.6" fill="#ff4d6d" stroke="#fff" stroke-width="1.2"/>
            <!-- Golden halo arc -->
            <ellipse cx="0" cy="-34" rx="18" ry="4.5" fill="none" stroke="#ffe87c" stroke-width="2" opacity="0.88"/>
          </g>

          <!-- SINGLE EXTENSIBLE NECK & SINGLE TURTLE HEAD -->
          <g class="turtle-neck-unit">
            <path class="turtle-neck-path" d="M104,116 Q146,112 182,124 Q146,128 104,132 Z" fill="#7be08b" stroke="rgba(255,255,255,0.48)" stroke-width="1.6"/>
            <g class="turtle-head" transform="translate(182, 120)">
              <circle cx="0" cy="0" r="24" fill="url(#headG-${uid})" stroke="rgba(255,255,255,0.72)" stroke-width="2.2"/>
              <ellipse cx="11" cy="2" rx="16" ry="12" fill="rgba(255,255,255,0.16)"/>
              <circle cx="-8" cy="-3" r="7" fill="rgba(255,255,255,0.28)" stroke="#1e3446" stroke-width="2"/>
              <circle cx="9" cy="-3" r="7" fill="rgba(255,255,255,0.28)" stroke="#1e3446" stroke-width="2"/>
              <line x1="-1" y1="-3" x2="2" y2="-3" stroke="#1e3446" stroke-width="2"/>
              <!-- XMAS RELAX: Jaunty Tilted Red Santa Hat while slouching at laptop! -->
              <g class="xmas-only turtle-xmas-hat">
                <path d="M-20,-16 C-12,-40 12,-42 24,-22 C12,-18 -6,-14 -20,-16 Z" fill="#e62946" stroke="rgba(255,240,240,0.75)" stroke-width="1.3"/>
                <path d="M-21,-15 Q-2,-23 19,-19 Q18,-13 -4,-12 Q-21,-11 -21,-15 Z" fill="#fffaf6"/>
                <circle cx="25" cy="-21" r="5.5" fill="#fffaf6" stroke="rgba(255,210,210,0.6)" stroke-width="1"/>
              </g>
              <!-- Single unified facial expression set -->
              <g class="expr-relax">
                <circle cx="-7" cy="-3" r="2.5" fill="#172836"/><circle cx="10" cy="-3" r="2.5" fill="#172836"/>
                <circle cx="-6" cy="-4" r="0.9" fill="#fff"/><circle cx="11" cy="-4" r="0.9" fill="#fff"/>
                <path d="M-3,7 Q2,5 7,8" fill="none" stroke="#1c4f36" stroke-width="2.2" stroke-linecap="round"/>
              </g>
              <g class="expr-squeeze">
                <path d="M-11,-6 L-5,-3 L-11,0" fill="none" stroke="#123d2a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M13,-6 L7,-3 L13,0" fill="none" stroke="#123d2a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="1" cy="6" r="2.4" fill="#123d2a"/>
              </g>
              <g class="expr-victory">
                <path d="M-11,-1 Q-7,-7 -3,-1" fill="none" stroke="#123d2a" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M5,-1 Q9,-7 13,-1" fill="none" stroke="#123d2a" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M-3,6 Q2,12 7,6" fill="none" stroke="#123d2a" stroke-width="2.4" stroke-linecap="round"/>
              </g>
              <ellipse cx="-13" cy="6" rx="4.5" ry="2.8" fill="#ff7498" opacity="0.6"/>
              <!-- XMAS SQUEEZE: Glowing Red Rudolph Nose! -->
              <circle class="xmas-only turtle-red-nose" cx="2" cy="3" r="3.8" fill="#ff3655" opacity="0"/>
            </g>
          </g>
        </svg>`;

    case 'butterfly':
      return `
        <svg class="mascot-svg" viewBox="0 0 220 220" aria-label="极光冰晶雪花蝶翼吉祥物">
          <defs>
            <linearGradient id="wingL-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f2c2ff"/>
              <stop offset="46%" stop-color="#a25eff"/>
              <stop offset="100%" stop-color="#30d8ff"/>
            </linearGradient>
            <linearGradient id="wingR-${uid}" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f2c2ff"/>
              <stop offset="46%" stop-color="#a25eff"/>
              <stop offset="100%" stop-color="#30d8ff"/>
            </linearGradient>
            <!-- XMAS AURORA ICE-CRYSTAL WINGS -->
            <linearGradient id="wingIceL-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fff4c4"/>
              <stop offset="38%" stop-color="#9cf8ff"/>
              <stop offset="72%" stop-color="#48d8ff"/>
              <stop offset="100%" stop-color="#8b7cff"/>
            </linearGradient>
            <radialGradient id="bfCore-${uid}" cx="42%" cy="30%" r="68%">
              <stop offset="0%" stop-color="#fff9dc"/>
              <stop offset="52%" stop-color="#ffb654"/>
              <stop offset="100%" stop-color="#d46322"/>
            </radialGradient>
            <radialGradient id="bfBurst-${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(255,255,255,0.98)"/>
              <stop offset="40%" stop-color="#ffe07d"/>
              <stop offset="100%" stop-color="rgba(184,112,255,0)"/>
            </radialGradient>
          </defs>
          <!-- Scapular Center Energy Starburst -->
          <g class="bf-starburst" opacity="0">
            <circle cx="110" cy="112" r="46" fill="url(#bfBurst-${uid})"/>
            <path d="M110,46 L117,95 L166,88 L124,108 L156,154 L114,124 L110,174 L104,124 L64,154 L96,108 L54,88 L103,95 Z"
              fill="rgba(255, 240, 175, 0.85)"/>
          </g>
          <!-- ORIGINAL WINGS -->
          <g class="xmas-orig-only bf-wing-l" transform="translate(110, 110)">
            <path d="M-8,-10 C-40,-72 -98,-62 -96,-10 C-94,24 -54,34 -12,18 Z" fill="url(#wingL-${uid})" stroke="rgba(255,255,255,0.78)" stroke-width="2.2"/>
            <path d="M-10,16 C-62,20 -82,58 -58,78 C-36,92 -14,64 -8,34 Z" fill="url(#wingL-${uid})" opacity="0.94" stroke="rgba(255,255,255,0.62)" stroke-width="1.8"/>
            <path d="M-12,-2 Q-48,-36 -84,-18 M-12,4 Q-44,-4 -76,12 M-10,24 Q-40,42 -54,64" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="-62" cy="-18" r="13" fill="rgba(255,222,112,0.78)" stroke="#ffffff" stroke-width="1.8"/>
            <circle cx="-62" cy="-18" r="5" fill="#521c8c"/>
            <circle cx="-44" cy="48" r="7.5" fill="rgba(116,245,255,0.75)" stroke="#ffffff" stroke-width="1.4"/>
          </g>
          <g class="xmas-orig-only bf-wing-r" transform="translate(110, 110)">
            <path d="M8,-10 C40,-72 98,-62 96,-10 C94,24 54,34 12,18 Z" fill="url(#wingR-${uid})" stroke="rgba(255,255,255,0.78)" stroke-width="2.2"/>
            <path d="M10,16 C62,20 82,58 58,78 C36,92 14,64 8,34 Z" fill="url(#wingR-${uid})" opacity="0.94" stroke="rgba(255,255,255,0.62)" stroke-width="1.8"/>
            <path d="M12,-2 Q48,-36 84,-18 M12,4 Q44,-4 76,12 M10,24 Q40,42 54,64" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="62" cy="-18" r="13" fill="rgba(255,222,112,0.78)" stroke="#ffffff" stroke-width="1.8"/>
            <circle cx="62" cy="-18" r="5" fill="#521c8c"/>
            <circle cx="44" cy="48" r="7.5" fill="rgba(116,245,255,0.75)" stroke="#ffffff" stroke-width="1.4"/>
          </g>

          <!-- XMAS LIMITED: Aurora Ice-Crystal Snowflake Wings! -->
          <g class="xmas-only bf-wing-l bf-xmas-wing-l" transform="translate(110, 110)">
            <path d="M-8,-10 C-40,-72 -98,-62 -96,-10 C-94,24 -54,34 -12,18 Z" fill="url(#wingIceL-${uid})" stroke="#ffffff" stroke-width="2.2"/>
            <path d="M-10,16 C-62,20 -82,58 -58,78 C-36,92 -14,64 -8,34 Z" fill="url(#wingIceL-${uid})" opacity="0.94" stroke="rgba(255,255,255,0.72)" stroke-width="1.8"/>
            <path d="M-12,-2 Q-48,-36 -84,-18 M-12,4 Q-44,-4 -76,12 M-10,24 Q-40,42 -54,64" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="2" stroke-linecap="round"/>
            <!-- 6-Point Ice Snowflake Emblem inside wing -->
            <g transform="translate(-62, -18)" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round">
              <line x1="0" y1="-14" x2="0" y2="14"/><line x1="-12" y1="-7" x2="12" y2="7"/><line x1="-12" y1="7" x2="12" y2="-7"/>
              <circle cx="0" cy="0" r="4.5" fill="#ffd966" stroke="#fff"/>
            </g>
            <circle cx="-44" cy="48" r="7.5" fill="#d4fcff" stroke="#ffffff" stroke-width="1.4"/>
          </g>
          <g class="xmas-only bf-wing-r bf-xmas-wing-r" transform="translate(110, 110)">
            <path d="M8,-10 C40,-72 98,-62 96,-10 C94,24 54,34 12,18 Z" fill="url(#wingIceL-${uid})" stroke="#ffffff" stroke-width="2.2"/>
            <path d="M10,16 C62,20 82,58 58,78 C36,92 14,64 8,34 Z" fill="url(#wingIceL-${uid})" opacity="0.94" stroke="rgba(255,255,255,0.72)" stroke-width="1.8"/>
            <path d="M12,-2 Q48,-36 84,-18 M12,4 Q44,-4 76,12 M10,24 Q40,42 54,64" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="2" stroke-linecap="round"/>
            <g transform="translate(62, -18)" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round">
              <line x1="0" y1="-14" x2="0" y2="14"/><line x1="-12" y1="-7" x2="12" y2="7"/><line x1="-12" y1="7" x2="12" y2="-7"/>
              <circle cx="0" cy="0" r="4.5" fill="#ffd966" stroke="#fff"/>
            </g>
            <circle cx="44" cy="48" r="7.5" fill="#d4fcff" stroke="#ffffff" stroke-width="1.4"/>
          </g>

          <g class="bf-body">
            <ellipse cx="110" cy="118" rx="22" ry="34" fill="url(#bfCore-${uid})" stroke="rgba(255,255,255,0.78)" stroke-width="2.2"/>
            <path d="M100,84 Q90,62 82,55" fill="none" stroke="#ffd99a" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M120,84 Q130,62 138,55" fill="none" stroke="#ffd99a" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="82" cy="55" r="3.6" fill="#fff"/>
            <circle cx="138" cy="55" r="3.6" fill="#fff"/>
            <ellipse cx="95" cy="127" rx="5.5" ry="3.2" fill="#ff5488" opacity="0.58"/>
            <ellipse cx="125" cy="127" rx="5.5" ry="3.2" fill="#ff5488" opacity="0.58"/>
          </g>
          ${renderCuteFaceGroup(110, 114, uid, 0.78, '#2e1036')}
        </svg>`;

    case 'shoulder-cloud':
      return `
        <svg class="mascot-svg" viewBox="0 0 220 220" aria-label="暖冬围巾肩颈小雪人吉祥物">
          <defs>
            <radialGradient id="shdHead-${uid}" cx="42%" cy="34%" r="68%">
              <stop offset="0%" stop-color="#fffdf9"/>
              <stop offset="68%" stop-color="#eef5ff"/>
              <stop offset="100%" stop-color="#c9dcf2"/>
            </radialGradient>
            <linearGradient id="shdL-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#7effe0"/>
              <stop offset="100%" stop-color="#1cb5a3"/>
            </linearGradient>
            <linearGradient id="shdR-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffe08c"/>
              <stop offset="100%" stop-color="#ff8a47"/>
            </linearGradient>
            <radialGradient id="shdHeat-${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(255,214,102,0.88)"/>
              <stop offset="100%" stop-color="rgba(255,150,54,0)"/>
            </radialGradient>
            <radialGradient id="shdMist-${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(150,255,235,0.85)"/>
              <stop offset="100%" stop-color="rgba(69,237,196,0)"/>
            </radialGradient>
          </defs>

          <!-- Warm Shoulder Heat Aura (visible during Both-Shoulder Shrug!) -->
          <g class="shoulder-heat-aura" opacity="0">
            <circle cx="56" cy="112" r="34" fill="url(#shdHeat-${uid})"/>
            <circle cx="164" cy="112" r="34" fill="url(#shdHeat-${uid})"/>
          </g>

          <!-- Cool Mint Release Mist Puffs (visible during Instant Drop Relax!) -->
          <g class="shoulder-cool-mist" opacity="0">
            <circle cx="42" cy="158" r="14" fill="url(#shdMist-${uid})"/>
            <circle cx="178" cy="158" r="14" fill="url(#shdMist-${uid})"/>
            <circle cx="28" cy="140" r="9" fill="url(#shdMist-${uid})"/>
            <circle cx="192" cy="140" r="9" fill="url(#shdMist-${uid})"/>
          </g>

          <!-- Chest / Torso Anchor -->
          <ellipse cx="110" cy="184" rx="58" ry="29" fill="#1b3048" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>

          <!-- Expressive Left & Right Shoulders (clearly outside scarf collar — ZERO occlusion!) -->
          <g class="shoulder-l-group">
            <rect x="22" y="144" width="54" height="32" rx="16" fill="url(#shdL-${uid})" stroke="#ffffff" stroke-width="2.2"/>
            <text x="49" y="165" text-anchor="middle" fill="#062824" font-size="13" font-weight="900">左肩</text>
          </g>
          <g class="shoulder-r-group">
            <rect x="144" y="144" width="54" height="32" rx="16" fill="url(#shdR-${uid})" stroke="#ffffff" stroke-width="2.2"/>
            <text x="171" y="165" text-anchor="middle" fill="#2d1202" font-size="13" font-weight="900">右肩</text>
          </g>

          <!-- Glowing Stretched Trapezius Arcs (Right trap lights on Left Tilt; Left trap lights on Right Tilt!) -->
          <g class="trap-stretch-r" opacity="0">
            <path d="M128,118 Q158,126 170,145" fill="none" stroke="#ffe47a" stroke-width="6" stroke-linecap="round" filter="drop-shadow(0 0 6px #ffbe3b)"/>
            <path d="M128,118 Q158,126 170,145" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="6 5"/>
          </g>
          <g class="trap-stretch-l" opacity="0">
            <path d="M92,118 Q62,126 50,145" fill="none" stroke="#7effe6" stroke-width="6" stroke-linecap="round" filter="drop-shadow(0 0 6px #2ef2d6)"/>
            <path d="M92,118 Q62,126 50,145" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="6 5"/>
          </g>

          <!-- Knitted Christmas Scarf (Xmas) / Cyber Neon Collar (Classic) neatly wrapped around neck -->
          <g class="xmas-only">
            <rect x="70" y="128" width="80" height="20" rx="10" fill="#d9223e" stroke="#fff6eb" stroke-width="2.2"/>
            <path d="M80,138 H140" stroke="#ffe58f" stroke-width="2.8" stroke-dasharray="9 7" stroke-linecap="round"/>
            <path d="M124,146 L134,178 L115,180 L108,148 Z" fill="#c41934" stroke="#fff6eb" stroke-width="1.8"/>
            <path d="M119,151 L126,175 M112,158 L128,161" stroke="#ffe58f" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <g class="xmas-orig-only">
            <rect x="70" y="129" width="80" height="19" rx="9.5" fill="#0f2942" stroke="#48ebff" stroke-width="2.2" filter="drop-shadow(0 0 8px rgba(72,235,255,0.6))"/>
            <line x1="80" y1="138.5" x2="140" y2="138.5" stroke="#5ef4ff" stroke-width="2.5" stroke-dasharray="9 6" stroke-linecap="round"/>
          </g>

          <!-- Articulated Head Rig (smoothly tilts -18deg Left / +18deg Right & lifts slightly on Shrug!) -->
          <g class="shoulder-head-group">
            <!-- Fuzzy Winter Earmuffs Band + Mini Xmas Tree Pin (Xmas) / Cyber Headset (Classic) -->
            <g class="xmas-only">
              <path d="M62,74 C72,34 148,34 158,74" fill="none" stroke="#d9223e" stroke-width="7" stroke-linecap="round"/>
              <circle cx="62" cy="82" r="14" fill="#ffffff" stroke="#e5edf7" stroke-width="2"/>
              <circle cx="158" cy="82" r="14" fill="#ffffff" stroke="#e5edf7" stroke-width="2"/>
              <!-- Cute green mini pine sprig hairpin -->
              <g transform="translate(142, 46) rotate(18)">
                <polygon points="0,-12 -9,4 9,4" fill="#22c56e" stroke="#fff6d4" stroke-width="1.3"/>
                <polygon points="0,-5 -11,9 11,9" fill="#179952" stroke="#fff6d4" stroke-width="1.3"/>
                <circle cx="0" cy="-10" r="2.2" fill="#ffe266"/>
              </g>
            </g>
            <g class="xmas-orig-only">
              <path d="M62,74 C72,34 148,34 158,74" fill="none" stroke="#3cf2ff" stroke-width="6" stroke-linecap="round"/>
              <rect x="47" y="68" width="16" height="32" rx="8" fill="#13344f" stroke="#58f2ff" stroke-width="2.2"/>
              <rect x="157" y="68" width="16" height="32" rx="8" fill="#13344f" stroke="#58f2ff" stroke-width="2.2"/>
            </g>

            <!-- Plump Cloud-Soft Snow-Head -->
            <circle cx="110" cy="84" r="48" fill="url(#shdHead-${uid})" stroke="#ffffff" stroke-width="2.4"/>
            <!-- Rosy warm cheeks -->
            <ellipse class="m-blush" cx="78" cy="96" rx="10" ry="6" fill="#ff8ca8" opacity="0.56"/>
            <ellipse class="m-blush" cx="142" cy="96" rx="10" ry="6" fill="#ff8ca8" opacity="0.56"/>

            <!-- Expressive Faces: Relax Serene Smile / Squeeze Puff / Tilt Stretch / Victory -->
            <g class="expr-relax">
              <path d="M84,78 Q92,71 100,78" fill="none" stroke="#24344d" stroke-width="3.6" stroke-linecap="round"/>
              <path d="M120,78 Q128,71 136,78" fill="none" stroke="#24344d" stroke-width="3.6" stroke-linecap="round"/>
              <path d="M98,95 Q110,106 122,95" fill="none" stroke="#24344d" stroke-width="3.4" stroke-linecap="round"/>
            </g>
            <g class="expr-squeeze">
              <path d="M82,78 L94,74 L98,79" fill="none" stroke="#2c1d2e" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M138,78 L126,74 L122,79" fill="none" stroke="#2c1d2e" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="110" cy="96" r="6.5" fill="#ff738f" stroke="#2c1d2e" stroke-width="2.4"/>
            </g>
            <g class="expr-victory">
              <path d="M80,82 Q90,69 100,82" fill="none" stroke="#24344d" stroke-width="4" stroke-linecap="round"/>
              <path d="M120,82 Q130,69 140,82" fill="none" stroke="#24344d" stroke-width="4" stroke-linecap="round"/>
              <path d="M97,94 Q110,108 123,94 Z" fill="#ff6c8a" stroke="#24344d" stroke-width="2.2" stroke-linejoin="round"/>
            </g>
          </g>
        </svg>`;

    case 'sparkle-eyes':
      return `
        <svg class="mascot-svg" viewBox="0 0 220 220" aria-label="水润大眼睛圣诞星光吉祥物">
          <defs>
            <radialGradient id="irisL-${uid}" cx="50%" cy="40%" r="58%">
              <stop offset="0%" stop-color="#c4fdff"/>
              <stop offset="42%" stop-color="#35d6ff"/>
              <stop offset="82%" stop-color="#2864e6"/>
              <stop offset="100%" stop-color="#17236e"/>
            </radialGradient>
            <radialGradient id="irisR-${uid}" cx="50%" cy="40%" r="58%">
              <stop offset="0%" stop-color="#c4fdff"/>
              <stop offset="42%" stop-color="#35d6ff"/>
              <stop offset="82%" stop-color="#2864e6"/>
              <stop offset="100%" stop-color="#17236e"/>
            </radialGradient>
            <linearGradient id="tearG-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="45%" stop-color="#7ff9ff"/>
              <stop offset="100%" stop-color="#28b8ff"/>
            </linearGradient>
            <clipPath id="eyeClipL-${uid}">
              <ellipse cx="0" cy="0" rx="33.5" ry="37.5"/>
            </clipPath>
            <clipPath id="eyeClipR-${uid}">
              <ellipse cx="0" cy="0" rx="33.5" ry="37.5"/>
            </clipPath>
          </defs>
          <g class="eye-hydration-ring" opacity="0">
            <circle cx="68" cy="112" r="44" fill="none" stroke="rgba(120,244,255,0.48)" stroke-width="2.5" stroke-dasharray="8 6"/>
            <circle cx="152" cy="112" r="44" fill="none" stroke="rgba(120,244,255,0.48)" stroke-width="2.5" stroke-dasharray="8 6"/>
          </g>
          <!-- Open Wide Starry Eyes Group (with clipPath + live star-tracking pupil rig!) -->
          <g class="eyes-open-group">
            <g transform="translate(68, 108)">
              <ellipse cx="0" cy="0" rx="35" ry="39" fill="#ffffff" stroke="#bceeff" stroke-width="2.5"/>
              <g clip-path="url(#eyeClipL-${uid})">
                <g class="eye-iris-move">
                  <ellipse cx="2" cy="2" rx="23" ry="27" fill="url(#irisL-${uid})"/>
                  <circle cx="2" cy="4" r="10.5" fill="#0d1d58"/>
                  <circle cx="-6" cy="-10" r="7.8" fill="#ffffff"/>
                  <circle cx="10" cy="11" r="4" fill="#ffffff"/>
                  <g class="eye-star-spin">
                    <path d="M12,-15 L14,-9 L20,-7 L14,-5 L12,1 L10,-5 L4,-7 L10,-9 Z" fill="#fff4a3"/>
                  </g>
                  <!-- XMAS LIMITED: Glowing Mini Christmas Tree reflected right inside the starry iris! -->
                  <g class="xmas-only" transform="translate(2, 6)">
                    <polygon points="0,-10 -7,1 7,1" fill="#2ef2b8" stroke="#fff7c2" stroke-width="0.9"/>
                    <polygon points="0,-4 -9,7 9,7" fill="#18b884" stroke="#fff7c2" stroke-width="0.9"/>
                    <path d="M0,-14 L1.2,-11 L4,-10.5 L1.6,-9.5 L2,-7 L0,-8.5 L-2,-7 L-1.6,-9.5 L-4,-10.5 L-1.2,-11 Z" fill="#ffe266"/>
                    <circle cx="-3" cy="3" r="1.3" fill="#ff5c7c"/><circle cx="3" cy="4" r="1.3" fill="#ffd24c"/>
                  </g>
                </g>
              </g>
              <path d="M-36,-10 C-26,-45 26,-45 36,-10" fill="none" stroke="#182b66" stroke-width="7" stroke-linecap="round"/>
              <path d="M-32,-16 L-42,-26 M32,-16 L42,-26" stroke="#182b66" stroke-width="4.5" stroke-linecap="round"/>
            </g>
            <g transform="translate(152, 108)">
              <ellipse cx="0" cy="0" rx="35" ry="39" fill="#ffffff" stroke="#bceeff" stroke-width="2.5"/>
              <g clip-path="url(#eyeClipR-${uid})">
                <g class="eye-iris-move">
                  <ellipse cx="-2" cy="2" rx="23" ry="27" fill="url(#irisR-${uid})"/>
                  <circle cx="-2" cy="4" r="10.5" fill="#0d1d58"/>
                  <circle cx="-10" cy="-10" r="7.8" fill="#ffffff"/>
                  <circle cx="6" cy="11" r="4" fill="#ffffff"/>
                  <g class="eye-star-spin">
                    <path d="M-12,-15 L-10,-9 L-4,-7 L-10,-5 L-12,1 L-14,-5 L-20,-7 L-14,-9 Z" fill="#fff4a3"/>
                  </g>
                  <!-- XMAS LIMITED: Glowing Mini Christmas Tree reflected right inside the starry iris! -->
                  <g class="xmas-only" transform="translate(-2, 6)">
                    <polygon points="0,-10 -7,1 7,1" fill="#2ef2b8" stroke="#fff7c2" stroke-width="0.9"/>
                    <polygon points="0,-4 -9,7 9,7" fill="#18b884" stroke="#fff7c2" stroke-width="0.9"/>
                    <path d="M0,-14 L1.2,-11 L4,-10.5 L1.6,-9.5 L2,-7 L0,-8.5 L-2,-7 L-1.6,-9.5 L-4,-10.5 L-1.2,-11 Z" fill="#ffe266"/>
                    <circle cx="-3" cy="3" r="1.3" fill="#ff5c7c"/><circle cx="3" cy="4" r="1.3" fill="#ffd24c"/>
                  </g>
                </g>
              </g>
              <path d="M-36,-10 C-26,-45 26,-45 36,-10" fill="none" stroke="#182b66" stroke-width="7" stroke-linecap="round"/>
              <path d="M-32,-16 L-42,-26 M32,-16 L42,-26" stroke="#182b66" stroke-width="4.5" stroke-linecap="round"/>
            </g>
          </g>
          <!-- Sculpted Curved Closed Eyelids + 3D Glossy Crystal Teardrops -->
          <g class="eyes-closed-group" opacity="0">
            <path d="M38,118 C52,98 84,98 96,116" fill="none" stroke="#182b66" stroke-width="6.5" stroke-linecap="round"/>
            <path d="M44,130 Q68,122 92,130" fill="none" stroke="#7ef6ff" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
            <path d="M182,118 C168,98 136,98 124,116" fill="none" stroke="#182b66" stroke-width="6.5" stroke-linecap="round"/>
            <path d="M128,130 Q152,122 176,130" fill="none" stroke="#7ef6ff" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
            <g class="teardrops">
              <path d="M32,126 C24,136 27,147 33,147 C39,147 41,136 32,126 Z" fill="url(#tearG-${uid})" stroke="#ffffff" stroke-width="1.4"/>
              <circle cx="30" cy="141" r="2.2" fill="#ffffff"/>
              <path d="M188,126 C180,136 183,147 189,147 C195,147 197,136 188,126 Z" fill="url(#tearG-${uid})" stroke="#ffffff" stroke-width="1.4"/>
              <circle cx="186" cy="141" r="2.2" fill="#ffffff"/>
            </g>
          </g>
          <g class="expr-victory">
            <path d="M44,112 Q68,86 92,112" fill="none" stroke="#7ff4ff" stroke-width="7.5" stroke-linecap="round"/>
            <path d="M128,112 Q152,86 176,112" fill="none" stroke="#7ff4ff" stroke-width="7.5" stroke-linecap="round"/>
          </g>
          <ellipse class="m-blush" cx="42" cy="144" rx="14" ry="8" fill="#ff7eb6" opacity="0.54"/>
          <ellipse class="m-blush" cx="178" cy="144" rx="14" ry="8" fill="#ff7eb6" opacity="0.54"/>
          <path d="M100,155 Q110,164 120,155" fill="none" stroke="#9ceeff" stroke-width="3.2" stroke-linecap="round"/>
        </svg>`;

    case 'stress-fist':
      return `
        <svg class="mascot-svg" viewBox="0 0 220 220" aria-label="圣诞露指手套捏爆需求礼盒吉祥物">
          <defs>
            <radialGradient id="pawG-${uid}" cx="42%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#fff9f7"/>
              <stop offset="55%" stop-color="#ffe1e8"/>
              <stop offset="100%" stop-color="#f2a4bb"/>
            </radialGradient>
            <linearGradient id="cuffG-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ff546e"/>
              <stop offset="50%" stop-color="#ff9944"/>
              <stop offset="100%" stop-color="#ff546e"/>
            </linearGradient>
            <linearGradient id="ddlCube-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffd15c"/>
              <stop offset="55%" stop-color="#ff6b4a"/>
              <stop offset="100%" stop-color="#d91c52"/>
            </linearGradient>
            <!-- XMAS GIFT BOMB -->
            <linearGradient id="xmasGift-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ff6b6b"/>
              <stop offset="55%" stop-color="#e62948"/>
              <stop offset="100%" stop-color="#a80f2c"/>
            </linearGradient>
          </defs>

          <g class="fist-sparks" opacity="0">
            <polyline points="26,64 48,82 36,92 56,104" fill="none" stroke="#ffd966" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="194,64 172,82 184,92 164,104" fill="none" stroke="#ff5978" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="110" y1="14" x2="110" y2="32" stroke="#fff3b0" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="78" y1="20" x2="86" y2="38" stroke="#ffd166" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="142" y1="20" x2="134" y2="38" stroke="#ffd166" stroke-width="3.5" stroke-linecap="round"/>
          </g>

          <g class="paw-petals" opacity="0.85">
            <ellipse cx="42" cy="72" rx="6" ry="3.5" transform="rotate(-28 42 72)" fill="#ffbad6"/>
            <ellipse cx="176" cy="64" rx="5.5" ry="3" transform="rotate(24 176 64)" fill="#ffc9e0"/>
            <ellipse cx="182" cy="134" rx="4.8" ry="2.8" transform="rotate(-18 182 134)" fill="#b4c4ff"/>
          </g>

          <g class="mascot-rig">
            <!-- Sports wristband -->
            <rect x="74" y="166" width="72" height="24" rx="12" fill="url(#cuffG-${uid})" stroke="rgba(255,255,255,0.52)" stroke-width="1.8"/>
            <line x1="84" y1="178" x2="136" y2="178" stroke="rgba(255,255,255,0.45)" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round"/>

            <!-- OPEN BLOOMING PAW STATE (Relax) + Xmas Fur Trimmed Glove Cuff -->
            <g class="paw-open">
              <ellipse cx="110" cy="134" rx="44" ry="34" fill="url(#pawG-${uid})" stroke="rgba(255,255,255,0.74)" stroke-width="2.2"/>
              <circle cx="68" cy="106" r="16" fill="url(#pawG-${uid})" stroke="rgba(255,255,255,0.68)" stroke-width="2"/>
              <circle cx="96" cy="84" r="17" fill="url(#pawG-${uid})" stroke="rgba(255,255,255,0.68)" stroke-width="2"/>
              <circle cx="126" cy="84" r="17" fill="url(#pawG-${uid})" stroke="rgba(255,255,255,0.68)" stroke-width="2"/>
              <circle cx="154" cy="106" r="16" fill="url(#pawG-${uid})" stroke="rgba(255,255,255,0.68)" stroke-width="2"/>
              <ellipse cx="68" cy="106" rx="8.5" ry="10.5" fill="#ff7fa8"/>
              <ellipse cx="96" cy="83" rx="9" ry="11.5" fill="#ff7fa8"/>
              <ellipse cx="125" cy="83" rx="9" ry="11.5" fill="#ff7fa8"/>
              <ellipse cx="153" cy="106" rx="8.5" ry="10.5" fill="#ff7fa8"/>
              <path d="M110,122 C98,122 92,135 98,144 C103,150 107,146 110,144 C113,146 117,150 122,144 C128,135 122,122 110,122 Z" fill="#ff5e91"/>
              <!-- Xmas red fingerless glove cuff with fluffy white fur -->
              <rect class="xmas-only" x="76" y="156" width="68" height="15" rx="7.5" fill="#d9223e" stroke="#fff8f2" stroke-width="2.5"/>
            </g>

            <!-- CLENCHED POWER FIST SQUISHING DDL / XMAS URGENT RELEASE GIFT BOMB! -->
            <g class="paw-fist" opacity="0">
              <!-- Back palm (Original blush white OR Xmas Red/White Fingerless Glove!) -->
              <rect class="xmas-orig-only" x="58" y="88" width="104" height="80" rx="34" fill="url(#pawG-${uid})" stroke="#ff847c" stroke-width="2.8"/>
              <rect class="xmas-only" x="58" y="88" width="104" height="80" rx="34" fill="#d9223e" stroke="#fff7f0" stroke-width="2.8"/>

              <!-- Top clenched knuckles pressing DOWN -->
              <rect class="xmas-orig-only" x="64" y="92" width="92" height="30" rx="14" fill="#ffd1dc" stroke="rgba(255,255,255,0.72)" stroke-width="1.8"/>
              <rect class="xmas-only" x="64" y="92" width="92" height="30" rx="14" fill="#ff5e78" stroke="#fff8f4" stroke-width="1.8"/>
              <line x1="86" y1="94" x2="86" y2="120" stroke="rgba(120,10,30,0.35)" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="110" y1="92" x2="110" y2="122" stroke="rgba(120,10,30,0.35)" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="134" y1="94" x2="134" y2="120" stroke="rgba(120,10,30,0.35)" stroke-width="2.5" stroke-linecap="round"/>

              <!-- SQUISHED TARGET: Original DDL/改需求 Cube -->
              <g class="xmas-orig-only squish-target">
                <polygon points="86,118 134,118 128,126 92,126" fill="#fff3c4"/>
                <rect x="78" y="121" width="64" height="32" rx="9" fill="url(#ddlCube-${uid})" stroke="#fff7cc" stroke-width="2.2"/>
                <path d="M98,130 L103,133 L98,136" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
                <path d="M122,130 L117,133 L122,136" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
                <text class="squish-label" x="110" y="147" text-anchor="middle" fill="#1e0703" font-size="14" font-weight="900" letter-spacing="0.5">DDL</text>
              </g>

              <!-- XMAS LIMITED: Red & Green Ribbon Gift Bomb ("圣诞改需求" / "平安夜发版") being CRUSHED!! -->
              <g class="xmas-only squish-target">
                <!-- Golden Ribbon Bow Loops on Top -->
                <path d="M110,122 C100,111 90,115 95,123 Z" fill="#ffd24c" stroke="#fff7cc" stroke-width="1.2"/>
                <path d="M110,122 C120,111 130,115 125,123 Z" fill="#ffd24c" stroke="#fff7cc" stroke-width="1.2"/>
                <!-- Red festive gift box squished under fist -->
                <rect x="75" y="121" width="70" height="33" rx="9" fill="url(#xmasGift-${uid})" stroke="#fff4d2" stroke-width="2.2"/>
                <!-- Crisp Emerald-Green & Gold Cross Ribbon -->
                <rect x="105" y="121" width="10" height="33" fill="#22c56e"/>
                <rect x="75" y="133" width="70" height="7" fill="#ffd24c"/>
                <text class="squish-label-xmas" x="110" y="148" text-anchor="middle" fill="#ffffff" stroke="#4a0610" stroke-width="2.6" paint-order="stroke" font-size="11.5" font-weight="900">改需求</text>
              </g>

              <!-- Lower clenched fingers / white fluffy glove edge -->
              <rect class="xmas-orig-only" x="74" y="149" width="72" height="16" rx="8" fill="#fff3f6" stroke="#eb7c97" stroke-width="2"/>
              <rect class="xmas-only" x="70" y="150" width="80" height="15" rx="7.5" fill="#fffaf5" stroke="rgba(220,160,170,0.6)" stroke-width="1.6"/>
            </g>
          </g>
          <g class="expr-victory" transform="translate(0, 6)">
            <path d="M86,134 Q95,122 104,134" fill="none" stroke="#851c3e" stroke-width="3.6" stroke-linecap="round"/>
            <path d="M116,134 Q125,122 134,134" fill="none" stroke="#851c3e" stroke-width="3.6" stroke-linecap="round"/>
          </g>
        </svg>`;

    case 'neck-fawn':
      return `
        <svg class="mascot-svg" viewBox="0 0 220 220" aria-label="科学护颈小驯鹿吉祥物">
          <defs>
            <radialGradient id="fawnAura-${uid}" cx="50%" cy="54%" r="50%">
              <stop offset="0%" stop-color="rgba(59,227,168,0.28)"/>
              <stop offset="65%" stop-color="rgba(255,216,138,0.12)"/>
              <stop offset="100%" stop-color="rgba(59,227,168,0)"/>
            </radialGradient>
            <linearGradient id="fawnFurXmas-${uid}" x1="15%" y1="10%" x2="88%" y2="92%">
              <stop offset="0%" stop-color="#f6c78d"/>
              <stop offset="52%" stop-color="#d98c4a"/>
              <stop offset="100%" stop-color="#9e5624"/>
            </linearGradient>
            <linearGradient id="fawnFurCyber-${uid}" x1="15%" y1="10%" x2="88%" y2="92%">
              <stop offset="0%" stop-color="#6ef7e0"/>
              <stop offset="52%" stop-color="#1ca6a8"/>
              <stop offset="100%" stop-color="#0d4a62"/>
            </linearGradient>
            <linearGradient id="fawnSweaterXmas-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#228b69"/>
              <stop offset="55%" stop-color="#125c49"/>
              <stop offset="100%" stop-color="#09382d"/>
            </linearGradient>
            <linearGradient id="fawnSweaterCyber-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#164a66"/>
              <stop offset="100%" stop-color="#092136"/>
            </linearGradient>
            <radialGradient id="fawnNoseGlow-${uid}" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#ff9ea8"/>
              <stop offset="55%" stop-color="#ff3b52"/>
              <stop offset="100%" stop-color="#b80c22"/>
            </radialGradient>
            <radialGradient id="fawnSubocc-${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(255,232,150,0.92)"/>
              <stop offset="52%" stop-color="rgba(59,227,168,0.52)"/>
              <stop offset="100%" stop-color="rgba(59,227,168,0)"/>
            </radialGradient>
            <linearGradient id="fawnGoldAntler-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fff0b0"/>
              <stop offset="100%" stop-color="#d99326"/>
            </linearGradient>
          </defs>

          <!-- Soft Aurora Backdrop Aura -->
          <circle cx="110" cy="118" r="88" fill="url(#fawnAura-${uid})"/>

          <!-- Healing Vertical Suboccipital Glow (lights up on flex / posterior neck stretch) -->
          <ellipse class="fawn-subocc-glow" cx="110" cy="134" rx="42" ry="26" fill="url(#fawnSubocc-${uid})" opacity="0"/>

          <!-- Peaceful Inhale Neutral Aura (lights up on relax) -->
          <g class="fawn-relax-aura" opacity="0">
            <circle cx="110" cy="118" r="78" fill="none" stroke="#ffe49e" stroke-width="2" stroke-dasharray="6 8" opacity="0.55"/>
            <circle cx="54" cy="64" r="3.5" fill="#baffea" opacity="0.8"/>
            <circle cx="168" cy="68" r="3" fill="#fff3c4" opacity="0.8"/>
            <circle cx="174" cy="128" r="2.6" fill="#3be3a8" opacity="0.75"/>
            <circle cx="46" cy="134" r="2.8" fill="#ffd88a" opacity="0.75"/>
          </g>

          <g class="mascot-rig">
            <!-- ==================== CLEAR UPPER SHOULDERS & NECK (Unobstructed for Clinical Visibility!) ==================== -->
            <!-- Cozy Sweater Shoulders -->
            <path d="M56,192 C58,166 76,158 98,156 L122,156 C144,158 162,166 164,192 C152,202 68,202 56,192 Z"
              fill="url(#fawnSweaterXmas-${uid})" stroke="rgba(255,244,214,0.42)" stroke-width="1.8"/>
            <path class="cyber-only" d="M56,192 C58,166 76,158 98,156 L122,156 C144,158 162,166 164,192 C152,202 68,202 56,192 Z"
              fill="url(#fawnSweaterCyber-${uid})" stroke="rgba(59,227,168,0.58)" stroke-width="1.8"/>
            <!-- Cream-gold knit collar trim (low around clavicles so neck stays 100% clear!) -->
            <path d="M88,158 Q110,168 132,158" fill="none" stroke="#ffeeb8" stroke-width="4.2" stroke-linecap="round"/>
            <path class="cyber-only" d="M88,158 Q110,168 132,158" fill="none" stroke="#3be3a8" stroke-width="3.2" stroke-linecap="round"/>
            <!-- Cute Golden Bowtie / Cyber Node at collar base -->
            <g class="xmas-only">
              <polygon points="103,165 110,169 103,173" fill="#e63946"/>
              <polygon points="117,165 110,169 117,173" fill="#e63946"/>
              <circle cx="110" cy="169" r="3.2" fill="#ffd166"/>
            </g>
            <g class="cyber-only">
              <circle cx="110" cy="168" r="4" fill="#3be3a8"/>
              <circle cx="110" cy="168" r="7" fill="none" stroke="#3be3a8" stroke-width="1.3" opacity="0.65"/>
            </g>

            <!-- Exposed Smooth Fawn Neck Column -->
            <rect x="98" y="132" width="24" height="30" rx="10" fill="url(#fawnFurXmas-${uid})"/>
            <rect class="cyber-only" x="98" y="132" width="24" height="30" rx="10" fill="url(#fawnFurCyber-${uid})"/>

            <!-- Anatomical Stretch Highlight Arcs on Neck -->
            <!-- 1) SCM Right (stretched during L horizontal turn) -->
            <path class="fawn-scm-r" d="M106,136 Q114,148 119,162" fill="none" stroke="#3be3a8" stroke-width="5.2" stroke-linecap="round" opacity="0"/>
            <!-- 2) SCM Left (stretched during R horizontal turn) -->
            <path class="fawn-scm-l" d="M114,136 Q106,148 101,162" fill="none" stroke="#3be3a8" stroke-width="5.2" stroke-linecap="round" opacity="0"/>
            <!-- 3) Right Levator Scapulae Band (stretched during L-front 45° diag nod) -->
            <path class="fawn-lev-r" d="M117,138 Q128,148 136,162" fill="none" stroke="#ffd88a" stroke-width="5.6" stroke-linecap="round" opacity="0"/>
            <!-- 4) Left Levator Scapulae Band (stretched during R-front 45° diag nod) -->
            <path class="fawn-lev-l" d="M103,138 Q92,148 84,162" fill="none" stroke="#ffd88a" stroke-width="5.6" stroke-linecap="round" opacity="0"/>

            <!-- ==================== ARTICULATED FAWN HEAD GROUP (Turns + 45° Diag + Flex, ZERO Hyperextension!) ==================== -->
            <g class="fawn-head-group">
              <!-- Left & Right Fawn Ears -->
              <g transform="translate(74, 88) rotate(-26)">
                <ellipse cx="0" cy="0" rx="18" ry="10.5" fill="url(#fawnFurXmas-${uid})" stroke="#fff0d4" stroke-width="1.4"/>
                <ellipse class="cyber-only" cx="0" cy="0" rx="18" ry="10.5" fill="url(#fawnFurCyber-${uid})" stroke="#9effea" stroke-width="1.4"/>
                <ellipse cx="1" cy="1" rx="10" ry="5" fill="#ffcab8"/>
              </g>
              <g transform="translate(146, 88) rotate(26)">
                <ellipse cx="0" cy="0" rx="18" ry="10.5" fill="url(#fawnFurXmas-${uid})" stroke="#fff0d4" stroke-width="1.4"/>
                <ellipse class="cyber-only" cx="0" cy="0" rx="18" ry="10.5" fill="url(#fawnFurCyber-${uid})" stroke="#9effea" stroke-width="1.4"/>
                <ellipse cx="-1" cy="1" rx="10" ry="5" fill="#ffcab8"/>
              </g>

              <!-- Golden Branched Antlers (Xmas gold / Cyber aurora) -->
              <g fill="none" stroke="url(#fawnGoldAntler-${uid})" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M92,69 Q84,48 70,36 M82,53 L70,51 M88,58 L94,42"/>
                <path d="M128,69 Q136,48 150,36 M138,53 L150,51 M132,58 L126,42"/>
              </g>
              <g class="cyber-only" fill="none" stroke="#4df5d8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M92,69 Q84,48 70,36 M82,53 L70,51 M88,58 L94,42"/>
                <path d="M128,69 Q136,48 150,36 M138,53 L150,51 M132,58 L126,42"/>
              </g>

              <!-- Rounded Fawn Head Base -->
              <ellipse cx="110" cy="108" rx="46" ry="39" fill="url(#fawnFurXmas-${uid})" stroke="rgba(255,244,220,0.55)" stroke-width="1.8"/>
              <ellipse class="cyber-only" cx="110" cy="108" rx="46" ry="39" fill="url(#fawnFurCyber-${uid})" stroke="rgba(110,255,234,0.68)" stroke-width="1.8"/>
              <!-- Cream Muzzle Belly -->
              <ellipse cx="110" cy="124" rx="28" ry="18" fill="#fff2db" opacity="0.9"/>
              <ellipse class="cyber-only" cx="110" cy="124" rx="28" ry="18" fill="#b4fff4" opacity="0.34"/>

              <!-- Xmas Mini Santa Beanie with Gold Pom-Pom -->
              <g class="xmas-only">
                <path d="M84,78 Q110,48 136,78 Q110,72 84,78 Z" fill="#d9293b" stroke="#fff4d6" stroke-width="1.4"/>
                <rect x="82" y="72" width="56" height="9.5" rx="4.8" fill="#fffaf2"/>
                <circle cx="110" cy="53" r="6.5" fill="#ffe17d"/>
              </g>

              <!-- Movable Facial Group (shifts cleanly left/right/down to show real 3-plane angle!) -->
              <g class="fawn-face-group">
                <!-- Rosy cheeks -->
                <ellipse cx="82" cy="118" rx="6.5" ry="3.8" fill="#ff7c8c" opacity="0.48"/>
                <ellipse cx="138" cy="118" rx="6.5" ry="3.8" fill="#ff7c8c" opacity="0.48"/>
                <!-- Soft peaceful eyes (slightly closed smile on relax, bright focused eyes on stretch) -->
                <g class="fawn-eyes-open">
                  <circle cx="93" cy="105" r="5.6" fill="#2c1710"/>
                  <circle cx="91.5" cy="103" r="2.1" fill="#ffffff"/>
                  <circle cx="127" cy="105" r="5.6" fill="#2c1710"/>
                  <circle cx="125.5" cy="103" r="2.1" fill="#ffffff"/>
                </g>
                <!-- Cute shiny red nose (Xmas) / glowing emerald tip (Cyber) -->
                <ellipse class="xmas-only" cx="110" cy="118" rx="7.2" ry="5.5" fill="url(#fawnNoseGlow-${uid})"/>
                <ellipse cx="108.5" cy="116.2" rx="2.3" ry="1.5" fill="#ffffff" opacity="0.72"/>
                <ellipse class="cyber-only" cx="110" cy="118" rx="6.2" ry="4.8" fill="#4df5d8"/>
                <!-- Gentle smile -->
                <path d="M103,127 Q110,133 117,127" fill="none" stroke="#5e2a14" stroke-width="2.6" stroke-linecap="round"/>
              </g>
            </g>

            <!-- ==================== SUBTLE CLINICAL DIRECTIONAL GUIDES ==================== -->
            <!-- 1) 60° Horizontal Turn Arrows -->
            <g class="fawn-arrow-turn-l" opacity="0">
              <path d="M148,26 Q110,12 72,26" fill="none" stroke="#5effc8" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="5 4"/>
              <polyline points="81,19 71,26 83,31" fill="none" stroke="#5effc8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="110" y="22" text-anchor="middle" fill="#baffea" font-size="11.5" font-weight="900">← 60°</text>
            </g>
            <g class="fawn-arrow-turn-r" opacity="0">
              <path d="M72,26 Q110,12 148,26" fill="none" stroke="#5effc8" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="5 4"/>
              <polyline points="139,19 149,26 137,31" fill="none" stroke="#5effc8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="110" y="22" text-anchor="middle" fill="#baffea" font-size="11.5" font-weight="900">60° →</text>
            </g>
            <!-- 2) 45° Front-Diagonal Downward Chevrons -->
            <g class="fawn-arrow-diag-l" opacity="0">
              <line x1="68" y1="42" x2="46" y2="66" stroke="#ffe094" stroke-width="3" stroke-linecap="round"/>
              <polyline points="46,55 46,66 57,66" fill="none" stroke="#ffe094" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="48" y="84" text-anchor="middle" fill="#ffe8a8" font-size="11" font-weight="900">↙ 45°</text>
            </g>
            <g class="fawn-arrow-diag-r" opacity="0">
              <line x1="152" y1="42" x2="174" y2="66" stroke="#ffe094" stroke-width="3" stroke-linecap="round"/>
              <polyline points="163,66 174,66 174,55" fill="none" stroke="#ffe094" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="172" y="84" text-anchor="middle" fill="#ffe8a8" font-size="11" font-weight="900">45° ↘</text>
            </g>
            <!-- 3) Posterior Flex Downward Soft Guide -->
            <g class="fawn-arrow-flex" opacity="0">
              <line x1="110" y1="16" x2="110" y2="34" stroke="#6effcf" stroke-width="2.8" stroke-linecap="round"/>
              <polyline points="103,27 110,35 117,27" fill="none" stroke="#6effcf" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          </g>
        </svg>`;

    default:
      return getMascotSVGMarkup('peach', idSuffix);
  }
}

function renderCuteFaceGroup(cx, cy, uid, scaleBase = 1.0, strokeColor = '#5c162d') {
  const s = typeof scaleBase === 'number' && Number.isFinite(scaleBase) ? scaleBase : 1.0;
  const sc = `scale(${s})`;
  return `
    <g class="mascot-face-anchor" transform="translate(${cx}, ${cy}) ${sc}">
    <g class="mascot-face">
      <g class="expr-relax">
        <circle cx="-25" cy="-2" r="5.3" fill="${strokeColor}"/>
        <circle cx="-26.5" cy="-4" r="1.8" fill="#ffffff"/>
        <circle cx="25" cy="-2" r="5.3" fill="${strokeColor}"/>
        <circle cx="23.5" cy="-4" r="1.8" fill="#ffffff"/>
        <path d="M-7,10 Q0,16 7,10" fill="none" stroke="${strokeColor}" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <g class="expr-squeeze">
        <path d="M-35,-9 L-19,-1 L-35,7" fill="none" stroke="${strokeColor}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M35,-9 L19,-1 L35,7" fill="none" stroke="${strokeColor}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="0" cy="10" rx="5.2" ry="6.2" fill="${strokeColor}"/>
        <ellipse cx="0" cy="12" rx="3.0" ry="2.6" fill="#ff8da8"/>
      </g>
      <g class="expr-victory">
        <path d="M-36,2 Q-25,-14 -14,2" fill="none" stroke="${strokeColor}" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M14,2 Q25,-14 36,2" fill="none" stroke="${strokeColor}" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M-11,6 Q0,19 11,6 Z" fill="#ff5478" stroke="${strokeColor}" stroke-width="2.4" stroke-linejoin="round"/>
      </g>
    </g>
    </g>`;
}

/**
 * Real-time Spring Physics Animator bound to the mounted mascot SVG inside the energy ring.
 */
export class MascotSpringRig {
  constructor(containerEl) {
    this.container = containerEl;
    this.type = 'peach';
    this.christmasMode = true;
    this.charge = 0;
    this.vel = 0;
    this.critBounce = 0;
    this.critVel = 0;
    this.chargeL = 0;
    this.chargeR = 0;
    this.eyeTrackX = 0;
    this.eyeTrackY = 0;
    this.time = 0;
    this.mount('peach');
  }

  setChristmasMode(on) {
    this.christmasMode = Boolean(on);
    if (this.svg) {
      this.svg.classList.toggle('is-xmas', this.christmasMode);
    }
  }

  mount(type) {
    this.type = type;
    this.container.innerHTML = getMascotSVGMarkup(type, 'stage');
    this.svg = this.container.querySelector('svg');
    this.rig = this.container.querySelector('.mascot-rig');
    this.charge = 0;
    this.vel = 0;
    this.critBounce = 0;
    this.critVel = 0;
    this.chargeL = 0;
    this.chargeR = 0;
    this.eyeTrackX = 0;
    this.eyeTrackY = 0;
    this.setChristmasMode(this.christmasMode);
  }

  triggerSparkleDelight(side = 'center') {
    this.critVel += 16.0;
    if (side === 'L') this.chargeL = Math.min(1.4, this.chargeL + 0.8);
    else if (side === 'R') this.chargeR = Math.min(1.4, this.chargeR + 0.8);
    else {
      this.vel += 8.0;
      this.charge = Math.min(1.32, this.charge + 0.5);
    }
  }

  triggerCrit(side = 'center') {
    this.triggerSparkleDelight(side);
  }

  update(dt, state, extra = {}) {
    const safeDt = Math.min(dt, 0.05);
    this.time += safeDt;

    const isVicMode = state.mode === 'complete' || state.mode === 'victory';
    const target = isVicMode
      ? (this.type === 'turtle' ? 0.92 : 0.35)
      : state.isHalf
        ? (state.mood === 'bridge' ? 0.25 : 0.54)
        : (state.isSqueeze ? 1 : 0);
    const stiffness = state.isFast || state.isTurbo ? 240 : state.isSlow || state.mood === 'bridge' ? 38 : 96;
    const damping = state.isFast || state.isTurbo ? 14 : state.isSlow || state.mood === 'bridge' ? 9.2 : 11.5;

    const force = (target - this.charge) * stiffness - this.vel * damping;
    this.vel += force * safeDt;
    this.charge += this.vel * safeDt;

    const critForce = -this.critBounce * 250 - this.critVel * 12;
    this.critVel += critForce * safeDt;
    this.critBounce += this.critVel * safeDt;

    const tL = state.isSqueeze && (state.lane === 'L' || state.lane === 'both' || state.lane === 'center') ? 1 : 0;
    const tR = state.isSqueeze && (state.lane === 'R' || state.lane === 'both' || state.lane === 'center') ? 1 : 0;
    this.chargeL += (tL - this.chargeL) * Math.min(1, safeDt * 16);
    this.chargeR += (tR - this.chargeR) * Math.min(1, safeDt * 16);

    const cClamped = Math.max(0, Math.min(1, this.charge));
    const cb = Math.max(-0.2, Math.min(0.65, this.critBounce));
    const beatPulse = typeof state.beatPulse === 'number' ? state.beatPulse : 0;
    const downMult = state.isDownbeat ? 1.55 : 0.85;
    const beatBounce = state.mode === 'playing' && !state.inPrep ? beatPulse * 0.032 * downMult : 0;
    const breathe = Math.sin(this.time * 2.8) * 0.022 + beatBounce * 0.65;
    const fastTremor = state.isSqueeze && (state.isFast || state.isTurbo) ? Math.sin(this.time * 48) * 0.032 : 0;
    const slowTremor = state.isSqueeze && state.isSlow && state.progress > 0.55 ? Math.sin(this.time * 42) * 0.026 : 0;

    const sx = 1 + breathe + beatBounce * 0.85 - cClamped * 0.14 + cb * 0.26 + fastTremor;
    const sy = 1 - breathe * 0.7 - beatBounce * 0.45 + cClamped * 0.10 - cb * 0.15;
    const rot = Math.sin(this.time * 1.9) * 1.4 + (state.isDownbeat ? beatPulse * 1.8 : 0) + slowTremor * 95 + (this.charge - target) * 14;

    const showSqueeze = state.isSqueeze;
    const showVictory = isVicMode;
    const showRelax = !showSqueeze && !showVictory;
    this.svg.classList.toggle('is-squeeze', showSqueeze);
    this.svg.classList.toggle('is-victory', showVictory);
    this.svg.classList.toggle('is-relax', showRelax);
    this.svg.classList.toggle('is-xmas', this.christmasMode);

    if (this.type === 'peach' || this.type === 'butterfly') {
      const scX = this.type === 'butterfly' ? (1 + cClamped * 0.12 + cb * 0.22) : sx;
      const scY = this.type === 'butterfly' ? (1 + cClamped * 0.06 - cb * 0.1) : sy;
      if (this.rig) {
        this.rig.setAttribute('transform', `translate(110, ${(114 + cClamped * 6).toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${scX.toFixed(3)}, ${scY.toFixed(3)}) translate(-110, -114)`);
      }
      const face = this.svg.querySelector('.mascot-face');
      if (face) face.setAttribute('transform', `scale(${(1 + cb * 0.16).toFixed(3)})`);
    }

    if (this.type === 'sugar-feet') {
      const fl = this.svg.querySelector('.foot-left');
      const fr = this.svg.querySelector('.foot-right');
      const arcL = this.svg.querySelector('.bolt-arc-l');
      const arcR = this.svg.querySelector('.bolt-arc-r');
      const yL = -this.chargeL * 17 - cb * 7;
      const yR = -this.chargeR * 17 - cb * 7;
      const rL = -this.chargeL * 15;
      const rR = this.chargeR * 15;
      if (fl) fl.setAttribute('transform', `translate(0, ${yL.toFixed(2)}) rotate(${rL.toFixed(2)} 70 130)`);
      if (fr) fr.setAttribute('transform', `translate(0, ${yR.toFixed(2)}) rotate(${rR.toFixed(2)} 150 130)`);
      if (arcL) {
        arcL.style.opacity = this.chargeL > 0.25 ? (0.45 + 0.55 * Math.abs(Math.sin(this.time * 28))) : 0;
        arcL.setAttribute('stroke-dashoffset', String(-Math.round(this.time * 80)));
      }
      if (arcR) {
        arcR.style.opacity = this.chargeR > 0.25 ? (0.45 + 0.55 * Math.abs(Math.sin(this.time * 28))) : 0;
        arcR.setAttribute('stroke-dashoffset', String(-Math.round(this.time * 80)));
      }

      // Light up Battery OR Mini Christmas Tree tiers -> Ignite Topper Star at 100%!
      const segs = this.svg.querySelectorAll('.bat-seg');
      const fillN = showVictory ? 4 : Math.max(1, Math.min(4, Math.floor(1.1 + (state.masterProgress || 0) * 3.1)));
      segs.forEach((seg, idx) => {
        seg.style.opacity = idx < fillN ? (0.78 + 0.22 * Math.sin(this.time * (state.isSqueeze ? 14 : 4) + idx)) : 0.16;
      });
      const starTop = this.svg.querySelector('.tree-star-top');
      if (starTop) {
        const lit = showVictory || fillN >= 4 || state.isSqueeze;
        starTop.style.opacity = lit ? (0.82 + 0.18 * Math.sin(this.time * 12)) : 0.32;
        starTop.style.filter = lit ? 'drop-shadow(0 0 6px #ffe266)' : 'none';
      }

      const curve = this.svg.querySelector('.sugar-curve-line');
      if (curve) {
        const p = showVictory ? 1 : (state.masterProgress || 0);
        const easeP = Math.min(1, p * 1.15);
        const amp = (1 - easeP) * 12;
        const yMid = 175;
        const d = `M80,${(yMid - amp * 0.3).toFixed(1)} Q94,${(yMid + amp).toFixed(1)} 108,${(yMid - amp * 0.95).toFixed(1)} T134,${(yMid + amp * 0.85).toFixed(1)} T160,${(yMid - amp * 0.55).toFixed(1)} T188,${(yMid + amp * 0.15).toFixed(1)}`;
        curve.setAttribute('d', d);
        curve.setAttribute('stroke', p > 0.58 ? '#2ef2c8' : '#ff7052');
      }
      const bolt = this.svg.querySelector('.sugar-bolt');
      if (bolt) bolt.style.opacity = state.isSqueeze ? (0.78 + 0.22 * Math.sin(this.time * 28)) : 0.24;

    } else if (this.type === 'turtle') {
      const r = cClamped;
      const head = this.svg.querySelector('.turtle-head');
      const neck = this.svg.querySelector('.turtle-neck-path');
      const crown = this.svg.querySelector('.turtle-crown');
      const antlers = this.svg.querySelector('.turtle-xmas-antlers');
      const santaHat = this.svg.querySelector('.turtle-xmas-hat');
      const redNose = this.svg.querySelector('.turtle-red-nose');
      const laptop = this.svg.querySelector('.turtle-laptop');

      const hx = 178 - r * 50 + cb * 12;
      const hy = 124 - r * 48 - Math.sin(this.time * 3.5) * (1 - r) * 2.5;
      const nEndX = hx - 10;
      const nEndY = hy + 8;
      const ctrl1X = 128 - r * 8;
      const ctrl1Y = nEndY + (1 - r) * 4;
      const ctrl2X = nEndX + (1 - r) * 14;
      const ctrl2Y = nEndY + 2;
      if (neck) {
        neck.setAttribute(
          'd',
          `M104,114 Q${ctrl1X.toFixed(1)},${(ctrl1Y - 6).toFixed(1)} ${nEndX.toFixed(1)},${(nEndY - 5).toFixed(1)} ` +
          `L${(nEndX + 2).toFixed(1)},${(nEndY + 8).toFixed(1)} ` +
          `Q${ctrl2X.toFixed(1)},${(ctrl2Y + 6).toFixed(1)} 104,130 Z`
        );
      }
      if (head) {
        const headTilt = (1 - r) * 14 - r * 4;
        const hScale = 1 + cb * 0.14;
        head.setAttribute('transform', `translate(${hx.toFixed(1)}, ${hy.toFixed(1)}) rotate(${headTilt.toFixed(1)}) scale(${hScale.toFixed(3)})`);
      }
      const crownOp = Math.max(0, (r - 0.38) / 0.62);
      if (crown) {
        crown.style.opacity = crownOp;
        crown.setAttribute('transform', `translate(${(hx - 102).toFixed(1)}, ${(hy - 74).toFixed(1)})`);
      }
      // XMAS MAGIC: Floppy Santa Hat smoothly morphs into Glowing Golden Reindeer Antlers on Squeeze!
      if (antlers) {
        antlers.style.opacity = crownOp;
        antlers.setAttribute('transform', `translate(${hx.toFixed(1)}, ${(hy - 4).toFixed(1)}) scale(${(0.85 + crownOp * 0.22).toFixed(3)})`);
      }
      if (santaHat) {
        santaHat.style.opacity = Math.max(0, 1 - r * 1.45);
      }
      if (redNose) {
        redNose.style.opacity = Math.max(0, (r - 0.45) / 0.55);
      }
      if (laptop) {
        laptop.style.opacity = (0.95 - r * 0.45).toFixed(2);
      }

    } else if (this.type === 'butterfly') {
      const wlOrig = this.svg.querySelector('.xmas-orig-only.bf-wing-l');
      const wrOrig = this.svg.querySelector('.xmas-orig-only.bf-wing-r');
      const wlXmas = this.svg.querySelector('.bf-xmas-wing-l');
      const wrXmas = this.svg.querySelector('.bf-xmas-wing-r');
      const burst = this.svg.querySelector('.bf-starburst');
      const sxW = (1.06 - cClamped * 0.60) + Math.sin(this.time * (state.isSqueeze ? 14 : 3.2)) * (1 - cClamped * 0.7) * 0.06;
      const tf = `translate(110, 110) scale(${Math.max(0.38, sxW).toFixed(3)}, ${(sy - 0.02).toFixed(3)})`;
      if (wlOrig) wlOrig.setAttribute('transform', tf);
      if (wrOrig) wrOrig.setAttribute('transform', tf);
      if (wlXmas) wlXmas.setAttribute('transform', tf);
      if (wrXmas) wrXmas.setAttribute('transform', tf);
      if (burst) {
        burst.style.opacity = Math.max(0, (cClamped - 0.35) / 0.65);
        const bSc = 0.72 + cClamped * 0.36 + cb * 0.35 + Math.sin(this.time * 18) * 0.08;
        burst.setAttribute('transform', `translate(110, 114) scale(${bSc.toFixed(3)}) rotate(${(this.time * 40).toFixed(1)}) translate(-110, -114)`);
      }

    } else if (this.type === 'sparkle-eyes') {
      const openG = this.svg.querySelector('.eyes-open-group');
      const closedG = this.svg.querySelector('.eyes-closed-group');
      const hydRing = this.svg.querySelector('.eye-hydration-ring');
      const stars = this.svg.querySelectorAll('.eye-star-spin');
      const irises = this.svg.querySelectorAll('.eye-iris-move');
      const eyePos = state?.eyeTrackPos;
      const targetEyeX = eyePos && eyePos.mode && !showSqueeze && !showVictory ? Number(eyePos.x || 0) : 0;
      const targetEyeY = eyePos && eyePos.mode && !showSqueeze && !showVictory ? Number(eyePos.y || 0) : 0;
      if (extra?.snap) {
        this.eyeTrackX = targetEyeX;
        this.eyeTrackY = targetEyeY;
      } else {
        const ek = Math.min(1, safeDt * 18);
        this.eyeTrackX += (targetEyeX - this.eyeTrackX) * ek;
        this.eyeTrackY += (targetEyeY - this.eyeTrackY) * ek;
      }
      const irisTf = `translate(${(this.eyeTrackX * 11).toFixed(2)}, ${(this.eyeTrackY * 12).toFixed(2)})`;
      irises.forEach((irisEl) => irisEl.setAttribute('transform', irisTf));
      if (openG) {
        openG.style.opacity = showSqueeze ? 0 : 1;
        const s = 1 + breathe * 1.3 + cb * 0.22;
        openG.setAttribute('transform', `translate(110, 110) scale(${s.toFixed(3)}) translate(-110, -110)`);
      }
      stars.forEach((st, idx) => {
        const sc = 0.85 + 0.25 * Math.sin(this.time * 5.2 + idx * 1.6);
        st.setAttribute('transform', `scale(${sc.toFixed(3)})`);
      });
      if (closedG) {
        closedG.style.opacity = showSqueeze ? 1 : 0;
        const s = 0.95 + cClamped * 0.08 + cb * 0.18;
        closedG.setAttribute('transform', `translate(110, 118) scale(${s.toFixed(3)}) translate(-110, -118)`);
      }
      if (hydRing) {
        hydRing.style.opacity = showSqueeze ? 1 : 0;
        hydRing.setAttribute('transform', `rotate(${(this.time * 36).toFixed(1)} 110 112)`);
      }
      const drops = this.svg.querySelector('.teardrops');
      if (drops) {
        const dy = (this.time * 18) % 8;
        drops.setAttribute('transform', `translate(0, ${dy.toFixed(1)})`);
      }

    } else if (this.type === 'stress-fist') {
      const openPaw = this.svg.querySelector('.paw-open');
      const fist = this.svg.querySelector('.paw-fist');
      const sparks = this.svg.querySelector('.fist-sparks');
      const petals = this.svg.querySelector('.paw-petals');
      const squishLabel = this.svg.querySelector('.squish-label');
      const squishLabelXmas = this.svg.querySelector('.squish-label-xmas');
      const squishTargets = this.svg.querySelectorAll('.squish-target');

      if (openPaw) {
        openPaw.style.opacity = Math.max(0, 1 - cClamped * 2.2);
        openPaw.setAttribute('transform', `translate(110, 130) scale(${(1 + breathe + cb * 0.2).toFixed(3)}) rotate(${(Math.sin(this.time * 2.4) * 3).toFixed(2)} 110 130) translate(-110, -130)`);
      }
      if (petals) {
        petals.style.opacity = Math.max(0, 1 - cClamped * 2.4);
        petals.setAttribute('transform', `translate(0, ${(Math.sin(this.time * 2.5) * 4).toFixed(1)})`);
      }
      if (fist) {
        const fOp = Math.max(0, (cClamped - 0.20) / 0.62);
        fist.style.opacity = Math.min(1, fOp);
        const fScale = 0.90 + cClamped * 0.18 + cb * 0.24 + fastTremor * 1.4;
        const shakeX = state.isSqueeze ? Math.sin(this.time * 58) * (state.isFast ? 3.8 : 1.8) : 0;
        const shakeY = state.isSqueeze ? Math.cos(this.time * 52) * (state.isFast ? 3.0 : 1.4) : 0;
        fist.setAttribute('transform', `translate(${(110 + shakeX).toFixed(2)}, ${(128 + shakeY).toFixed(2)}) scale(${fScale.toFixed(3)}) translate(-110, -128)`);
      }
      const labelTxt = state.isFast || state.mood === 'overdrive' || state.mood === 'finale' ? '改需求' : 'DDL';
      const xmasTxt = state.isFast || state.mood === 'overdrive' || state.mood === 'finale' ? '圣诞发版' : '节前需求';
      if (squishLabel) {
        squishLabel.textContent = labelTxt;
        squishLabel.setAttribute('font-size', state.isFast ? '12.5' : '14');
      }
      if (squishLabelXmas) {
        squishLabelXmas.textContent = xmasTxt;
      }
      squishTargets.forEach((st) => {
        const sqX = 1 + Math.sin(this.time * 40) * (state.isSqueeze ? 0.08 : 0) + cb * 0.16;
        const sqY = 1 - Math.sin(this.time * 40) * (state.isSqueeze ? 0.10 : 0) - cb * 0.10;
        st.setAttribute('transform', `translate(110, 136) scale(${sqX.toFixed(3)}, ${sqY.toFixed(3)}) translate(-110, -136)`);
      });
      if (sparks) {
        sparks.style.opacity = showSqueeze ? (0.62 + 0.38 * Math.abs(Math.sin(this.time * 28))) : 0;
      }
    } else if (this.type === 'shoulder-cloud') {
      const headG = this.svg.querySelector('.shoulder-head-group');
      const shL = this.svg.querySelector('.shoulder-l-group');
      const shR = this.svg.querySelector('.shoulder-r-group');
      const heatG = this.svg.querySelector('.shoulder-heat-aura');
      const mistG = this.svg.querySelector('.shoulder-cool-mist');
      const trapR = this.svg.querySelector('.trap-stretch-r');
      const trapL = this.svg.querySelector('.trap-stretch-l');

      const isShrugBoth = state.isSqueeze && state.lane === 'both';
      const isTiltL = state.isSqueeze && state.lane === 'L';
      const isTiltR = state.isSqueeze && state.lane === 'R';
      const isRelaxNow = state.mood === 'bridge' || state.isRelax || isVicMode;

      // Head transform: smoothly tilts Left (-18deg) / Right (+18deg), lifts gently on Both Shrug, melts softly down on Relax!
      const targetRot = isTiltL ? -18 : isTiltR ? 18 : 0;
      const targetDx = isTiltL ? -14 : isTiltR ? 14 : 0;
      const targetDy = isShrugBoth ? 6 : isRelaxNow ? 5 : 0;

      if (extra?.snap) {
        this._shRot = targetRot;
        this._shDx = targetDx;
        this._shDy = targetDy;
      } else {
        const sk = Math.min(1, safeDt * 12);
        this._shRot = (this._shRot || 0) + (targetRot - (this._shRot || 0)) * sk;
        this._shDx = (this._shDx || 0) + (targetDx - (this._shDx || 0)) * sk;
        this._shDy = (this._shDy || 0) + (targetDy - (this._shDy || 0)) * sk;
      }
      if (headG) {
        headG.setAttribute('transform', `translate(${this._shDx.toFixed(2)}, ${this._shDy.toFixed(2)}) rotate(${this._shRot.toFixed(2)} 110 132)`);
      }

      // Shoulder vertical motion: Both Shrug UP (-13px), Tilt opposite shoulder drops (+8px), Relax both melt DOWN (+6px)!
      let yL = 0;
      let yR = 0;
      if (isShrugBoth) {
        yL = -13 + Math.sin(this.time * 5.2) * 1.4;
        yR = -13 + Math.sin(this.time * 5.2) * 1.4;
      } else if (isTiltL) {
        yL = -2;
        yR = 8.5;
      } else if (isTiltR) {
        yL = 8.5;
        yR = -2;
      } else if (isRelaxNow) {
        yL = 6;
        yR = 6;
      }
      if (extra?.snap) {
        this._shYL = yL;
        this._shYR = yR;
      } else {
        const yk = Math.min(1, safeDt * 14);
        this._shYL = (this._shYL || 0) + (yL - (this._shYL || 0)) * yk;
        this._shYR = (this._shYR || 0) + (yR - (this._shYR || 0)) * yk;
      }
      if (shL) shL.setAttribute('transform', `translate(0, ${this._shYL.toFixed(2)})`);
      if (shR) shR.setAttribute('transform', `translate(0, ${this._shYR.toFixed(2)})`);

      // Visual cues: warm amber heat ripples on Both Shrug, cool mint puffs on Drop Relax, glowing trap stretch arc on L/R Tilt!
      if (heatG) heatG.style.opacity = isShrugBoth ? (0.68 + 0.25 * Math.sin(this.time * 6)) : 0;
      if (mistG) mistG.style.opacity = isRelaxNow ? (0.64 + 0.20 * Math.cos(this.time * 3.8)) : 0;
      if (trapR) trapR.style.opacity = isTiltL ? 0.95 : 0;
      if (trapL) trapL.style.opacity = isTiltR ? 0.95 : 0;
    } else if (this.type === 'neck-fawn') {
      const headG = this.svg.querySelector('.fawn-head-group');
      const faceG = this.svg.querySelector('.fawn-face-group');
      const scmR = this.svg.querySelector('.fawn-scm-r');
      const scmL = this.svg.querySelector('.fawn-scm-l');
      const levR = this.svg.querySelector('.fawn-lev-r');
      const levL = this.svg.querySelector('.fawn-lev-l');
      const suboccG = this.svg.querySelector('.fawn-subocc-glow');
      const relaxA = this.svg.querySelector('.fawn-relax-aura');
      const arrTurnL = this.svg.querySelector('.fawn-arrow-turn-l');
      const arrTurnR = this.svg.querySelector('.fawn-arrow-turn-r');
      const arrDiagL = this.svg.querySelector('.fawn-arrow-diag-l');
      const arrDiagR = this.svg.querySelector('.fawn-arrow-diag-r');
      const arrFlex = this.svg.querySelector('.fawn-arrow-flex');

      const sq = state.isSqueeze || state.isHalf;
      const pose = state.neckPose || '';
      const lane = state.lane || 'both';
      const isTurnL = sq && pose === 'turn' && lane === 'L';
      const isTurnR = sq && pose === 'turn' && lane === 'R';
      const isDiagL = sq && pose === 'diag45' && lane === 'L';
      const isDiagR = sq && pose === 'diag45' && lane === 'R';
      const isFlex = sq && (pose === 'flex' || lane === 'both');
      const isNeutral = !sq || isVicMode;

      // Smooth clinical articulation targets (ZERO backward hyperextension!)
      let tRot = 0, tDx = 0, tDy = 0, tFaceX = 0, tFaceY = 0, tHeadSx = 1.0;
      if (isTurnL) {
        tRot = -4; tDx = -5; tDy = 1; tFaceX = -15; tFaceY = 1; tHeadSx = 0.94;
      } else if (isTurnR) {
        tRot = 4; tDx = 5; tDy = 1; tFaceX = 15; tFaceY = 1; tHeadSx = 0.94;
      } else if (isDiagL) {
        tRot = -13; tDx = -7; tDy = 9; tFaceX = -8; tFaceY = 6; tHeadSx = 0.96;
      } else if (isDiagR) {
        tRot = 13; tDx = 7; tDy = 9; tFaceX = 8; tFaceY = 6; tHeadSx = 0.96;
      } else if (isFlex) {
        tRot = 0; tDx = 0; tDy = 11; tFaceX = 0; tFaceY = 6; tHeadSx = 0.98;
      } else if (isNeutral) {
        const sway = Math.sin(this.time * 2.0) * 1.4;
        tRot = sway; tDx = 0; tDy = 1 + breathe * 18; tFaceX = 0; tFaceY = 0; tHeadSx = 1.0;
      }

      if (extra?.snap) {
        this._fRot = tRot;
        this._fDx = tDx;
        this._fDy = tDy;
        this._fFx = tFaceX;
        this._fFy = tFaceY;
        this._fSx = tHeadSx;
      } else {
        const fk = Math.min(1, safeDt * 10);
        this._fRot = (this._fRot || 0) + (tRot - (this._fRot || 0)) * fk;
        this._fDx = (this._fDx || 0) + (tDx - (this._fDx || 0)) * fk;
        this._fDy = (this._fDy || 0) + (tDy - (this._fDy || 0)) * fk;
        this._fFx = (this._fFx || 0) + (tFaceX - (this._fFx || 0)) * fk;
        this._fFy = (this._fFy || 0) + (tFaceY - (this._fFy || 0)) * fk;
        this._fSx = (this._fSx || 1) + (tHeadSx - (this._fSx || 1)) * fk;
      }

      if (headG) {
        headG.setAttribute(
          'transform',
          `translate(${this._fDx.toFixed(2)}, ${this._fDy.toFixed(2)}) rotate(${this._fRot.toFixed(2)} 110 144) translate(110, 110) scale(${this._fSx.toFixed(3)}, 1) translate(-110, -110)`
        );
      }
      if (faceG) {
        faceG.setAttribute('transform', `translate(${this._fFx.toFixed(2)}, ${this._fFy.toFixed(2)})`);
      }
      if (scmR) scmR.style.opacity = isTurnL ? 0.96 : 0;
      if (scmL) scmL.style.opacity = isTurnR ? 0.96 : 0;
      if (levR) levR.style.opacity = isDiagL ? 0.96 : 0;
      if (levL) levL.style.opacity = isDiagR ? 0.96 : 0;
      if (suboccG) suboccG.style.opacity = isFlex ? (0.78 + 0.2 * Math.sin(this.time * 4)) : 0;
      if (relaxA) relaxA.style.opacity = (state.isRelax || isVicMode) ? (0.55 + 0.25 * Math.cos(this.time * 3)) : 0;
      if (arrTurnL) arrTurnL.style.opacity = isTurnL ? 0.94 : 0;
      if (arrTurnR) arrTurnR.style.opacity = isTurnR ? 0.94 : 0;
      if (arrDiagL) arrDiagL.style.opacity = isDiagL ? 0.94 : 0;
      if (arrDiagR) arrDiagR.style.opacity = isDiagR ? 0.94 : 0;
      if (arrFlex) arrFlex.style.opacity = isFlex ? 0.92 : 0;
    }
  }
}

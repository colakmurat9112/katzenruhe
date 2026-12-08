'use strict';

/* =========================================================
   Content
   ========================================================= */

const AFFIRMATIONS = [
  'Guten Morgen. Atme erst einmal tief durch. Heute musst du niemandem etwas beweisen. Du bist genau so, wie du bist, vollkommen genug. Lass den Tag ganz leicht beginnen.',
  'Guten Morgen. Bevor der Tag laut wird, nimm dir diesen Moment nur für dich. Du musst heute nicht alles perfekt machen. Es reicht, wenn du einfach da bist und dein Bestes gibst.',
  'Guten Morgen. Lass deine Schultern ganz bewusst locker. Nicht alles, was heute passiert, musst du kontrollieren. Atme ein und lass die Sorgen einfach weiterziehen.',
  'Guten Morgen. Dein Wert hängt nicht davon ab, wie produktiv du heute bist. Auch an langsamen Tagen bist du wertvoll, stark und genau richtig.',
  'Guten Morgen. Spüre kurz den Boden unter deinen Füßen. Du bist sicher, du bist ruhig, und du hast alle Kraft in dir, die du für heute brauchst.',
  'Guten Morgen. Heute darfst du das Leben ein bisschen leichter nehmen. Nicht jedes Problem braucht sofort eine Lösung. Vertrau darauf, dass sich die Dinge fügen.',
  'Guten Morgen. Sei heute besonders liebevoll zu dir selbst. Sprich mit dir so, wie du mit deiner besten Freundin sprechen würdest. Du verdienst Ruhe und Freundlichkeit.',
  'Guten Morgen. Wenn der Kopf heute zu viel denkt, komm einfach kurz zurück zu deinem Atem. Einatmen, ausatmen. Hier, in diesem Moment, ist alles gut.',
  'Guten Morgen. Du darfst heute Pausen machen, ohne ein schlechtes Gewissen zu haben. Ruhe ist keine Schwäche. Ruhe gibt dir die Energie für alles, was dir wichtig ist.',
  'Guten Morgen. Lass den gestrigen Tag einfach hinter dir. Heute ist ein neues, weißes Blatt. Du darfst frisch, ruhig und mit einem kleinen Lächeln starten.',
  'Guten Morgen. Dein Körper trägt dich durch jeden einzelnen Tag. Danke ihm kurz dafür. Behandle ihn heute mit Wärme, Geduld und Respekt.',
  'Guten Morgen. Du musst nicht immer für alle stark sein. Es ist völlig in Ordnung, auch mal müde zu sein und Dinge abzugeben. Du bist trotzdem großartig.',
  'Guten Morgen. Fokus auf das Gute. Suche heute nach den kleinen, schönen Momenten. Ein warmer Kaffee, ein ruhiger Atemzug, ein freundlicher Gedanke.',
  'Guten Morgen. Atme Ruhe ein und atme Druck aus. Du gehst in deinem eigenen Tempo, und dein Tempo ist genau das richtige für dein Leben.',
  'Guten Morgen. Du hast schon so viele Tage gemeistert, und auch heute wirst du deinen Weg gehen. Vertrau dir selbst. Du bist genug, genau hier und jetzt.'
];

// pose(animation state, seconds, name, instruction)
const pose = (cat, duration, name, hint) => ({ cat, duration, name, hint });

const ROUTINES = [
  {
    id: 'morgen',
    title: 'Guten Morgen Flow',
    sub: 'Sanft aufwachen und den Kreislauf wecken',
    thumb: 'arms-up',
    poses: [
      pose('lotus', 60, 'Ankommen', 'Setz dich bequem hin und atme dreimal tief in den Bauch.'),
      pose('arms-up', 75, 'Berg – Hände nach oben', 'Wachse mit jedem Einatmen ein Stückchen Richtung Himmel.'),
      pose('cat-cow', 105, 'Katze-Kuh', 'Einatmen: Rücken sinken lassen. Ausatmen: Rücken rund machen.'),
      pose('childs-pose', 75, 'Kindeshaltung', 'Stirn ablegen, Schultern weich werden lassen.'),
      pose('cobra', 75, 'Kobra', 'Hebe sanft die Brust, die Schultern bleiben weit weg von den Ohren.'),
      pose('arms-up', 90, 'Seitstreckung', 'Neige dich mit erhobenen Armen langsam nach rechts und links.'),
      pose('lotus', 120, 'Atem der Dankbarkeit', 'Denk an eine Sache, auf die du dich heute freust.')
    ]
  },
  {
    id: 'sanft',
    title: 'Ohne schlechtes Gewissen',
    sub: 'Ganzkörper-Bewegung für Tage ohne Sport',
    thumb: 'cat-cow',
    poses: [
      pose('arms-up', 75, 'Berg – Hände nach oben', 'Du musst heute nichts leisten. Streck dich einfach genüsslich.'),
      pose('cat-cow', 105, 'Katze-Kuh', 'Bewege die Wirbelsäule so, wie es sich gut anfühlt.'),
      pose('cobra', 90, 'Kobra', 'Öffne dein Herz und atme in den Brustkorb.'),
      pose('childs-pose', 90, 'Kindeshaltung', 'Sink nach hinten und lass dich vom Boden tragen.'),
      pose('arms-up', 90, 'Starker Stand', 'Füße fest am Boden, Arme weit – spür deine eigene Kraft.'),
      pose('cat-cow', 90, 'Hüftkreisen im Vierfüßler', 'Kreise langsam in beide Richtungen.'),
      pose('lotus', 90, 'Schneidersitz', 'Hände auf die Knie. Du hast gut für dich gesorgt.'),
      pose('savasana', 90, 'Entspannung', 'Alles darf schwer werden. Mehr gibt es nicht zu tun.')
    ]
  },
  {
    id: 'ruecken',
    title: 'Rücken & Nacken',
    sub: 'Verspannungen lösen, Schultern befreien',
    thumb: 'childs-pose',
    poses: [
      pose('lotus', 90, 'Nacken sanft kreisen', 'Lass das Kinn sinken und rolle den Kopf langsam von Seite zu Seite.'),
      pose('cat-cow', 150, 'Katze-Kuh', 'Bewege Wirbel für Wirbel, ganz im Rhythmus deines Atems.'),
      pose('childs-pose', 120, 'Kindeshaltung', 'Arme lang nach vorn, der untere Rücken wird weit.'),
      pose('cobra', 105, 'Kleine Kobra', 'Nur so hoch, wie dein Rücken es angenehm findet.'),
      pose('arms-up', 105, 'Schultern lösen', 'Zieh die Arme hoch und lass die Schultern dann sinken.'),
      pose('childs-pose', 90, 'Weites Kind', 'Wandere mit den Händen erst nach links, dann nach rechts.'),
      pose('lotus', 90, 'Schulterkreisen', 'Große, langsame Kreise nach hinten.'),
      pose('savasana', 150, 'Entspannung', 'Spür, wie dein Rücken breit und ruhig am Boden liegt.')
    ]
  },
  {
    id: 'reset',
    title: 'Schnell-Reset',
    sub: 'Kurz neue Energie und eine aufrechte Haltung',
    thumb: 'cobra',
    poses: [
      pose('arms-up', 75, 'Aufrichten und strecken', 'Zieh dich lang und lass die Schultern nach hinten sinken.'),
      pose('cat-cow', 90, 'Katze-Kuh', 'Weck deine Wirbelsäule mit großen, fließenden Bewegungen.'),
      pose('cobra', 60, 'Brust öffnen', 'Heb das Brustbein an und atme weit ein.'),
      pose('lotus', 75, 'Aufrecht ankommen', 'Sitz groß, Kinn leicht zurück, und atme ruhig weiter.')
    ]
  },
  {
    id: 'abend',
    title: 'Abend-Stretch',
    sub: 'Sanft loslassen vor dem Schlafen',
    thumb: 'savasana',
    poses: [
      pose('lotus', 90, 'Den Tag ausatmen', 'Atme lang aus und lass den Tag Stück für Stück los.'),
      pose('cat-cow', 100, 'Langsame Katze-Kuh', 'Beweg dich so langsam, wie du nur magst.'),
      pose('childs-pose', 110, 'Kindeshaltung', 'Lass die Stirn ruhen und den Bauch weich werden.'),
      pose('cobra', 80, 'Sanfte Kobra', 'Nur ein kleines Stück anheben, ganz ohne Anstrengung.'),
      pose('lotus', 90, 'Nacken und Schultern lösen', 'Neige den Kopf sanft zu jeder Seite.'),
      pose('savasana', 130, 'Zur Ruhe kommen', 'Alles ist getan. Du darfst jetzt schlafen.')
    ]
  }
];

// minutes is the total length: the music carries on after the voice
const MEDITATIONS = [
  { id: 'wurzelchakra', title: 'Wurzelchakra', sub: 'Erdung & Sicherheit', minutes: 5, cat: 'lotus', tint: '#EBC9BC',
    hint: 'Spür den Boden unter dir. Du bist sicher und gehalten.' },
  { id: 'herzchakra', title: 'Herzchakra', sub: 'Selbstliebe & Wärme', minutes: 5, cat: 'lotus', tint: '#D5DFCF',
    hint: 'Leg eine Hand aufs Herz und schick dir selbst Wärme.' },
  { id: 'energie-reset', title: 'Energie-Reset', sub: 'Frische Kraft', minutes: 5, cat: 'arms-up', tint: '#F4DDB0',
    hint: 'Atme Licht ein und Müdigkeit aus.' },
  { id: 'abendruhe', title: 'Abendruhe', sub: 'Loslassen & Schlaf', minutes: 5, cat: 'savasana', tint: '#D8D2E0',
    hint: 'Der Tag darf gehen. Du darfst jetzt ruhen.' }
];

/* =========================================================
   Mascot: orange Scottish Shorthair (inline SVG)
   ========================================================= */

const FUR = '#E8914A', FUR_DARK = '#C96F2E', FUR_FAR = '#D27C39', CREAM = '#FCE6C8',
      LINE = '#9A5225', INK = '#3B322C', PINK = '#E9A08F';

const OUT = `stroke="${LINE}" stroke-width="2" stroke-linejoin="round"`;

const stripes = (d, width = 5) =>
  `<path d="${d}" fill="none" stroke="${FUR_DARK}" stroke-width="${width}" stroke-linecap="round"/>`;

// A thick rounded line with an outline: used for legs, arms and tails
const limb = (d, width, color = FUR) =>
  `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="${width + 4}" stroke-linecap="round"/>` +
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

const tail = d =>
  limb(d, 17) +
  `<path d="${d}" fill="none" stroke="${FUR_DARK}" stroke-width="17" stroke-dasharray="6 13" stroke-dashoffset="-14"/>`;

const paw = (x, y, rx = 14, ry = 9) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${CREAM}" ${OUT}/>` +
  `<path d="M${x - 4} ${y + ry - 6}v4M${x + 4} ${y + ry - 6}v4" stroke="${LINE}" stroke-width="1.5" stroke-linecap="round"/>`;

// Head centred on 0,0
function head(closed) {
  const ear = `<path d="M-43 -17C-50 -39-42 -53-31 -50C-23 -48-15 -41-11 -36Z" fill="${FUR}" ${OUT}/>
    <path d="M-37 -26C-40 -39-36 -45-31 -43C-27 -42-22 -39-19 -35Z" fill="${PINK}"/>`;
  const eye = x => closed
    ? `<path d="M${x - 8} -1q8 -8 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
    : `<g class="eye"><ellipse cx="${x}" cy="-2" rx="7" ry="7.5" fill="${INK}"/>
        <circle cx="${x + 2.5}" cy="-5" r="2.4" fill="#fff"/><circle cx="${x - 2.5}" cy="1" r="1.1" fill="#fff"/></g>`;
  return `${ear}<g transform="scale(-1 1)">${ear}</g>
    <path d="M-46 2C-50 -27-28 -42 0 -42C28 -42 50 -27 46 2C55 25 32 41 0 41C-32 41-55 25-46 2Z" fill="${FUR}" ${OUT}/>
    ${stripes('M-13 -37q3 6 1 12M0 -39v15M13 -37q-3 6-1 12', 4.5)}
    ${stripes('M-45 4l11 2M-45 14l10 0M45 4l-11 2M45 14l-10 0', 3.5)}
    <ellipse cx="-9" cy="18" rx="13" ry="11" fill="${CREAM}"/><ellipse cx="9" cy="18" rx="13" ry="11" fill="${CREAM}"/>
    ${eye(-19)}${eye(19)}
    <ellipse cx="-30" cy="12" rx="7" ry="4.5" fill="${PINK}" opacity=".6"/><ellipse cx="30" cy="12" rx="7" ry="4.5" fill="${PINK}" opacity=".6"/>
    <path d="M-5 9Q0 7 5 9Q3 14 0 15Q-3 14-5 9Z" fill="#B95750"/>
    <path d="M0 15v4M0 19q-4 6-10 2M0 19q4 6 10 2" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M-24 17l-34 -4M-24 22l-32 5M24 17l34 -4M24 22l32 5" stroke="${LINE}" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>`;
}

const placedHead = (x, y, scale, closed, rotate = 0) =>
  `<g class="head-move"><g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${head(closed)}</g></g>`;

const mat = `<ellipse cx="120" cy="196" rx="112" ry="10" fill="#8FA38B" opacity=".55"/>`;

const POSES = {
  idle: () => `${mat}
    <g class="tail">${tail('M156 180C196 192 218 160 198 130')}</g>
    <g class="breathe">
      <path d="M120 98C80 98 62 150 68 172C73 192 98 193 120 193C142 193 167 192 172 172C178 150 160 98 120 98Z" fill="${FUR}" ${OUT}/>
      <ellipse cx="120" cy="150" rx="26" ry="32" fill="${CREAM}"/>
      ${stripes('M72 146l14 4M70 160l15 2M168 146l-14 4M170 160l-15 2')}
    </g>
    ${paw(103, 186)}${paw(137, 186)}
    ${placedHead(120, 84, 1, false)}`,

  'arms-up': () => `${mat}
    <g class="tail">${tail('M148 172C188 182 208 156 192 128')}</g>
    <g class="arm-l">${limb('M94 128C64 114 52 80 60 40', 20)}${paw(60, 36, 13, 12)}</g>
    <g class="arm-r">${limb('M146 128C176 114 188 80 180 40', 20)}${paw(180, 36, 13, 12)}</g>
    ${paw(101, 189, 17, 9)}${paw(139, 189, 17, 9)}
    <g class="breathe">
      <path d="M120 100C92 100 80 134 82 160C84 184 100 188 120 188C140 188 156 184 158 160C160 134 148 100 120 100Z" fill="${FUR}" ${OUT}/>
      <ellipse cx="120" cy="148" rx="23" ry="32" fill="${CREAM}"/>
      ${stripes('M85 146l13 3M85 162l13 1M155 146l-13 3M155 162l-13 1')}
    </g>
    ${placedHead(120, 84, .95, false)}`,

  'cat-cow': () => `${mat}
    <g class="tail">${tail('M52 130C24 124 16 98 30 76')}</g>
    ${limb('M82 148L86 185', 17, FUR_FAR)}${limb('M162 146L166 185', 17, FUR_FAR)}
    <path class="cc-body" d="M48 122C80 100 140 100 172 120C188 142 178 162 158 162C130 170 90 170 64 164C38 166 30 138 48 122Z" fill="${FUR}" ${OUT}/>
    <g class="cc-stripes">${stripes('M88 108l-3 15M108 106l-1 17M128 106l1 16')}</g>
    ${limb('M62 150L58 185', 19)}${limb('M146 148L146 185', 19)}
    ${paw(62, 188, 13, 7)}${paw(150, 188, 13, 7)}
    ${placedHead(182, 112, .8, false)}`,

  'childs-pose': () => `${mat}
    <g class="tail">${tail('M42 166C12 156 6 188 38 188')}</g>
    ${limb('M140 178L216 184', 16, FUR_FAR)}
    <g class="breathe">
      <path d="M38 188C22 136 66 108 106 126C134 139 152 152 180 164C190 172 186 188 170 188Z" fill="${FUR}" ${OUT}/>
      ${stripes('M60 126l6 14M80 121l3 16M100 125l-1 15')}
      <path d="M48 188C54 160 92 158 104 188" fill="none" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/>
    </g>
    ${paw(104, 187, 17, 7)}
    ${placedHead(162, 154, .78, true, 6)}
    ${limb('M182 186L214 187', 14)}${paw(219, 187, 12, 8)}`,

  cobra: () => `${mat}
    <g class="tail">${tail('M46 174C18 168 12 142 28 124')}</g>
    <g class="rise">
      ${limb('M172 146L190 180', 16, FUR_FAR)}
      <path d="M38 176C40 158 76 154 106 160C128 156 132 110 160 104C192 100 198 142 180 164C164 188 126 188 92 188L54 188C42 188 36 184 38 176Z" fill="${FUR}" ${OUT}/>
      <path d="M178 124C190 140 186 160 170 174C158 156 160 134 178 124Z" fill="${CREAM}"/>
      ${stripes('M66 158l3 12M86 159l2 13M107 160l4 12')}
      ${limb('M156 146L166 182', 18)}${paw(172, 185, 14, 8)}
      ${placedHead(172, 84, .82, false, -6)}
    </g>
    ${paw(50, 187, 18, 7)}`,

  lotus: () => `
    <circle class="aura" cx="120" cy="112" r="92" fill="#8FA38B" opacity=".35"/>
    <path class="spark" d="M34 96c-6-8-17 1 0 12 17-11 6-20 0-12z" fill="#D9825B"/>
    <path class="spark d2" d="M206 72c-5-7-15 1 0 10 15-9 5-17 0-10z" fill="#D9825B"/>
    <circle class="spark d3" cx="200" cy="136" r="5" fill="#fff"/>
    ${mat}
    <g class="float">
      <g class="breathe">
        <path d="M120 100C86 100 74 142 78 166C82 184 100 186 120 186C140 186 158 184 162 166C166 142 154 100 120 100Z" fill="${FUR}" ${OUT}/>
        <ellipse cx="120" cy="146" rx="23" ry="28" fill="${CREAM}"/>
      </g>
      <ellipse cx="94" cy="178" rx="42" ry="15" transform="rotate(9 94 178)" fill="${FUR}" ${OUT}/>
      <ellipse cx="146" cy="178" rx="42" ry="15" transform="rotate(-9 146 178)" fill="${FUR}" ${OUT}/>
      ${stripes('M66 170l3 12M78 168l2 14M174 170l-3 12M162 168l-2 14', 4)}
      ${paw(108, 185, 13, 7)}${paw(132, 185, 13, 7)}
      ${limb('M90 130Q70 144 66 164', 16)}${limb('M150 130Q170 144 174 164', 16)}
      ${paw(65, 167, 11, 9)}${paw(175, 167, 11, 9)}
      ${placedHead(120, 84, .98, true)}
    </g>`,

  savasana: () => `${mat}
    <ellipse cx="60" cy="178" rx="46" ry="15" fill="#fff" stroke="#8FA38B" stroke-width="3"/>
    <g class="tail">${tail('M192 178C208 192 222 188 230 176')}</g>
    ${paw(204, 160, 13, 11)}
    <g class="breathe">
      <path d="M86 156C112 130 182 132 202 164C212 188 186 190 150 190L104 190C80 190 72 170 86 156Z" fill="${FUR}" ${OUT}/>
      <path d="M106 150C132 136 172 140 188 158C164 172 126 172 106 150Z" fill="${CREAM}"/>
      ${stripes('M122 188l2-10M144 189l0-11M166 188l-2-10')}
      ${limb('M110 154Q122 140 138 146', 13)}${paw(141, 147, 9, 8)}
    </g>
    ${paw(194, 178, 15, 10)}
    ${placedHead(66, 138, .8, true, -14)}
    <g fill="#6E6159" font-family="Georgia, serif" font-weight="700">
      <text class="zzz" x="112" y="102" font-size="16">z</text>
      <text class="zzz d2" x="126" y="88" font-size="21">z</text>
      <text class="zzz d3" x="144" y="72" font-size="26">z</text>
    </g>`
};

const CAT_LABELS = {
  idle: 'Sitzende orange Katze', 'arms-up': 'Katze streckt die Arme nach oben', 'cat-cow': 'Katze in der Katze-Kuh-Bewegung',
  'childs-pose': 'Katze in der Kindeshaltung', cobra: 'Katze in der Kobra', lotus: 'Katze meditiert im Schneidersitz',
  savasana: 'Katze liegt entspannt auf dem Rücken'
};

const catSVG = state =>
  `<svg class="cat cat-${state}" viewBox="0 0 240 210" role="img" aria-label="${CAT_LABELS[state]}">${POSES[state]()}</svg>`;

/* =========================================================
   Dual-channel audio (voice + music) and cue sounds
   ========================================================= */

const $ = id => document.getElementById(id);

const MISSING_TEXT = 'Audio-Datei noch nicht hinterlegt – Timer läuft trotzdem';
const FADE_MS = 4000;
const BLOCKED_TEXT = 'Ton wurde vom Browser blockiert – tippe auf Pause und dann auf Play.';

const Mixer = {
  voice: $('audio-voice'),
  music: $('audio-music'),
  cue: $('audio-cue'),
  missing: new Set(),
  musicLevel: .25,
  fade: null, // set while the music is fading out

  init() {
    this.music.loop = true; // short tracks repeat until the session ends

    for (const el of [this.voice, this.music, this.cue]) {
      el.addEventListener('error', () => this.markMissing(el.dataset.src));
    }
    this.bindSlider('vol-voice', 'katzenruhe.voice', 100, v => { this.voice.volume = this.cue.volume = v; });
    this.bindSlider('vol-music', 'katzenruhe.music', 25, v => {
      this.musicLevel = v;
      if (!this.fade) this.music.volume = v;
    });
  },

  bindSlider(id, key, fallback, apply) {
    const input = $(id), output = $(id + '-out');
    let stored = null;
    try { stored = localStorage.getItem(key); } catch { /* private mode */ }
    input.value = stored ?? fallback;
    const update = () => {
      apply(input.value / 100);
      output.textContent = input.value + ' %';
    };
    input.addEventListener('input', () => {
      update();
      try { localStorage.setItem(key, input.value); } catch { /* ignore */ }
    });
    update();
  },

  load(el, src) {
    if (el === this.music) this.cancelFade();
    el.dataset.src = src;
    el.src = src;
  },

  // Never throws: a missing or blocked file must not stop the session
  play(el) {
    if (!el.dataset.src) return;
    const src = el.dataset.src;
    el.play()?.catch(err => {
      if (err.name === 'NotSupportedError') this.markMissing(src);
      else if (err.name === 'NotAllowedError') Player.showHint(BLOCKED_TEXT);
    });
  },

  playCue(name) {
    this.load(this.cue, `audio/cues/${name}.mp3`);
    this.play(this.cue);
  },

  markMissing(src) {
    if (!src) return;
    this.missing.add(src);
    Player.showHint(MISSING_TEXT);
  },

  // Volume follows the clock, so the fade takes as long on a locked screen,
  // where timers are throttled and 'timeupdate' does most of the steps
  fadeOutMusic() {
    this.cancelFade();
    if (this.music.paused) return;
    const from = this.music.volume, start = Date.now();
    const step = () => {
      const left = 1 - (Date.now() - start) / FADE_MS;
      if (left > 0) {
        this.music.volume = from * left * left;
      } else {
        this.music.pause();
        this.cancelFade();
      }
    };
    this.music.addEventListener('timeupdate', step);
    this.fade = { step, timer: setInterval(step, 50) };
  },

  cancelFade() {
    if (!this.fade) return;
    clearInterval(this.fade.timer);
    this.music.removeEventListener('timeupdate', this.fade.step);
    this.fade = null;
    this.music.volume = this.musicLevel;
  },

  unload(el) {
    el.pause();
    delete el.dataset.src;
    el.removeAttribute('src');
    el.load();
  }
};

/* =========================================================
   Keep the screen on while a session or breathing runs
   ========================================================= */

const Wake = {
  lock: null,
  wanted: false,

  async on() {
    this.wanted = true;
    if (!navigator.wakeLock || this.lock || document.hidden) return;
    try {
      const lock = await navigator.wakeLock.request('screen');
      if (!this.wanted || this.lock) return lock.release();
      this.lock = lock;
      lock.addEventListener('release', () => { if (this.lock === lock) this.lock = null; });
    } catch { /* battery saver etc. */ }
  },

  off() {
    this.wanted = false;
    this.lock?.release().catch(() => {});
    this.lock = null;
  }
};

/* =========================================================
   Player: one engine for yoga, meditation and morning audio
   ========================================================= */

const PREP_SECONDS = 3;
const VOICE_TAIL = 4; // minimum music after the voice, if a recording outlasts the session
const ICON_PLAY = 'M8 5v14l11-7z';
const ICON_PAUSE = 'M6 5h4v14H6zM14 5h4v14h-4z';

const Player = {
  session: null,
  timer: null,

  /* session: { title, music, cues, steps: [{ cat, name, hint, duration, voice? }] } */
  open(session) {
    this.stop();
    Mixer.missing.clear();
    this.session = { ...session, steps: session.steps.map(s => ({ ...s })) };
    Object.assign(this, { index: 0, running: false, done: false, prep: !!session.cues });

    $('player').hidden = false;
    $('player').scrollTop = 0;
    $('player-active').hidden = false;
    $('player-done').hidden = true;
    $('audio-hint').hidden = true;
    document.body.classList.add('player-open');
    if (history.state?.player !== true) history.pushState({ player: true }, '');

    $('player-title').textContent = session.title;
    const multi = session.steps.length > 1;
    $('btn-prev').style.visibility = $('btn-next').style.visibility = multi ? 'visible' : 'hidden';

    Mixer.load(Mixer.music, session.music);
    this.renderStep();
    if (this.prep) {
      this.prepSeconds = PREP_SECONDS;
      this.remaining = PREP_SECONDS * 1000;
      // A spoken countdown is longer than the fallback: wait until it has finished
      Mixer.cue.onloadedmetadata = () => {
        const length = Mixer.cue.duration;
        if (!this.prep || !Number.isFinite(length) || length <= 0) return;
        this.prepSeconds = length;
        this.remaining = (length - Mixer.cue.currentTime) * 1000;
        this.endAt = Date.now() + this.remaining;
        this.paint();
      };
      Mixer.playCue('countdown');
    } else {
      this.loadStep();
    }
    this.setupMediaSession();
    this.resume();
    this.timer = setInterval(() => this.tick(), 200);
  },

  get step() { return this.session.steps[this.index]; },

  renderStep() {
    const s = this.step;
    $('player-cat').innerHTML = catSVG(s.cat);
    $('pose-name').textContent = s.name;
    $('pose-hint').textContent = s.hint;
    $('player').classList.toggle('long-text', s.hint.length > 100);
    const total = this.session.steps.length;
    $('player-step').textContent = total > 1 ? `${this.index + 1}/${total}` : '';
    $('btn-prev').disabled = this.index === 0;
    if (this.session && 'mediaSession' in navigator) this.updateMetadata();
  },

  loadStep() {
    const s = this.step;
    this.remaining = s.duration * 1000;
    if (s.voice) {
      Mixer.load(Mixer.voice, s.voice);
      // A recording longer than the planned session extends it
      Mixer.voice.onloadedmetadata = () => {
        const length = Mixer.voice.duration;
        if (!Number.isFinite(length) || length + VOICE_TAIL <= s.duration) return;
        s.duration = length + VOICE_TAIL;
        this.remaining = s.duration * 1000;
        this.endAt = Date.now() + this.remaining;
        this.paint();
      };
    }
  },

  resume() {
    if (!this.session || this.done) return;
    this.running = true;
    this.endAt = Date.now() + this.remaining;
    $('audio-hint').textContent === BLOCKED_TEXT && ($('audio-hint').hidden = true);
    Mixer.play(Mixer.music);
    if (this.prep && !Mixer.cue.ended) Mixer.play(Mixer.cue);
    // play() on an ended element would restart it from the beginning
    if (!this.prep && this.step.voice && !Mixer.voice.ended) Mixer.play(Mixer.voice);
    Wake.on();
    this.reflectState();
  },

  pause() {
    if (!this.session || !this.running) return;
    this.remaining = Math.max(0, this.endAt - Date.now());
    this.running = false;
    Mixer.music.pause();
    Mixer.voice.pause();
    Mixer.cue.pause();
    Wake.off();
    this.reflectState();
  },

  toggle() { this.running ? this.pause() : this.resume(); },

  tick() {
    if (!this.running) return;
    const v = Mixer.voice;
    // While the voice is audible it is the clock, so buffering cannot cut it off
    if (!this.prep && this.step.voice && !v.paused && !v.ended && Number.isFinite(v.duration)) {
      this.remaining = (this.step.duration - v.currentTime) * 1000;
      this.endAt = Date.now() + this.remaining;
    } else {
      this.remaining = this.endAt - Date.now();
    }

    if (this.remaining > 0) return this.paint();

    if (this.prep) {
      this.prep = false;
      this.loadStep();
      this.endAt = Date.now() + this.remaining;
      if (this.step.voice) Mixer.play(v);
      this.paint();
    } else if (this.index < this.session.steps.length - 1) {
      this.go(this.index + 1);
    } else {
      this.finish();
    }
  },

  go(index) {
    if (!this.session || this.done || index < 0) return;
    if (index >= this.session.steps.length) return this.finish();
    this.prep = false;
    this.index = index;
    this.renderStep();
    this.loadStep();
    this.endAt = Date.now() + this.remaining;
    if (this.session.cues) Mixer.playCue('switch');
    this.paint();
  },

  paint() {
    const total = (this.prep ? this.prepSeconds : this.step.duration) * 1000;
    const left = Math.max(0, Math.min(this.remaining, total));
    const secs = Math.ceil(left / 1000);
    $('ring-time').textContent = this.prep ? secs : `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    $('ring-fg').style.strokeDashoffset = 100 * (1 - left / total);
    $('pose-name').textContent = this.prep ? 'Mach dich bereit' : this.step.name;
  },

  reflectState() {
    $('toggle-icon').setAttribute('d', this.running ? ICON_PAUSE : ICON_PLAY);
    $('btn-toggle').setAttribute('aria-label', this.running ? 'Pause' : 'Abspielen');
    $('player').classList.toggle('paused', !this.running && !this.done);
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = this.done ? 'none' : this.running ? 'playing' : 'paused';
    }
    this.paint();
  },

  finish() {
    Tracker.markToday();
    this.done = true;
    this.running = false;
    clearInterval(this.timer);
    Mixer.fadeOutMusic();
    Mixer.voice.pause();
    if (this.session.cues) Mixer.playCue('finish');
    Wake.off();
    this.reflectState();
    $('player-cat').innerHTML = catSVG('lotus');
    $('pose-name').textContent = 'Wunderbar gemacht!';
    $('pose-hint').textContent = 'Nimm dieses ruhige Gefühl mit in deinen Tag.';
    $('player-step').textContent = '';
    $('player').classList.remove('long-text');
    $('player-active').hidden = true;
    $('player-done').hidden = false;
  },

  stop() {
    clearInterval(this.timer);
    this.session = null;
    this.running = false;
    Mixer.voice.onloadedmetadata = null;
    Mixer.cue.onloadedmetadata = null;
    Mixer.unload(Mixer.voice);
    Mixer.unload(Mixer.cue);
    // Tapping "Fertig" must not cut off a running fade-out
    if (!Mixer.fade) Mixer.unload(Mixer.music);
    Wake.off();
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = 'none';
      navigator.mediaSession.metadata = null;
    }
  },

  close() {
    this.stop();
    $('player').hidden = true;
    $('player-cat').innerHTML = '';
    document.body.classList.remove('player-open');
  },

  showHint(text) {
    if (!this.session) return;
    $('audio-hint').textContent = text;
    $('audio-hint').hidden = false;
  },

  /* ---- Android lock screen ---- */
  setupMediaSession() {
    if (!('mediaSession' in navigator)) return;
    const multi = this.session.steps.length > 1;
    const handlers = {
      play: () => this.resume(),
      pause: () => this.pause(),
      stop: () => this.pause(),
      previoustrack: multi ? () => this.go(this.index - 1) : null,
      nexttrack: multi ? () => this.go(this.index + 1) : null
    };
    for (const [action, handler] of Object.entries(handlers)) {
      try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* unsupported action */ }
    }
    this.updateMetadata();
  },

  updateMetadata() {
    if (!window.MediaMetadata) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: this.step.name,
      artist: this.session.title,
      album: 'Katzenruhe',
      artwork: [
        { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    });
  },

};

function startRoutine(id) {
  const r = ROUTINES.find(x => x.id === id);
  Player.open({ title: r.title, music: 'audio/music/yoga.mp3', cues: true, steps: r.poses });
}

function startMeditation(id) {
  const m = MEDITATIONS.find(x => x.id === id);
  Player.open({
    title: m.title,
    music: 'audio/music/chakra.mp3',
    steps: [{ cat: m.cat, name: m.sub, hint: m.hint, duration: m.minutes * 60, voice: `audio/meditations/${m.id}.mp3` }]
  });
}

function startMorning(day) {
  Player.open({
    title: 'Morgen-Audio',
    music: 'audio/music/morning.mp3',
    steps: [{
      cat: 'lotus', name: `Tag ${day}`, hint: AFFIRMATIONS[day - 1], duration: 120,
      voice: `audio/affirmations/day-${String(day).padStart(2, '0')}.mp3`
    }]
  });
}

/* =========================================================
   Local storage, weekly tracker and journal
   ========================================================= */

const Store = {
  get(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value && typeof value === 'object' ? value : null;
    } catch { return null; }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; } // storage full or blocked
  }
};

// Local calendar date as YYYY-MM-DD
const dateKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const PAW = `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="5" cy="10.5" rx="2.3" ry="2.9"/>
  <ellipse cx="9.3" cy="6" rx="2.3" ry="3"/><ellipse cx="14.7" cy="6" rx="2.3" ry="3"/><ellipse cx="19" cy="10.5" rx="2.3" ry="2.9"/>
  <path d="M12 11c3.6 0 6.6 4.3 6 7.2-.6 2.8-3.7 1.6-6 1.6s-5.4 1.2-6-1.6c-.6-2.900 2.400-7.2 6-7.2z"/></svg>`;

const Tracker = {
  KEY: 'katzenruhe.days',
  fallback: [], // used when storage is unavailable

  days() {
    const stored = Store.get(this.KEY);
    return Array.isArray(stored) ? stored : this.fallback;
  },

  markToday() {
    const today = dateKey(), days = this.days();
    if (!days.includes(today)) {
      this.fallback = [...days, today].slice(-400);
      Store.set(this.KEY, this.fallback);
    }
    this.render();
  },

  render() {
    const now = new Date(), today = dateKey(now), done = new Set(this.days());
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7);
    let count = 0;
    $('week').replaceChildren(...['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((label, i) => {
      const date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      const key = dateKey(date), isDone = done.has(key);
      if (isDone) count++;
      const item = document.createElement('li');
      item.className = (isDone ? 'done ' : '') + (key === today ? 'today' : '');
      item.setAttribute('aria-label',
        `${date.toLocaleDateString('de-DE', { weekday: 'long' })}: ${isDone ? 'geschafft' : 'noch offen'}`);
      item.innerHTML = `${PAW}<span aria-hidden="true">${label}</span>`;
      return item;
    }));
    $('week-count').textContent = count === 0 ? 'Jede Pfote zählt' : count === 1 ? '1 Tag für dich' : `${count} Tage für dich`;
  }
};

const Journal = {
  KEY: 'katzenruhe.journal',
  date: dateKey(), // the day the form on screen belongs to
  entries: {},

  init() {
    this.entries = Store.get(this.KEY) || {};
    document.querySelectorAll('[data-feeling]').forEach(b => b.addEventListener('click', () => {
      const selected = b.getAttribute('aria-pressed') === 'true';
      document.querySelectorAll('[data-feeling]').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', String(!selected));
      this.save();
    }));
    $('note').addEventListener('input', () => this.save());
    $('note').addEventListener('keydown', e => { if (e.key === 'Enter') $('note').blur(); });
    this.show();
  },

  // Fill the form with today's entry
  show() {
    this.date = dateKey();
    const entry = this.entries[this.date] || {};
    $('note').value = entry.note || '';
    document.querySelectorAll('[data-feeling]').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.feeling === entry.mood)));
    $('journal-status').textContent = '';
    this.renderList();
  },

  save() {
    const mood = document.querySelector('[data-feeling][aria-pressed="true"]')?.dataset.feeling || '';
    const note = $('note').value;
    if (mood || note.trim()) this.entries[this.date] = { mood, note };
    else delete this.entries[this.date];
    $('journal-status').textContent = Store.set(this.KEY, this.entries)
      ? 'Gespeichert ✓' : 'Konnte nicht gespeichert werden.';
    this.renderList();
  },

  renderList() {
    const keys = Object.keys(this.entries).sort().reverse();
    $('entry-count').textContent = keys.length ? `(${keys.length})` : '';
    $('entries-empty').hidden = keys.length > 0;
    $('entry-list').replaceChildren(...keys.map(key => {
      const [y, m, d] = key.split('-').map(Number);
      const { mood = '', note = '' } = this.entries[key] || {};
      const item = document.createElement('li');
      const head = document.createElement('strong');
      head.textContent = new Date(y, m - 1, d).toLocaleDateString('de-DE',
        { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) + (mood ? ` · ${mood}` : '');
      const text = document.createElement('span');
      text.textContent = note;
      item.append(head, text);
      return item;
    }));
  }
};

/* =========================================================
   2-minute breathing pause (4-4-6), no audio required
   ========================================================= */

const BREATH_PHASES = [
  { label: 'Einatmen 4s', seconds: 4, from: .5, to: 1 },
  { label: 'Halten 4s', seconds: 4, from: 1, to: 1 },
  { label: 'Ausatmen 6s', seconds: 6, from: 1, to: .5 }
];
const BREATH_CYCLE = 14;
const BREATH_CYCLES = 9; // 2:06, so the pause always ends on a full exhale

const Breath = {
  running: false,
  elapsed: 0,
  frame: 0,

  open() {
    this.elapsed = 0;
    $('breath').hidden = false;
    $('breath-active').hidden = false;
    $('breath-finished').hidden = true;
    document.body.classList.add('player-open');
    if (history.state?.player !== true) history.pushState({ player: true }, '');
    // Optional intro; the exercise stays silent without the file
    Mixer.load(Mixer.cue, 'audio/cues/breathe.mp3');
    Mixer.play(Mixer.cue);
    this.resume();
  },

  resume() {
    this.running = true;
    this.last = performance.now();
    $('breath-toggle').textContent = 'Pause';
    if (Mixer.cue.currentTime > 0 && !Mixer.cue.ended) Mixer.play(Mixer.cue);
    Wake.on();
    this.loop();
  },

  pause() {
    if (!this.running) return;
    this.running = false;
    cancelAnimationFrame(this.frame);
    $('breath-toggle').textContent = 'Weiter';
    Mixer.cue.pause();
    Wake.off();
  },

  loop() {
    cancelAnimationFrame(this.frame);
    const now = performance.now();
    this.elapsed += Math.max(0, now - this.last) / 1000;
    this.last = now;
    const total = BREATH_CYCLE * BREATH_CYCLES;
    if (this.elapsed >= total) return this.finish();

    let t = this.elapsed % BREATH_CYCLE, i = 0;
    while (t >= BREATH_PHASES[i].seconds) t -= BREATH_PHASES[i++].seconds;
    const phase = BREATH_PHASES[i];
    const ease = (1 - Math.cos(Math.PI * t / phase.seconds)) / 2;
    $('breath-circle').style.transform = `scale(${phase.from + (phase.to - phase.from) * ease})`;
    if ($('breath-phase').textContent !== phase.label) $('breath-phase').textContent = phase.label;
    $('breath-count').textContent = Math.ceil(phase.seconds - t);
    $('breath-round').textContent = `Atemzug ${Math.floor(this.elapsed / BREATH_CYCLE) + 1} von ${BREATH_CYCLES}`;
    $('breath-bar').style.width = `${100 * this.elapsed / total}%`;

    this.frame = requestAnimationFrame(() => this.loop());
  },

  finish() {
    this.running = false;
    Wake.off();
    Tracker.markToday();
    $('breath-active').hidden = true;
    $('breath-finished').hidden = false;
    $('breath-cat').innerHTML = catSVG('lotus');
  },

  close() {
    this.running = false;
    cancelAnimationFrame(this.frame);
    Mixer.unload(Mixer.cue);
    Wake.off();
    $('breath').hidden = true;
    $('breath-cat').innerHTML = '';
    $('breath-phase').textContent = '';
    document.body.classList.remove('player-open');
  }
};

/* =========================================================
   Screens
   ========================================================= */

// Calendar day number, independent of time zone and daylight saving
const todaysDay = (now = new Date()) =>
  (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000) % AFFIRMATIONS.length + 1;

let shownDay = todaysDay();
let lastDate = new Date().toDateString();

function renderHeader() {
  const now = new Date(), h = now.getHours();
  $('greeting').textContent =
    h < 5 ? 'Gute Nacht' : h < 11 ? 'Guten Morgen' : h < 18 ? 'Schön, dass du da bist' : 'Guten Abend';
  $('today-date').textContent = now.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
}

function renderCard() {
  const label = `Tag ${shownDay} von ${AFFIRMATIONS.length}` + (shownDay === todaysDay() ? ' · heute' : '');
  $('card-day-front').textContent = label;
  $('card-day-back').textContent = label;
  $('card-text').textContent = AFFIRMATIONS[shownDay - 1];
  $('morning-sub').textContent = `Affirmation für Tag ${shownDay} mit sanfter Musik`;
  $('day-today').disabled = shownDay === todaysDay();
}

function browseDay(step) {
  const n = AFFIRMATIONS.length;
  shownDay = ((shownDay - 1 + step + n) % n) + 1;
  renderCard();
}

function showTab(name) {
  document.querySelectorAll('.tab').forEach(t => { t.hidden = t.id !== `tab-${name}`; });
  document.querySelectorAll('.bottom-nav button').forEach(b => {
    if (b.dataset.tab === name) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

function listCard({ cat, tint, title, sub, meta }, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'list-card';
  button.innerHTML = `<span class="thumb" aria-hidden="true">${catSVG(cat)}</span>
    <span class="grow"><h3></h3><p></p><span class="meta"></span></span>`;
  if (tint) button.querySelector('.thumb').style.setProperty('--tint', tint);
  button.querySelector('h3').textContent = title;
  button.querySelector('p').textContent = sub;
  button.querySelector('.meta').textContent = meta;
  button.addEventListener('click', onClick);
  return button;
}

function renderLists() {
  for (const r of ROUTINES) {
    const minutes = Math.round(r.poses.reduce((sum, p) => sum + p.duration, 0) / 60);
    $('routine-list').append(listCard(
      { cat: r.thumb, title: r.title, sub: r.sub, meta: `${minutes} Min. · ${r.poses.length} Übungen` },
      () => startRoutine(r.id)
    ));
  }
  for (const m of MEDITATIONS) {
    $('meditation-list').append(listCard(
      { cat: m.cat, tint: m.tint, title: m.title, sub: m.sub, meta: 'Geführte Meditation' },
      () => startMeditation(m.id)
    ));
  }
}

/* ---------- Daily 08:00 reminder (.ics) ---------- */
function downloadReminder() {
  const pad = n => String(n).padStart(2, '0');
  const now = new Date();
  const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Katzenruhe//DE',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:taegliche-erinnerung@katzenruhe',
    `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    `DTSTART:${date}T080000`, // no time zone: always 08:00 local time
    'DURATION:PT10M',
    'RRULE:FREQ=DAILY',
    'SUMMARY:Katzenruhe – dein ruhiger Moment 🐾',
    'DESCRIPTION:Deine Tageskarte wartet auf dich.',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Zeit für Katzenruhe',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n') + '\r\n';

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'katzenruhe-erinnerung.ics' });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  $('ics-note').hidden = false;
}

/* =========================================================
   Wiring
   ========================================================= */

const MOODS = {
  nosport: () => { showTab('yoga'); startRoutine('sanft'); },
  tired: () => { showTab('ruhe'); startMeditation('abendruhe'); },
  energy: () => { showTab('yoga'); startRoutine('morgen'); }
};

Mixer.init();
$('hero-cat').innerHTML = catSVG('idle');
renderHeader();
renderCard();
renderLists();
Tracker.render();
Journal.init();
$('breath-thumb').innerHTML = catSVG('lotus');

$('flip').addEventListener('click', () => {
  const flipped = $('flip').getAttribute('aria-pressed') === 'true';
  $('flip').setAttribute('aria-pressed', String(!flipped));
});
$('day-prev').addEventListener('click', () => browseDay(-1));
$('day-next').addEventListener('click', () => browseDay(1));
$('day-today').addEventListener('click', () => { shownDay = todaysDay(); renderCard(); });
$('morning-play').addEventListener('click', () => startMorning(shownDay));
$('ics-btn').addEventListener('click', downloadReminder);

document.querySelectorAll('[data-mood]').forEach(b => b.addEventListener('click', () => MOODS[b.dataset.mood]()));
document.querySelectorAll('.bottom-nav button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));

$('btn-toggle').addEventListener('click', () => Player.toggle());
$('btn-prev').addEventListener('click', () => Player.go(Player.index - 1));
$('btn-next').addEventListener('click', () => Player.go(Player.index + 1));

// The close buttons and the Android back button take the same path
const closeOverlays = () => {
  if (!$('player').hidden) Player.close();
  if (!$('breath').hidden) Breath.close();
};
const leaveOverlay = () => (history.state?.player ? history.back() : closeOverlays());
['player-close', 'player-done', 'breath-close', 'breath-done'].forEach(id => $(id).addEventListener('click', leaveOverlay));
window.addEventListener('popstate', closeOverlays);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && (!$('player').hidden || !$('breath').hidden)) leaveOverlay();
});

$('breath-open').addEventListener('click', () => Breath.open());
$('breath-toggle').addEventListener('click', () => (Breath.running ? Breath.pause() : Breath.resume()));

// Audio events keep the timer moving when the screen is locked and timers are throttled
for (const el of [Mixer.music, Mixer.voice]) {
  el.addEventListener('timeupdate', () => Player.tick());
  // Paused from outside (headphones unplugged, incoming call): pause the session too
  el.addEventListener('pause', () => { if (Player.running && el.paused && !el.ended && el.currentTime > 0) Player.pause(); });
}

document.addEventListener('visibilitychange', () => {
  // Breathing is purely visual, so it must not run on a dark screen
  if (document.hidden) return Breath.pause();
  // The app may have stayed open over midnight
  const today = new Date().toDateString();
  if (today !== lastDate) {
    lastDate = today;
    shownDay = todaysDay();
    $('flip').setAttribute('aria-pressed', 'false');
    renderCard();
    Journal.show();
  }
  Tracker.render();
  renderHeader();
  if (Player.running || Breath.running) Wake.on();
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

/* =====================================================================
   for Tanyel ♡ • 2027 — Interactive Gift Box & Capybara Experience
   ===================================================================== */

(() => {
  'use strict';

  /* ==================== REWARD DATA (8 FRESH UNUSED PHOTOS + EXACT LETTER) ==================== */
  const REWARDS = [
    {
      id: 0,
      kicker: 'surprise 1 of 5',
      thumb: 'assets/art/capy-sleepy.png',
      albumTitle: 'our quiet moments',
      albumSub: '2 memories unlocked by patting Mochi',
      title: 'our quiet moments ♡',
      desc: 'Mochi melted from your gentle head pats and brought you this first keepsake from Adi:',
      type: 'photos',
      photos: [
        { src: 'assets/photos/photo-01-night-selfie.jpg', cap: 'our cozy evening moments together', pos: '38% 32%' },
        { src: 'assets/photos/photo-02-holding-hands.jpg', cap: 'always safe & warm right here', pos: '50% 50%' }
      ],
      nextText: 'next: treat Mochi to snacks →'
    },
    {
      id: 1,
      kicker: 'surprise 2 of 5',
      thumb: 'assets/art/capy-boba.png',
      albumTitle: 'our goofy & sweet side',
      albumSub: '2 smiles unlocked by feeding Mochi',
      title: 'our goofy & sweet side ✨',
      desc: 'Mochi is full, happy, and wanted to share these cute smiles with you:',
      type: 'photos',
      photos: [
        { src: 'assets/photos/photo-03-goofy-uniform.jpg', cap: 'never losing that spark & silliness', pos: '50% 26%' },
        { src: 'assets/photos/photo-04-ipad-smile.jpg', cap: 'caught smiling right beside you', pos: '50% 55%' }
      ],
      nextText: 'next: warm capybara bath →'
    },
    {
      id: 2,
      kicker: 'surprise 3 of 5',
      thumb: 'assets/art/capy-bath.png',
      albumTitle: 'little candids i adore',
      albumSub: '4 favorite snapshots from bath time',
      title: 'little candids i adore ✦',
      desc: 'squeaky clean & cozy! Mochi saved a whole mini-album of moments Adi treasures:',
      type: 'photos',
      photos: [
        { src: 'assets/photos/photo-05-cozy-cafe.jpg', cap: 'always my favorite company', pos: '50% 26%' },
        { src: 'assets/photos/photo-06-nap-candid.jpg', cap: 'even your quiet tired days matter', pos: '50% 22%' },
        { src: 'assets/photos/photo-07-arcade-plushies.jpg', cap: 'more fun adventures in 2027!', pos: '50% 34%' },
        { src: 'assets/photos/photo-08-night-walk.jpg', cap: 'my favorite person to walk beside', pos: '50% 30%' }
      ],
      nextText: 'next: bloom orchids ✿ →'
    },
    {
      id: 3,
      kicker: 'surprise 4 of 5',
      thumb: 'assets/art/orchid-bloom.png',
      albumTitle: 'orchids & a song for you',
      albumSub: 'your favorite flowers + Adi’s dedicated song',
      title: 'orchids & a song for you ✿',
      desc: 'you bloomed the prettiest orchids! here is a little floral keepsake and Adi’s song for you:',
      type: 'orchid-song',
      nextText: 'final task: a New Year hug →'
    },
    {
      id: 4,
      kicker: 'final surprise ♡',
      thumb: 'assets/art/capy-letter.png',
      albumTitle: "Adi's New Year 2027 letter",
      albumSub: 'waiting inside the orchid-sealed envelope',
      title: 'a letter for your 2027 ♡',
      desc: 'thank you for the warmest hug, Tanyel. Mochi kept this safe just for you:',
      type: 'letter',
      nextText: 'hang out with Mochi ♡'
    }
  ];

  /* Exact verbatim New Year 2027 letter from Adi to Tanyel */
  const LETTER = {
    greeting: 'Happy New Year, my dearest Tanyel! ❤️',
    paragraphs: [
      "I'm really happy that our paths crossed and that I got the chance to get to know you on a deeper level this year. I hope 2027 brings you so much happiness, answered prayers, and all the good things you've been working so hard for. I hope you never lose that spark within you. You may not always realize it, but you bring so much light and joy to the people around you just by being yourself. And honestly, bentang-benta sa akin 'yun. Hihi!",
      'I also wish nothing but the best for you and your family. Knowing how much your family means to you, I hope this year brings all of you more blessings, good health, and countless reasons to smile. Hopefully, 2027 will be a little kinder and gentler to both of us, too.',
      'Enjoy your time with your family diyan! I know busy kayo, so make the most out of these little moments together. Hihi!',
      'I hope you like this little something from me. Just a simple reminder that you are appreciated more than you know.'
    ],
    closing: 'Minamahal ka,',
    signature: 'Adi ❤️'
  };

  const SWEET_LINES = [
    'Happy New Year 2027, Tanyel! Adi is rooting for you always ♡',
    'you bring so much light and joy just by being yourself ✦',
    'may 2027 be extra kind, gentle, and full of smiles for you!',
    'thank you for taking such sweet care of me~',
    'reminder from Adi: you are appreciated more than you know ♡'
  ];

  /* ==================== GENTLE COZY WEB AUDIO ==================== */
  class SoftAudio {
    constructor() {
      this.ctx = null;
      this.musicOn = false;
      this.timer = null;
      this.idx = 0;
      this.notes = [
        523.25, 659.25, 783.99, 659.25,
        587.33, 698.46, 880.00, 698.46,
        523.25, 659.25, 783.99, 1046.50,
        880.00, 783.99, 659.25, 587.33
      ];
    }

    ensure() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freq, dur = 0.24, type = 'sine', vol = 0.07, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    pop() {
      const ctx = this.ensure();
      if (!ctx) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(360, t);
      osc.frequency.exponentialRampToValueAtTime(780, t + 0.09);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    }

    pat() {
      this.tone(587.33, 0.16, 'triangle', 0.065, 0);
      this.tone(783.99, 0.18, 'sine', 0.055, 0.05);
    }

    munch() {
      this.tone(300, 0.08, 'triangle', 0.07, 0);
      this.tone(390, 0.09, 'triangle', 0.07, 0.1);
      this.tone(520, 0.14, 'sine', 0.06, 0.2);
    }

    splash() {
      this.tone(520, 0.1, 'sine', 0.055, 0);
      this.tone(690, 0.12, 'sine', 0.055, 0.07);
      this.tone(860, 0.15, 'sine', 0.055, 0.14);
    }

    chime() {
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => this.tone(n, 0.34, 'triangle', 0.075, i * 0.08));
    }

    finale() {
      [523.25, 659.25, 783.99, 880.0, 1046.5, 1318.5].forEach((n, i) => this.tone(n, 0.45, 'triangle', 0.08, i * 0.09));
    }

    startMusic() {
      if (this.musicOn) return;
      this.ensure();
      this.musicOn = true;
      const loop = () => {
        if (!this.musicOn) return;
        const f = this.notes[this.idx % this.notes.length];
        this.tone(f, 0.68, 'sine', 0.028, 0);
        if (this.idx % 4 === 0) this.tone(f / 2, 1.2, 'triangle', 0.018, 0);
        this.idx++;
        this.timer = setTimeout(loop, 560);
      };
      loop();
    }

    stopMusic() {
      this.musicOn = false;
      if (this.timer) { clearTimeout(this.timer); this.timer = null; }
    }

    toggleMusic() {
      if (this.musicOn) { this.stopMusic(); return false; }
      this.startMusic();
      return true;
    }
  }

  const audio = new SoftAudio();

  /* ==================== PASTEL CONFETTI & FIREWORKS CANVAS ==================== */
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let fxList = [];
  let fxRunning = false;

  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  resizeFx();
  window.addEventListener('resize', resizeFx);

  const PASTEL_FX = ['#F6A5A5', '#FCE09B', '#B8E8D0', '#DFBFFB', '#B5E2FA', '#F9C3DA'];

  function burstConfetti(count = 44, yRatio = 0.46) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * yRatio;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const sp = 2.6 + Math.random() * 6;
      fxList.push({
        x: cx + (Math.random() - 0.5) * 50,
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 3,
        size: 5 + Math.random() * 6,
        color: PASTEL_FX[i % PASTEL_FX.length],
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 0.22,
        life: 1,
        decay: 0.012 + Math.random() * 0.009,
        circle: Math.random() > 0.45
      });
    }
    if (!fxRunning) tickFx();
  }

  function burstFireworks() {
    [{ x: 0.3, y: 0.28 }, { x: 0.72, y: 0.26 }, { x: 0.5, y: 0.36 }].forEach((pt, idx) => {
      setTimeout(() => {
        const cx = window.innerWidth * pt.x;
        const cy = window.innerHeight * pt.y;
        for (let i = 0; i < 32; i++) {
          const a = (Math.PI * 2 * i) / 32;
          const sp = 2 + Math.random() * 4.4;
          fxList.push({
            x: cx, y: cy,
            vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
            size: 4 + Math.random() * 4,
            color: PASTEL_FX[(i + idx * 2) % PASTEL_FX.length],
            rot: 0, vrot: 0.1,
            life: 1, decay: 0.014 + Math.random() * 0.008,
            circle: true
          });
        }
        if (!fxRunning) tickFx();
      }, idx * 230);
    });
  }

  function tickFx() {
    fxRunning = true;
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    fxList = fxList.filter((p) => p.life > 0);
    for (const p of fxList) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.11;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= p.decay;
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;
      if (p.circle) {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        fxCtx.fill();
      } else {
        fxCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      fxCtx.restore();
    }
    if (fxList.length > 0) requestAnimationFrame(tickFx);
    else { fxRunning = false; fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height); }
  }

  /* ==================== APP STATE ==================== */
  const state = {
    introStep: 0,
    task: 0, // 0..4, 5 = Free Play
    unlocked: [false, false, false, false, false],
    progress: 0,
    busy: false,
    treatsEaten: [false, false, false],
    envelopeOpened: false,
    lastPat: 0,
    rubbing: false,
    hugTimer: null,
    hugPct: 0
  };

  /* ==================== DOM REFS ==================== */
  const introScreen = document.getElementById('intro-screen');
  const roomScreen = document.getElementById('room-screen');
  const giftStage = document.getElementById('gift-stage');
  const giftMochiImg = document.getElementById('gift-mochi-img');
  const introHeadline = document.getElementById('intro-headline');
  const introSubline = document.getElementById('intro-subline');
  const introPrompt = document.getElementById('intro-prompt');
  const beginBtn = document.getElementById('begin-btn');

  const kDots = Array.from(document.querySelectorAll('.k-dot'));
  const musicToggle = document.getElementById('music-toggle');
  const albumBtn = document.getElementById('album-btn');
  const albumCount = document.getElementById('album-count');

  const mochiNote = document.getElementById('mochi-note');
  const playCanvas = document.getElementById('play-canvas');
  const particlesLayer = document.getElementById('particles-layer');
  const bubblesLayer = document.getElementById('bubbles-layer');
  const orchidGrowWrap = document.getElementById('orchid-grow-wrap');
  const mochiStage = document.getElementById('mochi-stage');
  const mochiArt = document.getElementById('mochi-art');
  const patWhisper = document.getElementById('pat-whisper');
  const stepCounter = document.getElementById('step-counter');

  const uiPat = document.getElementById('ui-pat');
  const uiFeed = document.getElementById('ui-feed');
  const uiBath = document.getElementById('ui-bath');
  const uiOrchid = document.getElementById('ui-orchid');
  const uiHug = document.getElementById('ui-hug');
  const uiFreeplay = document.getElementById('ui-freeplay');

  const btnPat = document.getElementById('btn-pat');
  const treatCards = Array.from(document.querySelectorAll('.treat-card'));
  const btnWater = document.getElementById('btn-water');
  const btnHug = document.getElementById('btn-hug');
  const hugFill = document.getElementById('hug-fill');
  const hugLabel = document.getElementById('hug-label');

  const rewardOverlay = document.getElementById('reward-overlay');
  const rewardKicker = document.getElementById('reward-kicker');
  const rewardTitle = document.getElementById('reward-title');
  const rewardDesc = document.getElementById('reward-desc');
  const rewardContent = document.getElementById('reward-content');
  const rewardNextBtn = document.getElementById('reward-next-btn');

  const albumOverlay = document.getElementById('album-overlay');
  const albumClose = document.getElementById('album-close');
  const albumList = document.getElementById('album-list');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-cap');
  const lightboxClose = document.getElementById('lightbox-close');

  /* ==================== HELPERS ==================== */
  function spawnPop(sym, xPct = 50, yPct = 44) {
    const el = document.createElement('span');
    el.className = 'float-pop';
    el.textContent = sym;
    el.style.left = `${xPct + (Math.random() - 0.5) * 28}%`;
    el.style.top = `${yPct + (Math.random() - 0.5) * 16}%`;
    particlesLayer.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  function squishMochi() {
    mochiStage.classList.remove('squish');
    void mochiStage.offsetWidth;
    mochiStage.classList.add('squish');
  }

  function setArt(path) {
    if (mochiArt.getAttribute('src') !== path) {
      mochiArt.setAttribute('src', path);
    }
  }

  function setNote(text) {
    mochiNote.textContent = text;
  }

  function syncDots() {
    kDots.forEach((dot, i) => {
      dot.classList.remove('active', 'done');
      if (state.unlocked[i]) dot.classList.add('done');
      else if (i === state.task) dot.classList.add('active');
    });
    albumCount.textContent = `${state.unlocked.filter(Boolean).length}/5`;
  }

  /* ==================== ACT 0: GIFT BOX UNBOXING ==================== */
  function stepGiftBox() {
    if (state.introStep === 0) {
      state.introStep = 1;
      audio.pop();
      giftStage.classList.remove('state-0');
      giftStage.classList.add('state-1');
      introHeadline.innerHTML = 'got you a <span class="hl-mint">New Year\'s gift</span> !';
      introSubline.innerHTML = 'are you gonna <span class="hl-peach">open it</span> ?';
      introPrompt.textContent = 'tap once more to open ♡';
    } else if (state.introStep === 1) {
      state.introStep = 2;
      audio.chime();
      giftMochiImg.setAttribute('src', 'assets/art/capy-party.png');
      giftStage.classList.remove('state-1');
      giftStage.classList.add('state-2');
      burstConfetti(54, 0.48);
      introHeadline.innerHTML = 'surprise! it\'s <span class="hl-lilac">Mochi</span> !';
      introSubline.innerHTML = 'Adi sent me with <span class="hl-mint">5 little surprises</span> for 2027 ♡';
      introPrompt.classList.add('hidden');
      beginBtn.classList.remove('hidden');
    }
  }

  giftStage.addEventListener('click', stepGiftBox);
  giftStage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      stepGiftBox();
    }
  });

  beginBtn.addEventListener('click', () => {
    audio.pop();
    if (!audio.musicOn) {
      audio.startMusic();
      musicToggle.classList.add('playing');
    }
    introScreen.classList.remove('screen-active');
    roomScreen.classList.add('screen-active');
    startTask(0);
  });

  /* ==================== HEADER INTERACTIONS ==================== */
  musicToggle.addEventListener('click', () => {
    const on = audio.toggleMusic();
    musicToggle.classList.toggle('playing', on);
  });

  kDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.idx);
      if (state.unlocked[idx]) {
        audio.pop();
        openReward(idx, true);
      }
    });
  });

  /* ==================== TASK SETUP ==================== */
  function resetTaskUI() {
    [uiPat, uiFeed, uiBath, uiOrchid, uiHug, uiFreeplay].forEach((el) => el.classList.add('hidden'));
    patWhisper.classList.add('hidden');
    bubblesLayer.classList.add('hidden');
    bubblesLayer.innerHTML = '';
    orchidGrowWrap.classList.add('hidden');
    orchidGrowWrap.classList.remove('bloom-1', 'bloom-2', 'bloom-3');
    mochiStage.classList.remove('shifted-left', 'hugging');
    stepCounter.classList.remove('hidden');
  }

  function startTask(idx) {
    state.task = idx;
    state.progress = 0;
    state.busy = false;
    resetTaskUI();
    syncDots();
    playCanvas.className = 'play-canvas';

    if (idx === 0) {
      playCanvas.classList.add('mood-soft');
      setArt('assets/art/capy-star.png');
      uiPat.classList.remove('hidden');
      patWhisper.classList.remove('hidden');
      stepCounter.textContent = '0 / 5 pats';
      setNote('hi Tanyel~ can you pat my head a few times?');
    } else if (idx === 1) {
      playCanvas.classList.add('mood-snack');
      setArt('assets/art/capy-star.png');
      uiFeed.classList.remove('hidden');
      state.treatsEaten = [false, false, false];
      treatCards.forEach((c) => c.classList.remove('eaten'));
      stepCounter.textContent = '0 / 3 treats';
      setNote('my tummy is rumbling... can we have some snacks?');
    } else if (idx === 2) {
      playCanvas.classList.add('mood-bath');
      setArt('assets/art/capy-bath.png');
      uiBath.classList.remove('hidden');
      bubblesLayer.classList.remove('hidden');
      stepCounter.textContent = '0 / 6 bubbles';
      setNote('warm capybara bath time~ pop the bubbles for me?');
      spawnBubbles();
    } else if (idx === 3) {
      playCanvas.classList.add('mood-orchid');
      setArt('assets/art/capy-flower.png');
      mochiStage.classList.add('shifted-left');
      orchidGrowWrap.classList.remove('hidden');
      uiOrchid.classList.remove('hidden');
      stepCounter.textContent = '0 / 3 splashes';
      setNote('Adi told me orchids are your favorite... let\'s bloom them!');
    } else if (idx === 4) {
      playCanvas.classList.add('mood-night');
      setArt('assets/art/capy-hug.png');
      uiHug.classList.remove('hidden');
      state.hugPct = 0;
      hugFill.style.width = '0%';
      hugLabel.textContent = 'press & hold to hug Mochi ♡';
      stepCounter.textContent = 'final surprise awaits ♡';
      setNote('one last thing for 2027... give me a big warm hug?');
    } else {
      playCanvas.classList.add('mood-soft');
      setArt('assets/art/capy-party.png');
      stepCounter.classList.add('hidden');
      uiFreeplay.classList.remove('hidden');
      setNote('Happy New Year 2027, Tanyel! You unlocked every surprise ♡');
    }
  }

  function finishTask() {
    if (state.busy) return;
    state.busy = true;
    const doneIdx = state.task;
    state.unlocked[doneIdx] = true;
    syncDots();

    if (doneIdx === 4) {
      audio.finale();
      burstFireworks();
      setArt('assets/art/capy-letter.png');
      setNote('Happy New Year 2027, Tanyel! Open Adi\'s letter ♡');
    } else {
      audio.chime();
      burstConfetti(36, 0.44);
      setNote('yay!! thank you, Tanyel~ here is a little surprise for you ♡');
    }

    setTimeout(() => {
      openReward(doneIdx, false);
      state.busy = false;
    }, 680);
  }

  /* ==================== TASK 1: PAT MOCHI ==================== */
  function doPat() {
    if (state.task !== 0 || state.busy) return;
    const now = Date.now();
    if (now - state.lastPat < 200) return;
    state.lastPat = now;

    state.progress = Math.min(5, state.progress + 1);
    audio.pat();
    squishMochi();
    spawnPop('♡', 50, 32);
    spawnPop('✦', 40, 28);
    stepCounter.textContent = `${state.progress} / 5 pats`;

    if (state.progress >= 3) {
      setArt('assets/art/capy-sleepy.png');
    }

    const lines = [
      'ehehe that feels so nice~',
      'you have the gentlest hands, Tanyel ♡',
      'sooo sleepy and cozy~',
      'just one more gentle pat~',
      'yay!! my heart is so full ♡'
    ];
    setNote(lines[state.progress - 1]);

    if (state.progress >= 5) {
      patWhisper.classList.add('hidden');
      finishTask();
    }
  }

  btnPat.addEventListener('click', doPat);

  mochiStage.addEventListener('pointerdown', () => {
    if (state.task === 0) {
      state.rubbing = true;
      doPat();
    } else if (!state.busy) {
      audio.pat();
      squishMochi();
      spawnPop('♡', 50, 34);
      if (state.task >= 5) {
        setNote(SWEET_LINES[Math.floor(Math.random() * SWEET_LINES.length)]);
      }
    }
  });
  mochiStage.addEventListener('pointermove', (e) => {
    if (state.task === 0 && state.rubbing && (e.buttons > 0 || e.pointerType === 'touch')) {
      doPat();
    }
  });
  window.addEventListener('pointerup', () => { state.rubbing = false; });

  /* ==================== TASK 2: FEED TREATS ==================== */
  function giveTreat(card) {
    if (state.task !== 1 || state.busy) return;
    const i = Number(card.dataset.treat);
    if (state.treatsEaten[i]) return;
    state.treatsEaten[i] = true;
    card.classList.add('eaten');

    const r1 = card.getBoundingClientRect();
    const r2 = mochiStage.getBoundingClientRect();
    const flyer = document.createElement('div');
    flyer.className = 'flying-treat';
    const sticker = card.querySelector('.treat-sticker');
    if (sticker) {
      flyer.innerHTML = `<img src="${sticker.src}" style="width:42px;height:42px;object-fit:contain;" />`;
    } else {
      flyer.style.fontSize = '2.1rem';
      flyer.textContent = card.querySelector('.treat-visual').textContent;
    }
    flyer.style.left = `${r1.left + r1.width / 2 - 20}px`;
    flyer.style.top = `${r1.top}px`;
    document.body.appendChild(flyer);

    requestAnimationFrame(() => {
      flyer.style.left = `${r2.left + r2.width / 2 - 20}px`;
      flyer.style.top = `${r2.top + r2.height * 0.45}px`;
      flyer.style.transform = 'scale(0.5) rotate(18deg)';
    });

    setTimeout(() => {
      flyer.remove();
      audio.munch();
      setArt('assets/art/capy-boba.png');
      squishMochi();
      spawnPop('✦', 52, 36);
      spawnPop('♡', 44, 32);

      state.progress++;
      stepCounter.textContent = `${state.progress} / 3 treats`;
      const lines = [
        'nom nom nom~ sweet yuzu is the best!',
        'slurp~ cozy boba with you is heavenly ♡',
        'my tummy is so happy and full!!'
      ];
      setNote(lines[state.progress - 1]);

      if (state.progress >= 3) {
        finishTask();
      }
    }, 400);
  }

  treatCards.forEach((c) => c.addEventListener('click', () => giveTreat(c)));

  /* ==================== TASK 3: WARM BATH BUBBLES ==================== */
  function spawnBubbles() {
    bubblesLayer.innerHTML = '';
    const spots = [
      { l: 10, t: 16 }, { l: 74, t: 14 },
      { l: 18, t: 44 }, { l: 72, t: 46 },
      { l: 10, t: 68 }, { l: 78, t: 68 }
    ];
    spots.forEach((pt, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'soap-bubble';
      b.style.left = `${pt.l}%`;
      b.style.top = `${pt.t}%`;
      b.style.animationDelay = `${idx * 0.28}s`;
      b.textContent = '✦';
      b.setAttribute('aria-label', `Pop bubble ${idx + 1}`);
      b.addEventListener('click', () => {
        if (b.classList.contains('popped') || state.busy) return;
        b.classList.add('popped');
        audio.pop();
        squishMochi();
        spawnPop('✧', pt.l + 5, pt.t + 5);
        state.progress++;
        stepCounter.textContent = `${state.progress} / 6 bubbles`;
        const left = 6 - state.progress;
        if (left > 0) {
          setNote(`pop! so relaxing~ ${left} ${left === 1 ? 'bubble' : 'bubbles'} left`);
        } else {
          setNote('ahhh~ squeaky clean, warm, and super cozy!');
          finishTask();
        }
      });
      bubblesLayer.appendChild(b);
    });
  }

  /* ==================== TASK 4: BLOOM ORCHIDS ==================== */
  btnWater.addEventListener('click', () => {
    if (state.task !== 3 || state.busy || state.progress >= 3) return;
    state.progress++;
    audio.splash();
    squishMochi();
    orchidGrowWrap.classList.add(`bloom-${state.progress}`);
    spawnPop('💧', 76, 46);
    spawnPop('✿', 74, 34);
    stepCounter.textContent = `${state.progress} / 3 splashes`;

    const lines = [
      'look!! soft orchid petals are waking up~',
      'getting fuller and prettier already ✿',
      'in full bloom!! just as lovely as you, Tanyel ♡'
    ];
    setNote(lines[state.progress - 1]);

    if (state.progress >= 3) {
      finishTask();
    }
  });

  /* ==================== TASK 5: HOLD TO HUG ==================== */
  function startHug(e) {
    if (e) e.preventDefault();
    if (state.task !== 4 || state.busy || state.hugTimer) return;
    mochiStage.classList.add('hugging');
    hugLabel.textContent = 'hugging Mochi tightly ♡';
    setNote('mmm~ the warmest New Year\'s hug ever! keep holding...');
    audio.pat();

    state.hugTimer = setInterval(() => {
      state.hugPct = Math.min(100, state.hugPct + 4.4);
      hugFill.style.width = `${state.hugPct}%`;
      if (Math.random() > 0.5) spawnPop(Math.random() > 0.4 ? '♡' : '✦', 50, 34);
      if (state.hugPct >= 100) {
        stopHug(true);
        hugLabel.textContent = '2027 hug complete ♡';
        finishTask();
      }
    }, 85);
  }

  function stopHug(done = false) {
    if (state.hugTimer) { clearInterval(state.hugTimer); state.hugTimer = null; }
    if (!done) {
      mochiStage.classList.remove('hugging');
      state.hugPct = 0;
      hugFill.style.width = '0%';
      hugLabel.textContent = 'press & hold to hug Mochi ♡';
      if (state.task === 4 && !state.busy) {
        setNote('aww hold just a tiny bit longer for Adi\'s letter ♡');
      }
    }
  }

  btnHug.addEventListener('pointerdown', startHug);
  window.addEventListener('pointerup', () => { if (state.hugTimer) stopHug(false); });
  window.addEventListener('pointercancel', () => { if (state.hugTimer) stopHug(false); });
  btnHug.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) startHug(e); });
  btnHug.addEventListener('keyup', (e) => { if ((e.key === 'Enter' || e.key === ' ') && state.hugTimer) stopHug(false); });

  /* ==================== FREE PLAY CONTROLS ==================== */
  document.querySelectorAll('.fp-btn').forEach((b) => {
    b.addEventListener('click', () => {
      const act = b.dataset.fp;
      if (act === 'pat') {
        audio.pat();
        setArt('assets/art/capy-sleepy.png');
        squishMochi();
        spawnPop('♡', 50, 32);
        setNote(SWEET_LINES[Math.floor(Math.random() * SWEET_LINES.length)]);
      } else if (act === 'boba') {
        audio.munch();
        setArt('assets/art/capy-boba.png');
        squishMochi();
        spawnPop('✦', 50, 36);
        setNote('cozy boba date with Tanyel~');
      } else if (act === 'bath') {
        audio.pop();
        setArt('assets/art/capy-bath.png');
        squishMochi();
        spawnPop('✧', 50, 32);
        setNote('warm tangerine bath vibes for a gentle 2027~');
      } else if (act === 'hug') {
        audio.chime();
        setArt('assets/art/capy-hug.png');
        mochiStage.classList.add('hugging');
        burstConfetti(26, 0.45);
        setNote('sending you the biggest hug from Adi & Mochi ♡');
        setTimeout(() => mochiStage.classList.remove('hugging'), 1100);
      } else if (act === 'letter') {
        audio.pop();
        openReward(4, true);
      }
    });
  });

  document.getElementById('open-keepsakes-link').addEventListener('click', () => {
    audio.pop();
    openAlbum();
  });

  /* ==================== REWARD MODAL RENDERING ==================== */
  let activeRewardIdx = 0;
  let revisiting = false;

  function openReward(idx, isRevisit) {
    activeRewardIdx = idx;
    revisiting = isRevisit;
    const r = REWARDS[idx];

    rewardKicker.textContent = r.kicker;
    rewardTitle.textContent = r.title;
    rewardDesc.textContent = r.desc;
    rewardContent.innerHTML = '';

    if (r.type === 'photos') {
      const grid = document.createElement('div');
      grid.className = 'polaroid-grid';
      r.photos.forEach((p) => {
        const card = document.createElement('div');
        card.className = 'polaroid';
        card.innerHTML = `
          <div class="polaroid-img-wrap">
            <img src="${p.src}" alt="${p.cap}" style="object-position: ${p.pos}" />
          </div>
          <div class="polaroid-cap">${p.cap}</div>
        `;
        card.addEventListener('click', () => openLightbox(p.src, p.cap));
        grid.appendChild(card);
      });
      rewardContent.appendChild(grid);

      const tip = document.createElement('p');
      tip.className = 'zoom-tip';
      tip.textContent = 'tap any polaroid to view full-size ✦';
      rewardContent.appendChild(tip);
    } else if (r.type === 'orchid-song') {
      rewardContent.innerHTML = `
        <div class="keepsake-stack">
          <div class="orchid-card">
            <img class="orchid-thumb" src="assets/art/orchid-bloom.png" alt="Watercolor Orchids" />
            <div class="orchid-copy">
              <h3>orchids for Tanyel</h3>
              <p>Because Adi remembers your favorite flowers — may your 2027 bloom gently, brightly, and effortlessly.</p>
            </div>
          </div>

          <div class="vinyl-card">
            <div class="vinyl-top">
              <div class="vinyl-disc" aria-hidden="true"></div>
              <div>
                <div class="song-kicker">Adi's Song For You</div>
                <div class="song-name">Someone I'll Wait</div>
                <div class="song-sub">Mhir &middot; dedicated to Tanyel ♡</div>
              </div>
            </div>
            <blockquote class="song-quote">
              “You're that someone I'll wait... you're worth it.”
            </blockquote>
            <a class="spotify-link"
               href="https://open.spotify.com/search/Someone%20I'll%20Wait%20Mhir"
               target="_blank" rel="noopener noreferrer">
              ♪ listen to "Someone I'll Wait" on Spotify
            </a>
          </div>
        </div>
      `;
    } else if (r.type === 'letter') {
      if (!state.envelopeOpened) {
        renderEnvelope();
      } else {
        renderLetter();
      }
    }

    rewardNextBtn.textContent = isRevisit ? 'close' : r.nextText;
    if (r.type === 'letter' && !state.envelopeOpened) {
      rewardNextBtn.classList.add('hidden');
    } else {
      rewardNextBtn.classList.remove('hidden');
    }

    rewardOverlay.classList.remove('hidden');
  }

  function renderEnvelope() {
    rewardContent.innerHTML = `
      <div class="sealed-letter-stage">
        <img class="letter-messenger-img" src="assets/art/capy-letter.png" alt="Mochi holding Adi's letter" />
        <div id="wax-env" class="linen-envelope" role="button" tabindex="0" aria-label="Open Adi's letter">
          <div class="env-flap"></div>
          <div class="env-seal">✿</div>
          <div class="env-to">For my dearest Tanyel ♡</div>
        </div>
        <p class="gentle-hint">tap the orchid seal to open Adi's letter</p>
      </div>
    `;
    const env = document.getElementById('wax-env');
    const openIt = () => {
      state.envelopeOpened = true;
      audio.finale();
      burstFireworks();
      renderLetter();
      rewardNextBtn.classList.remove('hidden');
    };
    env.addEventListener('click', openIt);
    env.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); }
    });
  }

  function renderLetter() {
    const bodyHtml = LETTER.paragraphs.map((p) => `<p>${p}</p>`).join('');
    rewardContent.innerHTML = `
      <article class="stationery-letter">
        <div class="stationery-top">
          <span class="stationery-date">New Year 2027 ✿</span>
          <img class="stationery-orchid" src="assets/art/orchid-branch.png" alt="" aria-hidden="true" />
        </div>
        <h3 class="letter-greeting">${LETTER.greeting}</h3>
        <div class="letter-paragraphs">${bodyHtml}</div>
        <div class="letter-closing">
          <div class="letter-sig">${LETTER.closing}<br />${LETTER.signature}</div>
          <img class="letter-capy-badge" src="assets/art/capy-party.png" alt="Mochi celebrating" />
        </div>
      </article>
      <button id="btn-celebrate" class="celebrate-btn" type="button">✦ celebrate 2027 ✦</button>
    `;
    document.getElementById('btn-celebrate').addEventListener('click', () => {
      audio.finale();
      burstFireworks();
      burstConfetti(42, 0.5);
    });
  }

  rewardNextBtn.addEventListener('click', () => {
    audio.pop();
    rewardOverlay.classList.add('hidden');
    if (!revisiting) {
      startTask(activeRewardIdx + 1);
    }
  });

  /* ==================== KEEPSAKE ALBUM ==================== */
  function openAlbum() {
    albumList.innerHTML = '';
    REWARDS.forEach((r, i) => {
      const ok = state.unlocked[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `album-row ${ok ? 'unlocked' : 'locked'}`;
      btn.innerHTML = `
        <div class="album-thumb">
          ${ok ? `<img src="${r.thumb}" alt="" />` : '<span style="font-size:1.1rem;color:#B9A69A;">♡</span>'}
        </div>
        <div class="album-info">
          <h3>${ok ? r.albumTitle : `surprise #${i + 1}`}</h3>
          <p>${ok ? r.albumSub : 'complete Mochi\'s task to unlock'}</p>
        </div>
        <span class="album-tag">${ok ? 'open' : 'locked'}</span>
      `;
      if (ok) {
        btn.addEventListener('click', () => {
          audio.pop();
          albumOverlay.classList.add('hidden');
          openReward(i, true);
        });
      }
      albumList.appendChild(btn);
    });
    albumOverlay.classList.remove('hidden');
  }

  albumBtn.addEventListener('click', () => { audio.pop(); openAlbum(); });
  albumClose.addEventListener('click', () => albumOverlay.classList.add('hidden'));
  albumOverlay.addEventListener('click', (e) => { if (e.target === albumOverlay) albumOverlay.classList.add('hidden'); });

  /* ==================== PHOTO LIGHTBOX ==================== */
  function openLightbox(src, cap) {
    lightboxImg.src = src;
    lightboxImg.alt = cap;
    lightboxCap.textContent = cap;
    lightbox.classList.remove('hidden');
  }
  lightboxClose.addEventListener('click', () => lightbox.classList.add('hidden'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.add('hidden'); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.classList.add('hidden');
      albumOverlay.classList.add('hidden');
    }
  });
})();

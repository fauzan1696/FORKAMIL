/* =====================================================================
   SCRIPT.JS — Happy Birthday Kamil
   Vanilla JS only. No frameworks, no backend.
   Sections:
   1. Cinematic intro sequence
   2. Custom cursor glow
   3. Ambient particles (confetti / fireworks / sparkles / dust / bokeh)
   4. Background scene rotation
   5. Seal button -> reveal celebration
   6. Music player
   7. Lyrics karaoke sync
   8. Scroll reveals
   9. Gallery carousel
   10. Ending cinematic
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------
     1. CINEMATIC INTRO SEQUENCE
     --------------------------------------------------------------- */
  const intro = document.getElementById('intro');
  const introLines = intro.querySelectorAll('.intro__line[data-line="1"], .intro__line[data-line="2"], .intro__line[data-line="3"]');
  const countdownEl = intro.querySelector('.intro__countdown');
  const countNum = document.getElementById('countNum');
  const introBoom = document.getElementById('introBoom');
  const introStars = document.getElementById('introStars');

  // sprinkle a few twinkling stars behind the intro text
  for (let i = 0; i < 40; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
    introStars.appendChild(s);
  }

  function runIntro() {
    if (reduceMotion) { finishIntro(); return; }
    const seq = [
      () => introLines[0].classList.add('is-active'),
      () => { introLines[0].classList.remove('is-active'); introLines[1].classList.add('is-active'); },
      () => { introLines[1].classList.remove('is-active'); introLines[2].classList.add('is-active'); },
      () => { introLines[2].classList.remove('is-active'); startCountdown(); },
    ];
    let delay = 300;
    const timings = [1900, 2100, 2100, 100];
    seq.forEach((fn, i) => { setTimeout(fn, delay); delay += timings[i]; });
  }

  function startCountdown() {
    countdownEl.classList.add('is-active');
    let n = 3;
    countNum.textContent = n;
    const tick = setInterval(() => {
      n -= 1;
      if (n > 0) {
        countNum.textContent = n;
        countNum.style.animation = 'none';
        requestAnimationFrame(() => { countNum.style.animation = 'count-pop .9s cubic-bezier(.22,.68,.12,1)'; });
      } else {
        clearInterval(tick);
        introBoom.classList.add('is-boom');
        setTimeout(finishIntro, 650);
      }
    }, 900);
  }

  function finishIntro() {
    intro.classList.add('is-hidden');
    setTimeout(() => { intro.style.display = 'none'; }, 1300);
  }

  runIntro();

  /* ---------------------------------------------------------------
     2. CUSTOM CURSOR GLOW
     --------------------------------------------------------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
      if (Math.random() < 0.12) spawnCursorSparkle(e.clientX, e.clientY);
    });
  }

  function spawnCursorSparkle(x, y) {
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.width = '4px';
    el.style.height = '4px';
    el.style.borderRadius = '50%';
    el.style.background = '#f6d365';
    el.style.boxShadow = '0 0 8px rgba(212,175,55,.8)';
    el.style.pointerEvents = 'none';
    el.style.zIndex = 9998;
    el.style.transition = 'transform 900ms ease-out, opacity 900ms ease-out';
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      const dx = (Math.random() - 0.5) * 40;
      const dy = 30 + Math.random() * 40;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      el.style.opacity = '0';
    });
    setTimeout(() => el.remove(), 950);
  }

  /* ---------------------------------------------------------------
     3. AMBIENT / CELEBRATION PARTICLES (single canvas engine)
     --------------------------------------------------------------- */
  const canvas = document.getElementById('fxCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const GOLD_SHADES = ['#d4af37', '#f6d365', '#f1e2c6', '#8a6d23'];

  function rand(min, max) { return Math.random() * (max - min) + min; }

  // Particle factory for different effect "kinds"
  function makeParticle(kind, opts = {}) {
    const base = {
      kind,
      x: opts.x ?? rand(0, w),
      y: opts.y ?? rand(-40, 0),
      vx: opts.vx ?? rand(-1, 1),
      vy: opts.vy ?? rand(1, 3),
      size: opts.size ?? rand(3, 7),
      color: opts.color ?? GOLD_SHADES[Math.floor(Math.random() * GOLD_SHADES.length)],
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.06, 0.06),
      life: opts.life ?? rand(3, 6),
      age: 0,
      alpha: opts.alpha ?? 1,
    };
    return { ...base, ...opts };
  }

  function spawnConfettiBurst(count = 140) {
    for (let i = 0; i < count; i++) {
      particles.push(makeParticle('confetti', {
        x: w / 2 + rand(-60, 60),
        y: h * 0.35,
        vx: rand(-6, 6),
        vy: rand(-9, -2),
        size: rand(4, 9),
        life: rand(3, 5),
      }));
    }
  }

  function spawnFirework(x = rand(w * 0.2, w * 0.8), y = rand(h * 0.15, h * 0.4)) {
    const count = 46;
    const color = GOLD_SHADES[Math.floor(Math.random() * GOLD_SHADES.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = rand(1.5, 4.5);
      particles.push(makeParticle('spark', {
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: rand(1.5, 3),
        color,
        life: rand(0.8, 1.4),
      }));
    }
  }

  function spawnSparkles(count = 3) {
    for (let i = 0; i < count; i++) {
      particles.push(makeParticle('sparkle', {
        x: rand(0, w), y: rand(0, h),
        vx: 0, vy: rand(-0.2, 0.2),
        size: rand(1, 2.5),
        life: rand(1.5, 3),
      }));
    }
  }

  function spawnGoldenDust(count = 2) {
    for (let i = 0; i < count; i++) {
      particles.push(makeParticle('dust', {
        x: rand(0, w), y: h + 10,
        vx: rand(-0.3, 0.3), vy: rand(-0.6, -0.2),
        size: rand(1, 2.5),
        life: rand(6, 10),
      }));
    }
  }

  function drawRibbon(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size * 1.6, p.size, p.size * 3.2);
    ctx.restore();
  }

  let running = false;
  function tick() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.age += 1 / 60;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.kind === 'confetti' || p.kind === 'ribbon') p.vy += 0.12; // gravity
      if (p.kind === 'spark') p.vy += 0.05;
      const lifeRatio = p.age / p.life;
      p.alpha = Math.max(0, 1 - lifeRatio);

      ctx.globalAlpha = p.alpha;
      if (p.kind === 'confetti') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
        ctx.restore();
      } else if (p.kind === 'spark') {
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'sparkle') {
        ctx.beginPath();
        ctx.fillStyle = '#fff8e0';
        ctx.globalAlpha = p.alpha * (0.4 + 0.6 * Math.abs(Math.sin(p.age * 4)));
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'dust') {
        ctx.beginPath();
        ctx.fillStyle = '#f1e2c6';
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'ribbon') {
        drawRibbon(p);
      }
    });
    ctx.globalAlpha = 1;
    particles = particles.filter((p) => p.age < p.life && p.y < h + 60 && p.y > -80);
    requestAnimationFrame(tick);
  }

  let ambientTimer = null;
  function startAmbient() {
    if (running) return;
    running = true;
    tick();
    if (!reduceMotion) {
      ambientTimer = setInterval(() => {
        spawnSparkles();
        spawnGoldenDust();
        if (Math.random() < 0.18) spawnFirework();
        if (Math.random() < 0.1) {
          particles.push(makeParticle('ribbon', {
            x: rand(0, w), y: -20, vx: rand(-0.6, 0.6), vy: rand(0.8, 1.6),
            size: rand(6, 10), life: rand(6, 9),
          }));
        }
      }, 700);
    }
  }

  /* ---------------------------------------------------------------
     FLOATING BALLOONS + BOKEH (lightweight CSS, not canvas)
     --------------------------------------------------------------- */
  function spawnBalloons(count = 8) {
    const colors = ['#d4af37', '#f6d365', '#8a6d23', '#f1e2c6'];
    for (let i = 0; i < count; i++) {
      const b = document.createElement('div');
      const size = rand(26, 42);
      b.style.position = 'fixed';
      b.style.bottom = '-80px';
      b.style.left = rand(2, 92) + 'vw';
      b.style.width = size + 'px';
      b.style.height = size * 1.25 + 'px';
      b.style.borderRadius = '50% 50% 50% 50% / 45% 45% 55% 55%';
      b.style.background = `radial-gradient(circle at 35% 30%, ${colors[i % colors.length]}, #1a1408)`;
      b.style.boxShadow = '0 0 18px rgba(212,175,55,.35)';
      b.style.zIndex = 1;
      b.style.pointerEvents = 'none';
      b.style.transition = `transform ${rand(9, 15)}s linear, opacity 2s`;
      document.body.appendChild(b);
      requestAnimationFrame(() => {
        b.style.transform = `translateY(-${window.innerHeight + 200}px) translateX(${rand(-40, 40)}px)`;
      });
      setTimeout(() => { b.style.opacity = '0'; }, rand(9000, 14000));
      setTimeout(() => b.remove(), 16000);
    }
  }

  function seedBokeh() {
    const layer = document.getElementById('bokehLayer');
    for (let i = 0; i < 22; i++) {
      const d = document.createElement('div');
      d.className = 'bokeh';
      const size = rand(20, 90);
      d.style.width = size + 'px';
      d.style.height = size + 'px';
      d.style.left = rand(0, 100) + 'vw';
      d.style.bottom = rand(-20, 0) + 'vh';
      d.style.animationDuration = rand(14, 30) + 's';
      d.style.animationDelay = rand(0, 20) + 's';
      layer.appendChild(d);
    }
  }
  seedBokeh();

  /* ---------------------------------------------------------------
     4. BACKGROUND SCENE ROTATION
     --------------------------------------------------------------- */
  const scenes = document.querySelectorAll('.scene');
  let sceneIndex = 0;
  setInterval(() => {
    scenes[sceneIndex].classList.remove('is-active');
    sceneIndex = (sceneIndex + 1) % scenes.length;
    scenes[sceneIndex].classList.add('is-active');
  }, 7000);

  /* ---------------------------------------------------------------
     5. SEAL BUTTON -> REVEAL CELEBRATION
     --------------------------------------------------------------- */
  const startBtn = document.getElementById('startCelebration');
  const afterSeal = document.getElementById('afterSeal');
  const audio = document.getElementById('audio');
  let celebrationStarted = false;

  startBtn.addEventListener('click', () => {
    if (celebrationStarted) return;
    celebrationStarted = true;
    startBtn.classList.add('is-breaking');
    startAmbient();
    spawnConfettiBurst(160);
    spawnFirework(window.innerWidth * 0.3, window.innerHeight * 0.25);
    spawnFirework(window.innerWidth * 0.7, window.innerHeight * 0.3);
    spawnBalloons(10);

    setTimeout(() => {
      afterSeal.classList.add('is-visible');
      afterSeal.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);

    // Attempt playback (subject to browser autoplay policy; this is a real user gesture)
    audio.play().then(() => {
      playerDisc.classList.add('is-spinning');
      setPlayIcon(true);
    }).catch(() => {
      playerNote.textContent = 'Tap the play button below to start the music.';
    });
  });

  /* ---------------------------------------------------------------
     6. MUSIC PLAYER
     --------------------------------------------------------------- */
  const btnPlay = document.getElementById('btnPlay');
  const iconPlay = btnPlay.querySelector('.icon-play');
  const iconPause = btnPlay.querySelector('.icon-pause');
  const progress = document.getElementById('progress');
  const curTime = document.getElementById('curTime');
  const durTime = document.getElementById('durTime');
  const volume = document.getElementById('volume');
  const btnMute = document.getElementById('btnMute');
  const playerDisc = document.getElementById('playerDisc');
  const playerNote = document.getElementById('playerNote');
  let lastVolume = 0.8;
  audio.volume = 0.8;
  progress.style.setProperty('--val', '0%');
  volume.style.setProperty('--val', '80%');

  function setPlayIcon(isPlaying) {
    iconPlay.hidden = isPlaying;
    iconPause.hidden = !isPlaying;
  }

  function fmt(t) {
    if (!isFinite(t)) return '0:00';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  btnPlay.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => { playerDisc.classList.add('is-spinning'); setPlayIcon(true); })
        .catch(() => { playerNote.textContent = 'Add music/birthday.mp3 to enable playback.'; });
    } else {
      audio.pause();
      playerDisc.classList.remove('is-spinning');
      setPlayIcon(false);
    }
  });

  audio.addEventListener('loadedmetadata', () => { durTime.textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      const pct = (audio.currentTime / audio.duration) * 100;
      progress.value = pct;
      progress.style.setProperty('--val', pct + '%');
      curTime.textContent = fmt(audio.currentTime);
    }
    syncLyrics(audio.currentTime);
  });
  audio.addEventListener('error', () => {
    playerNote.textContent = 'Add your file at music/birthday.mp3 to enable playback.';
  });
  audio.addEventListener('ended', () => {
    playerDisc.classList.remove('is-spinning');
    setPlayIcon(false);
    triggerEnding();
  });

  progress.addEventListener('input', () => {
    if (audio.duration) audio.currentTime = (progress.value / 100) * audio.duration;
  });

  volume.addEventListener('input', () => {
    audio.volume = volume.value / 100;
    volume.style.setProperty('--val', volume.value + '%');
    if (audio.volume > 0) { audio.muted = false; setMuteIcon(false); }
  });

  function setMuteIcon(isMuted) {
    const full = btnMute.querySelector('.vol-full');
    const mute = btnMute.querySelector('.vol-mute');
    const muteX = btnMute.querySelector('.vol-mute-x');
    full.hidden = isMuted;
    mute.hidden = !isMuted;
    muteX.hidden = !isMuted;
  }

  btnMute.addEventListener('click', () => {
    if (!audio.muted && audio.volume > 0) {
      lastVolume = audio.volume;
      audio.muted = true;
      setMuteIcon(true);
    } else {
      audio.muted = false;
      audio.volume = lastVolume || 0.8;
      volume.value = Math.round(audio.volume * 100);
      volume.style.setProperty('--val', volume.value + '%');
      setMuteIcon(false);
    }
  });

  /* ---------------------------------------------------------------
     7. LYRICS KARAOKE SYNC (data comes from lyrics.js -> LYRICS)
     --------------------------------------------------------------- */
  const lyricsScroll = document.getElementById('lyricsScroll');
  let lyricEls = [];
  let activeLyricIndex = -1;

  function buildLyrics() {
    if (typeof LYRICS === 'undefined' || !LYRICS.length) return;
    lyricsScroll.innerHTML = '';
    lyricEls = LYRICS.map((line) => {
      const p = document.createElement('p');
      p.className = 'lyric-line';
      p.textContent = line.text;
      lyricsScroll.appendChild(p);
      return p;
    });
  }
  buildLyrics();

  function syncLyrics(time) {
    if (!lyricEls.length || typeof LYRICS === 'undefined') return;
    let idx = -1;
    for (let i = 0; i < LYRICS.length; i++) {
      if (time >= LYRICS[i].time) idx = i; else break;
    }
    if (idx !== activeLyricIndex) {
      if (activeLyricIndex >= 0 && lyricEls[activeLyricIndex]) lyricEls[activeLyricIndex].classList.remove('is-active');
      if (idx >= 0 && lyricEls[idx]) {
        lyricEls[idx].classList.add('is-active');
        const offset = lyricEls[idx].offsetTop - lyricsScroll.parentElement.clientHeight / 2 + lyricEls[idx].clientHeight / 2;
        lyricsScroll.style.transform = `translateY(${-offset}px)`;
      }
      activeLyricIndex = idx;
    }
  }

  /* ---------------------------------------------------------------
     8. SCROLL REVEALS
     --------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealEls.forEach((el) => io.observe(el));

  /* ---------------------------------------------------------------
     9. GALLERY CAROUSEL
     --------------------------------------------------------------- */
  const galTrack = document.getElementById('galTrack');
  const galSlides = galTrack.querySelectorAll('.gallery__slide');
  const galDotsWrap = document.getElementById('galDots');
  let galIndex = 0;

  galSlides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot' + (i === 0 ? ' is-active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    galDotsWrap.appendChild(dot);
  });
  const galDots = galDotsWrap.querySelectorAll('.dot');

  function goToSlide(i) {
    galIndex = (i + galSlides.length) % galSlides.length;
    galTrack.style.transform = `translateX(-${galIndex * 100}%)`;
    galDots.forEach((d, idx) => d.classList.toggle('is-active', idx === galIndex));
  }
  document.getElementById('galPrev').addEventListener('click', () => goToSlide(galIndex - 1));
  document.getElementById('galNext').addEventListener('click', () => goToSlide(galIndex + 1));
  goToSlide(0);

  let galAuto = setInterval(() => goToSlide(galIndex + 1), 5000);
  galTrack.addEventListener('mouseenter', () => clearInterval(galAuto));
  galTrack.addEventListener('mouseleave', () => { galAuto = setInterval(() => goToSlide(galIndex + 1), 5000); });

  /* ---------------------------------------------------------------
     10. ENDING CINEMATIC
     --------------------------------------------------------------- */
  const ending = document.getElementById('ending');
  const endingLines = ending.querySelectorAll('.ending__line');
  const endingReplay = document.getElementById('btnReplay');
  const endingFireworkLayer = document.getElementById('endingFirework');
  let endingTriggered = false;

  function triggerEnding() {
    if (endingTriggered) return;
    endingTriggered = true;
    ending.classList.add('is-visible');

    let delay = 400;
    endingLines.forEach((line, i) => {
      setTimeout(() => line.classList.add('is-active'), delay);
      delay += 900;
      if (i === endingLines.length - 2) {
        setTimeout(() => bigFinaleFirework(), delay);
        delay += 500;
      }
    });
    setTimeout(() => endingReplay.classList.add('is-active'), delay + 400);
  }

  function bigFinaleFirework() {
    if (reduceMotion) return;
    startAmbient();
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.35;
    for (let i = 0; i < 4; i++) {
      setTimeout(() => spawnFirework(cx + rand(-120, 120), cy + rand(-60, 60)), i * 180);
    }
  }

  endingReplay.addEventListener('click', () => {
    ending.classList.remove('is-visible');
    endingLines.forEach((l) => l.classList.remove('is-active'));
    endingReplay.classList.remove('is-active');
    endingTriggered = false;
    audio.currentTime = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

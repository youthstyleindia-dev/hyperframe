(function () {
  'use strict';

  const TOTAL_DURATION = 22;

  const SCENES = [
    { id: 's1', start: 0.0, end: 5.0 },
    { id: 's2', start: 5.0, end: 10.0 },
    { id: 's3', start: 10.0, end: 15.0 },
    { id: 's4', start: 15.0, end: 20.0 },
    { id: 's5', start: 20.0, end: 22.0 },
  ];

  const CAPTION_LINES = [
    { start: 0.0, end: 5.0, words: [['Most'], ['researchers'], ['are'], ['still'], ['doing'], ['it'], ['MANUALLY.', 'accent-yellow']] },
    { start: 5.0, end: 10.0, words: [['Copy-pasting'], ['URLs,'], ['summarizing'], ['PDFs...'], ['it\'s'], ['a'], ['TIME SINK.', 'accent-red']] },
    { start: 10.0, end: 15.0, words: [['You\'re'], ['losing'], ['hours'], ['to'], ['tasks'], ['an'], ['AGENT', 'accent-cyan'], ['could'], ['do'], ['in'], ['SECONDS.']] },
    { start: 15.0, end: 20.0, words: [['The'], ['shift'], ['is'], ['here.'], ['Full'], ['research'], ['AUTONOMY', 'accent-cyan'], ['via'], ['API.']] },
    { start: 20.0, end: 22.0, words: [['Comment'], ["'AGENT'", 'accent-cyan'], ['to'], ['get'], ['my'], ['full'], ['script.']] },
  ];

  const captionEl = document.getElementById('caption-text');
  const root = document.getElementById('root');
  const masterTl = gsap.timeline({ paused: true });

  window.__timelines = window.__timelines || {};
  window.__timelines.part5_main = masterTl;

  // ── START TRIGGER ──
  const startOverlay = document.createElement('div');
  startOverlay.style = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.8);cursor:pointer;';
  startOverlay.innerHTML = '<div style="font-family:Orbitron;font-size:40px;color:#00F0FF;border:2px solid #00F0FF;padding:20px 40px;border-radius:10px;">START PREVIEW</div>';
  document.body.appendChild(startOverlay);

  startOverlay.onclick = () => {
    startOverlay.style.display = 'none';
    const video = document.getElementById('face-video');
    const audio = document.getElementById('face-audio');
    video.play();
    audio.play();
    masterTl.play();
  };

  SCENES.forEach((scene) => {
    const el = document.getElementById(scene.id);
    if (!el) return;
    masterTl.set(el, { visibility: 'hidden', opacity: 0 }, 0);
    masterTl.set(el, { visibility: 'visible', opacity: 1 }, scene.start);
    masterTl.set(el, { visibility: 'hidden', opacity: 0 }, scene.end - 0.01);
  });

  CAPTION_LINES.forEach((cap, idx) => {
    const line = document.createElement('div');
    line.className = 'caption-line';
    line.id = `cap-${idx + 1}`;

    cap.words.forEach(([text, cls]) => {
      const word = document.createElement('span');
      word.textContent = `${text} `;
      if (cls) word.classList.add(cls);
      line.appendChild(word);
    });

    captionEl.appendChild(line);
    masterTl.set(line, { autoAlpha: 0 }, 0);
    masterTl.set(line, { autoAlpha: 1 }, cap.start);
    masterTl.fromTo(
      line.querySelectorAll('span'),
      { autoAlpha: 0, y: 44, scale: 0.6, filter: 'blur(10px)', rotationX: -45 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        rotationX: 0,
        duration: 0.3,
        stagger: 0.06,
        ease: 'expo.out'
      },
      cap.start + 0.1
    );
    masterTl.to(line, { autoAlpha: 0, y: -20, duration: 0.2, ease: 'power2.in' }, cap.end - 0.2);
  });

  function buildSceneMotion() {
    // S1: Hook - Manual Search status pill
    masterTl.fromTo('#s1-status-pill', { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }, 0.2);
    masterTl.fromTo('#s1-eyebrow', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 }, 0.5);
    masterTl.fromTo('#s1-title', { scale: 1.5, opacity: 0, filter: 'blur(20px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, 0.7);
    masterTl.fromTo('#s1-sub', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 1.2);

    // S2: Problem - Grid of 4 cards + Red X badges
    masterTl.fromTo('.source-card', { scale: 0, opacity: 0, rotation: -10 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.5, stagger: 0.15, ease: 'back.out(1.4)' }, 5.2);
    [5.8, 6.5, 7.2, 7.9].forEach((time, i) => {
      const cards = ['#card-pdf', '#card-url', '#card-yt', '#card-drive'];
      masterTl.fromTo(`${cards[i]} .red-x`, { scale: 3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power4.out' }, time);
      masterTl.to(cards[i], { x: i%2===0 ? -5 : 5, y: 5, rotation: i%2===0 ? -2 : 2, duration: 0.1, yoyo: true, repeat: 1 }, time);
    });
    masterTl.fromTo('#s2-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 8.5);

    // S3: Agitation - 16 HOURS -> 16 SEC
    masterTl.fromTo('#s3-content div:nth-child(1)', { opacity: 0, y: 20 }, { opacity: 0.6, y: 0, duration: 0.5 }, 10.2);
    masterTl.fromTo('#s3-content div:nth-child(2)', { scale: 0.5, opacity: 0, filter: 'blur(30px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, 10.5);
    masterTl.fromTo('#s3-content div:nth-child(3)', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 11.2);
    
    // High-energy shake
    masterTl.to('#root', { x: 10, y: -10, duration: 0.05, repeat: 10, yoyo: true, ease: 'none' }, 10.5);

    // S4: Solution - Curtain Reveal + Terminal
    masterTl.to('#curtain-reveal', { scaleY: 1, duration: 0.5, ease: 'power4.inOut' }, 15.0);
    masterTl.set('#s4-terminal', { opacity: 0 }, 15.0);
    masterTl.to('#curtain-reveal', { scaleY: 0, transformOrigin: 'bottom', duration: 0.5, ease: 'power4.inOut' }, 15.5);
    masterTl.fromTo('#s4-terminal', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }, 15.6);
    masterTl.fromTo('#s4-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 16.2);
    
    // Terminal typing cursor
    masterTl.fromTo('#cursor', { opacity: 0 }, { opacity: 1, duration: 0.4, repeat: -1, yoyo: true, ease: 'none' }, 15.6);

    // S5: CTA - FolderHover
    masterTl.fromTo('#folder-container', { rotation: -10, scale: 0.5, opacity: 0 }, { rotation: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }, 20.2);
    masterTl.fromTo('#script-paper', { y: 100, opacity: 0 }, { y: -100, opacity: 1, duration: 0.8, ease: 'power3.out' }, 20.5);
    masterTl.fromTo('#s5-cta', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 20.8);
    masterTl.to('#s5-cta span', { scale: 1.2, duration: 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' }, 21.0);

    // Global transitions
    [5, 10, 15, 20].forEach(time => {
      masterTl.fromTo('#flash-white', { opacity: 0 }, { opacity: 1, duration: 0.05, yoyo: true, repeat: 1 }, time);
      masterTl.fromTo('#face-video', { scale: 1.15 }, { scale: 1.3, duration: 0.1, yoyo: true, repeat: 1 }, time);
    });

    // Thermal Distortion at 15s (Solution Shift)
    masterTl.fromTo('#thermal-distortion', { opacity: 0, scale: 0.5 }, { opacity: 0.6, scale: 1.5, duration: 0.8, ease: 'expo.out' }, 15.0);
    masterTl.to('#thermal-distortion', { opacity: 0, duration: 0.4 }, 16.0);

    // Face Video Floating
    masterTl.to('#face-video', { 
      x: 10, y: 10, rotation: 0.5, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' 
    }, 0);
    masterTl.to('#face-video', { scale: 1.15, duration: TOTAL_DURATION, ease: 'none' }, 0);
  }

  buildSceneMotion();

  function resize() {
    const scale = Math.min(window.innerWidth / 1080, window.innerHeight / 1920);
    root.style.transform = `scale(${scale})`;
    root.style.position = 'absolute';
    root.style.left = '50%';
    root.style.top = '50%';
    root.style.marginLeft = '-540px';
    root.style.marginTop = '-960px';
  }

  window.addEventListener('resize', resize);
  resize();
})();

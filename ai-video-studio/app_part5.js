(function () {
  'use strict';

  const TOTAL_DURATION = 29;

  const SCENES = [
    { id: 's1', start: 0.0, end: 5.0 },
    { id: 's2', start: 5.0, end: 10.0 },
    { id: 's3', start: 10.0, end: 15.0 },
    { id: 's4', start: 15.0, end: 20.0 },
    { id: 's5', start: 20.0, end: 25.0 },
    { id: 's6', start: 25.0, end: 29.0 },
  ];

  const CAPTION_LINES = [
    { start: 0.0, end: 5.0, words: [['I'], ['spent'], ['$500', 'neon-text'], ['testing'], ['every'], ['AI'], ['video'], ['tool...']] },
    { start: 5.0, end: 10.0, words: [['Runway', 'accent-red'], ['is'], ['cinematic,'], ['Pika', 'accent-pink'], ['is'], ['abstract.']] },
    { start: 10.0, end: 15.0, words: [['Kling', 'neon-text'], ['AI'], ['is'], ['fast,'], ['realistic,'], ['and'], ['FREE.']] },
    { start: 15.0, end: 20.0, words: [['HeyGen'], ['is'], ['for'], ['avatars,'], ['Luma', 'accent-cyan'], ['for'], ['motion.']] },
    { start: 20.0, end: 25.0, words: [['Winner?'], ['Kling', 'neon-text'], ['AI.'], ['My'], ['last'], ['video'], ['got'], ['2.3M', 'neon-text'], ['views.']] },
    { start: 25.0, end: 29.0, words: [['Comment'], ["'VIDEO'", 'accent-pink'], ['for'], ['my'], ['full'], ['comparison'], ['chart.']] },
  ];

  const captionEl = document.getElementById('caption-text');
  const root = document.getElementById('root');
  const masterTl = gsap.timeline({ paused: true });

  window.__timelines = window.__timelines || {};
  window.__timelines.part5_main = masterTl;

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
    // S1: Hook
    masterTl.fromTo('#s1-hook-badge', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }, 0.2);
    masterTl.fromTo('#nb-terminal-mini', { x: -30, opacity: 0 }, { x: 0, opacity: 0.8, duration: 0.4 }, 0.4);
    masterTl.fromTo('#s1-eyebrow', { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6 }, 0.5);
    masterTl.fromTo('#s1-title', { scale: 1.5, opacity: 0, filter: 'blur(20px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, 0.7);
    masterTl.fromTo('#s1-sub', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 1.2);

    // S2: Runway & Pika
    masterTl.fromTo('#runway-card', { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 5.2);
    masterTl.fromTo('#pika-card', { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 5.5);
    masterTl.fromTo('.tool-comparison img', { scale: 0.8, filter: 'blur(10px)' }, { scale: 1, filter: 'blur(0px)', duration: 1, stagger: 0.3, ease: 'expo.out' }, 5.8);

    // S3: Kling AI
    masterTl.fromTo('#s3 .ranking-num', { scale: 3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)' }, 10.2);
    masterTl.fromTo('#s3 .hero-text', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 10.5);
    masterTl.fromTo('#s3 .glass-card', { rotationY: -20, opacity: 0, x: -50 }, { rotationY: 0, opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, 10.8);

    // S4: HeyGen & Luma
    masterTl.fromTo('#s4 .tool-comparison', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.2, ease: 'power2.out' }, 15.2);

    // S5: Winner & Proof
    masterTl.fromTo('#s5-winner-badge', { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' }, 20.2);
    masterTl.fromTo('#s5 .hero-text', { scale: 2, opacity: 0, filter: 'blur(30px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, 20.5);
    masterTl.fromTo('#s5 .glass-card', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 21.0);
    
    // Ticker animation for views
    const viewsObj = { val: 0 };
    masterTl.to(viewsObj, {
      val: 2.3,
      duration: 1.5,
      ease: 'power1.inOut',
      onUpdate: () => {
        const el = document.querySelector('#s5 .neon-text');
        if (el && el.textContent.includes('M')) el.textContent = viewsObj.val.toFixed(1) + 'M';
      }
    }, 21.2);

    // S6: CTA
    masterTl.fromTo('#s6 .hero-text', { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power4.out' }, 25.2);
    masterTl.fromTo('#s6 div:nth-child(3)', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 25.8);
    masterTl.fromTo('#s6-cta-btn', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)' }, 26.5);

    // Flash Transitions
    masterTl.fromTo('#flash-white', { opacity: 0 }, { opacity: 1, duration: 0.05, yoyo: true, repeat: 1 }, 5.0);
    masterTl.fromTo('#flash-cyan', { opacity: 0 }, { opacity: 0.8, duration: 0.05, yoyo: true, repeat: 1 }, 10.0);
    masterTl.fromTo('#flash-white', { opacity: 0 }, { opacity: 1, duration: 0.05, yoyo: true, repeat: 1 }, 15.0);
    masterTl.fromTo('#flash-cyan', { opacity: 0 }, { opacity: 0.8, duration: 0.05, yoyo: true, repeat: 1 }, 20.0);
    masterTl.fromTo('#flash-white', { opacity: 0 }, { opacity: 1, duration: 0.05, yoyo: true, repeat: 1 }, 25.0);

    // Transition FX (Advanced White-Label)
    [5, 10, 15, 20, 25].forEach(time => {
      // 6-frame Zoom Hit (0.2s)
      masterTl.fromTo('#face-video', 
        { scale: 1.1 }, 
        { scale: 1.3, duration: 0.1, yoyo: true, repeat: 1, ease: 'power4.out' }, 
        time
      );
      // Glitch Wipe (8-frame corruption)
      masterTl.fromTo('#flash-white', 
        { opacity: 0 }, 
        { opacity: 0.4, duration: 0.05, repeat: 3, yoyo: true }, 
        time
      );
    });

    // Thermal Distortion at 20s (Winner Gear-Shift)
    masterTl.fromTo('#thermal-distortion', 
      { opacity: 0, scale: 0.5 }, 
      { opacity: 0.6, scale: 1.5, duration: 0.8, ease: 'expo.out' }, 
      20.0
    );
    masterTl.to('#thermal-distortion', { opacity: 0, duration: 0.4 }, 21.0);

    // Face Video Constant Motion
    masterTl.to('#face-video', { 
      x: 15, 
      y: 10, 
      rotation: 0.5, 
      duration: 3, 
      yoyo: true, 
      repeat: -1, 
      ease: 'sine.inOut' 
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

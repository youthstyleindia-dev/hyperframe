/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║   app_part5.js — Elite Kinetic Engine (v3.2)                ║
 * ║   Topic: AI Video Tools Ranking ($500 Test)                 ║
 * ║   Features: Word-by-Word Kinetic Captions, Full Image Sync  ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

(function () {
  'use strict';

  const PLAYBACK_RATE = 0.9;
  const TOTAL_DURATION = 29;

  const isRenderMode = window.location.search.includes('render=true') || 
                       window.__HYPERFRAMES_RENDER__ ||
                       navigator.userAgent.includes('Headless');

  const CAPTIONS = [
    { start: 0.0,  end: 2.5,  text: "I spent <yellow>$500</yellow> testing every AI video tool.", highlights: ["$500"] },
    { start: 2.5,  end: 4.8,  text: "Here's the <cyan>ranking</cyan>...", highlights: ["ranking"] },
    { start: 4.8,  end: 7.0,  text: "<cyan>Runway Gen-3</cyan>: Cinematic but slow.", highlights: ["Runway"] },
    { start: 7.0,  end: 9.0,  text: "<orange>Pika Labs</orange>: Great abstract visuals.", highlights: ["Pika"] },
    { start: 9.0,  end: 11.5, text: "<cyan>Kling AI</cyan>: Fast, Photorealistic.", highlights: ["Kling"] },
    { start: 11.5, end: 14.5, text: "<cyan>HeyGen</cyan>: Perfect talking heads.", highlights: ["HeyGen"] },
    { start: 14.5, end: 17.5, text: "<orange>Luma Dream Machine</orange>: Smooth motion.", highlights: ["Luma"] },
    { start: 17.5, end: 20.5, text: "The winner? <yellow>Kling AI</yellow>.", highlights: ["winner?", "Kling"] },
    { start: 20.5, end: 23.5, text: "Fastest. Cheapest. <cyan>Best free tier</cyan>.", highlights: ["best"] },
    { start: 23.5, end: 26.5, text: "My last Kling video got <cyan>2.3M views</cyan>.", highlights: ["2.3M"] },
    { start: 26.5, end: 29.0, text: "Comment <yellow>'VIDEO'</yellow> for the Pack.", highlights: ["'VIDEO'"] },
  ];

  const SCENES = [
    { id: 's1', start: 0,    end: 4.8  },
    { id: 's2', start: 4.8,  end: 17.5 },
    { id: 's3', start: 17.5, end: 23.5 },
    { id: 's4', start: 23.5, end: 26.5 },
    { id: 's5', start: 26.5, end: 29.0 },
  ];

  gsap.registerPlugin(TextPlugin);

  const video     = document.getElementById('face-video');
  const audio     = document.getElementById('face-audio');
  const captionEl = document.getElementById('caption-text');
  const root      = document.getElementById('root');

  const masterTl = gsap.timeline({ paused: true });
  window.__timelines = window.__timelines || {};
  window.__timelines["part5_main"] = masterTl;

  /* ── Layout Mapping ── */
  SCENES.forEach(scene => {
    const el = document.getElementById(scene.id);
    if (!el) return;
    masterTl.set(el, { visibility: 'hidden', opacity: 0 }, 0);
    masterTl.set(el, { visibility: 'visible', opacity: 1 }, scene.start);
    masterTl.set(el, { visibility: 'hidden', opacity: 0 }, scene.end - 0.05);
  });

  /* ── Elite Motion Design ── */
  (function buildAnims() {
    // S1: Hook + Image
    masterTl.fromTo('#s1-bg-img', { opacity: 0, scale: 1.1 }, { opacity: 0.4, scale: 1, duration: 1 }, 0);
    masterTl.fromTo('#s1-main', { scale: 1.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.5)' }, 0.2);

    // S2: Tools
    masterTl.fromTo('#s2-img-wrap', { y: 150, opacity: 0, rotationX: 10 }, { y: 0, opacity: 1, rotationX: 0, duration: 0.8, ease: 'power3.out' }, 4.8);

    // S3: Winner
    masterTl.fromTo('#s3-winner-img', { scale: 1.5, opacity: 0, filter: 'blur(30px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, 17.5 + 0.2);
    masterTl.to('#s3-winner-img', { y: -20, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 17.5 + 1.0);

    // S4: Proof
    masterTl.fromTo('#s4-proof-img', { scale: 0.8, opacity: 0, y: 50 }, { scale: 1, opacity: 1, y: 0, duration: 0.7, ease: 'back.out(2)' }, 23.5 + 0.2);

    // S5: CTA
    masterTl.fromTo('#s5-cta-img', { y: 100, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power4.out' }, 26.5 + 0.2);
    
    // Global Camera
    gsap.set('#face-video', { transformOrigin: 'center 40%' });
    masterTl.to('#face-video', { scale: 1.15, duration: TOTAL_DURATION, ease: 'none' }, 0);
  })();

  /* ── Elite Kinetic Word-by-Word Engine ── */
  let lastCapIdx = -1;
  function renderCaption(ct) {
    const idx = CAPTIONS.findIndex(c => ct >= c.start && ct < c.end);
    if (idx === lastCapIdx) return;
    lastCapIdx = idx;

    if (idx < 0) { captionEl.innerHTML = ''; return; }

    const cap = CAPTIONS[idx];
    const words = cap.text.split(' ');
    captionEl.innerHTML = '';

    words.forEach((word, i) => {
      const span = document.createElement('span');
      let cleanWord = word
        .replace(/<cyan>(.*?)<\/cyan>/g, '<span class="accent-cyan">$1</span>')
        .replace(/<yellow>(.*?)<\/yellow>/g, '<span class="accent-yellow">$1</span>')
        .replace(/<orange>(.*?)<\/orange>/g, '<span class="accent-orange">$1</span>');
      
      span.innerHTML = cleanWord + ' ';
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      captionEl.appendChild(span);

      // Staggered word pop-in
      gsap.to(span, {
        opacity: 1,
        scale: 1,
        startAt: { scale: 0.5 },
        duration: 0.15,
        delay: i * 0.05,
        ease: 'back.out(2)'
      });
    });
  }

  function syncFrame() {
    const ct = video.currentTime;
    masterTl.seek(ct);
    renderCaption(ct);
    if (!video.paused && !video.ended) requestAnimationFrame(syncFrame);
  }

  video.addEventListener('play', () => { if (audio) audio.play(); syncFrame(); });
  video.addEventListener('pause', () => { if (audio) audio.pause(); });
  video.addEventListener('timeupdate', () => {
    masterTl.seek(video.currentTime);
    renderCaption(video.currentTime);
  });

  function resize() {
    const scale = Math.min(window.innerWidth / 1080, window.innerHeight / 1920);
    root.style.transform = `scale(${scale})`;
    root.style.position = 'absolute';
    root.style.left = '50%'; root.style.top = '50%';
    root.style.marginLeft = '-540px'; root.style.marginTop = '-960px';
  }
  window.addEventListener('resize', resize);
  resize();

  /* ── Persistent Overlay ── */
  const ov = document.createElement('div');
  ov.style = 'position:fixed; inset:0; z-index:5000; background:rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; cursor:pointer; color:white; transition:opacity 0.3s;';
  ov.innerHTML = '<div style="font-size:100px; font-family:sans-serif;">▶</div>';
  document.body.appendChild(ov);
  ov.onclick = () => { video.play(); ov.style.opacity = '0'; ov.style.pointerEvents = 'none'; };
  video.onpause = () => { ov.style.opacity = '1'; ov.style.pointerEvents = 'auto'; };
  video.onplay = () => { ov.style.opacity = '0'; ov.style.pointerEvents = 'none'; };

  console.log("Antigravity Elite Kinetic Engine v3.2 Loaded.");
})();

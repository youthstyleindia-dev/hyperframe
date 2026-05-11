/**
 * AI Video Tools Ranking - V2 Production Engine
 * Strictly follows white-label kinetic guidelines.
 */

document.addEventListener('DOMContentLoaded', () => {
  const masterTl = gsap.timeline();
  const TOTAL_DURATION = 29;

  // ── CAPTION DATA (Synced to V2 Script) ──
  const CAPTION_LINES = [
    { start: 0.0, end: 5.0, text: "I SPENT $500 TESTING EVERY AI VIDEO TOOL" },
    { start: 5.0, end: 7.5, text: "RUNWAY GEN-3: CINEMATIC BUT $$$" },
    { start: 7.5, end: 10.0, text: "PIKA LABS: GREAT ABSTRACT VISUALS" },
    { start: 10.0, end: 15.0, text: "KLING AI: FAST, PHOTO-REAL, FREE TIER" },
    { start: 15.0, end: 17.5, text: "HEYGEN: PERFECT TALKING HEADS" },
    { start: 17.5, end: 20.0, text: "LUMA: SMOOTH LIFESTYLE MOTION" },
    { start: 20.0, end: 24.0, text: "WINNER? KLING AI. 2.3M VIEWS PROOF" },
    { start: 24.0, end: 29.0, text: "COMMENT VIDEO FOR THE FULL CHART" }
  ];

  function init() {
    setupSubjectMotion();
    buildCaptions();
    buildSceneAnimations();
    buildTransitions();

    // Click-to-Play Trigger
    window.addEventListener('click', () => {
      document.getElementById('face-video').play();
      document.getElementById('face-audio').play();
      document.getElementById('play-overlay').style.display = 'none';
      masterTl.play();
    }, { once: true });
    
    masterTl.pause(); // Start paused until click
  }

  function setupSubjectMotion() {
    gsap.to('#face-video', { scale: 1.15, duration: TOTAL_DURATION, ease: 'none' });
    gsap.to('#face-video', { x: 15, y: 10, rotation: 0.5, duration: 4, yoyo: true, repeat: 7, ease: 'sine.inOut' });
  }

  function buildCaptions() {
    CAPTION_LINES.forEach(line => {
      masterTl.call(() => {
        document.getElementById('caption-text').innerHTML = line.text;
      }, null, line.start);
      
      masterTl.fromTo('#caption-text', 
        { scale: 0.5, opacity: 0, rotationX: -90, filter: 'blur(20px)' },
        { scale: 1, opacity: 1, rotationX: 0, filter: 'blur(0px)', duration: 0.4, ease: 'back.out(1.5)' },
        line.start
      );

      masterTl.to('#caption-text', { opacity: 0, duration: 0.2 }, line.end - 0.2);
    });
  }

  function buildSceneAnimations() {
    // S1: Hook
    masterTl.fromTo('#s1', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0);
    masterTl.fromTo('.terminal-mini-v2', { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8 }, 0.5);
    masterTl.to('#s1', { opacity: 0, duration: 0.3 }, 4.7);

    // S2: Contenders
    masterTl.fromTo('#s2', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 }, 5.0);
    masterTl.fromTo('#runway-v2', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power2.inOut' }, 5.5);
    masterTl.fromTo('#pika-v2', { rotationY: 90, opacity: 0 }, { rotationY: 0, opacity: 1, duration: 0.8 }, 7.5);
    masterTl.to('#s2', { opacity: 0, duration: 0.3 }, 9.7);

    // S3: Kling
    masterTl.fromTo('#s3', { opacity: 0, y: 100 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, 10.0);
    masterTl.to('#s3', { opacity: 0, duration: 0.3 }, 14.7);

    // S4: Specialists
    masterTl.fromTo('#s4', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 15.0);
    masterTl.to('.space-drift', { x: -50, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: 2 }, 15.0);
    masterTl.to('#s4', { opacity: 0, duration: 0.3 }, 19.7);

    // S5: Winner
    masterTl.fromTo('#s5', { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.75)' }, 20.0);
    masterTl.to('#views-ticker', {
      innerText: 2300000,
      duration: 3,
      snap: { innerText: 1 },
      onUpdate: function() {
        this.targets()[0].innerText = Number(this.targets()[0].innerText).toLocaleString() + "+";
      }
    }, 21.0);
    masterTl.to('#s5', { opacity: 0, duration: 0.3 }, 24.7);

    // S6: CTA
    masterTl.fromTo('#s6', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.5 }, 25.0);
    masterTl.to('#s6 .glass-card-ui', { scale: 1.05, duration: 0.8, yoyo: true, repeat: 4, ease: 'sine.inOut' }, 25.5);
  }

  function buildTransitions() {
    [5, 10, 15, 20, 25].forEach(time => {
      // 6-frame Zoom Hit
      masterTl.fromTo('#subject-wrapper', { scale: 1 }, { scale: 1.3, duration: 0.1, yoyo: true, repeat: 1, ease: 'power4.out' }, time);
      // Glitch flash
      masterTl.fromTo('#flash-white', { opacity: 0 }, { opacity: 0.6, duration: 0.05, yoyo: true, repeat: 1 }, time);
    });

    // Thermal Wipe at Winner reveal
    masterTl.fromTo('#thermal-wipe', { opacity: 0, scale: 0.5 }, { opacity: 0.8, scale: 2, duration: 1, ease: 'expo.out' }, 20.0);
    masterTl.to('#thermal-wipe', { opacity: 0, duration: 0.5 }, 21.0);
  }

  init();
});

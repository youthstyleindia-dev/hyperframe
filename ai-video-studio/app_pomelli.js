(function () {
  'use strict';

  window.__timelines = window.__timelines || {};
  
  const masterTl = gsap.timeline({ paused: true });
  window.masterTimeline = masterTl;

  // ---- 1. Composition Loader ----
  async function loadCompositions() {
    const compElements = document.querySelectorAll('[data-composition-src]');
    
    for (const el of compElements) {
      const src = el.getAttribute('data-composition-src');
      const id = el.getAttribute('data-composition-id');
      
      try {
        const response = await fetch(src);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const html = await response.text();
        const templateMatch = html.match(/<template[^>]*>([\s\S]*)<\/template>/);
        
        if (templateMatch && templateMatch[1]) {
          el.innerHTML = templateMatch[1];
          
          const scripts = el.querySelectorAll('script');
          scripts.forEach(oldScript => {
            const newScript = document.createElement('script');
            newScript.textContent = oldScript.textContent;
            document.head.appendChild(newScript);
            newScript.remove();
          });
        }
      } catch (err) {
        console.error(`Failed to load ${id}:`, err);
      }
    }
    
    setTimeout(syncToMaster, 100);
  }

  function syncToMaster() {
    const compositions = [
      'scene1_intro', 'scene2_dna', 'scene3_generator', 
      'scene4_assets', 'scene5_photoshoot', 'scene6_animate', 'scene7_free', 'scene8_cta'
    ];

    compositions.forEach(id => {
      const subTl = window.__timelines[id];
      const el = document.querySelector(`[data-composition-id="${id}"]`);
      if (subTl && el) {
        const start = parseFloat(el.getAttribute('data-start')) || 0;
        const duration = parseFloat(el.getAttribute('data-duration')) || 10;
        
        masterTl.set(el, { visibility: 'hidden', opacity: 0 }, 0);
        masterTl.set(el, { visibility: 'visible', opacity: 1 }, start);
        masterTl.set(el, { visibility: 'hidden', opacity: 0 }, start + duration);
        
        subTl.pause();
        masterTl.add(subTl.play(0), start);
      }
    });

    applyGlobalAnimations();
  }

  function applyGlobalAnimations() {
    // Scene 1 Punch-in (115%) on a clean white screen.
    masterTl.fromTo('#root', { scale: 1 }, { scale: 1.15, duration: 2, ease: "power2.inOut" }, 0);
    masterTl.to('#root', { scale: 1, duration: 1, ease: "power2.inOut" }, 5);

    // Global transitions - flash for impact
    const flashTimes = [22, 35, 41, 53, 65, 77];
    flashTimes.forEach(t => {
      masterTl.to('#flash', { opacity: 0.8, duration: 0.1 }, t - 0.1);
      masterTl.to('#flash', { opacity: 0, duration: 0.4 }, t);
    });
  }

  window.addEventListener('mousedown', () => {
    masterTl.play();
  });

  loadCompositions();

})();

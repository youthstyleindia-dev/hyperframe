(function () {
  'use strict';

  const TOTAL_DURATION = 40; // 40 seconds as per blueprint
  window.__timelines = window.__timelines || {};
  
  const masterTl = gsap.timeline({ paused: true });
  window.masterTimeline = masterTl;

  // ---- 1. Composition Loader ----
  async function loadComposition(id, path) {
    try {
      const response = await fetch(path);
      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const template = doc.querySelector('template');
      
      if (template) {
        const container = document.getElementById('composition-root');
        const clone = template.content.cloneNode(true);
        container.appendChild(clone);
        
        // Execute scripts within the composition
        const scripts = doc.querySelectorAll('script');
        scripts.forEach(script => {
          const newScript = document.createElement('script');
          newScript.textContent = script.textContent;
          document.body.appendChild(newScript);
        });
      }
    } catch (err) {
      console.error(`Failed to load composition: ${id}`, err);
    }
  }

  // ---- 2. Initialize Scenes ----
  async function init() {
    const scenes = [
      { id: 'scene1_hook', path: 'compositions/toolkit_scene1_hook.html', start: 0, duration: 3 },
      { id: 'scene2_trans', path: 'compositions/toolkit_scene2_trans.html', start: 3, duration: 3 },
      { id: 'scene3_kling', path: 'compositions/toolkit_scene3_kling.html', start: 6, duration: 4 }
    ];

    for (const scene of scenes) {
      await loadComposition(scene.id, scene.path);
      
      // Wait for the timeline to be registered by the scene's script
      const checkTl = setInterval(() => {
        if (window.__timelines[scene.id]) {
          masterTl.add(window.__timelines[scene.id], scene.start);
          clearInterval(checkTl);
        }
      }, 50);
    }

    // Link Progress Bar
    masterTl.eventCallback('onUpdate', () => {
      const progress = (masterTl.time() / TOTAL_DURATION) * 100;
      gsap.set('#progress-bar', { width: `${progress}%` });
    });

    console.log("Toolkit Engine Initialized");
    
    // Auto-play for preview
    masterTl.play();
  }

  // Handle Video Background Changes
  window.updateBG = (url) => {
    const video = document.getElementById('bg-video');
    video.src = url;
    video.play();
  };

  init();

})();

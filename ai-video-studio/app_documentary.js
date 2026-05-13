/**
 * Hyperframes Documentary Engine - Lead Motion Architect
 * Processes Unified Timeline Data for High-Retention Cinematic Reels
 */

async function initEngine() {
    console.log("🚀 Initializing Cinematic Documentary Engine...");
    
    try {
        const response = await fetch('hyperframes.json');
        const data = await response.json();
        renderTimeline(data);
    } catch (err) {
        console.error("Failed to load timeline data. Using mock data for preview.", err);
        renderTimeline(getMockData());
    }
}

function renderTimeline(data) {
    const { timeline, metadata } = data;
    const masterTl = gsap.timeline();
    const captionLayer = document.getElementById('caption-layer');

    // 1. Atmosphere Setup
    if (metadata.documentary_mode) {
        initVolumetricAtmosphere();
    }

    // 2. Process Words
    timeline.forEach((entry, index) => {
        const wordEl = document.createElement('div');
        wordEl.className = `kinetic-caption ${entry.power_word ? 'power-word' : ''}`;
        wordEl.innerText = entry.word;
        wordEl.id = `word-${index}`;
        captionLayer.appendChild(wordEl);

        const duration = entry.end - entry.start;
        const startTime = entry.start;

        // Caption Choreography
        masterTl.addLabel(`word-${index}`, startTime);

        // Entrance Animation
        if (entry.power_word) {
            masterTl.fromTo(wordEl, 
                { opacity: 0, scale: 0.5, filter: "blur(20px) brightness(2)" },
                { 
                    opacity: 1, 
                    scale: 1.2, 
                    filter: "blur(0px) brightness(1)", 
                    duration: 0.1, 
                    ease: "back.out(2)" 
                },
                `word-${index}-=0.05`
            );
            
            // Kinetic Glow Pulse
            masterTl.to(wordEl, {
                textShadow: "0 0 40px rgba(124, 58, 237, 1)",
                duration: 0.2,
                yoyo: true,
                repeat: 1
            }, `word-${index}`);
            
            // Power Word Impact Logic
            masterTl.to("#subject-container", { 
                scale: 1.05, 
                filter: "brightness(1.5)", 
                duration: 0.1, 
                yoyo: true, 
                repeat: 1 
            }, `word-${index}`);

            console.log(`SFX Trigger: ${entry.contextual_sfx || 'IMPACT_HIT'} at ${startTime}s`);
        } else {
            masterTl.fromTo(wordEl, 
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.15, ease: "power2.out" },
                `word-${index}`
            );
            console.log(`SFX Trigger: TICK at ${startTime}s`);
        }

        // 3. Special Event Handling
        if (entry.visual_event === 'RETENTION_SHIFT') {
            masterTl.to("#subject-container", { 
                scale: 1.1, 
                rotate: 1,
                duration: 0.5, 
                ease: "power2.out" 
            }, startTime);
            masterTl.to("#subject-container", { 
                scale: 1.0, 
                rotate: 0,
                duration: 0.5, 
                ease: "power2.in" 
            }, startTime + 0.5);
            console.log(`RETENTION SHIFT: Zoom Surge triggered at ${startTime}s`);
        }
    });

    // 4. Global Parallax & Pacing
    gsap.to("#video-subject", {
        scale: 1.2,
        duration: masterTl.duration(),
        ease: "none"
    });
}

function initVolumetricAtmosphere() {
    const overlay = document.getElementById('vfx-overlay');
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'volumetric-particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.opacity = Math.random() * 0.5;
        overlay.appendChild(p);

        gsap.to(p, {
            x: "random(-100, 100)",
            y: "random(-100, 100)",
            duration: "random(10, 20)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
}

function getMockData() {
    return {
        "metadata": { "documentary_mode": true },
        "timeline": [
            { "word": "The", "start": 0.0, "end": 0.3, "power_word": false },
            { "word": "Future", "start": 0.4, "end": 1.0, "power_word": true, "contextual_sfx": "FUTURISTIC_GLITCH" },
            { "word": "is", "start": 1.1, "end": 1.3, "power_word": false },
            { "word": "Artificial", "start": 1.4, "end": 2.5, "power_word": true, "contextual_sfx": "DEEP_IMPACT" }
        ]
    };
}

document.addEventListener('DOMContentLoaded', initEngine);

// Antigravity Hyperframe Protocol - Master Reveal
// Lead Motion Architect Execution

gsap.registerPlugin(CustomEase);

// Global Easing
CustomEase.create("antigravity", "0.76, 0, 0.24, 1");
const EASE = "antigravity";

// Spring Physics Simulation (Approximation for GSAP)
const spring = {
    stiffness: 300,
    damping: 22
};

const masterTimeline = gsap.timeline();

// Initialize
gsap.set(".clip", { opacity: 0 });
gsap.set("#root", { background: "#0e0e0e" });

// 00:00 - 00:03 | THE HOOK
masterTimeline.addLabel("hook", 0);
masterTimeline.to("#subject", { scale: 1.2, duration: 3, ease: "power2.inOut" }, "hook");
masterTimeline.to("#scene-hook", { opacity: 1, duration: 0.5 }, "hook");
masterTimeline.to("#red-x", { scale: 1, duration: 0.8, ease: "back.out(1.7)" }, "hook+=0.5");
masterTimeline.to(".dollar", { 
    opacity: 0.8, 
    y: -100, 
    rotate: 15, 
    stagger: 0.2, 
    duration: 2, 
    ease: "power1.out" 
}, "hook+=1");
console.log("SFX: Low-frequency Whoosh - Hook Entrance");

// 00:04 - 00:07 | THE SHIFT
masterTimeline.addLabel("shift", 4);
masterTimeline.to("#scene-hook", { opacity: 0, duration: 0.5 }, "shift");
masterTimeline.to("#scene-shift", { opacity: 1, duration: 0.5 }, "shift");
masterTimeline.to("#subject", { y: -100, scale: 1.1, duration: 3, ease: "sine.inOut" }, "shift"); // Levitation
masterTimeline.from("#island-toc", { y: 200, opacity: 0, duration: 1.2, ease: "back.out(1.4)" }, "shift");
masterTimeline.to(".icon", { scale: 1.2, rotate: 10, repeat: -1, yoyo: true, stagger: 0.3, duration: 0.5 }, "shift+=1");
console.log("SFX: Digital Click - TOC Progress");

// 00:08 - 00:11 | PRISMA UPGRADE
masterTimeline.addLabel("prisma", 8);
masterTimeline.to("#scene-shift", { opacity: 0, duration: 0.5 }, "prisma");
masterTimeline.to("#scene-prisma", { opacity: 1, duration: 0.5 }, "prisma");
masterTimeline.to(".noise-overlay", { opacity: 0.05, duration: 1 }, "prisma");
masterTimeline.to("#subject", { filter: "grayscale(0%) contrast(1.1)", duration: 1 }, "prisma");
masterTimeline.to(".prisma-text span", { 
    opacity: 1, 
    y: 0, 
    stagger: 0.1, 
    duration: 0.8, 
    ease: EASE 
}, "prisma+=0.5");
console.log("SFX: High-frequency Glitch - Quality Upgrade");

// 00:12 - 00:14 | THE REVEAL (Curtain Wipe)
masterTimeline.addLabel("reveal", 12);
masterTimeline.to("#curtain", { scaleY: 1, duration: 0.6, ease: EASE }, "reveal");
masterTimeline.to("#scene-prisma", { opacity: 0, duration: 0.1 }, "reveal+=0.6");
masterTimeline.to("#scene-morph", { opacity: 1, duration: 0.1 }, "reveal+=0.6");
masterTimeline.to("#curtain", { scaleY: 0, transformOrigin: "bottom", duration: 0.6, ease: EASE }, "reveal+=0.6");
console.log("SFX: Low-frequency Whoosh - Curtain Wipe");

// 00:15 - 00:21 | HANDWRITTEN MORPH
masterTimeline.addLabel("morph", 15);
// Shatter effect: Adobe logo scale + scatter + opacity
masterTimeline.to("#adobe-logo", { 
    scale: 2, 
    opacity: 0, 
    filter: "blur(40px) brightness(3)", 
    duration: 0.8, 
    ease: "power4.out" 
}, "morph");
masterTimeline.to("#leonardo-path", { opacity: 1, duration: 0.1 }, "morph+=0.5");
masterTimeline.from("#leonardo-path", { 
    strokeDasharray: 2000, 
    strokeDashoffset: 2000, 
    duration: 3, 
    ease: "power2.inOut" 
}, "morph+=0.5");
masterTimeline.to("#leonardo-text", { opacity: 1, y: -20, duration: 1, ease: EASE }, "morph+=2.5");
console.log("SFX: Shatter Burst - Logo Morph");

// 00:22 - 00:28 | INFINITE DASHBOARD
masterTimeline.addLabel("dashboard", 22);
masterTimeline.to("#scene-morph", { opacity: 0, duration: 0.5 }, "dashboard");
masterTimeline.to("#scene-bento", { opacity: 1, duration: 0.5 }, "dashboard");
masterTimeline.to("#bento-canvas", { 
    x: -1500, 
    y: -1500, 
    duration: 6, 
    ease: "none" 
}, "dashboard");
console.log("SFX: Digital Data Stream - Dashboard Pan");

// 00:29 - 00:35 | SCROLL EXPANSION
masterTimeline.addLabel("scroll", 29);
masterTimeline.to("#scene-bento", { opacity: 0, duration: 0.5 }, "scroll");
masterTimeline.to("#scene-scroll", { opacity: 1, duration: 0.5 }, "scroll");
masterTimeline.to("#capcut-timeline", { 
    width: 900, 
    height: 1600, 
    borderRadius: 40, 
    duration: 3, 
    ease: EASE 
}, "scroll+=0.5");
console.log("SFX: Expansion Swoosh - Timeline Growth");

// 00:36 - 00:42 | ANTIGRAVITY PEAK
masterTimeline.addLabel("peak", 36);
masterTimeline.to("#scene-scroll", { opacity: 0, duration: 0.5 }, "peak");
masterTimeline.to("#scene-gamma", { opacity: 1, duration: 0.5 }, "peak");
masterTimeline.to(".gamma-slide", { 
    rotateX: 15, 
    rotateY: 0, 
    z: 250, 
    duration: 3, 
    stagger: 0.4, 
    repeat: -1, 
    yoyo: true, 
    ease: "sine.inOut" 
}, "peak");
console.log("SFX: Ambient Hum - Floating Slides");

// 00:43 - 00:49 | BENTO ANALYTICS
masterTimeline.addLabel("analytics", 43);
masterTimeline.to("#scene-gamma", { opacity: 0, duration: 0.5 }, "analytics");
masterTimeline.to("#scene-analytics", { opacity: 1, duration: 0.5 }, "analytics");
masterTimeline.from("#calendar-card", { scale: 0.7, opacity: 0, y: 100, duration: 1.2, ease: "back.out(1.2)" }, "analytics");
// Number flip effect
const flipObj = { val: 321 };
masterTimeline.to(flipObj, { 
    val: 4000, 
    duration: 4, 
    onUpdate: () => {
        document.getElementById("flip-numbers").innerText = "$" + Math.floor(flipObj.val).toLocaleString() + "/yr";
    },
    ease: "expo.out"
}, "analytics+=1");
console.log("SFX: Digital Counter - Profit Flip");

// 00:50 - 00:56 | MATERIAL TRANSITION
masterTimeline.addLabel("mumbai", 50);
masterTimeline.to("#scene-analytics", { opacity: 0, duration: 0.5 }, "mumbai");
masterTimeline.to("#scene-mumbai", { opacity: 1, duration: 0.5 }, "mumbai");
masterTimeline.from("#material-dropdown", { 
    clipPath: "inset(0 0 100% 0 round 20px)", 
    duration: 0.8, 
    ease: EASE 
}, "mumbai+=0.5");
console.log("SFX: Click - Material Entrance");

// 00:57 - 01:03 | LEAD-GEN CLOSE
masterTimeline.addLabel("close", 57);
masterTimeline.to("#scene-mumbai", { opacity: 0, duration: 0.5 }, "close");
masterTimeline.to("#scene-close", { opacity: 1, duration: 0.5 }, "close");
masterTimeline.from("#cta-card", { y: 400, scale: 0.9, opacity: 0, duration: 1.5, ease: "back.out(1.1)" }, "close");
masterTimeline.to("#book-btn", { scale: 1.05, duration: 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" }, "close+=1.5");
console.log("SFX: Cinematic Impact - Final Call");

// Registration for Hyperframes
window.__timelines = [masterTimeline];
console.log("Antigravity Master Reveal Loaded - 60s High Retention Edit");

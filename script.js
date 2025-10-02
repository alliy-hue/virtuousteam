// Cursor Glow
const cursorGlow = document.getElementById("cursor-glow");
document.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";
});

// GSAP Hero Text Animation
gsap.to(".hero h1 span", {
  opacity: 1,
  y: -20,
  duration: 0.8,
  stagger: 0.2,
  ease: "power3.out"
});

// Scroll-triggered Features
gsap.from(".feature", {
  scrollTrigger: {
    trigger: ".features",
    start: "top 80%"
  },
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.3,
  ease: "power2.out"
});

// Animate logo gently on load
gsap.from(".logo img", {
  opacity: 0,
  scale: 0.8,
  duration: 1.2,
  ease: "power2.out"
});
// Animate nav links on load
gsap.from(".nav-links a", {
  opacity: 0,
  y: -10,
  duration: 1,
  stagger: 0.2,
  ease: "power2.out"
});
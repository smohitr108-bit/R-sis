/* KINJAL'S LITTLE UNIVERSE — all interactions use vanilla JavaScript */
(() => {
  "use strict";

  const welcome = document.getElementById("welcome");
  const mainContent = document.getElementById("main-content");
  const openButton = document.getElementById("open-surprise");
  const toast = document.getElementById("toast");
  let toastTimer;
  let audioContext = null;
  let musicTimer = null;
  let musicOn = false;
  let noteIndex = 0;

  // Welcome reveal: show the main site, then enable its reveal animations.
  openButton.addEventListener("click", () => {
    welcome.classList.add("welcome-leaving");
    welcome.style.transition = "opacity .65s ease, transform .65s ease";
    welcome.style.opacity = "0";
    welcome.style.transform = "scale(1.025)";
    window.setTimeout(() => {
      welcome.hidden = true;
      mainContent.hidden = false;
      window.scrollTo({ top: 0, behavior: "instant" });
      observeReveals();
      showToast("Welcome to your little universe, Kinjal 💖");
    }, 600);
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Reveal sections as they enter the viewport. A fallback handles older browsers.
  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(item => item.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    items.forEach(item => observer.observe(item));
  }

  // The present is a small animated gift; repeated clicks toggle it closed/open.
  const giftButton = document.getElementById("gift-button");
  const giftCaption = document.getElementById("gift-caption");
  giftButton.addEventListener("click", () => {
    const isOpen = giftButton.classList.toggle("open");
    giftButton.setAttribute("aria-expanded", String(isOpen));
    giftCaption.textContent = isOpen
      ? "Surprise! You deserve all the little joys ✨"
      : "A little surprise is waiting";
    if (isOpen) burstHearts(8);
  });

  // Secret message is intentionally password-free and editable.
  const secretButton = document.getElementById("secret-button");
  const secretCopy = document.getElementById("secret-copy");
  const secretMessages = [
    "Kinjal, never forget that your own light is enough. Keep being curious, kind, and wonderfully yourself. 💖",
    "A little reminder for today: you deserve respect, good opportunities, peaceful days, and plenty of reasons to smile. ✨",
    "No matter how big the world feels, there is always room for you to grow, try again, and find your own kind of magic. 🦋"
  ];
  secretButton.addEventListener("click", () => {
    secretCopy.textContent = secretMessages[noteIndex % secretMessages.length];
    noteIndex += 1;
    secretButton.innerHTML = noteIndex % secretMessages.length === 0
      ? "Read another message <span>♡</span>"
      : "One more little note <span>♡</span>";
    burstHearts(4);
  });

  // Celebration effects are lightweight DOM elements and remove themselves.
  function celebrate() {
    const colors = ["#ff83c8", "#a68bff", "#6ce9ff", "#ffe3a3", "#ffffff"];
    const count = window.innerWidth < 600 ? 65 : 115;
    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.setProperty("--fall-duration", `${2.2 + Math.random() * 2.4}s`);
      piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
      piece.style.animationDelay = `${Math.random() * .7}s`;
      piece.style.transform = `rotate(${Math.random() * 180}deg)`;
      document.body.appendChild(piece);
      window.setTimeout(() => piece.remove(), 5500);
    }
    burstHearts(window.innerWidth < 600 ? 10 : 18);
    showToast("A little sparkle for Kinjal! ✨💖");
  }

  function burstHearts(count) {
    const symbols = ["♡", "♥", "✦", "✧", "💖"];
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement("span");
      heart.className = "heart-particle";
      heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      heart.style.left = `${20 + Math.random() * 60}vw`;
      heart.style.top = `${45 + Math.random() * 35}vh`;
      heart.style.color = ["#ff83c8", "#a68bff", "#6ce9ff"][Math.floor(Math.random() * 3)];
      heart.style.animationDelay = `${Math.random() * .35}s`;
      document.body.appendChild(heart);
      window.setTimeout(() => heart.remove(), 3300);
    }
  }

  document.getElementById("celebrate-button").addEventListener("click", celebrate);
  document.getElementById("hero-celebrate").addEventListener("click", celebrate);

  // Optional synthesized ambient notes. Audio starts only after the user presses the control.
  // No audio files, external APIs, or autoplay are used.
  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  function playSoftNote() {
    if (!audioContext || !musicOn) return;
    const frequencies = [261.63, 329.63, 392.00, 523.25, 392.00, 329.63];
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequencies[noteIndex % frequencies.length];
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.035, audioContext.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.9);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1);
    noteIndex += 1;
  }
  musicToggle.addEventListener("click", async () => {
    if (!musicOn) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) {
          showToast("This browser does not support the optional music.");
          return;
        }
        audioContext = audioContext || new AudioCtx();
        if (audioContext.state === "suspended") await audioContext.resume();
        musicOn = true;
        playSoftNote();
        musicTimer = window.setInterval(playSoftNote, 1050);
        musicToggle.setAttribute("aria-pressed", "true");
        musicLabel.textContent = "Music on";
      } catch (error) {
        showToast("Audio could not start. Please try again.");
      }
    } else {
      musicOn = false;
      window.clearInterval(musicTimer);
      musicTimer = null;
      if (audioContext && audioContext.state !== "closed") {
        audioContext.suspend().catch(() => {});
      }
      musicToggle.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Music off";
    }
  });

  // Desktop-only cursor glow; never intercepts pointer input.
  const cursorGlow = document.querySelector(".cursor-glow");
  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", event => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  // A small canvas starfield; resize-aware and intentionally low-cost on mobile.
  const canvas = document.getElementById("starfield");
  const context = canvas.getContext("2d");
  let stars = [];
  let width = 0;
  let height = 0;
  let animationFrame = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resizeStars() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const amount = Math.min(95, Math.floor((width * height) / 11500));
    stars = Array.from({ length: amount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.25 + 0.25,
      alpha: Math.random() * 0.55 + 0.15,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.012 + 0.003
    }));
    drawStars();
  }

  function drawStars() {
    if (!context) return;
    context.clearRect(0, 0, width, height);
    stars.forEach(star => {
      if (!reducedMotion) star.phase += star.speed;
      const twinkle = reducedMotion ? 0.8 : (Math.sin(star.phase) + 1) / 2;
      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(206, 207, 255, ${star.alpha * (0.45 + twinkle * 0.55)})`;
      context.fill();
    });
    if (!reducedMotion) animationFrame = window.requestAnimationFrame(drawStars);
  }
  window.addEventListener("resize", resizeStars, { passive: true });
  resizeStars();

  // Reveal effects also work if the page is loaded with reduced motion enabled.
  if (reducedMotion) document.querySelectorAll(".reveal").forEach(item => item.classList.add("visible"));
})();

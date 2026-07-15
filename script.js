const typingPhrases = [
  "scalable API and service design.",
  "AI-powered backend workflows.",
  "clean architecture for growing products.",
  "observability and reliable delivery.",
];

const typingElement = document.getElementById("typing-text");
const navToggle = document.getElementById("nav-toggle");
const navLinksContainer = document.getElementById("nav-links");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const revealElements = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const progressBar = document.getElementById("scroll-progress");
const header = document.querySelector(".site-header");
const navTargets = new Set(navLinks.map((link) => link.getAttribute("href")?.replace("#", "")));
const sections = Array.from(document.querySelectorAll("main section[id], header[id]")).filter((section) =>
  navTargets.has(section.id)
);

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function runTypingEffect() {
  if (!typingElement) {
    return;
  }

  const currentPhrase = typingPhrases[phraseIndex];
  typingElement.textContent = currentPhrase.slice(0, charIndex);

  let delay = isDeleting ? 36 : 58;

  if (!isDeleting && charIndex < currentPhrase.length) {
    charIndex += 1;
  } else if (!isDeleting && charIndex === currentPhrase.length) {
    delay = 1400;
    isDeleting = true;
  } else if (isDeleting && charIndex > 0) {
    charIndex -= 1;
  } else {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    delay = 240;
  }

  window.setTimeout(runTypingEffect, delay);
}

function updateProgressBar() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}

function setActiveLink() {
  const scrollOffset = window.scrollY + 140;
  let activeId = "home";

  sections.forEach((section) => {
    if (scrollOffset >= section.offsetTop) {
      activeId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const matches = link.getAttribute("href") === `#${activeId}`;
    link.classList.toggle("active", matches);
  });
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const suffix = counter.dataset.suffix ?? "";
  const duration = 1200;
  const start = performance.now();

  function step(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(progress * target);
    counter.textContent = `${value}${suffix}`;

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      counter.textContent = `${target}${suffix}`;
    }
  }

  window.requestAnimationFrame(step);
}

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.5 }
);

revealElements.forEach((element) => revealObserver.observe(element));
counters.forEach((counter) => counterObserver.observe(counter));

navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navLinksContainer.classList.toggle("is-open", !expanded);
  document.body.classList.toggle("no-scroll", !expanded);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  });
});

window.addEventListener("scroll", () => {
  updateProgressBar();
  setActiveLink();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navLinksContainer.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }
});

runTypingEffect();
updateProgressBar();
setActiveLink();

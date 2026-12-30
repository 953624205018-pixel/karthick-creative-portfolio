const phrases = ["digital experiences.", "modern web apps.", "creative solutions.", "better user journeys."];
const typedText = document.getElementById("typedText");
let phraseIndex = 0, letterIndex = 0, deleting = false;
function typeLoop() {
  const phrase = phrases[phraseIndex];
  typedText.textContent = phrase.slice(0, letterIndex);
  if (!deleting && letterIndex < phrase.length) { letterIndex++; setTimeout(typeLoop, 75); }
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1250); }
  else if (letterIndex > 0) { letterIndex--; setTimeout(typeLoop, 35); }
  else { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(typeLoop, 250); }
}
typeLoop();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const progress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

document.getElementById("year").textContent = new Date().getFullYear();

const profilePhoto = document.getElementById("profilePhoto");
const placeholder = document.getElementById("photoPlaceholder");
profilePhoto.addEventListener("load", () => {
  profilePhoto.style.display = "block";
  placeholder.style.display = "none";
});
profilePhoto.addEventListener("error", () => {
  profilePhoto.style.display = "none";
  placeholder.style.display = "flex";
});

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submitButton = contactForm.querySelector("button[type='submit']");
  const formData = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  formNote.textContent = "Sending your message securely…";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || "Unable to send message.");
    formNote.textContent = result.message;
    formNote.style.color = "#16845b";
    contactForm.reset();
  } catch (error) {
    formNote.textContent = error.message || "Message could not be sent. Please try again.";
    formNote.style.color = "#c24141";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send message <span>↗</span>';
  }
});


// Premium interaction: stagger section reveals and add a subtle pointer tilt.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  document.querySelectorAll(".skills-grid .skill-card, .projects-grid .project-card").forEach((card, index) => {
    card.style.transitionDelay = `${(index % 3) * 70}ms`;
    card.addEventListener("pointermove", event => {
      if (window.innerWidth < 900) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 4}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

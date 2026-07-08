// ===== Terminal-style typing animation =====
const typedTextEl = document.getElementById('typed-text');
const phrase = "Hi, I'm Siddhesh — I build software.";
let charIndex = 0;

function typeNext() {
  if (charIndex <= phrase.length) {
    typedTextEl.textContent = phrase.slice(0, charIndex);
    charIndex++;
    setTimeout(typeNext, 45);
  }
}
typeNext();

// ===== Tab bar navigation (editor-tab look, but real nav) =====
const tabs = document.querySelectorAll('.tab');
const ctaLinks = document.querySelectorAll('[data-target]');

function setActiveTab(targetId) {
  tabs.forEach(tab => {
    tab.classList.toggle('active', tab.dataset.target === targetId);
  });
}

function goToSection(targetId) {
  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
    setActiveTab(targetId);
  }
}

ctaLinks.forEach(el => {
  el.addEventListener('click', (e) => {
    if (el.dataset.target) {
      e.preventDefault();
      goToSection(el.dataset.target);
    }
  });
});

// Keep the active tab in sync while scrolling
const sections = document.querySelectorAll('.section');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      setActiveTab(entry.target.id);
    }
  });
}, { threshold: 0.35 });

sections.forEach(section => sectionObserver.observe(section));

// Add line numbers to the gutter for each section based on content length
document.querySelectorAll('.gutter').forEach((gutter) => {
  const lineCount = 14;
  let html = '';
  for (let i = 1; i <= lineCount; i++) {
    html += `<div>${i}</div>`;
  }
  gutter.innerHTML = html;
});

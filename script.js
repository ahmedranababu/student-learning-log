// Prevent browser from creeping downward/upward on repeated refreshes
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// Open & close the "Share a brief" modal
const modal = document.getElementById('brief-modal');
const closeBtn = document.getElementById('brief-close');
const form = document.getElementById('brief-form');
const statusEl = document.getElementById('brief-status');

function openModal(e) {
  if (e) e.preventDefault();
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  const nameInput = document.getElementById('brief-name');
  if (nameInput) setTimeout(() => nameInput.focus(), 120);
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('[data-brief="open"]').forEach((btn) => {
  btn.addEventListener('click', openModal);
});

if (closeBtn) closeBtn.addEventListener('click', closeModal);

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Toggle working hours switches interactively
document.querySelectorAll('.hours-row .switch').forEach((sw) => {
  sw.addEventListener('click', () => {
    sw.classList.toggle('is-off');
    const knob = sw.querySelector('.switch-knob');
    if (knob) knob.classList.toggle('is-off');
  });
});

// Auto-capitalize first letter of every word in the Name field (Title Case)
const nameField = document.getElementById('brief-name');
function toTitleCase(str) {
  return str.replace(/\b\w/g, (ch) => ch.toUpperCase());
}
if (nameField) {
  nameField.addEventListener('input', () => {
    const start = nameField.selectionStart;
    const end = nameField.selectionEnd;
    const updated = toTitleCase(nameField.value);
    if (updated !== nameField.value) {
      nameField.value = updated;
      if (start !== null && end !== null) {
        nameField.setSelectionRange(start, end);
      }
    }
  });
}

// Submit brief via mailto so it works reliably everywhere with zero DNS/server dependencies
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = toTitleCase(document.getElementById('brief-name').value.trim());
    const email = document.getElementById('brief-email').value.trim();
    const message = document.getElementById('brief-msg').value.trim();
    const subject = encodeURIComponent(`Project brief from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject idea:\n${message}`);
    if (statusEl) statusEl.classList.add('is-visible');
    window.location.href = `mailto:info@pixel.com.bd?subject=${subject}&body=${body}`;
    setTimeout(() => form.reset(), 800);
  });
}

// Smooth scroll-reveal animations across sections, cards, about items, sticky notes & FAQ bubbles
const revealTargets = document.querySelectorAll(
  '.section-head, .about-head, .work-item, .about-photo, .notes-grid > *, .thread > *, .footer, .reveal-item'
);
const aboutPin = document.querySelector('.about-pin');

if ('IntersectionObserver' in window) {
  revealTargets.forEach((el) => {
    el.classList.add('reveal-item');
    el.style.transitionDelay = '0ms';
  });
  if (aboutPin) {
    aboutPin.classList.add('reveal-item');
    aboutPin.style.transitionDelay = '0ms';
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Keep the red pushpin moving together with the About photo
          if (entry.target.classList.contains('about-photo') && aboutPin) {
            aboutPin.classList.add('is-visible');
          }
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
  if (aboutPin) aboutPin.classList.add('is-visible');
}

// Auto-update year everywhere marked with .auto-year; roll navbar pill from 2022 like an odometer
(function initAutoYear() {
  const startYear = 2022;
  const endYear = Math.max(startYear, new Date().getFullYear());
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.auto-year').forEach((el) => {
    const isNavbarPill = el.closest('.nav-name') !== null;
    if (!isNavbarPill || prefersReduced || endYear === startYear) {
      el.textContent = endYear;
      return;
    }

    el.setAttribute('aria-label', String(endYear));
    el.textContent = '';

    const reels = [];
    for (let pos = 0; pos < 4; pos++) {
      const place = Math.pow(10, 3 - pos);
      const startVal = Math.floor(startYear / place);
      const endVal = Math.floor(endYear / place);
      const steps = endVal - startVal;
      const startDigit = startVal % 10;

      const col = document.createElement('span');
      col.className = 'odo-col';
      const reel = document.createElement('span');
      reel.className = 'odo-reel';

      for (let k = 0; k <= steps; k++) {
        const d = document.createElement('span');
        d.className = 'odo-digit';
        d.textContent = String((startDigit + k) % 10);
        reel.appendChild(d);
      }

      col.appendChild(reel);
      el.appendChild(col);

      if (steps > 0) {
        reels.push({ reel, steps, pos });
      }
    }

    // Trigger smooth roll after initial paint
    requestAnimationFrame(() => {
      setTimeout(() => {
        reels.forEach(({ reel, steps, pos }) => {
          const duration = pos === 3 ? 1250 : 1050;
          const pct = (steps / (steps + 1)) * 100;
          reel.style.transition = `transform ${duration}ms cubic-bezier(0.32, 0.72, 0, 1)`;
          reel.style.transform = `translate3d(0, -${pct}%, 0)`;
        });
      }, 220);
    });
  });
})();

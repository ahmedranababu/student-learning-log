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

// Submit brief directly to info@pixel.com.bd via FormSubmit (free, no signup needed)
if (form) {
  const submitBtn = form.querySelector('.brief-submit');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('brief-name').value.trim();
    const email = document.getElementById('brief-email').value.trim();
    const message = document.getElementById('brief-msg').value.trim();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (statusEl) {
      statusEl.classList.remove('is-visible');
      statusEl.style.color = '';
    }

    try {
      const res = await fetch('https://formsubmit.co/ajax/info@pixel.com.bd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `New Project Brief from ${name}`,
          _template: 'table',
        }),
      });
      if (!res.ok) throw new Error('Network response was not ok');
      if (statusEl) {
        statusEl.textContent = 'Thanks! Your brief has been sent directly to info@pixel.com.bd.';
        statusEl.classList.add('is-visible');
      }
      form.reset();
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = 'Could not send right now. Please email info@pixel.com.bd directly.';
        statusEl.style.color = '#d93025';
        statusEl.classList.add('is-visible');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send brief';
      }
    }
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

// Auto-update year (2027, 2028, ...) everywhere marked with .auto-year
document.querySelectorAll('.auto-year').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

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

// Validate Bangladesh WhatsApp / Phone (must start with 01 and be 11 digits) & submit natively to FormSubmit
if (form) {
  const submitBtn = form.querySelector('.brief-submit');
  const phoneInput = document.getElementById('brief-phone');
  const phoneFull = document.getElementById('brief-phone-full');
  const phoneWrap = document.getElementById('phone-wrap');
  const phoneError = document.getElementById('phone-error');
  const bdPhoneRegex = /^01\d{9}$/;

  function showPhoneError(show) {
    if (phoneWrap) phoneWrap.classList.toggle('is-invalid', show);
    if (phoneError) phoneError.classList.toggle('is-visible', show);
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      const digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);
      phoneInput.value = digits;
      // If user started typing something that cannot start with 01, warn immediately
      if ((digits.length >= 1 && digits[0] !== '0') || (digits.length >= 2 && !digits.startsWith('01'))) {
        showPhoneError(true);
      } else if (bdPhoneRegex.test(digits)) {
        showPhoneError(false);
      } else {
        showPhoneError(false);
      }
    });

    phoneInput.addEventListener('blur', () => {
      const digits = phoneInput.value.trim();
      if (digits.length > 0 && !bdPhoneRegex.test(digits)) {
        showPhoneError(true);
      }
    });
  }

  form.addEventListener('submit', (e) => {
    if (phoneInput) {
      const digits = phoneInput.value.trim();
      if (!bdPhoneRegex.test(digits)) {
        e.preventDefault();
        showPhoneError(true);
        phoneInput.focus();
        return;
      }
      if (phoneFull) phoneFull.value = `+88${digits}`;
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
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

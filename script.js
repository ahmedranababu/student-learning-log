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

if (closeBtn) {
  closeBtn.addEventListener('click', closeModal);
}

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

// Submit brief via mailto so it works on free GitHub Pages without a backend
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('brief-name').value.trim();
    const email = document.getElementById('brief-email').value.trim();
    const message = document.getElementById('brief-msg').value.trim();
    const subject = encodeURIComponent(`Project brief from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject idea:\n${message}`);
    if (statusEl) statusEl.classList.add('is-visible');
    window.location.href = `mailto:info@pixel.com.bd?subject=${subject}&body=${body}`;
    setTimeout(() => {
      form.reset();
    }, 800);
  });
}

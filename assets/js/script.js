
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbya2ggTB1P8nWllXxV99f4KRNpPLsC_Q9yywJn1ZccUC-NHxvNTuFABlL3dFjx1BOO2/exec';

// YEAR UPDATE
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// LIGHTBOX
const galleryGrid = document.getElementById('galleryGrid');
if (galleryGrid) {
  galleryGrid.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
}

function openLightbox(src, alt) {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  if (!lb || !lbImg) return;
  lbImg.src = src;
  lbImg.alt = alt || '';
  lb.classList.add('show');
  lb.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  if (!lb || !lbImg) return;
  lb.classList.remove('show');
  lb.setAttribute('aria-hidden', 'true');
  lbImg.src = '';
}

const lbEl = document.getElementById('lightbox');
if (lbEl) {
  lbEl.addEventListener('click', closeLightbox);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// SEND TO SHEET
async function postToSheet(data) {
  try {
    const r = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data)
    });
    return { ok: true, raw: await r.text() };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e };
  }
}

// BOOKING FORM
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = bookingForm.querySelector('button[type="submit"]');
    const status = document.getElementById('bkMsg');
    btn.disabled = true;
    btn.textContent = 'Sending...';

    const data = Object.fromEntries(new FormData(bookingForm).entries());
    data.timestamp = new Date().toISOString();

    const res = await postToSheet(data);

    if (status) {
      status.textContent = res.ok
        ? 'Request received. We will contact you.'
        : 'Error — try WhatsApp.';
    }

    if (res.ok) bookingForm.reset();

    btn.disabled = false;
    btn.textContent = 'Send Request';
  });
}

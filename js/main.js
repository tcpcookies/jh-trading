/* ============================================================
   HONG KONG JH TRADING LIMITED — site behaviour
   ============================================================ */

/* Contact number in international format, digits only.
   TODO(client): confirm with Jane before go-live. */
const WHATSAPP_NUMBER = '8615989500813';

const CONTACT_EMAIL = 'jane@hkjhtrading.com'; // TODO(client): confirm domain mailbox

document.addEventListener('DOMContentLoaded', function () {
  /* --- mobile nav ---------------------------------------- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* --- current nav item ---------------------------------- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.setAttribute('aria-current', 'page');
    }
  });

  /* --- quotation form -> WhatsApp ------------------------- */
  const form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const get = function (name) {
        const el = form.elements[name];
        return el ? String(el.value || '').trim() : '';
      };

      const name = get('name');
      const company = get('company');
      const email = get('email');
      const country = get('country');
      const product = get('product');
      const quantity = get('quantity');
      const message = get('message');

      if (!name || !email || !message) {
        showStatus('Please complete your name, email address and enquiry so we can reply properly.', true);
        return;
      }

      const lines = [
        'Website enquiry — HONG KONG JH TRADING LIMITED',
        '',
        'Name: ' + name,
        company ? 'Company: ' + company : null,
        'Email: ' + email,
        country ? 'Country / market: ' + country : null,
        product ? 'Product interest: ' + product : null,
        quantity ? 'Estimated quantity: ' + quantity : null,
        '',
        'Message:',
        message
      ].filter(function (l) { return l !== null; });

      const text = encodeURIComponent(lines.join('\n'));
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text, '_blank', 'noopener');

      showStatus('Opening WhatsApp with your enquiry pre-filled. If nothing happens, write to ' + CONTACT_EMAIL + ' and we will pick it up from there.');
      form.reset();
    });
  }

  function showStatus(msg, isError) {
    const box = document.querySelector('.form-status');
    if (!box) return;
    box.textContent = msg;
    box.style.background = isError ? '#fdeee7' : '';
    box.style.color = isError ? '#b8460f' : '';
    box.classList.add('show');
  }

  /* --- footer year --------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});

/* The page works without this file. It adds the menu, the lot picker, the comparison slider and the form. */
(() => {
  const PHONE = '50683189195'; // WhatsApp number, digits only
  const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  // Menu
  const menu = $('#menu'), menuBtn = $('#menu-btn');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });

  // Lot picker: the buttons and the plan stay in step
  const select = $('#lot');
  const pick = (n) => {
    $$('.lot-list button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lot === n));
    $$('.lot').forEach((p) => p.classList.toggle('on', p.dataset.lot === n));
    $('#lot-name').textContent = `Lot ${n}`;
    const link = $('#lot-link');
    link.textContent = `Ask for the price of lot ${n}`;
    link.href = wa(`Hi! I'm interested in lot ${n} at Los Llanos in Río Montaña. Can you send me the price and details?`);
    select.value = `Lot ${n}`;
  };
  $$('.lot-list button, .lot.open').forEach((el) => el.addEventListener('click', () => pick(el.dataset.lot)));

  // Comparison slider
  $$('.compare input').forEach((r) => {
    const set = () => {
      r.parentElement.style.setProperty('--x', `${r.value}%`);
      r.setAttribute('aria-valuetext', `${r.value}% land today, ${100 - r.value}% concept`);
    };
    r.addEventListener('input', set);
    set();
  });

  // Form: opens WhatsApp with the message ready to send
  const form = $('#visit-form'), name = $('#name'), err = $('#name-err');
  const clear = () => { err.textContent = ''; name.removeAttribute('aria-invalid'); };
  form.noValidate = true;
  name.addEventListener('input', clear);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!name.value.trim()) {
      err.textContent = 'Enter your name so we know who to reply to.';
      name.setAttribute('aria-invalid', 'true');
      name.focus();
      return;
    }
    clear();
    const note = $('#message').value.trim();
    location.href = wa([
      "Hi! I'd like to visit Los Llanos in Río Montaña.",
      `Name: ${name.value.trim()}`,
      `Interested in: ${select.value}`,
      note && `Notes: ${note}`,
    ].filter(Boolean).join('\n'));
  });

  $('#year').textContent = new Date().getFullYear();
})();

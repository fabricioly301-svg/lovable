'use strict';
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  menu.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Fechar menu' : 'Abrir menu');
  menu.classList.toggle('is-open', expanded);
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) { closeMenu(); menuButton.focus(); }
});
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
document.querySelectorAll('[data-subject]').forEach(link => {
  link.addEventListener('click', () => { document.querySelector('#subject').value = link.dataset.subject; });
});
const privacyDialog = document.querySelector('#privacy-dialog');
document.querySelectorAll('[data-open-privacy]').forEach(button => button.addEventListener('click', () => privacyDialog.showModal()));
document.querySelector('#close-privacy').addEventListener('click', () => privacyDialog.close());
document.querySelector('#privacy-ok').addEventListener('click', () => privacyDialog.close());
privacyDialog.addEventListener('click', event => {
  const rect = privacyDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) privacyDialog.close();
});
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  if (!name) {
    document.querySelector('#name').setCustomValidity('Informe seu nome.');
    document.querySelector('#name').reportValidity();
    return;
  }
  const subject = document.querySelector('#subject').value;
  const message = document.querySelector('#message').value.trim();
  const text = `Olá, meu nome é ${name}. Gostaria de informações sobre ${subject}.${message ? '\n\n' + message : ''}`;
  const link = document.createElement('a');
  link.href = `https://wa.me/5522999177067?text=${encodeURIComponent(text)}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.append(link);
  link.click();
  link.remove();
  const status = document.querySelector('#form-status');
  status.textContent = 'Mensagem preparada. Revise e envie no WhatsApp. Se a nova aba não abriu, ';
  const fallback = document.createElement('a');
  fallback.href = link.href; fallback.target = '_blank'; fallback.rel = 'noopener noreferrer';
  fallback.textContent = 'continue por este link.'; fallback.style.textDecoration = 'underline';
  status.append(fallback);
});
document.querySelector('#name').addEventListener('input', event => event.target.setCustomValidity(''));
document.querySelector('#year').textContent = new Date().getFullYear();

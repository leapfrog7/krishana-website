const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  toggleMenu(open);
  if (open) links[0].focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) toggleMenu(false);
});

function markSection() {
  const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = end ? sections.at(-1) : sections.findLast(section =>
    section.getBoundingClientRect().top <= innerHeight * 0.35);
  links.forEach(link => {
    if (link.hash === '#' + current?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
markSection();

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelectorAll('[data-close]').forEach(button =>
    button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});

const player = document.querySelector('#player');
const video = player.querySelector('video');
const videoStatus = player.querySelector('.note');
document.querySelectorAll('[data-track]').forEach(button => {
  button.addEventListener('click', () => {
    const track = button.dataset.track;
    const title = document.querySelector('.tracks [data-track="' + track + '"] strong');
    player.querySelector('h3').textContent = title.textContent;
    videoStatus.textContent = 'Demo only · Illustrative stills and synthesized audio';
    video.src = 'assets/sample-' + track + '.mp4';
    player.showModal();
    video.play().catch(error => {
      if (error.name === 'NotAllowedError') videoStatus.textContent = 'Press play to start the demo.';
    });
  });
});
video.addEventListener('error', () => {
  videoStatus.textContent = 'This sample is unavailable. Please try another selection.';
});
player.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
});

const form = document.querySelector('#enquiry');
const fields = form.elements;
const draft = document.querySelector('#draft');
const summary = document.querySelector('#summary');
const statusText = draft.querySelector('.note');

function updateEnquiry() {
  const consultation = fields.type.value === 'Consultation';
  document.querySelector('#place').textContent = consultation ? 'City or online' : 'City or venue';
  document.querySelector('#details').textContent = consultation ?
    'What would you like to discuss?' : 'Tell us about the event';
}
fields.type.addEventListener('change', updateEnquiry);
document.querySelectorAll('[data-book]').forEach(link => {
  link.addEventListener('click', () => {
    fields.type.value = 'Live performance';
    updateEnquiry();
  });
});
window.addEventListener('pageshow', updateEnquiry);
const today = new Date();
fields.date.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0')].join('-');

fields.message.addEventListener('input', () => fields.message.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!fields.message.value.trim()) {
    fields.message.setCustomValidity('Please include a short message.');
    fields.message.reportValidity();
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  summary.textContent = [
    data.type + ' enquiry',
    'From ' + data.name.trim() + ' <' + data.email + '>',
    data.date && 'Preferred date: ' + data.date,
    data.location.trim() && 'Location: ' + data.location.trim()
  ].filter(Boolean).join('\n') + '\n\n' + data.message.trim();
  statusText.textContent = 'Demo preview. Nothing has been sent.';
  draft.showModal();
});
document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summary.textContent);
    statusText.textContent = 'Enquiry copied. Nothing has been sent.';
  } catch {
    window.getSelection().selectAllChildren(summary);
    statusText.textContent = 'Use your device’s Copy command to copy the selected text.';
  }
});

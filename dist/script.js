const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.menu-panel');
const progress = document.querySelector('.progress span');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-hidden', String(!open));
  menu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const words = [...document.querySelectorAll('.word-reveal span')];
const wordObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    words.forEach((word, index) => setTimeout(() => word.classList.add('on'), index * 70));
    wordObserver.disconnect();
  });
}, { threshold: 0.25 });
const wordBlock = document.querySelector('.word-reveal');
if (wordBlock) wordObserver.observe(wordBlock);

const role = document.querySelector('[data-typewriter]');
const fullRole = role.textContent;
role.textContent = '';
let typeIndex = 0;
function typeRole() {
  role.textContent = fullRole.slice(0, typeIndex++);
  if (typeIndex <= fullRole.length) setTimeout(typeRole, 55);
}
setTimeout(typeRole, 520);

function updateProgress() {
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${height > 0 ? (scrollY / height) * 100 : 0}%`;
}
addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

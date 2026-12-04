const openButton = document.getElementById('openButton');
const openingScreen = document.getElementById('openingScreen');
const envelope = document.getElementById('envelope');
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

document.body.classList.add('locked');

openButton.addEventListener('click', async () => {
  envelope.classList.add('opening');
  try { await music.play(); musicToggle.classList.add('playing'); } catch (_) {}
  setTimeout(() => {
    openingScreen.classList.add('opened');
    document.body.classList.remove('locked');
  }, 1150);
});

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); musicToggle.classList.add('playing'); } catch (_) {}
  } else {
    music.pause();
    musicToggle.classList.remove('playing');
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const target = new Date('2026-12-06T14:00:00+05:00').getTime();
function updateCountdown() {
  let distance = target - Date.now();
  if (distance < 0) distance = 0;
  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;
  document.getElementById('days').textContent = Math.floor(distance / day);
  document.getElementById('hours').textContent = Math.floor((distance % day) / hour);
  document.getElementById('minutes').textContent = Math.floor((distance % hour) / minute);
  document.getElementById('seconds').textContent = Math.floor((distance % minute) / 1000);
}
updateCountdown();
setInterval(updateCountdown, 1000);

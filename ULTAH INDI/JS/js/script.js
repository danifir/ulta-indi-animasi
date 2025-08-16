let currentSlide = 1;
const totalSlides = 5;
const frame = document.getElementById('slideFrame');
const root = document.documentElement;

// Background pink bervariasi
const backgrounds = [
  'linear-gradient(135deg, #fad0c4, #ffd1ff)',
  'linear-gradient(135deg, #fbc2eb, #a6c1ee)',
  'linear-gradient(135deg, #ff9a9e, #fecfef)',
  'linear-gradient(135deg, #ffecd2, #fcb69f)',
  'linear-gradient(135deg, #f6d365, #fda085)'
];

function updateSlide() {
  frame.src = `slides/slide${currentSlide}.html`;
  root.style.setProperty('--bg-color', backgrounds[currentSlide - 1]);
}

function changeSlide(direction) {
  currentSlide += direction;
  if (currentSlide < 1) currentSlide = 1;
  if (currentSlide > totalSlides) currentSlide = totalSlides;
  updateSlide();
}

// Auto slide setiap 5 detik
setInterval(() => {
  if (currentSlide < totalSlides) {
    currentSlide++;
    updateSlide();
  }
}, 5000);

// Swipe gesture
let startX = 0;
let endX = 0;

document.addEventListener('touchstart', e => startX = e.touches[0].clientX);
document.addEventListener('touchend', e => {
  endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) changeSlide(1);
  if (endX - startX > 50) changeSlide(-1);
});
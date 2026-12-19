const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const swiper = new Swiper('.swiper', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: 'auto',
  rewind: true,
  initialSlide: 1,
  speed: reducedMotion.matches ? 0 : 300,
  autoplay: { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true },
  navigation: { nextEl: '.gallery-next', prevEl: '.gallery-prev' },
  a11y: { prevSlideMessage: 'Предыдущее изображение', nextSlideMessage: 'Следующее изображение' },
  coverflowEffect: {
    rotate: 50,
    stretch: 0,
    depth: 100,
    modifier: 1,
    slideShadows: true,
  },
});

const autoplayButton = document.querySelector('.gallery-autoplay');
let userPaused = false;

function updateAutoplay() {
  const paused = userPaused || reducedMotion.matches;
  if (paused) swiper.autoplay.stop();
  else if (!swiper.autoplay.running) swiper.autoplay.start();
  autoplayButton.disabled = reducedMotion.matches;
  autoplayButton.textContent = reducedMotion.matches ? 'Без анимации' : paused ? 'Воспроизвести' : 'Пауза';
  swiper.params.speed = reducedMotion.matches ? 0 : 300;
}

autoplayButton.addEventListener('click', () => {
  userPaused = !userPaused;
  updateAutoplay();
});
reducedMotion.addEventListener('change', updateAutoplay);
updateAutoplay();

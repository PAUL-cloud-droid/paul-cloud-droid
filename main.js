const images = document.querySelectorAll('img');
images.forEach((img) => {
  img.addEventListener('error', () => {
    img.src = 'images/fallback.jpg';
  });
});

const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  heroVideo.addEventListener('error', () => {
    heroVideo.style.display = 'none';
  });
}
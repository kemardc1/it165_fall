const images = [
  'images/football1.jpg',
  'images/football2.jpg',
  'images/football3.jpg',
  'images/football4.jpg',
  'images/football5.jpg'
];
let currentIndex = 0;
const slideImage = document.getElementById('slideImage');
const slideCount = document.getElementById('slideCount');
function showSlide() {
  slideImage.src = images[currentIndex];
  slideImage.alt = `Football illustration ${currentIndex + 1}`;
  slideCount.textContent = `Image ${currentIndex + 1} of ${images.length}`;
}
function nextSlide() {
  currentIndex++;
  if (currentIndex >= images.length) currentIndex = 0;
  showSlide();
}
function previousSlide() {
  currentIndex--;
  if (currentIndex < 0) currentIndex = images.length - 1;
  showSlide();
}
document.getElementById('next').addEventListener('click', nextSlide);
document.getElementById('previous').addEventListener('click', previousSlide);
showSlide();

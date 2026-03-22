const mainImage = document.getElementById("mainImage");
const thumbnails = document.querySelectorAll(".thumbnail");
const leftBtn = document.querySelector(".btn_arrow.left");
const rightBtn = document.querySelector(".btn_arrow.right");
const questions = document.querySelectorAll(".question_cards");

const images = Array.from(thumbnails).map(img => img.src);
let currentIndex = 0;

function updateGallery() {
  mainImage.src = images[currentIndex];

  thumbnails.forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentIndex);
  });
}

rightBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateGallery();
});

leftBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateGallery();
});

thumbnails.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    currentIndex = index;
    updateGallery();
  });
});




questions.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});
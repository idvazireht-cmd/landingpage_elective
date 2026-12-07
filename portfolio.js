const gallery = document.querySelector(".gallery-stage");
const images = gallery.querySelectorAll(".work");
const announcement = document.querySelector("#announcement");
let currentSlide = 0;

function showSlide() {
  images.forEach(function (image, index) {
    image.hidden = index !== currentSlide;
  });

  gallery.setAttribute("aria-label", images[currentSlide].dataset.title);
}

function changeSlide(direction) {
  currentSlide = (currentSlide + direction + images.length) % images.length;
  showSlide();
  announcement.textContent = images[currentSlide].dataset.title + ", " + (currentSlide + 1) + " of " + images.length;
}

document.querySelector(".previous").addEventListener("click", function () {
  changeSlide(-1);
});

document.querySelector(".next").addEventListener("click", function () {
  changeSlide(1);
});

showSlide();

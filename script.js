const galleryItems = Array.from(document.querySelectorAll("[data-gallery-index]"));
const galleryImages = galleryItems.map((item) => item.querySelector("img"));
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCount = lightbox.querySelector(".lightbox-count");
const closeButton = lightbox.querySelector(".lightbox-close");
const previousButton = lightbox.querySelector(".lightbox-prev");
const nextButton = lightbox.querySelector(".lightbox-next");

let activeIndex = 0;

function updateLightbox(index) {
  activeIndex = (index + galleryImages.length) % galleryImages.length;
  const selectedImage = galleryImages[activeIndex];
  lightboxImage.src = selectedImage.src;
  lightboxImage.alt = selectedImage.alt;
  lightboxCount.textContent = `${activeIndex + 1} / ${galleryImages.length}`;
}

function openLightbox(index) {
  updateLightbox(index);
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
}

galleryItems.forEach((item, index) => {
  const image = item.querySelector("img");

  image.addEventListener("error", () => {
    item.classList.add("image-missing");
    item.append("Add photo" + (index + 1) + ".jpg");
  });

  item.addEventListener("click", () => openLightbox(index));
});

closeButton.addEventListener("click", closeLightbox);
previousButton.addEventListener("click", () => updateLightbox(activeIndex - 1));
nextButton.addEventListener("click", () => updateLightbox(activeIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") updateLightbox(activeIndex - 1);
  if (event.key === "ArrowRight") updateLightbox(activeIndex + 1);
});

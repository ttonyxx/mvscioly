const siteHeader = document.querySelector(".site-header");
const menuToggle = siteHeader?.querySelector(".menu-toggle");
const menu = siteHeader?.querySelector(".site-nav");

if (siteHeader && menuToggle && menu) {
  siteHeader.dataset.menuEnabled = "";
  menuToggle.hidden = false;

  function setMenuOpen(open) {
    siteHeader.toggleAttribute("data-menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  siteHeader.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !siteHeader.hasAttribute("data-menu-open")) return;
    setMenuOpen(false);
    menuToggle.focus();
  });
}

const viewer = document.querySelector(".photo-viewer");
const photos = Array.from(document.querySelectorAll("[data-gallery-photo]"));

if (viewer instanceof HTMLDialogElement && photos.length > 0) {
  const viewerImage = viewer.querySelector(".viewer-image");
  const count = viewer.querySelector(".viewer-count");
  const closeButton = viewer.querySelector("[data-viewer-close]");
  let activeIndex = 0;
  let opener = null;

  function showPhoto(index) {
    activeIndex = (index + photos.length) % photos.length;
    const photo = photos[activeIndex];
    viewerImage.src = photo.href;
    viewerImage.alt = photo.querySelector("img").alt;
    count.textContent = (activeIndex + 1) + " of " + photos.length;
  }

  photos.forEach((photo, index) => {
    photo.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      opener = photo;
      showPhoto(index);
      viewer.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", () => viewer.close());
  viewer.querySelector("[data-viewer-prev]").addEventListener("click", () => {
    showPhoto(activeIndex - 1);
  });
  viewer.querySelector("[data-viewer-next]").addEventListener("click", () => {
    showPhoto(activeIndex + 1);
  });

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(activeIndex + 1);
    }
  });

  viewer.addEventListener("close", () => {
    opener?.focus();
    opener = null;
  });
}

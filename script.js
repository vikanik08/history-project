const ideaSlider = new Swiper(".idea-slider", {
  slidesPerView: 1.15,
  spaceBetween: 16,
  loop: true,
  grabCursor: true,
  centeredSlides: false,
  speed: 1500,
  autoplay: {
    delay: 2200,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  breakpoints: {
    560: {
      slidesPerView: 2.1,
      spaceBetween: 18,
    },
    820: {
      slidesPerView: 3.15,
      spaceBetween: 22,
    },
    1120: {
      slidesPerView: 4.25,
      spaceBetween: 26,
    },
  },
});

window.addEventListener("load", () => {
  ideaSlider.update();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    rootMargin: "0px 0px -12% 0px",
    threshold: 0.14,
  },
);

document
  .querySelectorAll(".section")
  .forEach((section) => observer.observe(section));

const modalOpenButtons = document.querySelectorAll("[data-modal-open]");
const modalCloseButtons = document.querySelectorAll("[data-modal-close]");
let activeModalTrigger = null;

const openModal = (modalName, trigger) => {
  const modal = document.querySelector(`[data-modal="${modalName}"]`);

  if (!modal) {
    return;
  }

  activeModalTrigger = trigger;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".sources-modal__dialog")?.focus();
};

const closeModal = () => {
  const modal = document.querySelector(".sources-modal.is-open");

  if (!modal) {
    return;
  }

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  activeModalTrigger?.focus();
  activeModalTrigger = null;
};

modalOpenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.modalOpen, button);
  });
});

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

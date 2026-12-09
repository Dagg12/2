/*
  ASANTE EATERY — EASY MENU EDITING
  Update the items below as the owner confirms the final menu and prices.
*/
const MENU_ITEMS = [
  { name: "Lobster Boil Platter for One", category: "SEAFOOD BOIL", price: "ASK FOR PRICE", description: "A flavour-packed lobster boil, made for one hungry seafood lover.", image: "assets/menu-ad-lobster-one.webp", alt: "Lobster boil platter, isolated for the menu feature" },
  { name: "Seafood Boil Platter for One", category: "SEAFOOD BOIL", price: "ASK FOR PRICE", description: "A generous seafood boil with all the saucy goodness.", image: "assets/menu-ad-seafood-boil.webp", alt: "Seafood boil platter, isolated for the menu feature" },
  { name: "Prawn Mac 'n' Cheese", category: "COMFORT FOOD", price: "ASK FOR PRICE", description: "Creamy, cheesy comfort food topped with prawns.", image: "assets/menu-ad-prawn-mac.webp", alt: "Prawn mac and cheese, isolated for the menu feature" },
  { name: "Large Lobster Platter for Two", category: "MADE TO SHARE", price: "ASK FOR PRICE", description: "A larger lobster feast to share. Confirm details when ordering.", image: "assets/menu-ad-lobster-two.webp", alt: "Large lobster platter for two, isolated for the menu feature" },
  { name: "Large Seafood Platter for One", category: "A GENEROUS FEAST", price: "ASK FOR PRICE", description: "A generous seafood platter for a bigger appetite.", image: "assets/menu-ad-large-seafood.webp", alt: "Large seafood platter, isolated for the menu feature" }
];

const menuGrid = document.querySelector("#menuGrid");
const menuCarousel = document.querySelector("#menuCarousel");
const carouselDots = document.querySelector("#carouselDots");
const carouselProgress = document.querySelector("#carouselProgress");
const carouselCount = document.querySelector("#carouselCount");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeMenuItem = 0;
let carouselTimer;
let carouselPaused = false;
let carouselInView = !("IntersectionObserver" in window);

function renderMenuItem(index, direction) {
  const item = MENU_ITEMS[index];
  const number = String(index + 1).padStart(2, "0");
  menuGrid.innerHTML = `
    <article class="menu-card is-entering is-${direction}" aria-label="${item.name}, menu item ${number} of ${String(MENU_ITEMS.length).padStart(2, "0")}">
      <div class="menu-photo">
        <img src="${item.image}" alt="${item.alt}" loading="lazy">
        <span class="menu-number">ASANTE EATERY · FEATURE ${number}</span>
      </div>
      <div class="menu-info">
        <p class="menu-kicker">${item.category}</p>
        <div class="menu-title-row"><h3>${item.name}</h3><span class="menu-price">${item.price}</span></div>
        <p>${item.description}</p>
        <a class="menu-order" href="https://wa.me/27682311109?text=${encodeURIComponent("Hi Asante Eatery! I'd like to order: " + item.name + ". Please confirm availability and price.")}" target="_blank" rel="noopener">MAKE IT YOURS <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
  carouselCount.innerHTML = `${number} <span class="count-total">/ ${String(MENU_ITEMS.length).padStart(2, "0")}</span>`;
  carouselDots.querySelectorAll(".carousel-dot").forEach((dot, dotIndex) => {
    dot.setAttribute("aria-current", String(dotIndex === index));
    dot.setAttribute("aria-label", `Show ${MENU_ITEMS[dotIndex].name}`);
  });
  carouselProgress.classList.remove("is-playing");
  if (carouselInView && !carouselPaused && !reducedMotion.matches) {
    void carouselProgress.offsetWidth;
    carouselProgress.classList.add("is-playing");
  }
}

function goToMenuItem(index) {
  const nextIndex = (index + MENU_ITEMS.length) % MENU_ITEMS.length;
  const stepsForward = (nextIndex - activeMenuItem + MENU_ITEMS.length) % MENU_ITEMS.length;
  const direction = stepsForward === 0 || stepsForward <= MENU_ITEMS.length / 2 ? "next" : "previous";
  activeMenuItem = nextIndex;
  renderMenuItem(activeMenuItem, direction);
}

function stopCarouselTimer() {
  window.clearInterval(carouselTimer);
  carouselTimer = undefined;
  carouselProgress.classList.remove("is-playing");
}

function startCarouselTimer() {
  stopCarouselTimer();
  if (carouselPaused || !carouselInView || reducedMotion.matches || document.hidden) return;
  carouselTimer = window.setInterval(() => goToMenuItem(activeMenuItem + 1), 5500);
  carouselProgress.classList.remove("is-playing");
  void carouselProgress.offsetWidth;
  carouselProgress.classList.add("is-playing");
}

MENU_ITEMS.forEach((item, index) => {
  const dot = document.createElement("button");
  dot.className = "carousel-dot";
  dot.type = "button";
  dot.setAttribute("aria-current", String(index === 0));
  dot.setAttribute("aria-label", `Show ${item.name}`);
  dot.addEventListener("click", () => {
    goToMenuItem(index);
    startCarouselTimer();
  });
  carouselDots.append(dot);
});
renderMenuItem(activeMenuItem, "next");

document.querySelector("#menuPrev").addEventListener("click", () => {
  goToMenuItem(activeMenuItem - 1);
  startCarouselTimer();
});
document.querySelector("#menuNext").addEventListener("click", () => {
  goToMenuItem(activeMenuItem + 1);
  startCarouselTimer();
});
menuCarousel.addEventListener("mouseenter", () => {
  carouselPaused = true;
  stopCarouselTimer();
});
menuCarousel.addEventListener("mouseleave", () => {
  carouselPaused = false;
  startCarouselTimer();
});
menuCarousel.addEventListener("focusin", () => {
  carouselPaused = true;
  stopCarouselTimer();
});
menuCarousel.addEventListener("focusout", event => {
  if (!menuCarousel.contains(event.relatedTarget)) {
    carouselPaused = false;
    startCarouselTimer();
  }
});
document.addEventListener("visibilitychange", startCarouselTimer);
reducedMotion.addEventListener?.("change", startCarouselTimer);
if ("IntersectionObserver" in window) {
  const carouselObserver = new IntersectionObserver(entries => {
    carouselInView = entries[0].isIntersecting;
    startCarouselTimer();
  }, { threshold: 0.2 });
  carouselObserver.observe(menuCarousel);
}
let touchStartX = null;
menuCarousel.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch") touchStartX = event.clientX;
});
menuCarousel.addEventListener("pointerup", event => {
  if (touchStartX === null) return;
  const swipeDistance = event.clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(swipeDistance) < 45) return;
  goToMenuItem(activeMenuItem + (swipeDistance < 0 ? 1 : -1));
  startCarouselTimer();
});
menuCarousel.addEventListener("pointercancel", () => {
  touchStartX = null;
});
startCarouselTimer();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  toggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open navigation");
  toggle.textContent = "☰";
}));

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name").trim();
  const area = form.get("area");
  const address = form.get("address").trim() || "Not provided";
  const items = form.get("items").trim();
  const message = [
    "Hi Asante Eatery! I'd like to place an order.",
    "",
    `Name: ${name}`,
    `Delivery area: ${area}`,
    `Address: ${address}`,
    `Order: ${items}`,
    "",
    "Please confirm availability, total price and delivery fee. Thank you!"
  ].join("\n");
  window.open(`https://wa.me/27682311109?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  document.querySelectorAll(".section-heading, .special-copy, .about-copy, .about-photo-wrap, .delivery-intro, .area-panel, .order-copy, .order-form")
    .forEach(element => element.classList.add("reveal"));
  document.documentElement.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
}

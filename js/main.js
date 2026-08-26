document.documentElement.classList.add("js");

const header = document.querySelector("[data-header]");
const menu = document.querySelector("[data-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const revealElements = document.querySelectorAll(".reveal");
const yearElements = document.querySelectorAll("[data-current-year]");

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
};

const closeMenu = ({ returnFocus = false } = {}) => {
  if (!menu || !menuToggle) return;

  menu.dataset.open = "false";
  menuToggle.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  document.body.classList.remove("menu-open");

  if (returnFocus) menuToggle.focus();
};

const openMenu = () => {
  if (!menu || !menuToggle) return;

  menu.dataset.open = "true";
  menuToggle.classList.add("is-open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Fechar menu");
  document.body.classList.add("menu-open");
};

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  isOpen ? closeMenu() : openMenu();
});

menu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("click", (event) => {
  const clickedOutsideMenu =
    menu?.dataset.open === "true" &&
    !menu.contains(event.target) &&
    !menuToggle?.contains(event.target);

  if (clickedOutsideMenu) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu?.dataset.open === "true") {
    closeMenu({ returnFocus: true });
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) closeMenu();
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8%", threshold: 0.08 },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

yearElements.forEach((element) => {
  element.textContent = new Date().getFullYear();
});

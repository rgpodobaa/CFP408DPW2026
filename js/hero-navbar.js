const siteNav = document.querySelector(".site-nav");
const menuButton = document.querySelector(".site-nav__toggle");
const mobileMenu = document.querySelector("#site-nav-mobile-links");

if (menuButton && mobileMenu) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú de navegación");
    mobileMenu.hidden = true;
  };

  const isMenuOpen = () => menuButton.getAttribute("aria-expanded") === "true";

  menuButton.addEventListener("click", () => {
    const nextExpanded = !isMenuOpen();
    menuButton.setAttribute("aria-expanded", String(nextExpanded));
    menuButton.setAttribute(
      "aria-label",
      nextExpanded ? "Cerrar menú de navegación" : "Abrir menú de navegación",
    );
    mobileMenu.hidden = !nextExpanded;
  });

  mobileMenu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      isMenuOpen()
      && siteNav
      && event.target instanceof Node
      && !siteNav.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
      closeMenu();
      menuButton.focus();
    }
  });

  const desktopMedia = window.matchMedia("(min-width: 681px)");
  desktopMedia.addEventListener("change", (event) => {
    if (event.matches && isMenuOpen()) {
      closeMenu();
    }
  });
}

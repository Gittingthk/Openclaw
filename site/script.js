const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open") ?? false;
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    if (!(button instanceof HTMLButtonElement)) {
      return;
    }

    const value = button.dataset.copy ?? "";
    const originalLabel = button.textContent ?? "복사";

    try {
      await navigator.clipboard.writeText(value);
      button.textContent = "복사됨";
    } catch {
      button.textContent = "직접 복사";
    }

    window.setTimeout(() => {
      button.textContent = originalLabel;
    }, 1600);
  });
});

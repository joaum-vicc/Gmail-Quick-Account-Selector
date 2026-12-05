(() => {
  const gear = document.getElementById("gear");
  const menu = document.getElementById("menu");
  const themeButtons = document.querySelectorAll("[data-theme-opt]");

  // Abrir / fechar o menu
  function setOpen(open) {
    menu.hidden = !open;
    gear.setAttribute("aria-expanded", String(open));
  }
  gear.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(menu.hidden);
  });
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { setOpen(false); gear.focus(); }
  });

  // Tema: claro, escuro ou sistema
  function markSelected() {
    const current = document.documentElement.dataset.theme || "system";
    themeButtons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.themeOpt === current))
    );
  }
  themeButtons.forEach((b) =>
    b.addEventListener("click", () => {
      const theme = b.dataset.themeOpt;
      document.documentElement.dataset.theme = theme;
      try { localStorage.setItem("theme", theme); } catch (e) {}
      markSelected();
    })
  );
  markSelected();
})();

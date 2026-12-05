// Aplica o tema salvo o mais cedo possível (evita piscar a cor errada ao abrir)
(function () {
  try {
    document.documentElement.dataset.theme = localStorage.getItem("theme") || "system";
  } catch (e) {
    document.documentElement.dataset.theme = "system";
  }
})();

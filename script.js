const tabs = document.querySelectorAll(".tab");
const forms = document.querySelectorAll(".form");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const alvo = tab.dataset.tab;

    tabs.forEach((item) => item.classList.remove("active"));
    forms.forEach((form) => form.classList.remove("active"));

    tab.classList.add("active");

    if (alvo === "entrar") {
      document.getElementById("form-entrar").classList.add("active");
    } else {
      document.getElementById("form-cadastrar").classList.add("active");
    }
  });
});

forms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const manterConectado = form.querySelector('input[type="checkbox"]');

    if (manterConectado) {
      console.log("Manter conectado:", manterConectado.checked);
    }

    console.log("Formulário enviado com sucesso.");
  });
});
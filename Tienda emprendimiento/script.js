const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    // quitar activos
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    // activar seleccionado
    tab.classList.add("active");

    const id = tab.getAttribute("data-tab");
    document.getElementById("tab-" + id).classList.add("active");

  });
});
// 1. Busco los botones y los artículos
const filtros = document.querySelectorAll(".filtro");
const articulos = document.querySelectorAll(".post-card, .post");

// 2. Cada botón espera a que lo pulsen
for (const filtro of filtros) {
  filtro.addEventListener("click", function () {
    const tema = filtro.dataset.tema; // el tema del botón pulsado

    // 3. Muestro los artículos de ese tema y escondo los demás
    for (const articulo of articulos) {
      if (tema === "all" || articulo.dataset.tema === tema) {
        articulo.style.display = "";
      } else {
        articulo.style.display = "none";
      }
    }
  });
}

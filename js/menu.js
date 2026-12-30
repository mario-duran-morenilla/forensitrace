const boton = document.querySelector("#boton-menu");
const menu = document.querySelector("#menu");

boton.addEventListener("click", function () {
  menu.classList.toggle("abierto");
});
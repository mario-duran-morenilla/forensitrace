// !!! IMPORTANT, 

// This javascript file was created by me, Juan Martín-Gil Fanconi for the 2º year subject Desarrollo web. It is reused
// code but it is in fact created by us

// Código para el formulario
//Crear expresiones regulares para los campos del formulario constantes
const regexNombre = /^[\p{L}]+(?:[\s'-][\p{L}]+)*$/u;
const regexApellidos = /^[\p{L}]+(?:[-'][\p{L}]+)*\s+[\p{L}]+(?:[\s'-][\p{L}]+)*$/u;
const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regexTelefono = /^(?:(?:\+|00)34[\s.-]?)?[6789](?:[\s.-]?\d){8}$/;
const regexCalle = /^(?=.*[\p{L}\p{N}])[\p{L}\p{N}\s.,ºª°/#'()-]{3,100}$/u;
const regexPostal = /^(?:0[1-9]|[1-4]\d|5[0-2])\d{3}$/;
const regexLocalidad = /^(?=.{2,80}$)[\p{L}]+(?:[\s'’./-][\p{L}]+)*$/u;


let formulario = document.querySelector("form");
function validacion(event){

    let mensajesPrevios = document.querySelectorAll(".mensajeError");
    for(mensaje of mensajesPrevios){
        mensaje.style.visibility = "hidden";
    }

    // Obtener los valores de los campos del formulario
    let vNombre = document.querySelector("#nombre").value;
    let vApellidos = document.querySelector("#apellidos").value;
    let vEmail = document.querySelector("#email").value;
    let vCalle = document.querySelector("#calle").value;
    let vPostal = document.querySelector("#postal").value;
    let vLocalidad = document.querySelector("#localidad").value;
    let vTelefono = document.querySelector("#telefono").value;

    // Verificar si los campos cumplen con sus expresiones regulares y hacer visibles los mensajes de error
    if (!regexNombre.test(vNombre)) {
        document.querySelector("#nombre + .mensajeError").style.visibility = "visible";
        event.preventDefault();
    }
    if (!regexApellidos.test(vApellidos)) {
        document.querySelector("#apellidos + .mensajeError").style.visibility = "visible";
        event.preventDefault();
    }
    if (!regexEmail.test(vEmail)) {
        document.querySelector("#email + .mensajeError").style.visibility = "visible";
        event.preventDefault();
    }
    if (!regexTelefono.test(vTelefono)) {
        document.querySelector("#calle + .mensajeError").style.visibility = "visible";
        event.preventDefault();
    }
    if (!regexCalle.test(vCalle)) {
        document.querySelector("#postal + .mensajeError").style.visibility = "visible";
        event.preventDefault();
    }
    if (!regexPostal.test(vPostal)) {
        document.querySelector("#localidad + .mensajeError").style.visibility = "visible";
        event.preventDefault();
    }
    if (!regexLocalidad.test(vLocalidad)) {
        document.querySelector("#telefono + .mensajeError").style.visibility = "visible";
        event.preventDefault();
    }
     

}
formulario.addEventListener("submit",validacion)
// ================= MENU RESPONSIVE =================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


// Cerrar menú cuando se selecciona una opción

const enlaces = document.querySelectorAll(".nav-menu a");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


// ================= CUENTA REGRESIVA =================

/* =================================================
   MENÚ RESPONSIVE
================================================= */

const menuBtn = document.getElementById("menuBtn");

const navMenu = document.getElementById("navMenu");


menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


/* Cerrar menú al seleccionar una opción */

const navLinks = document.querySelectorAll(".nav-menu a");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});


/* =================================================
   CUENTA REGRESIVA
================================================= */




actualizarContador();

setInterval(actualizarContador, 1000);


/* =================================================
   GALERÍA - AMPLIAR IMAGEN
================================================= */

const galleryImages =
    document.querySelectorAll(".gallery-item img");

const imageModal =
    document.getElementById("imageModal");

const modalImage =
    document.getElementById("modalImage");

const closeModal =
    document.getElementById("closeModal");


galleryImages.forEach(function (image) {

    image.addEventListener("click", function () {

        modalImage.src = image.src;

        modalImage.alt = image.alt;

        imageModal.classList.add("active");

    });

});


/* Cerrar modal */

closeModal.addEventListener("click", function () {

    imageModal.classList.remove("active");

});


/* Cerrar haciendo clic fuera de la imagen */

imageModal.addEventListener("click", function (event) {

    if (event.target === imageModal) {

        imageModal.classList.remove("active");

    }

});


/* =================================================
   BOTÓN DE WHATSAPP
================================================= */

const whatsappBtn =
    document.getElementById("whatsappBtn");


whatsappBtn.addEventListener("click", function () {

    /*
       REEMPLAZA ESTE NÚMERO POR EL WHATSAPP
       REAL DE TU IGLESIA.

       Para Bolivia comienza con:
       591

       Ejemplo:
       59170000000
    */

    const telefono = "59170000000";


    const mensaje =
        "Hola, quiero confirmar mi asistencia a la Iglesia Vida Nueva. ¡Dios les bendiga!";


    const url =
        "https://wa.me/" +
        telefono +
        "?text=" +
        encodeURIComponent(mensaje);


    window.open(url, "_blank");

});
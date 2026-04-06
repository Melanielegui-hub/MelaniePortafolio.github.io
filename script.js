document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("transformBtn");
  const img = document.getElementById("mainImage");

  let estado = false;

  btn.addEventListener("click", () => {

    // fade out
    img.style.opacity = 0;

    setTimeout(() => {
      estado = !estado;

      if (estado) {
        img.src = "imagenes/silla.png";
        btn.textContent = "Regresar";
      } else {
        img.src = "imagenes/HojadePapelConBoceto.png";
        btn.textContent = "Transformar";
      }

      // fade in
      img.style.opacity = 1;

    }, 100); // tiempo del fade out
  });
});



const acordeones = document.querySelectorAll(".acordeon");

acordeones.forEach(acordeon => {
  const btn = acordeon.querySelector(".acordeon-btn");

  btn.addEventListener("click", () => {
    acordeon.classList.toggle("active");
  });
});



const cards = document.querySelectorAll(".card-flip");

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});


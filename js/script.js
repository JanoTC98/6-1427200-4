// Slider con puntitos
const mainImage = document.getElementById("mainImage");
const dots = document.querySelectorAll(".gallery-dots span");

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    mainImage.src = dot.getAttribute("data-img");
    dots.forEach(d => d.classList.remove("active"));
    dot.classList.add("active");
  });
});

// Redirección del botón comprar
document.getElementById("buyBtn").addEventListener("click", () => {
  window.location.href = "https://www.ds3comunicaciones.com/pedido.html";
});

// Toggle Ver más / Ver menos 
const descShort = document.getElementById("descShort");
const descFull = document.getElementById("descFull");
const toggleDescBtn = document.getElementById("toggleDescBtn");

toggleDescBtn.addEventListener("click", () => {
  if (descFull.classList.contains("hidden")) {
    descFull.classList.remove("hidden");
    descShort.classList.add("hidden");
    toggleDescBtn.textContent = "Ver menos";
  } else {
    descFull.classList.add("hidden");
    descShort.classList.remove("hidden");
    toggleDescBtn.textContent = "Ver más";
  }
});

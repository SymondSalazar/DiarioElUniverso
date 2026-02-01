document.addEventListener("DOMContentLoaded", () => {
  // 1. Animación de entrada inicial (Cascada)
  const elementsToAnimate = document.querySelectorAll(".fade-in");
  let delay = 300;

  elementsToAnimate.forEach((element) => {
    setTimeout(() => {
      element.classList.add("visible");
    }, delay);
    delay += 500;
  });

  // 2. Lógica de los botones
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const finalMessage = document.getElementById("finalMessage");
  const buttonGroup = document.querySelector(".button-group");

  // Array de frases para el botón "No"
  const noTexts = [
    "No",
    "Estas segura?",
    "Porqueeee?",
    "Piensalo Amoooor",
    "Ok",
    "Ya no me quieres",
    "Esta bien",
    "Sigue dandole al no",
    "ok",
    "chau",
  ];

  let noClickCount = 0;
  let yesScale = 1;
  let noScale = 1;

  // Acción cuando presiona "NO"
  noBtn.addEventListener("click", () => {
    noClickCount++;

    // Cambiar texto (cíclico o se queda en el último)
    if (noClickCount < noTexts.length) {
      noBtn.innerText = noTexts[noClickCount];
    } else {
      noBtn.innerText = noTexts[noTexts.length - 1]; // Se queda con el último mensaje
    }

    // Aumentar tamaño del botón SÍ
    yesScale += 0.4;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Disminuir tamaño del botón NO
    noScale -= 0.1;
    // Evitamos que desaparezca por completo o se invierta, mínimo 0.5
    if (noScale < 0.5) noScale = 0.5;
    noBtn.style.transform = `scale(${noScale})`;
  });

  // Acción cuando presiona "SÍ"
  yesBtn.addEventListener("click", () => {
    // Ocultamos los botones para dejar limpia la carta
    buttonGroup.style.display = "none";

    // Mostramos el mensaje final con animación
    finalMessage.classList.remove("hidden-message");
    finalMessage.classList.add("show-message");

    // Efecto opcional: Scroll suave hacia el mensaje final si es necesario
    finalMessage.scrollIntoView({ behavior: "smooth" });
  });
});

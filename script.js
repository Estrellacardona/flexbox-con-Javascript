const colores = ["lilac", "blue", "green", "golden", "purple", "pink"];

document.querySelectorAll(".row div").forEach(function (caja) {
    caja.addEventListener("click", function () {

        let colorAleatorio = colores[Math.floor(Math.random() * colores.length)];

        caja.style.backgroundColor = colorAleatorio;
    });
});

document.querySelectorAll(".row div").forEach(function (caja) {
    caja.addEventListener("click", function () {
        alert("Hiciste clic en el cuadro " + caja.textContent);
    });
});

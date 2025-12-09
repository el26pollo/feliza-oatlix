// Generar confeti dinámico
const contenedor = document.getElementById("confeti");

function crearConfeti() {
    for (let i = 0; i < 50; i++) {
        const confeti = document.createElement("div");
        confeti.classList.add("confetti-piece");

        // Posición aleatoria
        confeti.style.left = Math.random() * 100 + "vw";

        // Color aleatorio
        confeti.style.backgroundColor = hsl(${ Math.random() * 360 }, 90 %, 60 %);

        // Tiempo aleatorio
        confeti.style.animationDuration = (Math.random() * 3 + 2) + "s";

        contenedor.appendChild(confeti);

        // Eliminar confeti después de terminar animación
        setTimeout(() => confeti.remove(), 5000);
    }
}

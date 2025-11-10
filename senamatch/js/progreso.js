// progreso.js - para guardar y manejar niveles desbloqueados con localStorage

// Inicializar progreso si no existe
document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("nivelDesbloqueado")) {
    localStorage.setItem("nivelDesbloqueado", "1"); // Solo nivel 1 desbloqueado al inicio
  }
  actualizarEstadoNiveles();
});

// Actualizar visualmente los niveles en niveles.html
function actualizarProgresoNiveles() {
  const progreso = parseInt(localStorage.getItem('nivelDesbloqueado')) || 1;

  for (let i = 1; i <= 3; i++) {
    const nivel = document.getElementById('nivel' + i);
    const icono = nivel.querySelector('.nivel-icono');

    if (i <= progreso) {
      nivel.classList.remove('bloqueado');
      nivel.classList.add('progreso'); // estilo desbloqueado
      nivel.style.pointerEvents = 'auto';
      nivel.style.opacity = '1';
      icono.textContent = '🎮'; // Cambiar ícono
    } else {
      nivel.classList.add('bloqueado');
      nivel.classList.remove('progreso');
      nivel.style.pointerEvents = 'none';
      nivel.style.opacity = '0.5';
      icono.textContent = '🔒'; // Mantener ícono bloqueado
    }
  }
}

// Simular avanzar al siguiente nivel (llamar al ganar)
function desbloquearSiguienteNivel() {
  let nivelGuardado = parseInt(localStorage.getItem("nivelDesbloqueado")) || 1;
  if (nivelGuardado < nivelActual + 1) {
    localStorage.setItem("nivelDesbloqueado", (nivelActual + 1).toString());
  }
}

// Devuelve nombre según el nivel
function obtenerNombreNivel(numero) {
  switch(numero) {
    case 1: return "Vocales";
    case 2: return "Números";
    case 3: return "Colores";
    case 4: return "Animales";
    case 5: return "Reto";
    default: return "Nivel";
  }
}

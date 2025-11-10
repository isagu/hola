// Referencias al DOM
const form = document.getElementById('login-form');
const usuarioInput = document.getElementById('usuario');
const claveInput = document.getElementById('clave');
const mensajeError = document.getElementById('mensaje-error');

// Datos de ejemplo (usuario y contraseña válidos)
const USUARIO_VALIDO = "admin";
const CLAVE_VALIDA = "1234";

// Escuchar el evento submit
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const usuario = usuarioInput.value.trim();
    const clave = claveInput.value.trim();

    // Validación
    if (!usuario || !clave) {
        mostrarError("⚠️ Complete ambos campos.");
        return;
    }

    // Verificación simple
    if (usuario === USUARIO_VALIDO && clave === CLAVE_VALIDA) {
        mensajeError.textContent = "";
        alert("✅ Bienvenido, " + usuario + "!");
        // Redirigir a la página de matrícula
        window.location.href = "usuario.html";
    } else {
        mostrarError("❌ Usuario o contraseña incorrectos.");
    }
});

// Función para mostrar errores
function mostrarError(mensaje) {
    mensajeError.textContent = mensaje;
    mensajeError.style.animation = "shake 0.3s";
    setTimeout(() => mensajeError.style.animation = "", 300);
}

// Animación de error (sacudida)
const estilo = document.createElement("style");
estilo.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}`;
document.head.appendChild(estilo);

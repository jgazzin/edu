window.addEventListener('DOMContentLoaded', (e) => {
    e.preventDefault();
    const nombre = prompt('Escribe tu nombre:');
    if (nombre) {
        localStorage.setItem('nombre', nombre);
    }
    const usuario = document.querySelector('.usuario');
    if (usuario) {
        usuario.textContent = localStorage.getItem('nombre') || 'Invitado';
    }
});


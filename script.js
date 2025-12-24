// Bloqueo de salida (Mensaje del navegador)
window.onbeforeunload = function() {
    return "No has terminado de leer mi mensaje...";
};

// Evitar que regrese con el botón del celular/navegador
history.pushState(null, null, location.href);
window.onpopstate = function() {
    history.go(1);
};

function nextStep(stepNumber) {
    // Si es el primer paso, inicia música
    if(stepNumber === 2) {
        const audio = document.getElementById('miMusica');
        audio.play();
        audio.currentTime = 37;
    }
    
    // Ocultar todas las pantallas
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    // Mostrar la pantalla actual
    document.getElementById('step' + stepNumber).classList.remove('hidden');
    window.scrollTo(0,0);
}

function createHearts() {
    // Creamos 20 corazones por cada click
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            
            // Posición horizontal aleatoria
            heart.style.left = Math.random() * 100 + 'vw';
            
            // Posición inicial: justo en el borde inferior de la pantalla
            heart.style.bottom = '-5vh'; 
            
            // Variedad en el tamaño y la velocidad
            const size = Math.random() * 20 + 20; // Entre 20px y 40px
            heart.style.fontSize = size + 'px';
            
            const duration = Math.random() * 2 + 1.5; // Entre 1.5s y 3.5s
            heart.style.animationDuration = duration + 's';
            
            // Un poco de transparencia aleatoria para que se vea más profundo
            heart.style.opacity = Math.random() * 0.5 + 0.5;

            document.body.appendChild(heart);

            // Limpiar el elemento después de la animación
            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
        }, i * 100); // Salen uno tras otro con un pequeño retraso
    }
}

function finalAccept() {
    alert("Gracias mi niña linda, te prometo que todo mejorará y que será diferente. Eres mi mundo.");
    // Desbloqueamos la salida solo después de aceptar
    window.onbeforeunload = null;
    window.location.href = "https://wa.me/TU_NUMERO_AQUI"; // Tu WhatsApp
}
// Esta función ahora muestra la ventana flotante en lugar de la alerta
function finalAccept() {
    document.getElementById('customModal').classList.remove('hidden');
}

// Esta función se encarga de cerrar todo e ir a WhatsApp
function closeAndRedirect() {
    // Desbloqueamos la salida
    window.onbeforeunload = null;
    
    // Cambia el número por el tuyo (con código de país)
    const mensaje = "Hola, leí todo... acepto tus disculpas. <3";
    window.location.href = "https://wa.me/51970056175?text=" + encodeURIComponent(mensaje);
}
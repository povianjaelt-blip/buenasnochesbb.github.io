// script.js
document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const messageContainer = document.getElementById('message-container');
    const paragraphs = messageContainer.querySelectorAll('p');

    startButton.addEventListener('click', function() {
        // Oculta el botón con una animación
        this.style.transition = 'opacity 0.5s, transform 0.5s';
        this.style.opacity = '0';
        this.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            this.style.display = 'none';
            // Muestra el contenedor del mensaje
            messageContainer.classList.remove('hidden');
            
            // Hace aparecer cada párrafo con un retraso
            let delay = 500; // Retraso inicial
            paragraphs.forEach(p => {
                setTimeout(() => {
                    p.classList.add('visible');
                }, delay);
                delay += 2000; // Tiempo que espera para mostrar el siguiente párrafo
            });
        }, 500); // Espera a que la animación del botón termine
    });
});
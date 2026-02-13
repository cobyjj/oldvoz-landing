// Main JS for Oldvoz Landing Page

document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const heroPrimaryBtn = document.querySelector('.hero-cta .btn-primary');

    const handleGreeting = () => {
        alert('¡Hola! Soy Goku, tu guía digital. Muy pronto estaremos aprendiendo juntos. ¡Gracias por tu interés!');
    };

    if (startBtn) {
        startBtn.addEventListener('click', handleGreeting);
    }

    if (heroPrimaryBtn) {
        heroPrimaryBtn.addEventListener('click', handleGreeting);
    }

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    console.log('Oldvoz - Guía Amiga inicializada. ¡Hola Jhon Jairo!');
});

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name.trim() === '') {
            alert('Por favor, ingresa tu nombre.');
            return;
        }

        if (!email.includes('@')) {
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }

        if (message.trim() === '') {
            alert('Por favor, ingresa tu mensaje.');
            return;
        }

        alert('Formulario enviado con éxito.');
        form.reset();
    });
});

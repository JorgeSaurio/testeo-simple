document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');

    const setStatus = (message, type) => {
        status.textContent = message;
        status.className = `form-status ${type}`;
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name) {
            setStatus('Ingresa tu nombre para continuar.', 'is-error');
            document.getElementById('name').focus();
            return;
        }

        if (!emailRegex.test(email)) {
            setStatus('Ingresa un correo electrónico válido.', 'is-error');
            document.getElementById('email').focus();
            return;
        }

        if (!message) {
            setStatus('Describe brevemente tu consulta.', 'is-error');
            document.getElementById('message').focus();
            return;
        }

        setStatus('Consulta registrada. Te responderemos a la brevedad.', 'is-success');
        form.reset();
    });
});
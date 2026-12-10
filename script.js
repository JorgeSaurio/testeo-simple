document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;

    // 1. Panel de Preferencias / Accesibilidad
    const toggleBtn = document.getElementById('a11y-toggle');
    const panel = document.getElementById('a11y-panel');
    const themeButtons = document.querySelectorAll('[data-set-theme]');
    const fontButtons = document.querySelectorAll('[data-set-font]');
    const motionBtn = document.getElementById('motion-toggle');

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        localStorage.setItem('pref-theme', theme);
        themeButtons.forEach(btn => {
            btn.setAttribute('aria-pressed', btn.dataset.setTheme === theme);
        });
    };

    const applyFont = (size) => {
        root.setAttribute('data-font', size);
        localStorage.setItem('pref-font', size);
        fontButtons.forEach(btn => {
            btn.setAttribute('aria-pressed', btn.dataset.setFont === size);
        });
    };

    const applyMotion = (reduced) => {
        root.setAttribute('data-reduced-motion', String(reduced));
        localStorage.setItem('pref-motion', String(reduced));
        motionBtn.setAttribute('aria-pressed', String(reduced));
    };

    // Cargar preferencias guardadas (Oscuro por defecto si no hay historial)
    const savedTheme = localStorage.getItem('pref-theme') || 'dark';
    const savedFont = localStorage.getItem('pref-font') || 'normal';
    const systemReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const savedMotion = localStorage.getItem('pref-motion')
        ? localStorage.getItem('pref-motion') === 'true'
        : systemReduced;

    applyTheme(savedTheme);
    applyFont(savedFont);
    applyMotion(savedMotion);

    toggleBtn.addEventListener('click', () => {
        const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
    });

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
    });

    fontButtons.forEach(btn => {
        btn.addEventListener('click', () => applyFont(btn.dataset.setFont));
    });

    motionBtn.addEventListener('click', () => {
        const current = motionBtn.getAttribute('aria-pressed') === 'true';
        applyMotion(!current);
    });

    // 2. Validación de formulario accesible
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');

    const setStatus = (message, type) => {
        status.textContent = message;
        status.className = `form-status ${type}`;
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        [nameInput, emailInput, messageInput].forEach(el => el.removeAttribute('aria-invalid'));

        if (!nameInput.value.trim()) {
            nameInput.setAttribute('aria-invalid', 'true');
            setStatus('Ingresa tu nombre para continuar.', 'is-error');
            nameInput.focus();
            return;
        }

        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.setAttribute('aria-invalid', 'true');
            setStatus('Ingresa un correo electrónico válido.', 'is-error');
            emailInput.focus();
            return;
        }

        if (!messageInput.value.trim()) {
            messageInput.setAttribute('aria-invalid', 'true');
            setStatus('Describe brevemente tu consulta.', 'is-error');
            messageInput.focus();
            return;
        }

        setStatus('Consulta registrada. Te responderemos a la brevedad.', 'is-success');
        form.reset();
    });
});
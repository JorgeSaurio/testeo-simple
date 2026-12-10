document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const CONTACT_EMAIL = 'contacto@tudominio.cl'; // Reemplaza con tu correo real

    // 1. Panel de Preferencias / Accesibilidad
    const header = document.querySelector('.site-header');
    const toggleBtn = document.getElementById('a11y-toggle');
    const panel = document.getElementById('a11y-panel');
    const themeButtons = document.querySelectorAll('[data-set-theme]');
    const fontButtons = document.querySelectorAll('[data-set-font]');
    const motionBtn = document.getElementById('motion-toggle');

    const closePanel = (returnFocus = false) => {
        if (!panel || panel.hidden) return;
        toggleBtn.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
        if (returnFocus) toggleBtn.focus();
    };

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        localStorage.setItem('pref-theme', theme);
        themeButtons.forEach(btn => {
            btn.setAttribute('aria-pressed', String(btn.dataset.setTheme === theme));
        });
    };

    const applyFont = (size) => {
        root.setAttribute('data-font', size);
        localStorage.setItem('pref-font', size);
        fontButtons.forEach(btn => {
            btn.setAttribute('aria-pressed', String(btn.dataset.setFont === size));
        });
    };

    const applyMotion = (reduced) => {
        root.setAttribute('data-reduced-motion', String(reduced));
        localStorage.setItem('pref-motion', String(reduced));
        if (motionBtn) {
            motionBtn.setAttribute('aria-pressed', String(reduced));
        }
    };

    // Sincronizar estado visual de los botones con las preferencias activas
    const savedTheme = localStorage.getItem('pref-theme') || 'dark';
    const savedFont = localStorage.getItem('pref-font') || 'normal';
    const systemReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const savedMotion = localStorage.getItem('pref-motion')
        ? localStorage.getItem('pref-motion') === 'true'
        : systemReduced;

    applyTheme(savedTheme);
    applyFont(savedFont);
    applyMotion(savedMotion);

    if (toggleBtn && panel) {
        toggleBtn.addEventListener('click', () => {
            const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
            toggleBtn.setAttribute('aria-expanded', String(!isOpen));
            panel.hidden = isOpen;
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closePanel(true);
            }
        });

        document.addEventListener('click', (event) => {
            if (header && !header.contains(event.target)) {
                closePanel(false);
            }
        });
    }

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
    });

    fontButtons.forEach(btn => {
        btn.addEventListener('click', () => applyFont(btn.dataset.setFont));
    });

    if (motionBtn) {
        motionBtn.addEventListener('click', () => {
            const current = motionBtn.getAttribute('aria-pressed') === 'true';
            applyMotion(!current);
        });
    }

    // 2. Formulario de contacto vía mailto: estructurado
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');

    if (form && status) {
        const setStatus = (message, type, mailtoHref = null) => {
            status.textContent = '';
            status.className = `form-status ${type}`;
            status.appendChild(document.createTextNode(message));

            if (mailtoHref) {
                const fallbackLink = document.createElement('a');
                fallbackLink.href = mailtoHref;
                fallbackLink.textContent = ' Abrir cliente de correo manualmente';
                fallbackLink.style.color = 'inherit';
                fallbackLink.style.textDecoration = 'underline';
                fallbackLink.style.marginLeft = '0.35rem';
                status.appendChild(fallbackLink);
            }
        };

        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            [nameInput, emailInput, messageInput].forEach(el => el.removeAttribute('aria-invalid'));

            if (!name) {
                nameInput.setAttribute('aria-invalid', 'true');
                setStatus('Ingresa tu nombre para continuar.', 'is-error');
                nameInput.focus();
                return;
            }

            if (!emailRegex.test(email)) {
                emailInput.setAttribute('aria-invalid', 'true');
                setStatus('Ingresa un correo electrónico válido.', 'is-error');
                emailInput.focus();
                return;
            }

            if (!message) {
                messageInput.setAttribute('aria-invalid', 'true');
                setStatus('Describe brevemente tu consulta.', 'is-error');
                messageInput.focus();
                return;
            }

            const subject = encodeURIComponent(`Consulta de proyecto — ${name}`);
            const body = encodeURIComponent(
                `Nombre: ${name}\nCorreo de contacto: ${email}\n\nContexto del proyecto:\n${message}`
            );
            const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

            setStatus('Abriendo tu cliente de correo con el mensaje preparado.', 'is-success', mailtoUrl);
            window.location.href = mailtoUrl;
        });
    }
});
document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('header');
    const nav = header && header.querySelector('nav');

    if (header && nav) {
        if (!nav.id) nav.id = 'navegacion-principal';

        nav.querySelectorAll('a.activo').forEach(function (link) {
            link.setAttribute('aria-current', 'page');
        });

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'menu-toggle';
        toggle.textContent = '☰';
        toggle.setAttribute('aria-label', 'Abrir menú de navegación');
        toggle.setAttribute('aria-controls', nav.id);
        toggle.setAttribute('aria-expanded', 'false');
        nav.parentNode.insertBefore(toggle, nav);

        function closeMenu() {
            header.classList.remove('menu-abierto');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Abrir menú de navegación');
        }

        toggle.addEventListener('click', function () {
            const isOpen = header.classList.toggle('menu-abierto');
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        });

        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') closeMenu();
        });
    }

    const whatsappLink = document.createElement('a');
    whatsappLink.className = 'boton-llamada-flotante';
    whatsappLink.href = 'https://wa.me/34624808250?text=Hola%2C%20os%20escribo%20desde%20vuestra%20web.';
    whatsappLink.setAttribute('aria-label', 'Escribir por WhatsApp a APA Salvando Huellas Madrid');
    whatsappLink.title = 'Escribir por WhatsApp';
    whatsappLink.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.94L2 22l5.22-1.37A9.9 9.9 0 1 0 12.04 2Zm0 17.98a8.04 8.04 0 0 1-4.1-1.12l-.3-.18-3.06.8.82-2.98-.2-.31a8.08 8.08 0 1 1 6.84 3.79Zm4.43-6.04c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.08 3.62.57.25 1.02.4 1.37.5.58.19 1.1.16 1.51.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>';
    document.body.appendChild(whatsappLink);

    const form = document.querySelector('[data-contact-form]');
    if (form) {
        const estado = document.getElementById('estadoFormulario');
        const parametros = new URLSearchParams(window.location.search);

        if (estado && parametros.get('enviado') === '1') {
            estado.textContent = 'Gracias, tu mensaje se ha enviado. La asociación se pondrá en contacto contigo.';
        }
    }
});

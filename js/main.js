(() => {
    const EMAIL = 'aperezbreton@gmail.com';

    // Menú móvil
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.getElementById('menu');
    const setMenu = (open) => {
        menu.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    };
    menuBtn.addEventListener('click', () => {
        const open = !menu.classList.contains('open');
        setMenu(open);
        // El menú está antes del botón en el DOM: se lleva el foco a su primer enlace
        if (open) menu.querySelector('a').focus();
    });
    menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
            setMenu(false);
            menuBtn.focus();
        }
    });

    // Carrusel: se duplica la lista para que el bucle sea continuo
    const track = document.querySelector('.track');
    [...track.children].forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.append(clone);
    });

    // Copiar correo
    const toast = document.getElementById('copy-toast');
    const toastText = toast.querySelector('span');
    let timer;
    const showToast = () => {
        // El texto se inserta en cada copia para que los lectores de pantalla lo anuncien
        const email = document.createElement('strong');
        email.textContent = EMAIL;
        toastText.replaceChildren('Correo copiado al portapapeles: ', email);
        toast.classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(() => {
            toast.classList.remove('show');
            timer = setTimeout(() => toastText.replaceChildren(), 300);
        }, 3500);
    };
    const copyFallback = () => {
        const area = document.createElement('textarea');
        area.value = EMAIL;
        area.style.cssText = 'position:fixed;left:-9999px';
        document.body.append(area);
        area.select();
        const copied = document.execCommand('copy');
        area.remove();
        if (copied) showToast();
        else window.location.href = `mailto:${EMAIL}`;
    };
    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            showToast();
        } catch {
            copyFallback();
        }
    };
    document.querySelectorAll('[data-copy-email]').forEach((btn) => btn.addEventListener('click', copyEmail));
})();

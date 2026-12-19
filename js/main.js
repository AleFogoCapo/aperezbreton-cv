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
    menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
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
    let timer;
    const showToast = () => {
        toast.classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(() => toast.classList.remove('show'), 3500);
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

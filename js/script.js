(function () {
    'use strict';

    const menu = document.getElementById('menu');
    const toggle = document.querySelector('.nav-toggle');
    const links = [...menu.querySelectorAll('a')];

    // Mobile menu
    function setMenu(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? 'Close' : 'Menu';
    }
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.addEventListener('click', (e) => {
        if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
            setMenu(false);
            toggle.focus();
        }
    });

    // Mark the section being read in the navigation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const link = links.find((a) => a.hash === '#' + entry.target.id);
            if (!link) return;
            if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }, { rootMargin: '-40% 0px -60% 0px' });
    document.querySelectorAll('main > section[id]').forEach((s) => observer.observe(s));

    // Copy email address
    const copy = document.querySelector('.copy');
    const label = copy.textContent;
    copy.setAttribute('aria-live', 'polite');
    copy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(copy.dataset.copy);
            copy.textContent = 'Copied';
        } catch {
            copy.textContent = 'Copy failed, see below';
        }
        setTimeout(() => { copy.textContent = label; }, 2000);
    });

    document.getElementById('year').textContent = new Date().getFullYear();
})();

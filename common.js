// Sticky header
(function () {
    const header = document.getElementById('header');
    if (!header) return;
    const onScroll = () => {
        if (window.scrollY > 20) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();

// Mobile menu
(function () {
    const openBtn = document.getElementById('navToggle');
    const closeBtn = document.getElementById('closeMenuBtn');
    const menu = document.getElementById('mobileMenu');
    if (!openBtn || !menu) return;

    function open() {
        menu.classList.add('open');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }
    function close() {
        menu.classList.remove('open');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
})();

// Reveal on scroll
(function () {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('active');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
})();

// Hero video: ensure autoplay resumes
(function () {
    const vid = document.querySelector('.hero-video-frame video');
    if (!vid) return;
    const tryPlay = () => { vid.play().catch(() => {}); };
    tryPlay();
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) tryPlay();
    });
})();

// Help tabs (settings-style)
(function () {
    const root = document.querySelector('.help-layout');
    if (!root) return;
    const buttons = [...root.querySelectorAll('.help-toc-item[data-panel]')];
    const panels = [...root.querySelectorAll('.help-panel[data-panel]')];
    if (!buttons.length || !panels.length) return;

    function activate(id, pushHash) {
        buttons.forEach(b => {
            const on = b.getAttribute('data-panel') === id;
            b.classList.toggle('active', on);
            b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(p => {
            p.classList.toggle('active', p.getAttribute('data-panel') === id);
        });
        if (pushHash) history.replaceState(null, '', '#' + id);
        // Always start the new tab from the top
        window.scrollTo({ top: 0, behavior: 'auto' });
        const main = document.querySelector('.page-content');
        if (main) main.scrollTop = 0;
    }

    buttons.forEach(b => {
        b.addEventListener('click', () => activate(b.getAttribute('data-panel'), true));
    });

    const fromHash = (location.hash || '').replace(/^#/, '');
    const exists = panels.some(p => p.getAttribute('data-panel') === fromHash);
    activate(exists ? fromHash : buttons[0].getAttribute('data-panel'), false);
})();

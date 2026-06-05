/* ============================================================
   main.js - Portfolio Site
   ============================================================ */

// 1. Skills progress bars - animate via IntersectionObserver
const skillBars = document.querySelectorAll('.skill-progress');

if (skillBars.length && 'IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const w   = bar.getAttribute('data-width');
                bar.style.setProperty('--target-width', w + '%');
                bar.classList.add('animate');
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });
    skillBars.forEach(bar => skillObserver.observe(bar));
}

// 2. Smooth scroll + close mobile menu on nav link click
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#lightbox-') || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            const toggle = document.getElementById('menu-toggle');
            if (toggle) toggle.checked = false;
        }
    });
});

// 3. Dynamic header shadow on scroll
const header = document.querySelector('.header');
if (header) {
    window.addEventListener('scroll', () => {
        header.style.boxShadow = window.scrollY > 50
            ? '0 2px 20px rgba(0,0,0,.18)'
            : '0 1px 3px rgba(0,0,0,.10)';
    }, { passive: true });
}

// 4. Active nav link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav a');

if (sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                });
            }
        });
    }, { threshold: 0.4, rootMargin: '-70px 0px 0px 0px' });
    sections.forEach(s => navObserver.observe(s));
}

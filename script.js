/* ============================================================
   REBEKKHA PORTFOLIO — script.js
   ============================================================ */

/* ── LOADER ── */
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (!loader) return;
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 750);
    }, 2000);
});

/* ── SMOOTH SCROLL ── */
function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/* ── NAVBAR SCROLL SHADOW ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
        navbar.style.boxShadow = '0 4px 40px rgba(0,0,0,0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }
}, { passive: true });

/* ── HAMBURGER MENU ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('open');
});

mobileMenu?.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ── ACTIVE NAV LINK (scroll spy) ── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    'active',
                    link.getAttribute('href') === '#' + entry.target.id
                );
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ── REVEAL ON SCROLL ── */
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── ANIMATE ARC PROGRESS CIRCLES ── */
const CIRCUMFERENCE = 2 * Math.PI * 38; // 238.76

function animateArcs(container) {
    container.querySelectorAll('.arc-fill').forEach(circle => {
        const pct = parseFloat(circle.getAttribute('data-pct')) || 0;
        const offset = CIRCUMFERENCE * (1 - pct / 100);
        circle.style.strokeDashoffset = offset;
    });
}

/* ── ANIMATE SKILL BARS ── */
function animateSkillBars(container) {
    container.querySelectorAll('.skill-fill').forEach(bar => {
        const w = bar.getAttribute('data-width');
        if (w) bar.style.width = w + '%';
    });
}

const aboutObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateArcs(entry.target);
            animateSkillBars(entry.target);
            aboutObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.25 });

const aboutSection = document.getElementById('about');
if (aboutSection) aboutObserver.observe(aboutSection);

/* ── TYPING EFFECT ── */
const textArray = ["Software Student", "UI/UX Enthusiast", "Front-end Developer"];
let textIndex = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
    const typingEl = document.getElementById("typing");
    if (!typingEl) return;

    const current = textArray[textIndex];
    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
    typingEl.innerHTML = current.substring(0, charIndex) + '<span class="cursor">&nbsp;</span>';

    let speed = isDeleting ? 40 : 90;
    if (!isDeleting && charIndex === current.length) {
        speed = 2000; isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        speed = 500;
    }
    setTimeout(typeEffect, speed);
}
document.addEventListener("DOMContentLoaded", () => setTimeout(typeEffect, 2200));

/* ── THEME TOGGLE ── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

const sunSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const moonSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (themeIcon) themeIcon.innerHTML = theme === 'dark' ? sunSvg : moonSvg;
    localStorage.setItem('theme', theme);
}

themeToggle?.addEventListener('click', () => {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

setTheme(localStorage.getItem('theme') || 'dark');

/* ── STAGGER REVEAL DELAYS ── */
document.querySelectorAll('.hero-content .reveal').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.12) + 's';
});

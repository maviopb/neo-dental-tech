
// ========================================
// THEO VALEN — HERO EXPERIENCE
// ========================================

const hero = document.querySelector('.hero');
const doctor = document.querySelector('.doctor-image');
const visual = document.querySelector('.hero-visual');

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

// ========================================
// PARALLAX DO PROFISSIONAL
// ========================================

let targetX = 0;
let targetY = 0;

let currentX = 0;
let currentY = 0;

if (!reducedMotion) {

    hero.addEventListener('pointermove', (event) => {

        if (event.pointerType === 'touch') return;

        const rect = hero.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        targetX = (x - 0.5) * 35;
        targetY = (y - 0.5) * 20;

    });

    hero.addEventListener('pointerleave', () => {

        targetX = 0;
        targetY = 0;

    });

    function animateDoctor() {

        currentX += (targetX - currentX) * 0.055;
        currentY += (targetY - currentY) * 0.055;

        doctor.style.transform = `
            translate3d(
                ${currentX}px,
                ${currentY}px,
                0
            )
        `;

        requestAnimationFrame(animateDoctor);

    }

    animateDoctor();

}

// ========================================
// PARTÍCULAS DIGITAIS
// ========================================

const canvas = document.querySelector('#particles');
const ctx = canvas.getContext('2d');

let width;
let height;
let particles = [];

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = hero.clientWidth;
    height = hero.clientHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();

}

class Particle {

    constructor() {

        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.size = Math.random() * 1.5 + 0.4;

        this.speedX = (Math.random() - 0.5) * 0.25;
        this.speedY = (Math.random() - 0.5) * 0.25;

        this.opacity = Math.random() * 0.5 + 0.1;

    }

    update() {

        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;

        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;

    }

    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(0, 200, 255, ${this.opacity})`;

        ctx.fill();

    }

}

function createParticles() {

    particles = [];

    const quantity = width < 768 ? 35 : 90;

    for (let i = 0; i < quantity; i++) {

        particles.push(new Particle());

    }

}

function animateParticles() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {

        if (!reducedMotion) {
            particle.update();
        }

        particle.draw();

    });

    if (!reducedMotion) {
        requestAnimationFrame(animateParticles);
    }

}

resizeCanvas();
animateParticles();

const observer = new ResizeObserver(() => {

    resizeCanvas();

    if (reducedMotion) {
        animateParticles();
    }

});

observer.observe(hero);

// ========================================
// MENU MOBILE
// ========================================

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

function closeMenu() {

    navigation.classList.remove('active');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');

}

menuToggle.addEventListener('click', () => {

    const isOpen = navigation.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', String(isOpen));

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu' : 'Abrir menu'
    );

});

document.querySelectorAll('.navigation a').forEach(link => {

    link.addEventListener('click', closeMenu);

});

document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {
        closeMenu();
    }

});

// ========================================
// LINKS DOS BLOCOS AINDA NÃO CRIADOS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', event => {

        const target = document.getElementById(
            link.getAttribute('href').slice(1)
        );

        if (!target) {
            event.preventDefault();
        }

    });

});

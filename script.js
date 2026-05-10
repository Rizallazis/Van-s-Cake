// Particle System
function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size
        const size = Math.random() * 10 + 5 + 'px';
        particle.style.width = size;
        particle.style.height = size;
        
        // Random position
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        
        // Random animation duration
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(particle);
    }
}

// Background Circles
function createBgCircles() {
    const circle1 = document.createElement('div');
    circle1.className = 'bg-circle bg-circle-1';
    const circle2 = document.createElement('div');
    circle2.className = 'bg-circle bg-circle-2';
    
    document.body.appendChild(circle1);
    document.body.appendChild(circle2);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = '#ffffff';
        nav.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
        nav.style.top = '10px';
    } else {
        nav.style.backgroundColor = '#ffffff';
        nav.style.boxShadow = 'var(--shadow)';
        nav.style.top = '20px';
    }
});

// Advanced Reveal Animations with Intersection Observer
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // If it's a gallery item, use its specific reveal class
            if (entry.target.classList.contains('gallery-item')) {
                entry.target.classList.add('reveal');
            }
        }
    });
}, observerOptions);

// Initialize reveal elements
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    createBgCircles();
    
    const elementsToReveal = document.querySelectorAll('.about-container, .gallery-item, .menu-card, .order-container, .section-title');
    
    elementsToReveal.forEach((el, index) => {
        el.classList.add('reveal');
        // Add staggering effect
        if (el.classList.contains('gallery-item') || el.classList.contains('menu-card')) {
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        }
        revealObserver.observe(el);
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Hero Parallax Effect
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scroll = window.pageYOffset;
    if (hero) {
        hero.style.backgroundPositionY = `${scroll * 0.5}px`;
    }
});

// Slideshow Logic for About Section
const aboutImages = document.querySelectorAll('.about-image img');
let currentImageIndex = 0;

function rotateAboutImages() {
    aboutImages[currentImageIndex].classList.remove('active');
    currentImageIndex = (currentImageIndex + 1) % aboutImages.length;
    aboutImages[currentImageIndex].classList.add('active');
}

if (aboutImages.length > 0) {
    setInterval(rotateAboutImages, 4000); // Change image every 4 seconds
}

// Button click feedback
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousedown', () => {
        btn.style.transform = 'scale(0.95)';
    });
    btn.addEventListener('mouseup', () => {
        btn.style.transform = 'translateY(-3px)';
    });
});

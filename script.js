// script.js - External JavaScript for Gift Shop Website

// Hamburger Menu Toggle Function
function toggleMenu() {
    const navLinks = document.querySelector(".nav-links");
    const hamburger = document.querySelector(".hamburger-menu");
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.project-card, .skill-card, .about, .contact');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Add loading class to body
    document.body.classList.add('loaded');
});

// Keyboard Navigation for Hamburger Menu
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const navLinks = document.querySelector(".nav-links");
        const hamburger = document.querySelector(".hamburger-menu");
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// Prevent scroll when mobile menu is open
function preventScroll(e) {
    e.preventDefault();
}

document.querySelector('.hamburger-menu').addEventListener('click', function() {
    const navLinks = document.querySelector(".nav-links");
    if (navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
        document.addEventListener('touchmove', preventScroll, { passive: false });
    } else {
        document.body.style.overflow = '';
        document.removeEventListener('touchmove', preventScroll);
    }
});
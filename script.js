// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth scroll offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const position = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: position, behavior: 'smooth' });
        }
    });
});

// Contact form handler
function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.6';
    
    setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        btn.style.background = 'transparent';
        btn.style.border = '1px solid var(--accent)';
        btn.style.color = 'var(--accent)';
        
        setTimeout(() => {
            form.reset();
            btn.textContent = originalText;
            btn.style.opacity = '1';
            btn.style.background = '';
            btn.style.border = '';
            btn.style.color = '';
        }, 2500);
    }, 800);
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger animations for sibling elements
            const siblings = entry.target.parentElement.querySelectorAll('.animate-in');
            const idx = Array.from(siblings).indexOf(entry.target);
            
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, idx * 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation classes to elements
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.service-card, .why-card, .banner-stat, .contact-item, .about-text p, .section-label, .section-title, .section-subtitle'
    );
    
    animateElements.forEach(el => {
        el.classList.add('animate-in');
        observer.observe(el);
    });
});

// Navbar blur effect on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        navbar.style.borderBottomColor = 'rgba(255,255,255,0.08)';
    } else {
        navbar.style.borderBottomColor = 'rgba(255,255,255,0.04)';
    }
    
    lastScroll = scrollY;
});

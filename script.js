// ===== FLOWER LINK - JavaScript =====

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbarScroll();
    initBackToTop();
    initSmoothScroll();
    initAnimations();
});

// ===== Navbar Scroll Effect =====
function initNavbarScroll() {
    const navbar = document.querySelector('.main-nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== Back to Top Button =====
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ===== Scroll Animations =====
function initAnimations() {
    const animatedElements = document.querySelectorAll('.product-card, .category-card, .feature-card, .occasion-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== Product Quick View (Placeholder) =====
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const icon = this.querySelector('i');
        
        if (icon.classList.contains('bi-heart')) {
            icon.classList.toggle('bi-heart-fill');
            this.style.background = icon.classList.contains('bi-heart-fill') ? '#e74c3c' : '#fff';
            this.style.color = icon.classList.contains('bi-heart-fill') ? '#fff' : '#333';
        }
        
        if (icon.classList.contains('bi-cart-plus')) {
            // Add to cart animation
            this.innerHTML = '<i class="bi bi-check"></i>';
            this.style.background = '#27ae60';
            this.style.color = '#fff';
            
            setTimeout(() => {
                this.innerHTML = '<i class="bi bi-cart-plus"></i>';
                this.style.background = '#fff';
                this.style.color = '#333';
            }, 1500);
        }
    });
});

// ===== Newsletter Form =====
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const input = this.querySelector('input[type="email"]');
        const btn = this.querySelector('button');
        
        if (input.value) {
            btn.innerHTML = 'Subscribed! <i class="bi bi-check"></i>';
            btn.disabled = true;
            input.disabled = true;
            
            setTimeout(() => {
                input.value = '';
                input.disabled = false;
                btn.disabled = false;
                btn.innerHTML = 'Subscribe <i class="bi bi-send"></i>';
            }, 3000);
        }
    });
}

// ===== Carousel Auto-pause on Hover =====
const heroCarousel = document.getElementById('heroCarousel');
if (heroCarousel) {
    heroCarousel.addEventListener('mouseenter', function() {
        const carousel = bootstrap.Carousel.getInstance(heroCarousel);
        if (carousel) carousel.pause();
    });
    
    heroCarousel.addEventListener('mouseleave', function() {
        const carousel = bootstrap.Carousel.getInstance(heroCarousel);
        if (carousel) carousel.cycle();
    });
}

console.log('🌸 Flower Link - Website Loaded Successfully!');

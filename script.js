// ===== FLOWER LINK - Modern Editorial Redesign (GSAP) =====

document.addEventListener('DOMContentLoaded', function() {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize all components
    initNavbarScroll();
    initBackToTop();
    initSmoothScroll();

    // Modern GSAP Animations
    initHeroAnimations();
    initScrollReveal();
    initMagneticButtons();

    // Legacy Functionality
    initProductQuickView();
    initNewsletter();
});

// ===== 1. Hero Animations (Z-Axis) =====
function initHeroAnimations() {
    const timeline = gsap.timeline();

    // 1. Fade in Background Title
    timeline.from(".z-hero-bg-title", {
        opacity: 0,
        scale: 0.8,
        duration: 1.5,
        ease: "power3.out"
    });

    // 2. Float Up Bouquet (Asset)
    timeline.from(".z-hero-bouquet", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out"
    }, "-=1.0"); // Overlap with title

    // 3. Stagger in Floating Cards
    timeline.from(".z-floating-card", {
        y: 30,
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)"
    }, "-=0.5");

    // 4. Draw SVG Lines (Connector)
    // Note: Simple fade for now, drawSVG requires paid plugin usually
    timeline.from(".z-hero-connector", {
        opacity: 0,
        duration: 1,
        ease: "power2.in"
    }, "-=0.5");

    // Parallax Effect on Scroll for Background Title
    gsap.to(".z-hero-bg-title", {
        scrollTrigger: {
            trigger: ".z-hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 100, // Move down slower than scroll
        opacity: 0
    });
}

// ===== 2. Scroll Reveal (Staggered Fade) =====
function initScrollReveal() {
    // Categories (Bento)
    ScrollTrigger.batch(".arch-card", {
        start: "top 85%",
        onEnter: batch => gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
            overwrite: true
        })
    });

    // Products
    ScrollTrigger.batch(".product-card", {
        start: "top 85%",
        onEnter: batch => gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
            overwrite: true
        })
    });
    
    // Set initial state for batch elements to invisible
    gsap.set(".arch-card, .product-card", { opacity: 0, y: 50 });
}

// ===== 3. Magnetic Hover Effect =====
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic-btn');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Pull button towards cursor
            gsap.to(btn, {
                duration: 0.3,
                x: x * 0.3, // Magnetic strength
                y: y * 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                duration: 0.5,
                x: 0,
                y: 0,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
}

// ===== Standard Navbar Scroll Effect =====
function initNavbarScroll() {
    const navbar = document.querySelector('.main-nav') || document.querySelector('.navbar-new');
    if (!navbar) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-sm');
        } else {
            navbar.classList.remove('shadow-sm');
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
            if (href !== '#' && href.startsWith('#')) {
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

// ===== Product Quick View / Interactivity =====
function initProductQuickView() {
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const icon = this.querySelector('i');

            if (icon && icon.classList.contains('bi-heart')) {
                icon.classList.toggle('bi-heart-fill');
                icon.classList.toggle('bi-heart');

                // Color change animation
                if (icon.classList.contains('bi-heart-fill')) {
                    gsap.to(this, { color: '#e53935', scale: 1.1, duration: 0.2, yoyo: true, repeat: 1 });
                } else {
                    gsap.to(this, { color: '', scale: 1, duration: 0.2 });
                }
            }
        });
    });
}

// ===== Newsletter Form =====
function initNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input[type="email"]');
            const btn = this.querySelector('button');
            
            if (input.value) {
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Subscribed! <i class="bi bi-check"></i>';
                btn.disabled = true;

                gsap.fromTo(btn, { scale: 1 }, { scale: 1.05, duration: 0.1, yoyo: true, repeat: 1 });

                setTimeout(() => {
                    input.value = '';
                    input.disabled = false;
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                }, 3000);
            }
        });
    }
}

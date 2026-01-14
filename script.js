// ===== FLOWER LINK - JavaScript =====

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbarScroll();
    initBackToTop();
    initSmoothScroll();

    // Initialize Responsive Carousels
    initResponsiveCarousels();

    // Defer animations slightly to ensure DOM is ready
    setTimeout(initAnimations, 100);
});

// ===== Navbar Scroll Effect =====
function initNavbarScroll() {
    const navbar = document.querySelector('.main-nav');
    if (!navbar) return;
    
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
    if (!backToTopBtn) return;
    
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

// ===== Responsive Multi-Item Carousel Logic =====
function initResponsiveCarousels() {
    // 1. Categories Carousel
    setupCarousel('categories-source', 'categoryCarousel', {
        0: 1,       // 1 item on mobile
        576: 2,     // 2 items on small tablets
        992: 4      // 4 items on desktop
    });

    // 2. Featured Products Carousel
    setupCarousel('featured-products-source', 'featuredProductCarousel', {
        0: 1,
        576: 2,
        992: 4
    });

    // 3. Instagram Carousel
    setupCarousel('instagram-source', 'instagramCarousel', {
        0: 2,       // 2 items on mobile
        576: 3,     // 3 items on tablet
        992: 6      // 6 items on desktop
    });
}

function setupCarousel(sourceId, targetId, breakpoints) {
    const sourceContainer = document.getElementById(sourceId);
    const targetCarousel = document.getElementById(targetId);

    if (!sourceContainer || !targetCarousel) return;

    const carouselInner = targetCarousel.querySelector('.carousel-inner');
    const sourceItems = Array.from(sourceContainer.children);
    let carouselInstance = null;

    // Function to build slides based on current width
    function buildSlides() {
        // 1. Dispose of existing instance if present to avoid state conflicts
        // Try to get from DOM or local variable
        const existingInstance = bootstrap.Carousel.getInstance(targetCarousel);
        if (existingInstance) {
            existingInstance.dispose();
        } else if (carouselInstance) {
            carouselInstance.dispose();
        }

        const width = window.innerWidth;
        let itemsPerSlide = 1;

        // Determine items per slide based on breakpoints
        const sortedBreakpoints = Object.keys(breakpoints).map(Number).sort((a, b) => a - b);
        for (let bp of sortedBreakpoints) {
            if (width >= bp) {
                itemsPerSlide = breakpoints[bp];
            }
        }

        // Chunk items
        const chunks = [];
        for (let i = 0; i < sourceItems.length; i += itemsPerSlide) {
            chunks.push(sourceItems.slice(i, i + itemsPerSlide));
        }

        // Clear current inner HTML
        carouselInner.innerHTML = '';

        // Build new carousel items
        chunks.forEach((chunk, index) => {
            const carouselItem = document.createElement('div');
            carouselItem.className = `carousel-item ${index === 0 ? 'active' : ''}`;

            const row = document.createElement('div');
            row.className = 'row g-4 justify-content-center';

            chunk.forEach(item => {
                const clonedItem = item.cloneNode(true);
                row.appendChild(clonedItem);
            });

            carouselItem.appendChild(row);
            carouselInner.appendChild(carouselItem);
        });

        // Force opacity 1 for the new items so they are visible
        targetCarousel.querySelectorAll('.product-card, .category-card, .instagram-item').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });

        // 2. Re-initialize Bootstrap Carousel
        // We explicitly start it to ensure it runs even if DOM was empty initially
        carouselInstance = new bootstrap.Carousel(targetCarousel, {
            interval: 5000,
            ride: 'carousel',
            pause: 'hover'
        });

        // Ensure it starts cycling
        carouselInstance.cycle();
    }

    // Initial Build
    buildSlides();

    // Re-build on Resize (Debounced)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            buildSlides();
        }, 250);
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
        // Only hide if not already visible (e.g. from carousel init)
        if (el.style.opacity !== '1') {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        }
    });
}

// ===== Product Quick View (Placeholder) =====
// Note: We need to use event delegation because carousel items are dynamic
document.addEventListener('click', function(e) {
    if (e.target.closest('.action-btn')) {
        const btn = e.target.closest('.action-btn');
        e.preventDefault();
        const icon = btn.querySelector('i');
        
        if (icon && icon.classList.contains('bi-heart')) {
            icon.classList.toggle('bi-heart-fill');
            btn.style.background = icon.classList.contains('bi-heart-fill') ? '#e74c3c' : '#fff';
            btn.style.color = icon.classList.contains('bi-heart-fill') ? '#fff' : '#333';
        }
        
        if (icon && icon.classList.contains('bi-cart-plus')) {
            // Add to cart animation
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="bi bi-check"></i>';
            btn.style.background = '#27ae60';
            btn.style.color = '#fff';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="bi bi-cart-plus"></i>';
                btn.style.background = '#fff';
                btn.style.color = '#333';
            }, 1500);
        }
    }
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

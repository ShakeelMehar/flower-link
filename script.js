// ===== FLOWER LINK - Modern Editorial Redesign (GSAP) =====

// --- Mock Product Database ---
const productsData = [
    {
        id: 1,
        name: "Enchanted Rose Royal",
        category: "love",
        price: 79.99,
        image: "images/hero_bouquet_1_1768235008219.png",
        hoverImage: "images/hero_bouquet_2_1768235027496.png",
        rating: 5,
        reviews: 45,
        isFeatured: true,
        isNew: false,
        date: "2023-12-01"
    },
    {
        id: 2,
        name: "Valentine Red Roses",
        category: "love",
        price: 89.99,
        image: "images/product_roses_1768235062212.png",
        hoverImage: "images/hero_roses.png",
        rating: 4.5,
        reviews: 32,
        isFeatured: true,
        isNew: true,
        date: "2024-01-15"
    },
    {
        id: 3,
        name: "Spring Tulip Mix",
        category: "birthday",
        price: 39.99,
        oldPrice: 49.99,
        image: "images/product_tulips_1768235093424.png",
        hoverImage: "images/product_mixed_1768235208600.png",
        rating: 4,
        reviews: 28,
        isFeatured: false,
        isNew: false,
        date: "2023-10-01"
    },
    {
        id: 4,
        name: "White Lily Elegance",
        category: "sympathy",
        price: 59.99,
        image: "images/product_lilies_1768235077788.png",
        hoverImage: "images/hero_lilies.png",
        rating: 5,
        reviews: 18,
        isFeatured: false,
        isNew: false,
        date: "2023-11-20"
    },
    {
        id: 5,
        name: "Purple Phalaenopsis",
        category: "plants",
        price: 69.99,
        image: "images/product_orchid_1768235192689.png",
        hoverImage: "images/hero_theme_2.png",
        rating: 5,
        reviews: 50,
        isFeatured: false,
        isNew: false,
        date: "2023-09-10"
    },
    {
        id: 6,
        name: "Garden Mixed Bouquet",
        category: "birthday",
        price: 54.99,
        image: "images/product_mixed_1768235208600.png",
        hoverImage: "images/hero_bouquet_3_1768235044610.png",
        rating: 4.5,
        reviews: 22,
        isFeatured: false,
        isNew: true,
        date: "2024-01-10"
    },
    {
        id: 7,
        name: "Sunflower Delight",
        category: "birthday",
        price: 44.99,
        image: "images/hero_bouquet_3_1768235044610.png",
        hoverImage: "images/hero_sunflower.png",
        rating: 4,
        reviews: 15,
        isFeatured: false,
        isNew: false,
        date: "2023-08-15"
    },
    {
        id: 8,
        name: "Bridal Peony Dreams",
        category: "wedding",
        price: 129.99,
        image: "images/hero_bouquet_2_1768235027496.png",
        hoverImage: "images/category_wedding_1768235135743.png",
        rating: 5,
        reviews: 12,
        isFeatured: true,
        isNew: false,
        date: "2023-12-05"
    },
    {
        id: 9,
        name: "Classic Chocolate Box",
        category: "chocolates",
        price: 24.99,
        image: "images/hero_theme_3.png", // Placeholder
        hoverImage: "images/hero_theme_3.png",
        rating: 4.8,
        reviews: 60,
        isFeatured: false,
        isNew: false,
        date: "2023-11-01"
    },
    {
        id: 10,
        name: "Sympathy White Spray",
        category: "sympathy",
        price: 85.00,
        image: "images/category_sympathy_1768235177471.png",
        hoverImage: "images/product_lilies_1768235077788.png",
        rating: 5,
        reviews: 8,
        isFeatured: false,
        isNew: false,
        date: "2023-10-10"
    },
    {
        id: 11,
        name: "Anniversary Rose Heart",
        category: "love",
        price: 99.99,
        image: "images/category_anniversary_1768235160570.png",
        hoverImage: "images/product_roses_1768235062212.png",
        rating: 5,
        reviews: 40,
        isFeatured: true,
        isNew: false,
        date: "2023-09-20"
    },
     {
        id: 12,
        name: "Birthday Party Balloons",
        category: "birthday",
        price: 19.99,
        image: "images/category_birthday_1768235120912.png",
        hoverImage: "images/category_birthday_1768235120912.png",
        rating: 4.2,
        reviews: 25,
        isFeatured: false,
        isNew: false,
        date: "2023-12-25"
    }
];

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

    // Shop Page Initialization
    if (document.querySelector('.shop-content')) {
        initShopPage();
    }
});

// ===== 1. Hero Animations (Z-Axis) =====
function initHeroAnimations() {
    if (!document.querySelector('.z-hero-section')) return;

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
    timeline.from(".z-hero-connector", {
        opacity: 0,
        duration: 1,
        ease: "power2.in"
    }, "-=0.5");

    // Parallax Effect on Scroll
    gsap.to(".z-hero-bg-title", {
        scrollTrigger: {
            trigger: ".z-hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 100,
        opacity: 0
    });
}

// ===== 2. Scroll Reveal (Staggered Fade) =====
function initScrollReveal() {
    // Categories (Bento)
    if (document.querySelector('.arch-card')) {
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
        gsap.set(".arch-card", { opacity: 0, y: 50 });
    }

    // Products (Home Page)
    if (document.querySelector('.featured-products .product-card')) {
        ScrollTrigger.batch(".featured-products .product-card", {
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
        gsap.set(".featured-products .product-card", { opacity: 0, y: 50 });
    }
}

// ===== 3. Magnetic Hover Effect =====
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic-btn');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                duration: 0.3,
                x: x * 0.3,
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

// ===== Navbar Scroll =====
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

// ===== Back to Top =====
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
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}

// ===== Product Interactivity =====
function initProductQuickView() {
    document.addEventListener('click', function(e) {
        if (e.target.closest('.action-btn')) {
            const btn = e.target.closest('.action-btn');
            const icon = btn.querySelector('i');

            if (icon && icon.classList.contains('bi-heart')) {
                e.preventDefault();
                icon.classList.toggle('bi-heart-fill');
                icon.classList.toggle('bi-heart');

                if (icon.classList.contains('bi-heart-fill')) {
                    gsap.to(btn, { color: '#e53935', scale: 1.1, duration: 0.2, yoyo: true, repeat: 1 });
                } else {
                    gsap.to(btn, { color: '', scale: 1, duration: 0.2 });
                }
            }
        }
    });
}

// ===== Newsletter =====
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

// ==========================================
// ===== SHOP PAGE LOGIC (New Addition) =====
// ==========================================

function initShopPage() {
    // 1. Parse URL Parameters
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get('category');
    const viewParam = params.get('view');
    const searchParam = params.get('search');

    // 2. Set Initial Filters based on URL
    if (viewParam === 'featured') {
        document.getElementById('shopTitle').textContent = 'Featured Collection';
        document.getElementById('sortSelect').value = 'featured';
    } else if (categoryParam) {
        // Uncheck 'all', check specific category
        document.getElementById('cat-all').checked = false;
        const catCheckbox = document.getElementById(`cat-${categoryParam}`);
        if (catCheckbox) {
            catCheckbox.checked = true;
            document.getElementById('shopTitle').textContent = categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1);
        }
    } else if (searchParam) {
        document.getElementById('sidebarSearch').value = searchParam;
        document.getElementById('shopTitle').textContent = `Search: "${searchParam}"`;
    }

    // 3. Render Initial Products
    filterAndRenderProducts();

    // 4. Attach Event Listeners

    // Search
    document.getElementById('sidebarSearch').addEventListener('input', debounce(filterAndRenderProducts, 300));

    // Categories (Checkboxes)
    const catCheckboxes = document.querySelectorAll('.filter-checkbox');
    catCheckboxes.forEach(cb => {
        cb.addEventListener('change', function() {
            // If 'All' is clicked, uncheck others. If others clicked, uncheck 'All'
            if (this.value === 'all' && this.checked) {
                catCheckboxes.forEach(c => { if(c !== this) c.checked = false; });
            } else if (this.checked) {
                document.getElementById('cat-all').checked = false;
            }
            // If nothing checked, check 'All'
            const anyChecked = Array.from(catCheckboxes).some(c => c.checked);
            if (!anyChecked) document.getElementById('cat-all').checked = true;

            filterAndRenderProducts();
        });
    });

    // Price Range
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    priceRange.addEventListener('input', function() {
        priceValue.textContent = `BD ${this.value}`;
        filterAndRenderProducts();
    });

    // Sort
    document.getElementById('sortSelect').addEventListener('change', filterAndRenderProducts);

    // Reset Button
    document.getElementById('resetFiltersBtn').addEventListener('click', function() {
        document.getElementById('sidebarSearch').value = '';
        document.getElementById('cat-all').checked = true;
        catCheckboxes.forEach(c => { if(c.value !== 'all') c.checked = false; });
        priceRange.value = 500;
        priceValue.textContent = 'BD 500';
        document.getElementById('sortSelect').value = 'featured'; // Default
        filterAndRenderProducts();
    });
}

function filterAndRenderProducts() {
    const searchTerm = document.getElementById('sidebarSearch').value.toLowerCase();
    const maxPrice = parseInt(document.getElementById('priceRange').value);
    const sortValue = document.getElementById('sortSelect').value;

    // Get checked categories
    const checkedCats = Array.from(document.querySelectorAll('.filter-checkbox:checked')).map(cb => cb.value);
    const isAllCats = checkedCats.includes('all');

    // --- FILTER ---
    let filtered = productsData.filter(product => {
        // Search
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                              product.category.toLowerCase().includes(searchTerm);
        // Category
        const matchesCategory = isAllCats || checkedCats.includes(product.category);
        // Price
        const matchesPrice = product.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesPrice;
    });

    // --- SORT ---
    if (sortValue === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'newest') {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortValue === 'featured') {
        // Featured first, then by ID
        filtered.sort((a, b) => (b.isFeatured === a.isFeatured) ? 0 : b.isFeatured ? 1 : -1);
    }

    // --- RENDER ---
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');
    const countSpan = document.getElementById('productCount');

    grid.innerHTML = '';
    countSpan.textContent = filtered.length;

    if (filtered.length === 0) {
        emptyState.classList.remove('d-none');
    } else {
        emptyState.classList.add('d-none');

        filtered.forEach(product => {
            const isSale = product.oldPrice ? true : false;
            const badge = product.isNew ? '<div class="product-badge new">New</div>' :
                          (product.isFeatured ? '<div class="product-badge">Featured</div>' :
                          (isSale ? '<div class="product-badge sale">Sale</div>' : ''));

            const priceHtml = isSale ?
                `<span class="old-price">BD ${product.oldPrice}</span> BD ${product.price}` :
                `BD ${product.price}`;

            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6';
            col.innerHTML = `
                <div class="product-card h-100">
                    ${badge}
                    <div class="product-image">
                        <a href="product-detail.html?id=${product.id}">
                            <img src="${product.image}" class="img-default" alt="${product.name}">
                            <img src="${product.hoverImage}" class="img-hover" alt="${product.name} Hover">
                        </a>
                        <div class="product-actions">
                            <button class="action-btn magnetic-btn"><i class="bi bi-heart"></i></button>
                            <button class="action-btn magnetic-btn"><i class="bi bi-cart-plus"></i></button>
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h5 class="product-name">
                            <a href="product-detail.html?id=${product.id}" class="text-decoration-none text-dark">${product.name}</a>
                        </h5>
                        <p class="product-price">${priceHtml}</p>
                    </div>
                </div>
            `;
            grid.appendChild(col);
        });

        // Trigger GSAP animation for new items
        gsap.from("#productsGrid .product-card", {
            y: 30,
            opacity: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "all"
        });
    }
}

// Utility: Debounce
function debounce(func, wait) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

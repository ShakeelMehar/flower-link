document.addEventListener('DOMContentLoaded', () => {
    // Hero Slider & Blooming Effect Logic
    const sliderContainer = document.querySelector('#hero-slider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Array of images for the slider
    // In a real scenario, this first one might be a sequence of images or a gif
    const slidesData = [
        {
            type: 'image',
            src: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            alt: 'Blooming Flower'
        },
        {
            type: 'image',
            src: 'https://images.unsplash.com/photo-1507290439931-a861b5a38200?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            alt: 'Pink Rose'
        },
        {
            type: 'image',
            src: 'https://images.unsplash.com/photo-1490750967868-69c2f016be99?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            alt: 'Spring Bouquet'
        }
    ];

    let currentSlideIndex = 0;

    // Initialize Slider
    function initSlider() {
        sliderContainer.innerHTML = ''; // Clear existing content

        slidesData.forEach((slide, index) => {
            const slideElement = document.createElement('div');
            slideElement.classList.add('slide');
            if (index === 0) slideElement.classList.add('active-slide');

            // For the first slide, we can simulate the "blooming" effect
            // by adding a specific class or using a GIF if we had one.
            // Here we simply load the image.

            const img = document.createElement('img');
            img.src = slide.src;
            img.alt = slide.alt;

            // "Blooming" simulation on load for the first image
            if (index === 0) {
                img.style.transform = 'scale(0.8)';
                img.style.opacity = '0';
                img.style.transition = 'all 1.5s ease-out';

                setTimeout(() => {
                    img.style.transform = 'scale(1)';
                    img.style.opacity = '1';
                }, 100);
            }

            slideElement.appendChild(img);
            sliderContainer.appendChild(slideElement);
        });
    }

    function showSlide(index) {
        const slides = document.querySelectorAll('.slide');

        // Wrap around
        if (index >= slides.length) currentSlideIndex = 0;
        else if (index < 0) currentSlideIndex = slides.length - 1;
        else currentSlideIndex = index;

        slides.forEach((slide, i) => {
            if (i === currentSlideIndex) {
                slide.classList.add('active-slide');
            } else {
                slide.classList.remove('active-slide');
            }
        });
    }

    // Event Listeners
    nextBtn.addEventListener('click', () => {
        showSlide(currentSlideIndex + 1);
    });

    prevBtn.addEventListener('click', () => {
        showSlide(currentSlideIndex - 1);
    });

    // Mobile Menu Toggle
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });

    // Run initialization
    initSlider();
});

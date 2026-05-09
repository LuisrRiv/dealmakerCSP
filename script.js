// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = navToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
});
// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const icon = navToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-xmark');
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== SCROLL ANIMATIONS (IntersectionObserver) =====
const animateElements = document.querySelectorAll(
    '.advantage-card, .requisito-card, .diferenciador-card, .cotizacion-wrapper, .section-header, .cta-content, .blog-card'
);
animateElements.forEach(el => el.classList.add('animate-in'));
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), index * 80);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
animateElements.forEach(el => observer.observe(el));

// ===== FORM HANDLING =====
const form = document.getElementById('cotizacionForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nombre = document.getElementById('formNombre').value.trim();
    const telefono = document.getElementById('formTelefono').value.trim();
    const edad = document.getElementById('formEdad').value;
    const pension = document.getElementById('formPension').value.trim();
    const tipo = document.getElementById('formTipo').value;

    if (!nombre || !telefono || !edad || !pension || !tipo) {
        alert('Por favor, completa todos los campos.');
        return;
    }
    if (telefono.replace(/\D/g, '').length < 10) {
        alert('Por favor, ingresa un número de teléfono válido de 10 dígitos.');
        return;
    }

    // Simulate submission
    const submitBtn = document.getElementById('formSubmit');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

    setTimeout(() => {
        form.style.display = 'none';
        formSuccess.style.display = 'block';
        formSuccess.querySelector('.success-icon i').style.animation = 'scaleIn .5s ease';
    }, 1500);
});

// ===== PHONE INPUT FORMATTING =====
const phoneInput = document.getElementById('formTelefono');
phoneInput.addEventListener('input', function () {
    let val = this.value.replace(/\D/g, '').slice(0, 10);
    if (val.length > 6) val = val.slice(0, 2) + ' ' + val.slice(2, 6) + ' ' + val.slice(6);
    else if (val.length > 2) val = val.slice(0, 2) + ' ' + val.slice(2);
    this.value = val;
});

// ===== PENSION INPUT FORMATTING =====
const pensionInput = document.getElementById('formPension');
pensionInput.addEventListener('input', function () {
    let val = this.value.replace(/[^0-9]/g, '');
    if (val) {
        val = '$' + parseInt(val).toLocaleString('es-MX');
    }
    this.value = val;
});

// ===== TESTIMONIALS CAROUSEL =====
(function () {
    const carousel = document.getElementById('testimonialsCarousel');
    const track = document.getElementById('testimonialsTrack');
    const cards = track.querySelectorAll('.testimonial-card');
    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    let currentIndex = 0;
    let autoplayInterval;
    const GAP = 28;

    function getVisibleCards() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    }

    function recalcCardWidths() {
        const containerW = carousel.offsetWidth;
        const visible = getVisibleCards();
        const cardW = (containerW - GAP * (visible - 1)) / visible;
        carousel.style.setProperty('--card-w', cardW + 'px');
    }

    function getTotalPages() {
        return Math.ceil(cards.length / getVisibleCards());
    }

    function buildDots() {
        dotsContainer.innerHTML = '';
        const pages = getTotalPages();
        for (let i = 0; i < pages; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === currentIndex) dot.classList.add('active');
            dot.setAttribute('aria-label', `Ir a página ${i + 1}`);
            dot.addEventListener('click', () => goToPage(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function goToPage(index) {
        const pages = getTotalPages();
        currentIndex = Math.max(0, Math.min(index, pages - 1));
        const containerW = carousel.offsetWidth;
        const offset = currentIndex * (containerW + GAP);
        track.style.transform = `translateX(-${offset}px)`;
        updateDots();
    }

    function nextPage() {
        const pages = getTotalPages();
        goToPage(currentIndex >= pages - 1 ? 0 : currentIndex + 1);
    }

    function prevPage() {
        const pages = getTotalPages();
        goToPage(currentIndex <= 0 ? pages - 1 : currentIndex - 1);
    }

    function startAutoplay() {
        stopAutoplay();
        autoplayInterval = setInterval(nextPage, 5000);
    }

    function stopAutoplay() {
        if (autoplayInterval) clearInterval(autoplayInterval);
    }

    // Event listeners
    prevBtn.addEventListener('click', () => { prevPage(); startAutoplay(); });
    nextBtn.addEventListener('click', () => { nextPage(); startAutoplay(); });

    // Pause on hover
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);

    // Touch support
    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        stopAutoplay();
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? nextPage() : prevPage();
        }
        startAutoplay();
    }, { passive: true });

    // Responsive recalc
    window.addEventListener('resize', () => {
        recalcCardWidths();
        buildDots();
        goToPage(0);
    });

    // Init
    recalcCardWidths();
    buildDots();
    startAutoplay();
})();

// ===== COUNTER ANIMATION (for potential future use) =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString('es-MX');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString('es-MX');
        }
    }, 16);
}

console.log('✅ DealMaker CSB Landing Page loaded successfully.');

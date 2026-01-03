// Main JS for Dubai Real Estate Website

document.addEventListener('DOMContentLoaded', function () {

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-sm');
            navbar.classList.add('scrolled'); // Adding 'scrolled' for semantic styling if needed
        } else {
            navbar.classList.remove('shadow-sm');
            navbar.classList.remove('scrolled');
        }
    });

    // Simple Form Validation (Bootstrap)
    const forms = document.querySelectorAll('.needs-validation');

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Animate on Scroll (Simple Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animateElements = document.querySelectorAll('.card, h2, .feature-box, .hero-content > *');
    animateElements.forEach(el => {
        el.style.opacity = '0'; // Hide initially
        el.style.animationDuration = '1s';
        el.style.animationFillMode = 'forwards';
        observer.observe(el);
    });

    // Add keyframes for fadeInUp if not present (programmatically)
    if (!document.querySelector('#dynamic-animations')) {
        const style = document.createElement('style');
        style.id = 'dynamic-animations';
        style.innerHTML = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translate3d(0, 40px, 0);
                }
                to {
                    opacity: 1;
                    transform: translate3d(0, 0, 0);
                }
            }
            .animate__fadeInUp {
                animation-name: fadeInUp;
            }
            .animate__animated {
                animation-duration: 1s;
                animation-fill-mode: both;
            }
        `;
        document.head.appendChild(style);
    }

    // Inject WhatsApp Button
    if (!document.querySelector('.whatsapp-float')) {
        const waButton = document.createElement('a');
        waButton.href = 'https://wa.me/97141234567'; // Using the number from footer
        waButton.className = 'whatsapp-float';
        waButton.target = '_blank';
        waButton.innerHTML = '<i class="fab fa-whatsapp"></i>';
        document.body.appendChild(waButton);
    }

});

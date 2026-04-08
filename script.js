document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }));
    }

    // 2. Navbar Sticky & Blur Effect on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 4. Contact Form Submission (Real submission to Google Forms)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            // Visual feedback
            btn.innerText = 'Sending...';
            btn.style.opacity = '0.7';
            btn.style.pointerEvents = 'none';

            const formData = new FormData(contactForm);
            const urlEncodedData = new URLSearchParams(formData);

            try {
                await fetch(contactForm.action, {
                    method: 'POST',
                    body: urlEncodedData,
                    mode: 'no-cors' // Prevents CORS errors when submitting to Google Forms
                });

                // Success visual feedback
                btn.innerText = 'Message Sent! ✓';
                btn.style.background = 'linear-gradient(135deg, #10b981, #059669)'; // Success green
                btn.style.opacity = '1';
                contactForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                    btn.style.pointerEvents = 'all';
                }, 3000);
            } catch (error) {
                console.error('Submission error:', error);
                btn.innerText = 'Error! Try again';
                btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)'; // Error red
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'all';

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = '';
                }, 3000);
            }
        });
    }

    // 5. Apply animation delays dynamically for elements with '--delay' CSS variables
    const animatedElements = document.querySelectorAll('[style*="--delay"]');
    animatedElements.forEach(el => {
        el.style.animationDelay = el.style.getPropertyValue('--delay');
    });
});

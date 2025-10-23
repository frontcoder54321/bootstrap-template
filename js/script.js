/* Enhanced JavaScript for the business template */
console.log('Website loaded successfully!');

function createLiveRegion() {
  let region = document.getElementById('live-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'live-region';
    region.setAttribute('aria-live', 'polite');
    region.style.position = 'absolute';
    region.style.left = '-9999px';
    document.body.appendChild(region);
  }
  return region;
}

function showMessage(message) {
  const region = createLiveRegion();
  region.textContent = message;
}

document.addEventListener('DOMContentLoaded', function() {
    try {
    // Cookie Consent - Bootstrap toast handles visibility
    const cookieConsent = document.getElementById('cookie-consent');
    const acceptBtn = document.querySelector('#cookie-consent .btn-close');

    if (cookieConsent && !localStorage.getItem('cookiesAccepted')) {
        // Toast is already shown via Bootstrap classes
    }

    if (acceptBtn) {
        acceptBtn.addEventListener('click', function() {
            localStorage.setItem('cookiesAccepted', 'true');
            showMessage('Cookies accepted. Thanks for helping us improve your experience!');
        });
    }

    // Hamburger menu toggle removed as Bootstrap navbar handles it

    // Smooth Scrolling for Anchor Navigation Links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href;
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
                // Close mobile menu if open (close all active menus)
                document.querySelectorAll('.nav-menu.active').forEach(menu => {
                    menu.classList.remove('active');
                });
                document.querySelectorAll('button[aria-label="Toggle navigation"]').forEach(hamburger => {
                    hamburger.setAttribute('aria-expanded', 'false');
                });
            }
        });
    });

    // Back to Top Button with throttled scroll
    const backToTopBtn = document.getElementById('back-to-top');
    let ticking = false;
    if (backToTopBtn) {
        backToTopBtn.style.display = 'none';

        function updateBackToTop() {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateBackToTop);
                ticking = true;
            }
        });

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Newsletter Form Submission
    // Note: For production, implement server-side validation and sanitization to prevent XSS attacks.
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = document.getElementById('email');
            const emailHelp = document.getElementById('email-help');
            if (emailInput) {
                const email = emailInput.value.trim();
                const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
                if (email && emailRe.test(email)) {
                    showMessage(`Thank you for subscribing with ${email}!`);
                    newsletterForm.reset();
                    if (emailHelp) {
                        emailHelp.style.display = 'none';
                    }
                } else {
                    showMessage('Please enter a valid email address.');
                    if (emailHelp) {
                        emailHelp.style.display = 'block';
                    }
                    emailInput.focus();
                }
            } else {
                showMessage('Newsletter form not found.');
            }
        });
    }

    // Contact Form Submission and Validation
    const contactForms = document.querySelectorAll('form[id*="contact"], form.contact-form');
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            const nameInput = form.querySelector('input[name="name"]');
            const emailInput = form.querySelector('input[name="email"]');
            const messageInput = form.querySelector('textarea[name="message"]');

            if (nameInput && !nameInput.value.trim()) {
                showMessage('Please enter your name.');
                nameInput.focus();
                isValid = false;
            }
            if (emailInput) {
                const email = emailInput.value.trim();
                const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
                if (!email || !emailRe.test(email)) {
                    showMessage('Please enter a valid email address.');
                    emailInput.focus();
                    isValid = false;
                }
            }
            if (messageInput && !messageInput.value.trim()) {
                showMessage('Please enter a message.');
                messageInput.focus();
                isValid = false;
            }

            if (isValid) {
                showMessage('Thank you for your message! We will get back to you soon.');
                form.reset();
            }
        });
    });

    // IntersectionObserver for scroll-triggered animations
    try {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                try {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                        observer.unobserve(entry.target);
                    }
                } catch (e) {
                    console.error('Animation error for element:', entry.target, e);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('section').forEach(el => observer.observe(el));
    } catch (e) {
        console.error('IntersectionObserver setup failed', e);
    }

    // FAQ Accordion removed as Bootstrap accordion handles it

    console.log('DOM fully loaded and parsed');
    } catch (error) {
        console.error('Error in DOMContentLoaded:', error);
    }
});

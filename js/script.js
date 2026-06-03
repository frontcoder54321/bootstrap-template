/* Enhanced JavaScript for the business template */

function showMessage(message) {
  const region = document.getElementById("live-region");
  region.textContent = message;
}

document.addEventListener("DOMContentLoaded", function() {
  try {
    // Add js-enabled class to body for CSS animations
    document.body.classList.add("js-enabled");

    // Adjust hero video playback speed
    const heroVideo = document.getElementById("hero-video");
    if (heroVideo) {
      heroVideo.playbackRate = 0.1;
    }

    // Cookie Consent - Bootstrap toast handles visibility
    const cookieConsent = document.getElementById("cookie-consent");
    const acceptBtn = document.querySelector("#cookie-consent .btn-close");

    if (cookieConsent && !localStorage.getItem("cookiesAccepted")) {
      // Toast is already shown via Bootstrap classes
    }

    if (acceptBtn) {
      acceptBtn.addEventListener("click", function() {
        localStorage.setItem("cookiesAccepted", "true");
        showMessage("Cookies accepted. Thanks for helping us improve your experience!");
      });
    }

    // Smooth Scrolling for Anchor Navigation Links
    const navLinks = document.querySelectorAll("nav .nav-link");
    navLinks.forEach(link => {
      link.addEventListener("click", function(e) {
        const href = this.getAttribute("href");
        if (href.startsWith("#")) {
          e.preventDefault();
          const targetId = href;
          const targetSection = document.querySelector(targetId);
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
          }
          // Close the navbar using Bootstrap Collapse API
          const navbarCollapse = document.getElementById('navbarNav');
          if (navbarCollapse) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, {});
            bsCollapse.hide();
          }
        } else if (href === "#") {
          e.preventDefault();
        }
      });
    });

    // Back to Top Button with throttled scroll
    const backToTopBtn = document.getElementById("back-to-top");
    let ticking = false;
    if (backToTopBtn) {
      backToTopBtn.style.display = "none";

      const updateBackToTop = function() {
        if (window.scrollY > 300) {
          backToTopBtn.style.display = "block";
        } else {
          backToTopBtn.style.display = "none";
        }
        ticking = false;
      };

      window.addEventListener("scroll", function() {
        if (!ticking) {
          requestAnimationFrame(updateBackToTop);
          ticking = true;
        }
      });

      backToTopBtn.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      // Toggle aria-hidden based on visibility
      const updateAriaHidden = function() {
        if (window.scrollY > 300) {
          backToTopBtn.removeAttribute("aria-hidden");
        } else {
          backToTopBtn.setAttribute("aria-hidden", "true");
        }
      };

      updateAriaHidden(); // Initial check
      window.addEventListener("scroll", updateAriaHidden);
    }

    // Newsletter Form Submission
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
      newsletterForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const emailInput = document.getElementById("email");
        const emailHelp = document.getElementById("email-help");
        if (emailInput) {
          const email = emailInput.value.trim();
          const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
          if (email && emailRe.test(email)) {
            showMessage(`Thank you for subscribing with ${email}!`);
            newsletterForm.reset();
            if (emailHelp) {
              emailHelp.classList.add("d-none");
              emailHelp.removeAttribute("role");
            }
            emailInput.removeAttribute("aria-invalid");
          } else {
            showMessage("Please enter a valid email address.");
            if (emailHelp) {
              emailHelp.classList.remove("d-none");
              emailHelp.setAttribute("role", "alert");
            }
            emailInput.setAttribute("aria-invalid", "true");
            emailInput.focus();
          }
        }
      });
    }

    // Contact Form Submission and Validation
    const contactForms = document.querySelectorAll("form[id*=\"contact\"], form.contact-form");
    contactForms.forEach(form => {
      form.addEventListener("submit", function(e) {
        e.preventDefault();
        let isValid = true;
        const nameInput = form.querySelector("input[name=\"name\"]");
        const emailInput = form.querySelector("input[name=\"email\"]");
        const messageInput = form.querySelector("textarea[name=\"message\"]");

        // Reset previous validation states
        if (nameInput) {
          nameInput.removeAttribute("aria-invalid");
          const nameHelp = form.querySelector("#name-help, #contact-name-help");
          if (nameHelp) {
            nameHelp.classList.add("d-none");
            nameHelp.removeAttribute("role");
          }
        }
        if (emailInput) {
          emailInput.removeAttribute("aria-invalid");
          const emailHelp = form.querySelector("#email-help, #contact-email-help");
          if (emailHelp) {
            emailHelp.classList.add("d-none");
            emailHelp.removeAttribute("role");
          }
        }
        if (messageInput) {
          messageInput.removeAttribute("aria-invalid");
          const messageHelp = form.querySelector("#message-help, #contact-message-help");
          if (messageHelp) {
            messageHelp.classList.add("d-none");
            messageHelp.removeAttribute("role");
          }
        }

        if (nameInput && !nameInput.value.trim()) {
          showMessage("Please enter your name.");
          nameInput.setAttribute("aria-invalid", "true");
          const nameHelp = form.querySelector("#name-help, #contact-name-help");
          if (nameHelp) {
            nameHelp.classList.remove("d-none");
            nameHelp.setAttribute("role", "alert");
          }
          nameInput.focus();
          isValid = false;
        }
        if (emailInput) {
          const email = emailInput.value.trim();
          const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
          if (!email || !emailRe.test(email)) {
            showMessage("Please enter a valid email address.");
            emailInput.setAttribute("aria-invalid", "true");
            const emailHelp = form.querySelector("#email-help, #contact-email-help");
            if (emailHelp) {
              emailHelp.classList.remove("d-none");
              emailHelp.setAttribute("role", "alert");
            }
            emailInput.focus();
            isValid = false;
          }
        }
        if (messageInput && !messageInput.value.trim()) {
          showMessage("Please enter a message.");
          messageInput.setAttribute("aria-invalid", "true");
          const messageHelp = form.querySelector("#message-help, #contact-message-help");
          if (messageHelp) {
            messageHelp.classList.remove("d-none");
            messageHelp.setAttribute("role", "alert");
          }
          messageInput.focus();
          isValid = false;
        }

        if (isValid) {
          showMessage("Thank you for your message! We will get back to you soon.");
          form.reset();
        }
      });
    });

    // IntersectionObserver for scroll-triggered animations
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          try {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          } catch (e) {
            console.error("Animation error for element:", entry.target, e);
          }
        });
      },
      { threshold: 0.12 }
    );
    
    // Add animate class and observe
    document.querySelectorAll("section, .card").forEach(el => {
      el.classList.add("animate");
      observer.observe(el);
    });

    console.log("DOM fully loaded and parsed");
  } catch (error) {
    console.error("Error in DOMContentLoaded:", error);
  }
});
